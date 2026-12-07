# University Portal — Student Management System

A complete, database-driven web application for a university registrar's office, built with
**ASP.NET Core MVC**, **Entity Framework Core**, **SQL Server** and **Bootstrap 5**.

It covers every session of the *Web Applications Using ASP.NET Core* course outline:
models, views, controllers, Razor, routing, middleware, dependency injection, EF Core,
scaffolded CRUD, multiple controllers, layouts and client/server validation.

---

## 1. Quick start (Visual Studio)

1. Install **Visual Studio 2022** (17.8 or newer) with the **ASP.NET and web development**
   workload, and the **.NET 8 SDK**.
2. Install **SQL Server Express LocalDB** (installed with Visual Studio) or any SQL Server
   instance.
3. Open `StudentManagementSystem.sln`.
4. Press **F5**. NuGet packages restore automatically and the browser opens on the portal.

The database `UniversityDB` is created **automatically on first run** (Code First:
`EnsureCreated()` + `DbSeeder`), so there is no SQL script to run before the demo.

> Demo administrator: **admin@uol.edu.pk** / **Admin@123**

### Using another SQL Server instance

Edit `StudentManagementSystem/appsettings.json`:

```json
"ConnectionStrings": {
  "DefaultConnection": "Server=.;Database=UniversityDB;Trusted_Connection=True;TrustServerCertificate=True;"
}
```

For a named instance use `Server=.\SQLEXPRESS;`. For SQL authentication add
`User Id=sa;Password=YourPassword;`.

### No SQL Server available? (quick fallback)

The project ships with the SQLite provider so it can also run on a machine without SQL
Server — for example a Linux lab:

```json
"DatabaseProvider": "Sqlite",
```

Leave the connection strings unchanged; `SqliteConnection` is used automatically.

### Preview the design without Visual Studio

The `tools/preview` folder contains a small dependency-free renderer that turns the real
`.cshtml` views into static HTML using the project's own CSS, JS and sample data:

```bash
node tools/preview/preview.js     # writes preview/index.html + preview/html/*.html
node tools/preview/server.js      # optional static server on http://localhost:3000
```

This is a design preview only (forms do not post). The real application runs from
`StudentManagementSystem.sln` in Visual Studio.

---

## 2. What is included

| Area | Details |
| --- | --- |
| **Home** | Live statistics from the database, module cards, recently admitted students, department mix |
| **Students** | Full CRUD, search by name/registration/email, department + semester filters, 5 sort orders, paging, unique registration/email checks |
| **Student profile** | Personal and academic details, GPA progress bar, letter grade, enrolled course list |
| **Courses** | Catalogue cards, search and department filter, create/edit with teacher assignment, details page with class list, enrol/unenrol students |
| **Faculty** | Directory, profiles with assigned courses and student counts, create/edit/delete, contact page |
| **Dashboard** | Administrator-only analytics: totals, average GPA, department performance, most subscribed courses |
| **Auth** | Cookie authentication, protected dashboard, anti-forgery on every POST |
| **Validation** | Data annotations + jQuery unobtrusive client validation + server-side checks |
| **UX** | Custom design system on Bootstrap 5, sticky navigation, empty states, toasts, 404/403/500 pages, accessible focus rings, reduced-motion support |

Everything is local: no CDN, no internet needed in the lab (Bootstrap, Bootstrap Icons,
jQuery and Inter are bundled in `wwwroot/lib`).

---

## 3. Project structure

```
StudentManagementSystem/
├── Controllers/
│   ├── HomeController.cs          Home, About, Privacy, NotFound, AccessDenied, Error
│   ├── StudentsController.cs      CRUD + search/filter/sort/paging
│   ├── CoursesController.cs       CRUD + enrol / unenrol
│   ├── TeachersController.cs      CRUD + contact
│   ├── DashboardController.cs     [Authorize] analytics
│   └── AccountController.cs       Cookie sign-in / sign-out
├── Models/
│   ├── Student.cs                 data annotations + Grade helper
│   ├── Teacher.cs
│   ├── Course.cs
│   ├── Enrollment.cs              join entity (student ↔ course)
│   ├── ViewModels.cs              list/dashboard/login view models
│   └── ErrorViewModel.cs
├── Data/
│   ├── ApplicationDbContext.cs    DbSets + Fluent API configuration
│   └── DbSeeder.cs                sample students, courses, faculty, enrolments
├── Services/
│   └── StudentService.cs          IStudentService (DI example + LINQ aggregations)
├── Views/
│   ├── Home/  Students/  Courses/  Teachers/  Dashboard/  Account/
│   └── Shared/_Layout.cshtml, Error.cshtml, AccessDenied.cshtml, partials
├── wwwroot/
│   ├── css/site.css               the whole design system
│   ├── js/site.js
│   └── lib/                       Bootstrap, Bootstrap Icons, jQuery, validation, fonts
├── docs/STUDY-GUIDE.md            viva prep, session-by-session code map
├── appsettings.json               connection strings
├── Program.cs                     services + middleware + DB bootstrap
└── StudentManagementSystem.csproj
```

---

## 4. Database design

```
Teacher 1 ──── * Course 1 ──── * Enrollment * ──── 1 Student
```

| Table | Key columns |
| --- | --- |
| `Students` | Id, Name, RegistrationNo (unique), Email (unique), Phone, Department, Semester, AdmissionDate, GPA (3,2), IsActive |
| `Teachers` | Id, FullName, Designation, Email, Department, OfficeRoom |
| `Courses` | Id, Code (unique), Title, CreditHours, Semester, Department, TeacherId (null = unassigned) |
| `Enrollments` | Id, StudentId, CourseId, Grade, EnrolledOn — unique (StudentId, CourseId) |

Relationships: a teacher teaches many courses; a course has many enrolments; deleting a
student or course cascades its enrolments; deleting a teacher sets `TeacherId` to null.

### Code First vs Database First

* **Code First (used here)** — entity classes define the schema. On first run
  `EnsureCreated()` builds the database and `DbSeeder` inserts sample rows.
  To switch to migrations: `Add-Migration InitialCreate` → `Update-Database`, then replace
  `EnsureCreatedAsync()` with `MigrateAsync()` in `Program.cs`.
* **Database First** — `Scaffold-DbContext` reverse engineers an existing database into
  entity classes. Exact command in `docs/STUDY-GUIDE.md` §6.

---

## 5. Validation rules

| Field | Rule |
| --- | --- |
| Name | required, 3–100 characters |
| RegistrationNo | required, format `BSCS-001`, must be unique |
| Email | required, valid email, must be unique |
| Phone | optional, phone format |
| Department | required (select list) |
| Semester | 1–8 |
| GPA | 0.00 – 4.00 |
| Course Code | required, format `CS-101`, must be unique |
| Credit Hours | 1–6 |

Client side is handled by `jquery.validate.unobtrusive`; the server re-checks everything
through `ModelState` plus uniqueness queries.

---

## 6. Session-by-session mapping

| Session | Demonstrated by |
| --- | --- |
| 1 · Web apps, HTTP, MVC | Route `/Students/Details/3` → controller → model → view |
| 2 · Middleware, routing, DI | `Program.cs`, `IStudentService` injection |
| 3 · Razor, models, binding | All views, tag helpers, `_FormFields` partial, model binding on POST |
| 4 · SQL Server, EF Core, scaffolding | `ApplicationDbContext`, `DbSeeder`, scaffold-style CRUD views |
| 5 · Multiple controllers, layout | Students / Courses / Teachers + `_Layout.cshtml` |
| 6 · Validation, CRUD, LINQ | `Student` annotations, `StudentsController.Index` LINQ pipeline |

Full walkthrough with viva questions: **[docs/STUDY-GUIDE.md](StudentManagementSystem/docs/STUDY-GUIDE.md)**

---

## 7. Troubleshooting

| Symptom | Fix |
| --- | --- |
| *Cannot open database* on start | LocalDB not installed → switch `DatabaseProvider` to `Sqlite`, or point the connection string at your instance |
| Login page loops | Cookies blocked in the browser; use a normal window |
| Stale schema after model changes | Delete `UniversityDB` in SSMS (or the `UniversityDB.db` file) and run again, or use migrations |
| Port already in use | Change `applicationUrl` in `Properties/launchSettings.json` |

---

## 8. Notes

* The contact form on `/Teachers/Contact` is a UI demonstration only — it is not wired to
  an email service.
* Built and verified for **.NET 8 (LTS)**. To target a newer .NET, change
  `<TargetFramework>` and update the EF Core package versions to the matching major version.
* The older WinForms sample (`UOLCity/`) is kept untouched; the new web project lives in
  `StudentManagementSystem/`.
