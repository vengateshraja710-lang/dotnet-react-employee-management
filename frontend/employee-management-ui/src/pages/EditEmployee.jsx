import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import employeeService from '../services/employeeService';

function EditEmployee() {
  const { id } = useParams();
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

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadEmployee();
  }, [id]);

  const loadEmployee = async () => {
    try {
      const response = await employeeService.getById(id);
      setEmployee(response.data);
    } catch (error) {
      setError('Unable to load employee details.');
    } finally {
      setLoading(false);
    }
  };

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
      await employeeService.update(id, {
        ...employee,
        salary: Number(employee.salary),
      });

      alert('Employee updated successfully!');
      navigate('/employees');
    } catch (error) {
      setError('Unable to update employee.');
    }
  };

  if (loading) return <p>Loading employee...</p>;

  return (
    <div className="employee-form-page">
      <h1>Edit Employee</h1>

      {error && <p>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          name="firstName"
          value={employee.firstName}
          onChange={handleChange}
          required
        />

        <input
          name="lastName"
          value={employee.lastName}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          value={employee.email}
          onChange={handleChange}
          required
        />

        <input
          name="department"
          value={employee.department}
          onChange={handleChange}
          required
        />

        <input
          name="salary"
          type="number"
          value={employee.salary}
          onChange={handleChange}
          required
        />

        <input
          name="dateOfJoining"
          type="date"
          value={employee.dateOfJoining?.substring(0, 10)}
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

        <button type="submit">Update Employee</button>
      </form>
    </div>
  );
}

export default EditEmployee;
