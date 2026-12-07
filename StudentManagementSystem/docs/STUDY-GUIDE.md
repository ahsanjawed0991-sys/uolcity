# ASP.NET Core study guide — code walkthrough for the assignment viva

This document is the short version: where each required topic lives in the code, and the
answers you may be asked in a viva. Keep it open while demonstrating the project.

---

## 1. Request pipeline — `Program.cs`

1. `AddControllersWithViews()` registers MVC services.
2. `AddDbContext<ApplicationDbContext>()` registers EF Core with SQL Server.
3. `AddAuthentication().AddCookie()` enables the administrator login.
4. Middleware order: `UseStaticFiles` → `UseRouting` → `UseAuthentication` →
   `UseAuthorization` → endpoints. **Order matters** — authentication must run before
   authorization.
5. `MapControllerRoute("{controller=Home}/{action=Index}/{id?}")` is the default route, so
   `/Students/Details/5` → `StudentsController.Details(5)`.

## 2. MVC vs Razor Pages

| | MVC (used here) | Razor Pages |
| --- | --- | --- |
| Unit of work | Controller + action | Page + PageModel |
| Files | `Controllers/*.cs`, `Views/<Controller>/*.cshtml` | `Pages/*.cshtml` + `*.cshtml.cs` |
| Handlers | `IActionResult Index()` | `OnGet()` / `OnPost()` |
| Best for | Many actions over one resource (CRUD) | Page-centric flows (forms, profile) |

Our CRUD screens use MVC because each resource (student, course, teacher) needs
`Index/Details/Create/Edit/Delete` actions. A Razor Page equivalent of "Student
Registration" would use `[BindProperty]` and `OnPost()`.

## 3. Routing table

| URL | Controller | Action |
| --- | --- | --- |
| `/` | Home | Index |
| `/Students` | Students | Index (search, filter, sort, paging) |
| `/Students/Details/3` | Students | Details(id) |
| `/Courses/Details/1` | Courses | Details(id) |
| `/Account/Login` | Account | Login (GET + POST) |
| `/Dashboard` | Dashboard | Index (authorized) |

## 4. CRUD flow (Students)

- `Index` builds an `IQueryable`, applies `Where`/`OrderBy`, then `CountAsync()` +
  `Skip/Take` — LINQ is translated to SQL by EF Core.
- `Create` GET returns an empty form; POST binds with `[Bind(...)]` (over-posting
  protection), validates `ModelState`, saves, then **redirects** (POST-Redirect-GET).
- `Details` uses `Include`/`ThenInclude` for eager loading of enrolments and courses.
- `Edit` compares `id` with `student.Id` to prevent tampering, and catches
  `DbUpdateConcurrencyException`.
- `Delete` GET shows a confirmation page; POST `DeleteConfirmed` removes the row
  (cascade deletes its enrolments).

## 5. Validation

- **Data annotations** in `Models/Student.cs`: `[Required]`, `[StringLength]`,
  `[Range]`, `[EmailAddress]`, `[RegularExpression]`, `[Phone]`.
- **Client side**: jQuery unobtrusive validation validates before the request is sent
  (`_ValidationScriptsPartial`).
- **Server side**: `ModelState.IsValid` in the controller — never trust the browser.
- **Custom business rules**: unique registration number / email, checked in the
  controller with `IStudentService`.

## 6. Entity Framework Core

- `ApplicationDbContext` exposes `DbSet<Student>`, `DbSet<Teacher>`, `DbSet<Course>`,
  `DbSet<Enrollment>`.
- `OnModelCreating` adds unique indexes, decimal precision and delete behaviour (Fluent
  API).
- **Code First**: write classes → EF creates the schema. The project uses
  `Database.EnsureCreated()` on startup plus `DbSeeder` so it runs with zero setup.
- To switch to proper migrations (recommended for submission):
  ```
  Tools ▸ NuGet Package Manager ▸ Package Manager Console
  Add-Migration InitialCreate
  Update-Database
  ```
  then replace `EnsureCreatedAsync()` in `Program.cs` with
  `await context.Database.MigrateAsync();`.
- **Database First** (reverse engineering an existing `UniversityDB`):
  ```
  Scaffold-DbContext "Server=(localdb)\MSSQLLocalDB;Database=UniversityDB;Trusted_Connection=True;TrustServerCertificate=True;" Microsoft.EntityFrameworkCore.SqlServer -OutputDir Models -Context ApplicationDbContext -Force
  ```
  Then delete/merge the hand-written entity classes, and register
  `ApplicationDbContext` in `Program.cs` as already done.

## 7. Scaffolding

`Controllers` ▸ right-click ▸ **Add ▸ New Scaffolded Item ▸ MVC Controller with views,
using Entity Framework**, model `Student`, context `ApplicationDbContext`,
controller name `StudentsController`. The generated files are the
`Views/Students/*.cshtml` set — this project's versions are the same structure with
search, paging and a shared `_FormFields` partial added on top.

## 8. Dependency injection

`IStudentService` → `StudentService` is registered `AddScoped` and injected into
`HomeController`, `DashboardController` and `StudentsController`. Controllers therefore
depend on an abstraction (unit-testable) instead of constructing the `DbContext`.

## 9. Sessions mapped to the course outline

| Session | Where to look |
| --- | --- |
| 1 — web apps, MVC | `Views/Home/Index.cshtml`, `Models/*`, `Controllers/*` |
| 2 — project structure, middleware, routing, DI | `Program.cs`, `Services/StudentService.cs` |
| 3 — Razor, models, model binding | every `.cshtml`, `Student` model, `[BindProperty]` idea in the guide |
| 4 — SQL Server, EF Core, scaffolding | `Data/ApplicationDbContext.cs`, `Data/DbSeeder.cs` |
| 5 — multiple controllers/views, layout | `StudentsController`, `CoursesController`, `TeachersController`, `_Layout.cshtml` |
| 6 — validation, CRUD, LINQ, Code/Database First | `Models/Student.cs`, `StudentsController.Index`, section 6 above |

## 10. Likely viva questions

- *Why use `async`/`await`?* Frees the thread while SQL runs; better scalability.
- *What is `DbSet`?* The queryable representation of a table.
- *Difference between `FirstOrDefault` and `Find`?* `Find` checks the change tracker
  first; `FirstOrDefault` always queries.
- *Why `[ValidateAntiForgeryToken]`?* Blocks cross-site request forgery on POSTs.
- *Why `AsNoTracking()`?* Read-only queries skip change tracking — faster.
- *Where is the connection string?* `appsettings.json` → `ConnectionStrings:DefaultConnection`.
