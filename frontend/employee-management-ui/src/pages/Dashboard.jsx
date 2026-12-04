
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const stats = [
    { title: 'Total Employees', value: 120, icon: '👥' },
    { title: 'Active Employees', value: 105, icon: '✅' },
    { title: 'Inactive Employees', value: 15, icon: '⏸️' },
    { title: 'Departments', value: 8, icon: '🏢' }
  ];

  const departments = [
    { name: 'IT', count: 35 },
    { name: 'HR', count: 15 },
    { name: 'Finance', count: 20 },
    { name: 'Marketing', count: 25 },
    { name: 'Sales', count: 25 }
  ];

  return (
    <div className="dashboard-container">

      <aside className="sidebar">
        <h2>EMS</h2>

        <nav>
          <Link to="/">Dashboard</Link>
          <Link to="/employees">Employees</Link>
          <Link to="/employees/add">Add Employee</Link>
        </nav>
      </aside>

      <main className="dashboard-content">

        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome to Employee Management System</p>
          </div>

          <Link to="/employees/add" className="primary-button">
            + Add Employee
          </Link>
        </header>

        <section className="stats-grid">
          {stats.map((item) => (
            <div className="stat-card" key={item.title}>
              <span className="stat-icon">{item.icon}</span>
              <h3>{item.title}</h3>
              <h2>{item.value}</h2>
            </div>
          ))}
        </section>

        <section className="department-section">
          <h2>Department Overview</h2>

          {departments.map((department) => (
            <div
              className="department-row"
              key={department.name}
            >
              <span>{department.name}</span>
              <strong>{department.count} Employees</strong>
            </div>
          ))}
        </section>

        <footer>
          <p>Employee Management System | Version 1.0</p>
        </footer>

      </main>
    </div>
  );
};

export default Dashboard;
