import { useEffect, useState } from 'react';
import employeeService from '../services/employeeService';

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    employeeService.getAll()
      .then((response) => setEmployees(response.data))
      .catch(() => setError('Unable to load dashboard data.'));
  }, []);

  const activeEmployees = employees.filter(
    (employee) => employee.isActive
  ).length;

  const departments = new Set(
    employees.map((employee) => employee.department)
  ).size;

  return (
    <div className="dashboard">
      <h1>Employee Management Dashboard</h1>

      {error && <p>{error}</p>}

      <div className="dashboard-cards">
        <div className="stat-card">
          <h3>Total Employees</h3>
          <p>{employees.length}</p>
        </div>

        <div className="stat-card">
          <h3>Active Employees</h3>
          <p>{activeEmployees}</p>
        </div>

        <div className="stat-card">
          <h3>Departments</h3>
          <p>{departments}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
