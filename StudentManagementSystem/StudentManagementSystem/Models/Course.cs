using System.ComponentModel.DataAnnotations;

namespace StudentManagementSystem.Models
{
    public class Course
    {
        public int Id { get; set; }

        [Required(ErrorMessage = "Course code is required.")]
        [StringLength(20)]
        [Display(Name = "Course Code")]
        public string Code { get; set; }

        [Required(ErrorMessage = "Course title is required.")]
        [StringLength(100)]
        [Display(Name = "Course Title")]
        public string Title { get; set; }

        [Required(ErrorMessage = "Department is required.")]
        [StringLength(100)]
        public string Department { get; set; }

        [Range(1, 6, ErrorMessage = "Credit hours must be between 1 and 6.")]
        [Display(Name = "Credit Hours")]
        public int CreditHours { get; set; }
    }
}
