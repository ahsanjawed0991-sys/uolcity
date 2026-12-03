using Microsoft.AspNetCore.Mvc;

namespace StudentManagementSystem.Controllers
{
    // Session 2, Practical Task 1: a first controller.
    // Run the app and visit /Welcome/Index and /Welcome/About.
    public class WelcomeController : Controller
    {
        public IActionResult Index()
        {
            return Content("Welcome to ASP.NET Core!");
        }

        public IActionResult About()
        {
            return Content("This is our first web application.");
        }
    }
}
