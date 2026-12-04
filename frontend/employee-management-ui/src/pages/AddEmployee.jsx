
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const AddEmployee = () => {
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: '',
    salary: '',
    dateOfJoining: ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setEmployee((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // API integration will be added later.
    console.log('Employee details:', employee);

    alert('Employee form prepared successfully!');

    navigate('/employees');
  };

  return (
    <div className="form-container">

      <div className="form-header">
        <h1>Add New Employee</h1>
        <p>Enter employee information below</p>
      </div>

      <form onSubmit={handleSubmit} className="employee-form">

        <div className="form-group">
          <label>First Name</label>
          <input
            type="text"
            name="firstName"
            value={employee.firstName}
            onChange={handleChange}
            placeholder="Enter first name"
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
            placeholder="Enter last name"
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
            placeholder="Enter email address"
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
            <option value="">Select Department</option>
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
            placeholder="Enter salary"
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

        <div className="form-actions">
          <button type="submit" className="primary-button">
            Save Employee
          </button>

          <Link to="/employees" className="cancel-button">
            Cancel
          </Link>
        </div>

      </form>
    </div>
  );
};

export default AddEmployee;
