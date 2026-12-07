using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;
using StudentManagementSystem.Data;
using StudentManagementSystem.Models;
using StudentManagementSystem.Services;

namespace StudentManagementSystem.Controllers;

/// <summary>
/// Full CRUD controller for the Student entity.
/// Demonstrates async EF Core, LINQ filtering/sorting/paging,
/// model binding, validation and the POST-Redirect-GET pattern.
/// </summary>
public class StudentsController : Controller
{
    private readonly ApplicationDbContext _context;
    private readonly IStudentService _studentService;

    public StudentsController(ApplicationDbContext context, IStudentService studentService)
    {
        _context = context;
        _studentService = studentService;
    }

    // GET: /Students?search=ali&department=Computer%20Science&semester=4&sort=gpa&page=2
    public async Task<IActionResult> Index(string? search, string? department, int? semester,
        string sort = "name", int page = 1, int pageSize = 8)
    {
        page = Math.Max(1, page);
        pageSize = pageSize is < 4 or > 50 ? 8 : pageSize;

        // IQueryable: the SQL is only executed at ToListAsync() below.
        var query = _context.Students.AsNoTracking();

        if (!string.IsNullOrWhiteSpace(search))
        {
            var term = search.Trim();
            query = query.Where(s =>
                s.Name.Contains(term) ||
                s.RegistrationNo.Contains(term) ||
                s.Email.Contains(term));
        }

        if (!string.IsNullOrWhiteSpace(department))
        {
            query = query.Where(s => s.Department == department);
        }

        if (semester is > 0)
        {
            query = query.Where(s => s.Semester == semester);
        }

        query = sort switch
        {
            "reg" => query.OrderBy(s => s.RegistrationNo),
            "gpa" => query.OrderByDescending(s => s.GPA),
            "semester" => query.OrderBy(s => s.Semester).ThenBy(s => s.Name),
            "newest" => query.OrderByDescending(s => s.AdmissionDate),
            _ => query.OrderBy(s => s.Name)
        };

        var totalItems = await query.CountAsync();

        var model = new StudentListViewModel
        {
            Students = await query.Skip((page - 1) * pageSize).Take(pageSize).ToListAsync(),
            Search = search,
            Department = department,
            Semester = semester,
            Sort = sort,
            Page = page,
            PageSize = pageSize,
            TotalItems = totalItems,
            Departments = await _context.Students
                .AsNoTracking()
                .Select(s => s.Department)
                .Distinct()
                .OrderBy(d => d)
                .ToListAsync()
        };

        return View(model);
    }

    // GET: /Students/Details/5
    public async Task<IActionResult> Details(int? id)
    {
        if (id == null)
        {
            return NotFoundPage();
        }

        var student = await _context.Students
            .AsNoTracking()
            .Include(s => s.Enrollments)
                .ThenInclude(e => e.Course)
                    .ThenInclude(c => c!.Teacher)
            .FirstOrDefaultAsync(s => s.Id == id);

        if (student == null)
        {
            return NotFoundPage();
        }

        return View(student);
    }

    // GET: /Students/Create
    public IActionResult Create()
    {
        ViewBag.Departments = new SelectList(DbSeeder.Departments);
        return View(new Student());
    }

    // POST: /Students/Create
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Create(
        [Bind("Name,RegistrationNo,Email,Phone,Department,Semester,AdmissionDate,GPA,IsActive")] Student student)
    {
        await ValidateUniquenessAsync(student);

        if (ModelState.IsValid)
        {
            _context.Students.Add(student);
            await _context.SaveChangesAsync();
            TempData["Success"] = $"Student “{student.Name}” was registered successfully.";
            return RedirectToAction(nameof(Index));
        }

        ViewBag.Departments = new SelectList(DbSeeder.Departments, student.Department);
        return View(student);
    }

    // GET: /Students/Edit/5
    public async Task<IActionResult> Edit(int? id)
    {
        if (id == null)
        {
            return NotFoundPage();
        }

        var student = await _context.Students.FindAsync(id);
        if (student == null)
        {
            return NotFoundPage();
        }

        ViewBag.Departments = new SelectList(DbSeeder.Departments, student.Department);
        return View(student);
    }

    // POST: /Students/Edit/5
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Edit(int id,
        [Bind("Id,Name,RegistrationNo,Email,Phone,Department,Semester,AdmissionDate,GPA,IsActive")] Student student)
    {
        if (id != student.Id)
        {
            return NotFoundPage();
        }

        await ValidateUniquenessAsync(student, id);

        if (!ModelState.IsValid)
        {
            ViewBag.Departments = new SelectList(DbSeeder.Departments, student.Department);
            return View(student);
        }

        try
        {
            _context.Update(student);
            await _context.SaveChangesAsync();
            TempData["Success"] = $"Student “{student.Name}” was updated.";
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!await StudentExistsAsync(student.Id))
            {
                return NotFoundPage();
            }

            throw;
        }

        return RedirectToAction(nameof(Index));
    }

    // GET: /Students/Delete/5
    public async Task<IActionResult> Delete(int? id)
    {
        if (id == null)
        {
            return NotFoundPage();
        }

        var student = await _context.Students
            .AsNoTracking()
            .Include(s => s.Enrollments)
                .ThenInclude(e => e.Course)
            .FirstOrDefaultAsync(s => s.Id == id);

        if (student == null)
        {
            return NotFoundPage();
        }

        return View(student);
    }

    // POST: /Students/Delete/5
    [HttpPost, ActionName("Delete")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> DeleteConfirmed(int id)
    {
        var student = await _context.Students.FindAsync(id);
        if (student != null)
        {
            _context.Students.Remove(student);
            await _context.SaveChangesAsync();
            TempData["Success"] = $"Student “{student.Name}” was deleted.";
        }

        return RedirectToAction(nameof(Index));
    }

    /// <summary>Adds model errors when the registration number or email is already used.</summary>
    private async Task ValidateUniquenessAsync(Student student, int? excludeId = null)
    {
        if (!string.IsNullOrWhiteSpace(student.RegistrationNo) &&
            await _studentService.RegistrationExistsAsync(student.RegistrationNo, excludeId))
        {
            ModelState.AddModelError(nameof(Student.RegistrationNo), "This registration number is already registered.");
        }

        if (!string.IsNullOrWhiteSpace(student.Email) &&
            await _studentService.EmailExistsAsync(student.Email, excludeId))
        {
            ModelState.AddModelError(nameof(Student.Email), "This email address is already registered.");
        }
    }

    private Task<bool> StudentExistsAsync(int id) => _context.Students.AnyAsync(s => s.Id == id);
}
