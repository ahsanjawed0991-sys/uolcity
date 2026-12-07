using System.ComponentModel.DataAnnotations;

namespace StudentManagementSystem.Models;

/// <summary>
/// Join entity: which student is enrolled in which course, and their grade.
/// </summary>
public class Enrollment
{
    public int Id { get; set; }

    [Required]
    public int StudentId { get; set; }
    public Student? Student { get; set; }

    [Required]
    public int CourseId { get; set; }
    public Course? Course { get; set; }

    [StringLength(3)]
    [RegularExpression(@"^(A|A-|B\+|B|B-|C\+|C|C-|D|F)?$", ErrorMessage = "Use a letter grade such as A, B+ or C.")]
    public string? Grade { get; set; }

    [DataType(DataType.Date)]
    [Display(Name = "Enrolled On")]
    public DateTime EnrolledOn { get; set; } = DateTime.Today;
}
