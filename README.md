Employee Management System

A Full Stack Employee Management System built using React.js, ASP.NET Core Web API, Entity Framework Core, and PostgreSQL.

Technology Stack

Frontend

* React.js
* JavaScript
* HTML5
* CSS3
* Axios
* React Router
* Vite

Backend

* C#
* ASP.NET Core Web API
* Entity Framework Core
* REST API
* Swagger / OpenAPI

Database

* PostgreSQL

Features

* Employee Dashboard
* View all employees
* Add new employees
* Edit employee details
* Delete employees
* Search employees
* Filter employees by department
* Employee status management
* Form validation
* Duplicate email validation
* REST API integration
* Responsive frontend styling

Project Architecture

React Frontend
      |
      | Axios HTTP Requests
      |
ASP.NET Core Web API
      |
      | Entity Framework Core
      |
PostgreSQL Database

Project Structure

dotnet-react-employee-management/
│
├── backend/
│   └── EmployeeManagement.API/
│       ├── Controllers/
│       ├── Data/
│       ├── DTOs/
│       ├── Models/
│       ├── Program.cs
│       └── appsettings.json
│
├── frontend/
│   └── employee-management-ui/
│       ├── src/
│       │   ├── pages/
│       │   ├── services/
│       │   ├── styles/
│       │   ├── App.jsx
│       │   └── main.jsx
│       ├── index.html
│       ├── package.json
│       └── vite.config.js
│
├── database/
│   └── schema.sql
│
└── README.md

API Endpoints

Method	Endpoint	Description
GET	/api/employees	Get all employees
GET	/api/employees/{id}	Get employee by ID
POST	/api/employees	Create employee
PUT	/api/employees/{id}	Update employee
DELETE	/api/employees/{id}	Delete employee

Future Enhancements

* Authentication and authorization
* Role-based access control
* Pagination and sorting
* Advanced employee reporting
* Docker containerization
* Azure deployment
* CI/CD automation

Project Status

Source code and initial documentation added to GitHub.

Build, execution, integration testing, and deployment are pending until a development laptop is available.

Author

.NET Backend Developer | Full Stack Developer in Progress

Technologies: C#, ASP.NET Core, React.js, PostgreSQL, SQL
