using Microsoft.EntityFrameworkCore;
using StudentManagementSystem.Data;
using StudentManagementSystem.Models;

namespace StudentManagementSystem.Services;

/// <summary>
/// Dependency Injection example (Session 2.6): the controller depends on the
/// <see cref="IStudentService"/> abstraction, not on the DbContext itself.
/// </summary>
public interface IStudentService
{
    Task<DashboardViewModel> GetDashboardAsync(CancellationToken cancellationToken = default);
    Task<bool> RegistrationExistsAsync(string registrationNo, int? excludeId = null, CancellationToken cancellationToken = default);
    Task<bool> EmailExistsAsync(string email, int? excludeId = null, CancellationToken cancellationToken = default);
}

public class StudentService : IStudentService
{
    private readonly ApplicationDbContext _context;

    public StudentService(ApplicationDbContext context) => _context = context;

    public async Task<DashboardViewModel> GetDashboardAsync(CancellationToken cancellationToken = default)
    {
        var students = await _context.Students.AsNoTracking().ToListAsync(cancellationToken);

        return new DashboardViewModel
        {
            StudentCount = students.Count,
            ActiveStudents = students.Count(s => s.IsActive),
            CourseCount = await _context.Courses.CountAsync(cancellationToken),
            TeacherCount = await _context.Teachers.CountAsync(cancellationToken),
            EnrollmentCount = await _context.Enrollments.CountAsync(cancellationToken),
            AverageGpa = students.Count == 0 ? 0 : Math.Round(students.Average(s => s.GPA), 2),

            RecentStudents = students
                .OrderByDescending(s => s.AdmissionDate)
                .ThenBy(s => s.Name)
                .Take(5)
                .ToList(),

            Departments = students
                .GroupBy(s => s.Department)
                .OrderBy(g => g.Key)
                .Select(g => new DepartmentSummary(g.Key, g.Count(), Math.Round(g.Average(s => s.GPA), 2)))
                .ToList(),

            PopularCourses = await _context.Courses
                .AsNoTracking()
                .OrderByDescending(c => c.Enrollments.Count)
                .Take(5)
                .Select(c => new CourseSummary(
                    c.Code,
                    c.Title,
                    c.Enrollments.Count,
                    c.Teacher != null ? c.Teacher.FullName : null))
                .ToListAsync(cancellationToken)
        };
    }

    public Task<bool> RegistrationExistsAsync(string registrationNo, int? excludeId = null, CancellationToken cancellationToken = default)
        => _context.Students.AnyAsync(
            s => s.RegistrationNo == registrationNo && (excludeId == null || s.Id != excludeId),
            cancellationToken);

    public Task<bool> EmailExistsAsync(string email, int? excludeId = null, CancellationToken cancellationToken = default)
        => _context.Students.AnyAsync(
            s => s.Email == email && (excludeId == null || s.Id != excludeId),
            cancellationToken);
}
