import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import employeeService from '../services/employeeService';

function AddEmployee() {
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: '',
    salary: '',
    dateOfJoining: '',
    isActive: true,
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setEmployee({
      ...employee,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await employeeService.create({
        ...employee,
        salary: Number(employee.salary),
      });

      alert('Employee added successfully!');
      navigate('/employees');
    } catch (error) {
      setError('Unable to add employee. Please try again.');
    }
  };

  return (
    <div className="employee-form-page">
      <h1>Add Employee</h1>

      {error && <p>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          name="firstName"
          placeholder="First Name"
          value={employee.firstName}
          onChange={handleChange}
          required
        />

        <input
          name="lastName"
          placeholder="Last Name"
          value={employee.lastName}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={employee.email}
          onChange={handleChange}
          required
        />

        <input
          name="department"
          placeholder="Department"
          value={employee.department}
          onChange={handleChange}
          required
        />

        <input
          name="salary"
          type="number"
          placeholder="Salary"
          value={employee.salary}
          onChange={handleChange}
          required
        />

        <input
          name="dateOfJoining"
          type="date"
          value={employee.dateOfJoining}
          onChange={handleChange}
          required
        />

        <label>
          <input
            name="isActive"
            type="checkbox"
            checked={employee.isActive}
            onChange={handleChange}
          />
          Active Employee
        </label>

        <button type="submit">Save Employee</button>
      </form>
    </div>
  );
}

export default AddEmployee;
