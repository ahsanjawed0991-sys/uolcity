using System.ComponentModel.DataAnnotations;

namespace StudentManagementSystem.Models;

/// <summary>Query + results for the student list (search, filter, sort, paging).</summary>
public class StudentListViewModel
{
    public IReadOnlyList<Student> Students { get; set; } = Array.Empty<Student>();

    public string? Search { get; set; }
    public string? Department { get; set; }
    public int? Semester { get; set; }
    public string Sort { get; set; } = "name";

    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 8;
    public int TotalItems { get; set; }

    public int TotalPages => TotalItems == 0 ? 1 : (int)Math.Ceiling(TotalItems / (double)PageSize);
    public bool HasPrevious => Page > 1;
    public bool HasNext => Page < TotalPages;

    public IReadOnlyList<string> Departments { get; set; } = Array.Empty<string>();
}

/// <summary>Numbers and lists shown on the dashboard and the public home page.</summary>
public class DashboardViewModel
{
    public int StudentCount { get; set; }
    public int CourseCount { get; set; }
    public int TeacherCount { get; set; }
    public int EnrollmentCount { get; set; }
    public decimal AverageGpa { get; set; }
    public int ActiveStudents { get; set; }

    public IReadOnlyList<Student> RecentStudents { get; set; } = Array.Empty<Student>();
    public IReadOnlyList<DepartmentSummary> Departments { get; set; } = Array.Empty<DepartmentSummary>();
    public IReadOnlyList<CourseSummary> PopularCourses { get; set; } = Array.Empty<CourseSummary>();
}

public record DepartmentSummary(string Department, int Students, decimal AverageGpa);

public record CourseSummary(string Code, string Title, int Enrolled, string? Teacher);

/// <summary>Sign-in form for the demo administrator account.</summary>
public class LoginViewModel
{
    [Required(ErrorMessage = "Email is required.")]
    [EmailAddress]
    [Display(Name = "Email")]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "Password is required.")]
    [DataType(DataType.Password)]
    public string Password { get; set; } = string.Empty;

    [Display(Name = "Remember me")]
    public bool RememberMe { get; set; }

    public string? ReturnUrl { get; set; }
}

/// <summary>Used on the Courses/Details page to enrol a student.</summary>
public class EnrollStudentViewModel
{
    [Required(ErrorMessage = "Choose a student.")]
    [Display(Name = "Student")]
    public int StudentId { get; set; }

    [Required(ErrorMessage = "Choose a course.")]
    [Display(Name = "Course")]
    public int CourseId { get; set; }

    public IReadOnlyList<Student> Students { get; set; } = Array.Empty<Student>();
    public IReadOnlyList<Course> Courses { get; set; } = Array.Empty<Course>();
}
