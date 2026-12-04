import { useEffect, useState } from 'react';
import employeeService from '../services/employeeService';

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const response = await employeeService.getAll();
      setEmployees(response.data);
    } catch (error) {
      setError('Unable to load employees. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const filteredEmployees = employees.filter((employee) => {
    const fullName =
      `${employee.firstName} ${employee.lastName}`.toLowerCase();

    const matchesSearch =
      fullName.includes(search.toLowerCase()) ||
      employee.email.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      department === 'All' ||
      employee.department === department;

    return matchesSearch && matchesDepartment;
  });

  if (loading) return <p>Loading employees...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div className="employees-page">
      <h1>Employees</h1>

      <input
        type="text"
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

      <div className="employee-list">
        {filteredEmployees.map((employee) => (
          <div key={employee.id} className="employee-card">
            <h3>
              {employee.firstName} {employee.lastName}
            </h3>
            <p>{employee.email}</p>
            <p>{employee.department}</p>
            <p>{employee.isActive ? 'Active' : 'Inactive'}</p>
          </div>
        ))}
      </div>

      {filteredEmployees.length === 0 && (
        <p>No employees found.</p>
      )}
    </div>
  );
}

export default Employees;
