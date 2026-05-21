import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Employee() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [formData, setFormData] = useState({
    employeeNumber: '',
    FirstName: '',
    LastName: '',
    Position: '',
    Address: '',
    Telephone: '',
    Gender: '',
    hiredDate: '',
    DepartmentCode: ''
  });

  useEffect(() => {
    fetchEmployees();
    fetchDepartments();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/employees');
      setEmployees(response.data);
    } catch (error) {
      console.error('Error fetching employees');
    }
  };

  const fetchDepartments = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/departments');
      setDepartments(response.data);
    } catch (error) {
      console.error('Error fetching departments');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/employees', formData);
      alert('Employee added successfully');
      setFormData({
        employeeNumber: '',
        FirstName: '',
        LastName: '',
        Position: '',
        Address: '',
        Telephone: '',
        Gender: '',
        hiredDate: '',
        DepartmentCode: ''
      });
      fetchEmployees();
    } catch (error) {
      alert('Error adding employee');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-blue-600">Employee Management</h2>
      
      <form onSubmit={handleSubmit} className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="employeeNumber"
            placeholder="Employee Number"
            value={formData.employeeNumber}
            onChange={handleChange}
            className="px-3 py-2 border rounded"
            required
          />
          <input
            name="FirstName"
            placeholder="First Name"
            value={formData.FirstName}
            onChange={handleChange}
            className="px-3 py-2 border rounded"
            required
          />
          <input
            name="LastName"
            placeholder="Last Name"
            value={formData.LastName}
            onChange={handleChange}
            className="px-3 py-2 border rounded"
            required
          />
          <input
            name="Position"
            placeholder="Position"
            value={formData.Position}
            onChange={handleChange}
            className="px-3 py-2 border rounded"
            required
          />
          <input
            name="Address"
            placeholder="Address"
            value={formData.Address}
            onChange={handleChange}
            className="px-3 py-2 border rounded"
          />
          <input
            name="Telephone"
            placeholder="Telephone"
            value={formData.Telephone}
            onChange={handleChange}
            className="px-3 py-2 border rounded"
          />
          <select
            name="Gender"
            value={formData.Gender}
            onChange={handleChange}
            className="px-3 py-2 border rounded"
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <input
            name="hiredDate"
            type="date"
            value={formData.hiredDate}
            onChange={handleChange}
            className="px-3 py-2 border rounded"
          />
          <select
            name="DepartmentCode"
            value={formData.DepartmentCode}
            onChange={handleChange}
            className="px-3 py-2 border rounded"
          >
            <option value="">Select Department</option>
            {departments.map((dept) => (
              <option key={dept.DepartmentCode} value={dept.DepartmentCode}>
                {dept.DepartmentName}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Add Employee
        </button>
      </form>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Emp No</th>
              <th className="border p-2">Name</th>
              <th className="border p-2">Position</th>
              <th className="border p-2">Department</th>
              <th className="border p-2">Telephone</th>
              <th className="border p-2">Hired Date</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.employeeNumber}>
                <td className="border p-2">{emp.employeeNumber}</td>
                <td className="border p-2">{emp.FirstName} {emp.LastName}</td>
                <td className="border p-2">{emp.Position}</td>
                <td className="border p-2">{emp.DepartmentName || 'N/A'}</td>
                <td className="border p-2">{emp.Telephone || 'N/A'}</td>
                <td className="border p-2">{emp.hiredDate || 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Employee;
