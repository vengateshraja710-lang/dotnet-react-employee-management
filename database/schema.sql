
-- Employee Management System Database

CREATE DATABASE EmployeeManagementDB;

-- Connect to EmployeeManagementDB before running
-- the following table creation script.

CREATE TABLE Employees (
    Id SERIAL PRIMARY KEY,

    FirstName VARCHAR(100) NOT NULL,

    LastName VARCHAR(100) NOT NULL,

    Email VARCHAR(150) NOT NULL UNIQUE,

    Department VARCHAR(100),

    Salary NUMERIC(18, 2) NOT NULL DEFAULT 0,

    DateOfJoining DATE NOT NULL,

    IsActive BOOLEAN NOT NULL DEFAULT TRUE,

    CreatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    UpdatedAt TIMESTAMP
);

-- Index for employee department searches
CREATE INDEX IX_Employees_Department
ON Employees(Department);

-- Index for employee name searches
CREATE INDEX IX_Employees_Name
ON Employees(FirstName, LastName);
