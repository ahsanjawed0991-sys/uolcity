using System.ComponentModel.DataAnnotations;

namespace StudentManagementSystem.Models;

public class Teacher
{
    public int Id { get; set; }

    [Required(ErrorMessage = "Teacher name is required.")]
    [StringLength(100, MinimumLength = 3)]
    [Display(Name = "Full Name")]
    public string FullName { get; set; } = string.Empty;

    [Required(ErrorMessage = "Designation is required.")]
    [StringLength(60)]
    public string Designation { get; set; } = "Lecturer";

    [Required, EmailAddress, StringLength(150)]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "Please select a department.")]
    [StringLength(80)]
    public string Department { get; set; } = string.Empty;

    [StringLength(20)]
    [Display(Name = "Office Room")]
    public string? OfficeRoom { get; set; }

    public ICollection<Course> Courses { get; set; } = new List<Course>();
}
