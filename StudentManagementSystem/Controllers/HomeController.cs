using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using StudentManagementSystem.Models;
using StudentManagementSystem.Services;

namespace StudentManagementSystem.Controllers;

public class HomeController : Controller
{
    private readonly IStudentService _studentService;
    private readonly ILogger<HomeController> _logger;

    public HomeController(IStudentService studentService, ILogger<HomeController> logger)
    {
        _studentService = studentService;
        _logger = logger;
    }

    /// <summary>Public landing page with live statistics from the database.</summary>
    public async Task<IActionResult> Index()
    {
        var model = await _studentService.GetDashboardAsync();
        return View(model);
    }

    public IActionResult Privacy() => View();

    /// <summary>Public information page about the application.</summary>
    public IActionResult About() => View();

    [Route("Home/AccessDenied")]
    public IActionResult AccessDenied()
    {
        Response.StatusCode = 403;
        return View();
    }

    /// <summary>Friendly 404 page used when a record or page does not exist.</summary>
    [Route("Home/NotFound/{statusCode:int?}")]
    public IActionResult NotFoundPage(int? statusCode = null)
    {
        Response.StatusCode = statusCode ?? 404;
        return View("NotFound");
    }

    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        _logger.LogError("Unhandled error. Request ID: {RequestId}", Activity.Current?.Id ?? HttpContext.TraceIdentifier);
        return View(new ErrorViewModel
        {
            RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier
        });
    }
}
