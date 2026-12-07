using System.Security.Claims;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Mvc;
using StudentManagementSystem.Models;

namespace StudentManagementSystem.Controllers;

/// <summary>
/// A deliberately simple demo sign-in. Credentials are read from configuration
/// (appsettings) so no database user table is required for the classroom demo.
/// </summary>
public class AccountController : Controller
{
    public const string DemoEmail = "admin@uol.edu.pk";
    private const string DemoPassword = "Admin@123";

    private readonly IConfiguration _configuration;

    public AccountController(IConfiguration configuration) => _configuration = configuration;

    [HttpGet]
    public IActionResult Login(string? returnUrl = null)
    {
        if (User.Identity?.IsAuthenticated == true)
        {
            return RedirectToAction("Index", "Dashboard");
        }

        return View(new LoginViewModel { ReturnUrl = returnUrl });
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Login(LoginViewModel model)
    {
        if (!ModelState.IsValid)
        {
            return View(model);
        }

        var email = _configuration["DemoAccount:Email"] ?? DemoEmail;
        var password = _configuration["DemoAccount:Password"] ?? DemoPassword;

        if (!string.Equals(model.Email.Trim(), email, StringComparison.OrdinalIgnoreCase) ||
            model.Password != password)
        {
            ModelState.AddModelError(string.Empty, "Incorrect email or password. Use the demo credentials shown below.");
            return View(model);
        }

        var claims = new List<Claim>
        {
            new(ClaimTypes.Name, "Administrator"),
            new(ClaimTypes.Email, email),
            new(ClaimTypes.Role, "Admin")
        };

        var identity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);
        await HttpContext.SignInAsync(
            CookieAuthenticationDefaults.AuthenticationScheme,
            new ClaimsPrincipal(identity),
            new AuthenticationProperties { IsPersistent = model.RememberMe });

        if (!string.IsNullOrEmpty(model.ReturnUrl) && Url.IsLocalUrl(model.ReturnUrl))
        {
            return Redirect(model.ReturnUrl);
        }

        return RedirectToAction("Index", "Dashboard");
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Logout()
    {
        await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
        return RedirectToAction("Index", "Home");
    }
}
