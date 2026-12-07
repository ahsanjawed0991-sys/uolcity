using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace StudentManagementSystem.Models;

public class Course
{
    public int Id { get; set; }

    [Required(ErrorMessage = "Course code is required.")]
    [StringLength(12)]
    [RegularExpression(@"^[A-Z]{2,4}-\d{3}$",
        ErrorMessage = "Use the format CS-101.")]
    [Display(Name = "Course Code")]
    public string Code { get; set; } = string.Empty;

    [Required(ErrorMessage = "Course title is required.")]
    [StringLength(120, MinimumLength = 3)]
    public string Title { get; set; } = string.Empty;

    [Range(1, 6, ErrorMessage = "Credit hours must be between 1 and 6.")]
    [Display(Name = "Credit Hours")]
    public int CreditHours { get; set; } = 3;

    [Range(1, 8)]
    public int Semester { get; set; } = 1;

    [Required, StringLength(80)]
    public string Department { get; set; } = string.Empty;

    [Display(Name = "Assigned Teacher")]
    public int? TeacherId { get; set; }

    public Teacher? Teacher { get; set; }

    public ICollection<Enrollment> Enrollments { get; set; } = new List<Enrollment>();

    /// <summary>Friendly "CS-101 — Web Development" label used by dropdowns.</summary>
    [NotMapped]
    public string DisplayName => $"{Code} — {Title}";
}
