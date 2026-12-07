using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;
using StudentManagementSystem.Data;
using StudentManagementSystem.Models;

namespace StudentManagementSystem.Controllers;

/// <summary>
/// A second, smaller CRUD module — the Session 5 exercise of adding another
/// controller and its set of views to the same application.
/// </summary>
public class TeachersController : Controller
{
    private readonly ApplicationDbContext _context;

    public TeachersController(ApplicationDbContext context) => _context = context;

    // GET: /Teachers
    public async Task<IActionResult> Index(string? search, string? department)
    {
        var query = _context.Teachers
            .AsNoTracking()
            .Include(t => t.Courses)
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(search))
        {
            var term = search.Trim();
            query = query.Where(t => t.FullName.Contains(term) || t.Email.Contains(term));
        }

        if (!string.IsNullOrWhiteSpace(department))
        {
            query = query.Where(t => t.Department == department);
        }

        ViewBag.Search = search;
        ViewBag.Department = department;
        ViewBag.Departments = await _context.Teachers.AsNoTracking()
            .Select(t => t.Department).Distinct().OrderBy(d => d).ToListAsync();

        return View(await query.OrderBy(t => t.FullName).ToListAsync());
    }

    // GET: /Teachers/Details/5
    public async Task<IActionResult> Details(int? id)
    {
        if (id == null)
        {
            return NotFoundPage();
        }

        var teacher = await _context.Teachers
            .AsNoTracking()
            .Include(t => t.Courses)
                .ThenInclude(c => c.Enrollments)
            .FirstOrDefaultAsync(t => t.Id == id);

        if (teacher == null)
        {
            return NotFoundPage();
        }

        return View(teacher);
    }

    // GET: /Teachers/Create
    public IActionResult Create()
    {
        ViewBag.Departments = new SelectList(DbSeeder.Departments);
        return View(new Teacher());
    }

    // POST: /Teachers/Create
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Create(
        [Bind("FullName,Designation,Email,Department,OfficeRoom")] Teacher teacher)
    {
        if (await _context.Teachers.AnyAsync(t => t.Email == teacher.Email))
        {
            ModelState.AddModelError(nameof(Teacher.Email), "A teacher with this email already exists.");
        }

        if (ModelState.IsValid)
        {
            _context.Teachers.Add(teacher);
            await _context.SaveChangesAsync();
            TempData["Success"] = $"{teacher.FullName} was added to the faculty.";
            return RedirectToAction(nameof(Index));
        }

        ViewBag.Departments = new SelectList(DbSeeder.Departments, teacher.Department);
        return View(teacher);
    }

    // GET: /Teachers/Edit/5
    public async Task<IActionResult> Edit(int? id)
    {
        if (id == null)
        {
            return NotFoundPage();
        }

        var teacher = await _context.Teachers.FindAsync(id);
        if (teacher == null)
        {
            return NotFoundPage();
        }

        ViewBag.Departments = new SelectList(DbSeeder.Departments, teacher.Department);
        return View(teacher);
    }

    // POST: /Teachers/Edit/5
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Edit(int id,
        [Bind("Id,FullName,Designation,Email,Department,OfficeRoom")] Teacher teacher)
    {
        if (id != teacher.Id)
        {
            return NotFoundPage();
        }

        if (!ModelState.IsValid)
        {
            ViewBag.Departments = new SelectList(DbSeeder.Departments, teacher.Department);
            return View(teacher);
        }

        _context.Update(teacher);
        await _context.SaveChangesAsync();
        TempData["Success"] = $"{teacher.FullName}'s record was updated.";
        return RedirectToAction(nameof(Index));
    }

    // GET: /Teachers/Delete/5
    public async Task<IActionResult> Delete(int? id)
    {
        if (id == null)
        {
            return NotFoundPage();
        }

        var teacher = await _context.Teachers
            .AsNoTracking()
            .Include(t => t.Courses)
            .FirstOrDefaultAsync(t => t.Id == id);

        if (teacher == null)
        {
            return NotFoundPage();
        }

        return View(teacher);
    }

    // POST: /Teachers/Delete/5
    [HttpPost, ActionName("Delete")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> DeleteConfirmed(int id)
    {
        var teacher = await _context.Teachers.FindAsync(id);
        if (teacher != null)
        {
            _context.Teachers.Remove(teacher);
            await _context.SaveChangesAsync();
            TempData["Success"] = $"{teacher.FullName} was removed from the faculty.";
        }

        return RedirectToAction(nameof(Index));
    }

    // GET: /Teachers/Contact — Session 5 classroom activity
    public IActionResult Contact() => View();
}
