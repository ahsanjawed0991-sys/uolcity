# Student Management System — ASP.NET Core MVC (.NET 10)

Practical project for the course **Web Applications Using ASP.NET Core**.

A small university portal with Students, Courses and Teachers, built with
ASP.NET Core MVC, Entity Framework Core and SQL Server.

---

## 1. What is inside

```
StudentManagementSystem/
├── StudentManagementSystem.sln        ← open this file in Visual Studio
├── README.md
├── Database/
│   └── UniversityDB_SQL_Demo.sql      ← SQL practice script (Session 4.3 / Database First)
├── StudentManagementSystem/           ← the main MVC project
│   ├── Controllers/                   Home, Welcome, Students, Courses, Teachers
│   ├── Models/                        Student, Course, Teacher, ErrorViewModel
│   ├── Data/                          ApplicationDbContext (EF Core) + DbInitializer (sample rows)
│   ├── Views/                         Razor views + shared layout
│   ├── wwwroot/                       CSS, JavaScript, Bootstrap, jQuery
│   ├── Program.cs                     services, middleware, routing
│   └── appsettings.json               connection string
└── RazorPagesDemo/                    ← Session 3 Razor Pages demonstration
```

---

## 2. What you need installed

| Software | Notes |
|---|---|
| Visual Studio 2022 (latest update) or Visual Studio 2026 | with the **ASP.NET and web development** workload |
| .NET 10 SDK | The project targets `net10.0`. |
| SQL Server (Developer or Standard) | The connection string uses Windows Authentication. |
| SQL Server Management Studio (SSMS) | Optional, but useful for looking at the database. |

To check the .NET version, open a terminal and run `dotnet --list-sdks`.

---

## 3. Run it in Visual Studio

### Step 1 — Open the solution

In Visual Studio, choose **Clone a repository** and paste the GitHub address of this
repository (or **Open a project or solution** if the code is already on your PC), then open:

```
StudentManagementSystem/StudentManagementSystem.sln
```

### Step 2 — Restore the packages

Visual Studio restores the Entity Framework Core packages automatically when the solution
opens. If it does not, right-click the solution in Solution Explorer and choose
**Restore NuGet Packages**.

### Step 3 — Set your SQL Server name

Open `StudentManagementSystem/appsettings.json`. Replace `Server=localhost` with the server
name you use in SSMS. It is shown in the **Server name** box when you connect.

| Your SQL Server | `Server=` value |
|---|---|
| Default instance on this PC | `localhost` (or `.` or `(local)`) |
| Named instance | `localhost\SQLEXPRESS` — replace with your instance name |
| Another PC on the network | `PC-NAME` or `PC-NAME\INSTANCE` |

The connection uses Windows Authentication (`Trusted_Connection=True`). To use a SQL login
instead, replace that part with `User Id=your_user;Password=your_password;`.

### Step 4 — Create the database (Code First migration)

1. In Visual Studio: **Tools → NuGet Package Manager → Package Manager Console**.
2. In the console, set **Default project** to `StudentManagementSystem`.
3. Run these two commands, one at a time:

   ```powershell
   Add-Migration InitialCreate
   Update-Database
   ```

`Update-Database` creates the `UniversityDB` database and its tables. The sample rows are
added the first time you run the application.

You only do this once. Later, after changing a model, run `Add-Migration SomeName` and
`Update-Database` again.

Prefer the command line? From the `StudentManagementSystem/StudentManagementSystem` folder:

```bash
dotnet tool install --global dotnet-ef
dotnet ef migrations add InitialCreate
dotnet ef database update
```

### Step 5 — Run

Right-click the `StudentManagementSystem` project and choose **Set as Startup Project**,
then press **F5**. The browser opens at <http://localhost:5100>. Click **Students**.

> While developing, the app also applies pending migrations when it starts and then adds
> the sample rows, so after `Add-Migration` you can skip `Update-Database` and just press F5.

---

## 4. If something goes wrong

| What you see | What to do |
|---|---|
| `A network-related or instance-specific error occurred while establishing a connection to SQL Server` | SQL Server is not running, or the `Server=` name is wrong. Start the service (SQL Server Configuration Manager) and copy the exact server name from SSMS. |
| `Login failed for user ...` | Windows Authentication cannot see your account. Use the SQL login form of the connection string, or add your Windows account as a login in SSMS. |
| `Invalid object name 'Students'` or `Cannot open database "UniversityDB"` | The database was not created yet. Run `Add-Migration InitialCreate` and `Update-Database`. |
| `The certificate chain was issued by an authority that is not trusted` | Keep `TrustServerCertificate=True` in the connection string. |
| `No DbContext was found` in the Package Manager Console | The **Default project** in the console is wrong. Choose `StudentManagementSystem`. |
| `The current .NET SDK does not support targeting .NET 10.0` | Install the .NET 10 SDK, or change `<TargetFramework>` in both `.csproj` files to the version you have and use matching EF Core package versions. |
| Browser warns about the HTTPS certificate | Choose the **http** profile in the toolbar, or run `dotnet dev-certs https --trust` in a terminal. |

---

## 5. Where each lecture session lives in the code

| Session | Topic | Where to look |
|---|---|---|
| 1 | MVC architecture | `Models/`, `Views/`, `Controllers/` — each folder has one job |
| 2 | Project structure, middleware, routing, DI | `Program.cs`, `Controllers/HomeController.cs`, `Controllers/WelcomeController.cs` |
| 3 | Razor Pages, Razor syntax, models, model binding | `RazorPagesDemo/Pages/Student.cshtml` and `Student.cshtml.cs`, `Models/Student.cs` |
| 4 | SQL Server, EF Core, DbContext, scaffolding | `Data/ApplicationDbContext.cs`, `Data/DbInitializer.cs`, `appsettings.json`, `Database/UniversityDB_SQL_Demo.sql` |
| 5 | Multiple controllers and views, action results, layout | `Controllers/StudentsController.cs`, `Views/Students/`, `Views/Shared/_Layout.cshtml` |
| 6 | Validation, CRUD, LINQ, Code First, Database First | Data annotations in `Models/`, the search query in `StudentsController.Index`, migrations |

---

## 6. The Razor Pages demo (Session 3)

Right-click `RazorPagesDemo`, choose **Set as Startup Project**, press F5, then open
<http://localhost:5200/Student>.

The page shows `@page`, a `PageModel` class, `[BindProperty]`, `OnGet()` and `OnPost()`.

---

## 7. Database First practice (Session 6)

1. Run `Database/UniversityDB_SQL_Demo.sql` in SSMS. It creates a separate database called
   `UniversityDB_SQL`, so it does not affect the application's database.
2. In a **new** project, run the scaffold command in the Package Manager Console (change
   the server name to match yours):

   ```powershell
   Scaffold-DbContext "Server=localhost;Database=UniversityDB_SQL;Trusted_Connection=True;TrustServerCertificate=True;" Microsoft.EntityFrameworkCore.SqlServer -OutputDir Models
   ```

3. EF Core generates a context class and entity classes from the existing database.

---

## 8. Classroom activities — try these yourself

- **Activity 1:** name the MVC component for each university-portal function.
- **Activity 2:** add an Employee Registration Razor Page (name, employee ID, department,
  salary) that shows a welcome message after submission.
- **Activity 3:** add a Departments controller and views, then add it to the navigation menu.
- **Practical Task 1:** extend `WelcomeController` with a third action that returns
  `Content(...)`, or return `Json(...)` from a new action.

---

## 9. Notes

- Nullable reference types are turned off (`<Nullable>disable</Nullable>`) so the code
  matches the lecture notes.
- The project uses **Code First**: the database is created from the C# models, not from SQL.
- Sample rows are inserted by `Data/DbInitializer.cs` when the app starts, and only into
  tables that are empty.
- Entity Framework Core packages are version **10.0.15**, which matches .NET 10.
- Bootstrap 5.3.3, jQuery 3.7.1, jQuery Validation 1.21.0 and jQuery Validation Unobtrusive
  4.0.0 are included in `wwwroot/lib`, so the site works without an internet connection.
