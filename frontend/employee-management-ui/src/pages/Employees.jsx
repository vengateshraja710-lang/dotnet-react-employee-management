import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import employeeService from '../services/employeeService';

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadEmployees = async () => {
    try {
      const response = await employeeService.getAll();
      setEmployees(response.data);
      setError('');
    } catch {
      setError('Unable to load employees.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) {
      return;
    }

    try {
      await employeeService.delete(id);
      setEmployees((previous) =>
        previous.filter((employee) => employee.id !== id)
      );
    } catch {
      setError('Unable to delete employee.');
    }
  };

  const filteredEmployees = employees.filter((employee) => {
    const name =
      `${employee.firstName} ${employee.lastName}`.toLowerCase();

    return (
      (name.includes(search.toLowerCase()) ||
        employee.email.toLowerCase().includes(search.toLowerCase())) &&
      (department === 'All' || employee.department === department)
    );
  });

  if (loading) return <p>Loading employees...</p>;

  return (
    <div className="employees-page">
      <h1>Employees</h1>

      {error && <p>{error}</p>}

      <Link to="/employees/add">Add Employee</Link>

      <input
        placeholder="Search employees..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      >
        <option value="All">All Departments</option>
        <option value="IT">IT</option>
        <option value="HR">HR</option>
        <option value="Finance">Finance</option>
        <option value="Sales">Sales</option>
      </select>

      {filteredEmployees.map((employee) => (
        <div key={employee.id} className="employee-card">
          <h3>{employee.firstName} {employee.lastName}</h3>
          <p>{employee.email}</p>
          <p>{employee.department}</p>
          <p>{employee.isActive ? 'Active' : 'Inactive'}</p>

          <Link to={`/employees/edit/${employee.id}`}>Edit</Link>

          <button onClick={() => handleDelete(employee.id)}>
            Delete
          </button>
        </div>
      ))}

      {filteredEmployees.length === 0 && <p>No employees found.</p>}
    </div>
  );
}

export default Employees;
