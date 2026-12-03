using Microsoft.EntityFrameworkCore;
using StudentManagementSystem.Data;

var builder = WebApplication.CreateBuilder(args);

// ---------------------------------------------------------------------
// 1. Register services (Dependency Injection)
// ---------------------------------------------------------------------
builder.Services.AddControllersWithViews();

builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection")));

var app = builder.Build();

// ---------------------------------------------------------------------
// 2. While developing, create or update the database automatically.
//    This applies any pending EF Core migrations (Code First) and adds
//    the sample rows to empty tables. If it fails, the message below
//    explains what to check.
// ---------------------------------------------------------------------
if (app.Environment.IsDevelopment())
{
    using (var scope = app.Services.CreateScope())
    {
        var logger = scope.ServiceProvider
            .GetRequiredService<ILoggerFactory>()
            .CreateLogger("DatabaseStartup");

        try
        {
            var db = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
            db.Database.Migrate();
            DbInitializer.Seed(db);
            logger.LogInformation("Database is up to date.");
        }
        catch (Exception ex)
        {
            logger.LogError(ex,
                "Database setup failed. Check the DefaultConnection string in appsettings.json, " +
                "make sure SQL Server is running, then run 'Add-Migration InitialCreate' and " +
                "'Update-Database' in the Package Manager Console.");
        }
    }
}

// ---------------------------------------------------------------------
// 3. Configure the middleware pipeline (the order matters)
// ---------------------------------------------------------------------
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
}

// HTTPS redirection is left out so the classroom "http" profile works without
// a development certificate. Add app.UseHttpsRedirection(); here to enable it.
app.UseStaticFiles();
app.UseRouting();
app.UseAuthorization();

// ---------------------------------------------------------------------
// 4. Routing: /Controller/Action/Id
// ---------------------------------------------------------------------
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

app.Run();
