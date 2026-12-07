using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.EntityFrameworkCore;
using StudentManagementSystem.Data;
using StudentManagementSystem.Services;

var builder = WebApplication.CreateBuilder(args);

// ---------------------------------------------------------------------------
// 1. Services (dependency injection container)
// ---------------------------------------------------------------------------

// MVC controllers + Razor views (Session 2.3, 2.6)
builder.Services.AddControllersWithViews();

// EF Core DbContext. The provider is chosen from the "DatabaseProvider"
// configuration value: "SqlServer" (default) or "Sqlite".
var provider = builder.Configuration["DatabaseProvider"] ?? "SqlServer";

builder.Services.AddDbContext<ApplicationDbContext>(options =>
{
    if (provider.Equals("Sqlite", StringComparison.OrdinalIgnoreCase))
    {
        options.UseSqlite(builder.Configuration.GetConnectionString("SqliteConnection"));
    }
    else
    {
        options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection"));
    }
});

// A simple cookie login for the demo administrator account (Session 5 security notes).
builder.Services
    .AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
    .AddCookie(options =>
    {
        options.LoginPath = "/Account/Login";
        options.AccessDeniedPath = "/Home/AccessDenied";
        options.ExpireTimeSpan = TimeSpan.FromHours(8);
        options.SlidingExpiration = true;
    });

// Application service used by the dashboard (demo of DI with an interface).
builder.Services.AddScoped<IStudentService, StudentService>();

var app = builder.Build();

// ---------------------------------------------------------------------------
// 2. Middleware pipeline (order matters — Session 2.4)
// ---------------------------------------------------------------------------
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
}

// Skip the HTTPS upgrade when running over plain HTTP (e.g. a lab machine or container).
if (app.Configuration.GetValue("UseHttpsRedirection", true))
{
    app.UseHttpsRedirection();
}

// Friendly error pages for bare 403/404 responses (must sit before routing).
app.UseStatusCodePagesWithReExecute("/Home/NotFound/{0}");

app.UseStaticFiles();          // serves wwwroot
app.UseRouting();              // endpoint routing
app.UseAuthentication();       // who are you?
app.UseAuthorization();        // may you?

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

// ---------------------------------------------------------------------------
// 3. Prepare the demo database (Code First: migrate + seed sample data)
// ---------------------------------------------------------------------------
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    try
    {
        var context = services.GetRequiredService<ApplicationDbContext>();
        await context.Database.EnsureCreatedAsync();
        await DbSeeder.SeedAsync(context);
    }
    catch (Exception ex)
    {
        var logger = services.GetRequiredService<ILogger<Program>>();
        logger.LogError(ex, "Database initialisation failed. Check the connection string in appsettings.json.");
    }
}

app.Run();
