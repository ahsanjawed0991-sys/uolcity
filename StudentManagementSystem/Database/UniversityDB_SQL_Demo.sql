-- =====================================================================
--  Web Applications Using ASP.NET Core
--  Session 4.3 (creating a database with SQL) and Session 6 (Database First)
--
--  This script creates a small database by hand so you can practise SQL.
--
--  IMPORTANT: the MVC application uses its own database called
--  "UniversityDB", which Entity Framework Core creates from the C# models
--  (Code First). This script deliberately uses a different name,
--  "UniversityDB_SQL", so the two do not clash.
--
--  Run it in SQL Server Management Studio (SSMS): open the file, then
--  press Execute (F5).
-- =====================================================================

CREATE DATABASE UniversityDB_SQL;
GO

USE UniversityDB_SQL;
GO

-- PRIMARY KEY uniquely identifies a record.
-- IDENTITY(1,1) generates IDs automatically (1, 2, 3, ...).
-- NOT NULL requires a value.
-- VARCHAR stores variable-length text.
CREATE TABLE Students
(
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name VARCHAR(100) NOT NULL,
    Email VARCHAR(100),
    RegistrationNo VARCHAR(50),
    Department VARCHAR(100),
    Semester INT
);
GO

INSERT INTO Students
(Name, Email, RegistrationNo, Department, Semester)
VALUES
('Ali', 'ali@gmail.com', 'BSCS-001', 'Computer Science', 4);
GO

INSERT INTO Students
(Name, Email, RegistrationNo, Department, Semester)
VALUES
('Sara', 'sara@gmail.com', 'BSCS-002', 'Computer Science', 6);
GO

INSERT INTO Students
(Name, Email, RegistrationNo, Department, Semester)
VALUES
('Ahmed', 'ahmed@gmail.com', 'BSCS-003', 'Software Engineering', 2);
GO

SELECT * FROM Students;
GO
