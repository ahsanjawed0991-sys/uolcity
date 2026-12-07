using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using StudentManagementSystem.Services;

namespace StudentManagementSystem.Controllers;

[Authorize]
public class DashboardController : Controller
{
    private readonly IStudentService _studentService;

    public DashboardController(IStudentService studentService) => _studentService = studentService;

    public async Task<IActionResult> Index()
    {
        var model = await _studentService.GetDashboardAsync();
        return View(model);
    }
}
