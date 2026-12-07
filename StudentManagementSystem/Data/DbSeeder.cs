using Microsoft.EntityFrameworkCore;
using StudentManagementSystem.Models;

namespace StudentManagementSystem.Data;

/// <summary>
/// Seeds realistic sample data the first time the application runs,
/// so the site is never empty during a classroom demo.
/// </summary>
public static class DbSeeder
{
    public static readonly string[] Departments =
    {
        "Computer Science",
        "Software Engineering",
        "Information Technology",
        "Mathematics"
    };

    public static async Task SeedAsync(ApplicationDbContext context)
    {
        if (await context.Students.AnyAsync())
        {
            return;
        }

        var teachers = new List<Teacher>
        {
            new() { FullName = "Dr. Ayesha Khan",   Designation = "Associate Professor", Email = "ayesha.khan@uol.edu.pk",   Department = "Computer Science",      OfficeRoom = "CS-204" },
            new() { FullName = "Mr. Bilal Ahmed",   Designation = "Lecturer",            Email = "bilal.ahmed@uol.edu.pk",   Department = "Software Engineering",  OfficeRoom = "SE-112" },
            new() { FullName = "Ms. Sana Fatima",   Designation = "Lecturer",            Email = "sana.fatima@uol.edu.pk",   Department = "Information Technology", OfficeRoom = "IT-107" },
            new() { FullName = "Dr. Usman Tariq",   Designation = "Professor",           Email = "usman.tariq@uol.edu.pk",   Department = "Mathematics",           OfficeRoom = "MA-301" }
        };

        var courses = new List<Course>
        {
            new() { Code = "CS-101", Title = "Introduction to Web Applications", CreditHours = 3, Semester = 1, Department = "Computer Science",     Teacher = teachers[0] },
            new() { Code = "CS-201", Title = "Object Oriented Programming",      CreditHours = 4, Semester = 3, Department = "Computer Science",     Teacher = teachers[0] },
            new() { Code = "CS-301", Title = "Database Systems",                 CreditHours = 3, Semester = 4, Department = "Computer Science",     Teacher = teachers[3] },
            new() { Code = "SE-401", Title = "Software Engineering Practices",   CreditHours = 3, Semester = 5, Department = "Software Engineering", Teacher = teachers[1] },
            new() { Code = "IT-210", Title = "Networking Fundamentals",          CreditHours = 3, Semester = 3, Department = "Information Technology", Teacher = teachers[2] },
            new() { Code = "MT-150", Title = "Discrete Mathematics",             CreditHours = 3, Semester = 1, Department = "Mathematics",          Teacher = teachers[3] }
        };

        var students = new List<Student>
        {
            new() { Name = "Ali Hassan",        RegistrationNo = "BSCS-001", Email = "ali.hassan@student.uol.edu.pk",  Phone = "0300-1234567", Department = "Computer Science",     Semester = 4, AdmissionDate = new DateTime(2023, 9, 4),  GPA = 3.62m },
            new() { Name = "Sara Malik",        RegistrationNo = "BSCS-002", Email = "sara.malik@student.uol.edu.pk",  Phone = "0301-2233445", Department = "Computer Science",     Semester = 6, AdmissionDate = new DateTime(2022, 9, 5),  GPA = 3.88m },
            new() { Name = "Ahmed Raza",        RegistrationNo = "BSCS-003", Email = "ahmed.raza@student.uol.edu.pk",  Phone = "0321-3344556", Department = "Computer Science",     Semester = 2, AdmissionDate = new DateTime(2024, 9, 2),  GPA = 2.94m },
            new() { Name = "Fatima Noor",       RegistrationNo = "BSSE-014", Email = "fatima.noor@student.uol.edu.pk", Phone = "0333-4455667", Department = "Software Engineering", Semester = 5, AdmissionDate = new DateTime(2023, 2, 13), GPA = 3.41m },
            new() { Name = "Hamza Sheikh",      RegistrationNo = "BSSE-018", Email = "hamza.sheikh@student.uol.edu.pk", Phone = "0345-5566778", Department = "Software Engineering", Semester = 3, AdmissionDate = new DateTime(2024, 2, 12), GPA = 2.71m },
            new() { Name = "Ayesha Siddiqui",   RegistrationNo = "BSIT-007", Email = "ayesha.s@student.uol.edu.pk",    Phone = "0302-6677889", Department = "Information Technology", Semester = 3, AdmissionDate = new DateTime(2024, 2, 12), GPA = 3.15m },
            new() { Name = "Bilal Yousaf",      RegistrationNo = "BSIT-009", Email = "bilal.y@student.uol.edu.pk",     Phone = "0311-7788990", Department = "Information Technology", Semester = 1, AdmissionDate = new DateTime(2025, 9, 1),  GPA = 3.05m },
            new() { Name = "Zainab Iqbal",      RegistrationNo = "BSMT-004", Email = "zainab.iqbal@student.uol.edu.pk", Phone = "0322-8899001", Department = "Mathematics",          Semester = 2, AdmissionDate = new DateTime(2025, 2, 10), GPA = 3.75m },
            new() { Name = "Usman Ghani",       RegistrationNo = "BSCS-021", Email = "usman.ghani@student.uol.edu.pk", Phone = "0303-9900112", Department = "Computer Science",     Semester = 7, AdmissionDate = new DateTime(2021, 9, 6),  GPA = 2.35m, IsActive = false },
            new() { Name = "Maria Tariq",       RegistrationNo = "BSSE-022", Email = "maria.tariq@student.uol.edu.pk", Phone = "0344-1011121", Department = "Software Engineering", Semester = 2, AdmissionDate = new DateTime(2025, 2, 10), GPA = 3.55m },
            new() { Name = "Kashif Mahmood",    RegistrationNo = "BSIT-030", Email = "kashif.m@student.uol.edu.pk",    Phone = "0334-1213141", Department = "Information Technology", Semester = 6, AdmissionDate = new DateTime(2022, 9, 5), GPA = 3.02m },
            new() { Name = "Hira Aslam",        RegistrationNo = "BSMT-011", Email = "hira.aslam@student.uol.edu.pk",  Phone = "0312-1516171", Department = "Mathematics",          Semester = 4, AdmissionDate = new DateTime(2023, 2, 13), GPA = 3.93m }
        };

        // A few enrollments so the dashboard and course pages have content.
        var enrollments = new List<Enrollment>
        {
            new() { Student = students[0], Course = courses[0], Grade = "A",  EnrolledOn = new DateTime(2025, 9, 10) },
            new() { Student = students[0], Course = courses[2], Grade = "B+", EnrolledOn = new DateTime(2025, 9, 10) },
            new() { Student = students[1], Course = courses[0], Grade = "A-", EnrolledOn = new DateTime(2025, 9, 10) },
            new() { Student = students[1], Course = courses[3], Grade = "A",  EnrolledOn = new DateTime(2025, 9, 11) },
            new() { Student = students[2], Course = courses[0], Grade = "B",  EnrolledOn = new DateTime(2025, 9, 12) },
            new() { Student = students[3], Course = courses[3], Grade = "B+", EnrolledOn = new DateTime(2025, 9, 12) },
            new() { Student = students[4], Course = courses[1], Grade = "C+", EnrolledOn = new DateTime(2025, 9, 14) },
            new() { Student = students[5], Course = courses[4], Grade = "B",  EnrolledOn = new DateTime(2025, 9, 14) },
            new() { Student = students[6], Course = courses[5], Grade = "B+", EnrolledOn = new DateTime(2025, 9, 15) },
            new() { Student = students[7], Course = courses[5], Grade = "A",  EnrolledOn = new DateTime(2025, 9, 15) },
            new() { Student = students[9], Course = courses[1], Grade = "A-", EnrolledOn = new DateTime(2025, 9, 16) },
            new() { Student = students[11], Course = courses[2], Grade = "A",  EnrolledOn = new DateTime(2025, 9, 16) }
        };

        context.Teachers.AddRange(teachers);
        context.Courses.AddRange(courses);
        context.Students.AddRange(students);
        context.Enrollments.AddRange(enrollments);

        await context.SaveChangesAsync();
    }
}
