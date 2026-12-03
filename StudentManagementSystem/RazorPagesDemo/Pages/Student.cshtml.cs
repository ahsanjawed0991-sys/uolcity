using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace RazorPagesDemo.Pages
{
    // The PageModel contains the logic for the Student.cshtml page.
    public class StudentModel : PageModel
    {
        // [BindProperty] lets the form values bind to these properties.
        [BindProperty]
        [Required(ErrorMessage = "Name is required.")]
        public string Name { get; set; }

        [BindProperty]
        [Required(ErrorMessage = "Email is required.")]
        [EmailAddress(ErrorMessage = "Enter a valid email address.")]
        public string Email { get; set; }

        // Not bound: shown after a successful submission.
        public string Message { get; set; }

        // Handles GET requests.
        public void OnGet()
        {
        }

        // Handles POST requests (when the form is submitted).
        public void OnPost()
        {
            if (!ModelState.IsValid)
            {
                return;
            }

            Message = "Welcome " + Name;
        }
    }
}
