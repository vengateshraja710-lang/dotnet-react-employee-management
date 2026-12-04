
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Temporary sample employee data.
  const [employee, setEmployee] = useState({
    firstName: 'John',
    lastName: 'David',
    email: 'john@example.com',
    department: 'IT',
    salary: '50000',
    dateOfJoining: '2024-01-15',
    isActive: true
  });

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setEmployee((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // API integration will be added later.
    console.log('Updated employee ID:', id);
    console.log('Updated employee details:', employee);

    alert('Employee update form prepared successfully!');

    navigate('/employees');
  };

  return (
    <div className="form-container">

      <div className="form-header">
        <h1>Edit Employee</h1>
        <p>Update employee information (ID: {id})</p>
      </div>

      <form onSubmit={handleSubmit} className="employee-form">

        <div className="form-group">
          <label>First Name</label>
          <input
            type="text"
            name="firstName"
            value={employee.firstName}
            onChange={handleChange}
            required
            maxLength={100}
          />
        </div>

        <div className="form-group">
          <label>Last Name</label>
          <input
            type="text"
            name="lastName"
            value={employee.lastName}
            onChange={handleChange}
            required
            maxLength={100}
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={employee.email}
            onChange={handleChange}
            required
            maxLength={150}
          />
        </div>

        <div className="form-group">
          <label>Department</label>
          <select
            name="department"
            value={employee.department}
            onChange={handleChange}
            required
          >
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
            <option value="Marketing">Marketing</option>
            <option value="Sales">Sales</option>
          </select>
        </div>

        <div className="form-group">
          <label>Salary</label>
          <input
            type="number"
            name="salary"
            value={employee.salary}
            onChange={handleChange}
            min="0"
            step="0.01"
            required
          />
        </div>

        <div className="form-group">
          <label>Date of Joining</label>
          <input
            type="date"
            name="dateOfJoining"
            value={employee.dateOfJoining}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>
            <input
              type="checkbox"
              name="isActive"
              checked={employee.isActive}
              onChange={handleChange}
            />
            {' '}Active Employee
          </label>
        </div>

        <div className="form-actions">
          <button type="submit" className="primary-button">
            Update Employee
          </button>

          <Link to="/employees" className="cancel-button">
            Cancel
          </Link>
        </div>

      </form>
    </div>
  );
};

export default EditEmployee;
