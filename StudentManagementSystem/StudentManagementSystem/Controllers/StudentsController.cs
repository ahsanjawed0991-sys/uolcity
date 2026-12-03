using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentManagementSystem.Data;
using StudentManagementSystem.Models;

namespace StudentManagementSystem.Controllers
{
    public class StudentsController : Controller
    {
        private readonly ApplicationDbContext _context;

        // The database context is provided by ASP.NET Core (Dependency Injection).
        public StudentsController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: Students
        // Optional search text, for example /Students?searchString=Ali
        public async Task<IActionResult> Index(string searchString)
        {
            // LINQ query. Nothing is sent to SQL Server until ToListAsync() runs.
            var students = from s in _context.Students
                           select s;

            if (!string.IsNullOrEmpty(searchString))
            {
                students = students.Where(s => s.Name.Contains(searchString)
                                            || s.RegistrationNo.Contains(searchString));
            }

            ViewData["CurrentFilter"] = searchString;
            return View(await students.OrderBy(s => s.Name).ToListAsync());
        }

        // GET: Students/Details/5
        public async Task<IActionResult> Details(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var student = await _context.Students
                .FirstOrDefaultAsync(s => s.Id == id);

            if (student == null)
            {
                return NotFound();
            }

            return View(student);
        }

        // GET: Students/Create
        // Shows the empty form.
        public IActionResult Create()
        {
            return View();
        }

        // POST: Students/Create
        // Receives the submitted form (model binding) and saves the student.
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(
            [Bind("Id,Name,RegistrationNo,Email,Department,Semester")] Student student)
        {
            // Server-side rule: registration numbers must be unique.
            bool duplicate = await _context.Students
                .AnyAsync(s => s.RegistrationNo == student.RegistrationNo);

            if (duplicate)
            {
                ModelState.AddModelError("RegistrationNo",
                    "This registration number is already in use.");
            }

            if (ModelState.IsValid)
            {
                _context.Add(student);
                await _context.SaveChangesAsync();
                TempData["SuccessMessage"] = "Student added successfully.";
                return RedirectToAction(nameof(Index));
            }

            // Validation failed: show the form again with the error messages.
            return View(student);
        }

        // GET: Students/Edit/5
        public async Task<IActionResult> Edit(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var student = await _context.Students.FindAsync(id);

            if (student == null)
            {
                return NotFound();
            }

            return View(student);
        }

        // POST: Students/Edit/5
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(
            int id,
            [Bind("Id,Name,RegistrationNo,Email,Department,Semester")] Student student)
        {
            if (id != student.Id)
            {
                return NotFound();
            }

            bool duplicate = await _context.Students
                .AnyAsync(s => s.RegistrationNo == student.RegistrationNo && s.Id != student.Id);

            if (duplicate)
            {
                ModelState.AddModelError("RegistrationNo",
                    "This registration number is already in use.");
            }

            if (ModelState.IsValid)
            {
                try
                {
                    _context.Update(student);
                    await _context.SaveChangesAsync();
                }
                catch (DbUpdateConcurrencyException)
                {
                    if (!await StudentExists(student.Id))
                    {
                        return NotFound();
                    }

                    throw;
                }

                TempData["SuccessMessage"] = "Student updated successfully.";
                return RedirectToAction(nameof(Index));
            }

            return View(student);
        }

        // GET: Students/Delete/5
        // Shows the confirmation page.
        public async Task<IActionResult> Delete(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var student = await _context.Students
                .FirstOrDefaultAsync(s => s.Id == id);

            if (student == null)
            {
                return NotFound();
            }

            return View(student);
        }

        // POST: Students/Delete/5
        // The form posts to "Delete", and this method handles it.
        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteConfirmed(int id)
        {
            var student = await _context.Students.FindAsync(id);

            if (student != null)
            {
                _context.Students.Remove(student);
                await _context.SaveChangesAsync();
                TempData["SuccessMessage"] = "Student deleted successfully.";
            }

            return RedirectToAction(nameof(Index));
        }

        private async Task<bool> StudentExists(int id)
        {
            return await _context.Students.AnyAsync(s => s.Id == id);
        }
    }
}
