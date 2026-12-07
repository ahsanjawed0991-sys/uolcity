using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace StudentManagementSystem.Models;

/// <summary>
/// The central entity of the Student Management System.
/// Data-annotation attributes are used for both server-side (ModelState)
/// and client-side (jQuery unobtrusive) validation — see Session 6.
/// </summary>
public class Student
{
    public int Id { get; set; }

    [Required(ErrorMessage = "Full name is required.")]
    [StringLength(100, MinimumLength = 3, ErrorMessage = "Name must be between 3 and 100 characters.")]
    [Display(Name = "Full Name")]
    public string Name { get; set; } = string.Empty;

    [Required(ErrorMessage = "Registration number is required.")]
    [StringLength(20)]
    [RegularExpression(@"^[A-Za-z]{2,4}-\d{3,5}$",
        ErrorMessage = "Use the format DEPT-123, for example BSCS-001.")]
    [Display(Name = "Registration No")]
    public string RegistrationNo { get; set; } = string.Empty;

    [Required(ErrorMessage = "Email address is required.")]
    [EmailAddress(ErrorMessage = "Enter a valid email address.")]
    [StringLength(150)]
    public string Email { get; set; } = string.Empty;

    [Phone(ErrorMessage = "Enter a valid phone number.")]
    [StringLength(25)]
    [Display(Name = "Phone")]
    public string? Phone { get; set; }

    [Required(ErrorMessage = "Please select a department.")]
    [StringLength(80)]
    public string Department { get; set; } = string.Empty;

    [Range(1, 8, ErrorMessage = "Semester must be between 1 and 8.")]
    public int Semester { get; set; } = 1;

    [DataType(DataType.Date)]
    [Display(Name = "Admission Date")]
    public DateTime AdmissionDate { get; set; } = DateTime.Today;

    [Range(typeof(decimal), "0.00", "4.00", ErrorMessage = "GPA must be between 0.00 and 4.00.")]
    [Column(TypeName = "decimal(3,2)")]
    public decimal GPA { get; set; }

    [Display(Name = "Active")]
    public bool IsActive { get; set; } = true;

    public ICollection<Enrollment> Enrollments { get; set; } = new List<Enrollment>();

    /// <summary>Letter grade derived from the GPA (display-only helper).</summary>
    [NotMapped]
    public string Grade => GPA switch
    {
        >= 3.70m => "A",
        >= 3.30m => "A-",
        >= 3.00m => "B+",
        >= 2.50m => "B",
        >= 2.00m => "C",
        _ => "F"
    };
}
