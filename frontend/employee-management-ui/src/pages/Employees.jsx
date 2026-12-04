
import { useState } from 'react';
import { Link } from 'react-router-dom';

const Employees = () => {
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');

  // Temporary sample data
  const [employees, setEmployees] = useState([
    {
      id: 1,
      firstName: 'John',
      lastName: 'David',
      email: 'john@example.com',
      department: 'IT',
      salary: 50000,
      isActive: true
    },
    {
      id: 2,
      firstName: 'Sarah',
      lastName: 'Wilson',
      email: 'sarah@example.com',
      department: 'HR',
      salary: 45000,
      isActive: true
    },
    {
      id: 3,
      firstName: 'Michael',
      lastName: 'Brown',
      email: 'michael@example.com',
      department: 'Finance',
      salary: 55000,
      isActive: false
    }
  ]);

  const filteredEmployees = employees.filter((employee) => {
    const fullName = `${employee.firstName} ${employee.lastName}`;

    const matchesSearch =
      fullName.toLowerCase().includes(search.toLowerCase()) ||
      employee.email.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      department === 'All' ||
      employee.department === department;

    return matchesSearch && matchesDepartment;
  });

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this employee?'
    );

    if (confirmed) {
      setEmployees((previous) =>
        previous.filter((employee) => employee.id !== id)
      );
    }
  };

  return (
    <div className="page-container">

      <header className="page-header">
        <div>
          <h1>Employees</h1>
          <p>Manage your employee information</p>
        </div>

        <Link to="/employees/add" className="primary-button">
          + Add Employee
        </Link>
      </header>

      <section className="filter-section">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={department}
          onChange={(event) => setDepartment(event.target.value)}
        >
          <option value="All">All Departments</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
          <option value="Sales">Sales</option>
        </select>
      </section>

      <section className="table-section">
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Salary</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>

                  <td>
                    {employee.firstName} {employee.lastName}
                  </td>

                  <td>{employee.email}</td>

                  <td>{employee.department}</td>

                  <td>₹{employee.salary.toLocaleString('en-IN')}</td>

                  <td>
                    <span className={
                      employee.isActive ? 'active-status' : 'inactive-status'
                    }>
                      {employee.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>

                  <td>
                    <Link
                      to={`/employees/edit/${employee.id}`}
                      className="edit-button"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDelete(employee.id)}
                      className="delete-button"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan="7">No employees found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
};

export default Employees;
