using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;
using StudentManagementSystem.Data;
using StudentManagementSystem.Models;

namespace StudentManagementSystem.Controllers;

/// <summary>
/// Course management: lists courses with their teacher and enrollment count,
/// shows details, and lets staff enrol a student in a course.
/// </summary>
public class CoursesController : Controller
{
    private readonly ApplicationDbContext _context;

    public CoursesController(ApplicationDbContext context) => _context = context;

    // GET: /Courses
    public async Task<IActionResult> Index(string? search, string? department)
    {
        var query = _context.Courses
            .AsNoTracking()
            .Include(c => c.Teacher)
            .Include(c => c.Enrollments)
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(search))
        {
            var term = search.Trim();
            query = query.Where(c => c.Code.Contains(term) || c.Title.Contains(term));
        }

        if (!string.IsNullOrWhiteSpace(department))
        {
            query = query.Where(c => c.Department == department);
        }

        ViewBag.Search = search;
        ViewBag.Department = department;
        ViewBag.Departments = await _context.Courses.AsNoTracking()
            .Select(c => c.Department).Distinct().OrderBy(d => d).ToListAsync();

        return View(await query.OrderBy(c => c.Semester).ThenBy(c => c.Code).ToListAsync());
    }

    // GET: /Courses/Details/5
    public async Task<IActionResult> Details(int? id)
    {
        if (id == null)
        {
            return NotFoundPage();
        }

        var course = await _context.Courses
            .AsNoTracking()
            .Include(c => c.Teacher)
            .Include(c => c.Enrollments)
                .ThenInclude(e => e.Student)
            .FirstOrDefaultAsync(c => c.Id == id);

        if (course == null)
        {
            return NotFoundPage();
        }

        // Students offered in the "enrol" dropdown on the details page.
        ViewBag.AllStudents = await _context.Students
            .AsNoTracking()
            .OrderBy(s => s.Name)
            .ToListAsync();

        return View(course);
    }

    // GET: /Courses/Create
    public async Task<IActionResult> Create()
    {
        await PopulateTeachersAsync();
        return View(new Course());
    }

    // POST: /Courses/Create
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Create(
        [Bind("Code,Title,CreditHours,Semester,Department,TeacherId")] Course course)
    {
        if (await _context.Courses.AnyAsync(c => c.Code == course.Code))
        {
            ModelState.AddModelError(nameof(Course.Code), "A course with this code already exists.");
        }

        if (ModelState.IsValid)
        {
            _context.Courses.Add(course);
            await _context.SaveChangesAsync();
            TempData["Success"] = $"Course {course.Code} was created.";
            return RedirectToAction(nameof(Index));
        }

        await PopulateTeachersAsync(course.TeacherId);
        return View(course);
    }

    // GET: /Courses/Edit/5
    public async Task<IActionResult> Edit(int? id)
    {
        if (id == null)
        {
            return NotFoundPage();
        }

        var course = await _context.Courses.FindAsync(id);
        if (course == null)
        {
            return NotFoundPage();
        }

        await PopulateTeachersAsync(course.TeacherId);
        return View(course);
    }

    // POST: /Courses/Edit/5
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Edit(int id,
        [Bind("Id,Code,Title,CreditHours,Semester,Department,TeacherId")] Course course)
    {
        if (id != course.Id)
        {
            return NotFoundPage();
        }

        if (await _context.Courses.AnyAsync(c => c.Code == course.Code && c.Id != id))
        {
            ModelState.AddModelError(nameof(Course.Code), "Another course already uses this code.");
        }

        if (!ModelState.IsValid)
        {
            await PopulateTeachersAsync(course.TeacherId);
            return View(course);
        }

        _context.Update(course);
        await _context.SaveChangesAsync();
        TempData["Success"] = $"Course {course.Code} was updated.";
        return RedirectToAction(nameof(Index));
    }

    // POST: /Courses/Enroll
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Enroll(int courseId, int studentId, string? returnUrl = null)
    {
        var course = await _context.Courses.FindAsync(courseId);
        var student = await _context.Students.FindAsync(studentId);

        if (course == null || student == null)
        {
            return NotFoundPage();
        }

        var alreadyEnrolled = await _context.Enrollments
            .AnyAsync(e => e.CourseId == courseId && e.StudentId == studentId);

        if (alreadyEnrolled)
        {
            TempData["Warning"] = $"{student.Name} is already enrolled in {course.Code}.";
        }
        else
        {
            _context.Enrollments.Add(new Enrollment
            {
                CourseId = courseId,
                StudentId = studentId,
                EnrolledOn = DateTime.Today
            });
            await _context.SaveChangesAsync();
            TempData["Success"] = $"{student.Name} was enrolled in {course.Code}.";
        }

        if (!string.IsNullOrEmpty(returnUrl) && Url.IsLocalUrl(returnUrl))
        {
            return Redirect(returnUrl);
        }

        return RedirectToAction(nameof(Details), new { id = courseId });
    }

    // POST: /Courses/Unenroll
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Unenroll(int enrollmentId)
    {
        var enrollment = await _context.Enrollments
            .Include(e => e.Student)
            .Include(e => e.Course)
            .FirstOrDefaultAsync(e => e.Id == enrollmentId);

        if (enrollment == null)
        {
            return NotFoundPage();
        }

        var courseId = enrollment.CourseId;
        _context.Enrollments.Remove(enrollment);
        await _context.SaveChangesAsync();
        TempData["Success"] = $"{enrollment.Student?.Name} was removed from {enrollment.Course?.Code}.";
        return RedirectToAction(nameof(Details), new { id = courseId });
    }

    private async Task PopulateTeachersAsync(int? selectedId = null)
    {
        var teachers = await _context.Teachers.AsNoTracking().OrderBy(t => t.FullName).ToListAsync();
        ViewBag.Teachers = new SelectList(teachers, "Id", "FullName", selectedId);
        ViewBag.Departments = new SelectList(DbSeeder.Departments);
    }
}
