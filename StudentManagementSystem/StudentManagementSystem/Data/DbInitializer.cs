using StudentManagementSystem.Models;

namespace StudentManagementSystem.Data
{
    // Adds a few sample rows so the application has something to show.
    // It runs when the application starts, and only fills a table that is empty.
    // The Ids are not set here: SQL Server generates them (IDENTITY).
    public static class DbInitializer
    {
        public static void Seed(ApplicationDbContext context)
        {
            if (!context.Students.Any())
            {
                var students = new Student[]
                {
                    new Student
                    {
                        Name = "Ali",
                        RegistrationNo = "BSCS-001",
                        Email = "ali@gmail.com",
                        Department = "Computer Science",
                        Semester = 4
                    },
                    new Student
                    {
                        Name = "Sara",
                        RegistrationNo = "BSCS-002",
                        Email = "sara@gmail.com",
                        Department = "Computer Science",
                        Semester = 6
                    },
                    new Student
                    {
                        Name = "Ahmed",
                        RegistrationNo = "BSCS-003",
                        Email = "ahmed@gmail.com",
                        Department = "Software Engineering",
                        Semester = 2
                    }
                };

                context.Students.AddRange(students);
            }

            if (!context.Courses.Any())
            {
                var courses = new Course[]
                {
                    new Course
                    {
                        Code = "CS-101",
                        Title = "Programming Fundamentals",
                        Department = "Computer Science",
                        CreditHours = 3
                    },
                    new Course
                    {
                        Code = "CS-204",
                        Title = "Database Systems",
                        Department = "Computer Science",
                        CreditHours = 4
                    },
                    new Course
                    {
                        Code = "SE-301",
                        Title = "Software Engineering",
                        Department = "Software Engineering",
                        CreditHours = 3
                    }
                };

                context.Courses.AddRange(courses);
            }

            if (!context.Teachers.Any())
            {
                var teachers = new Teacher[]
                {
                    new Teacher
                    {
                        Name = "Dr. Kamran",
                        Email = "kamran@university.edu",
                        Department = "Computer Science",
                        Designation = "Associate Professor"
                    },
                    new Teacher
                    {
                        Name = "Ms. Ayesha",
                        Email = "ayesha@university.edu",
                        Department = "Software Engineering",
                        Designation = "Assistant Professor"
                    },
                    new Teacher
                    {
                        Name = "Mr. Bilal",
                        Email = "bilal@university.edu",
                        Department = "Computer Science",
                        Designation = "Lecturer"
                    }
                };

                context.Teachers.AddRange(teachers);
            }

            context.SaveChanges();
        }
    }
}
