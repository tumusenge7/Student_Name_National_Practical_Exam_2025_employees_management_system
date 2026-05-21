import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Department() {
  const [departments, setDepartments] = useState([]);
  const [formData, setFormData] = useState({
    DepartmentCode: '',
    DepartmentName: '',
    GrossSalary: ''
  });

  useEffect(() => {
    fetchDepartments();
  }, []);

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
      await axios.post('http://localhost:5000/api/departments', formData);
      alert('Department added successfully');
      setFormData({
        DepartmentCode: '',
        DepartmentName: '',
        GrossSalary: ''
      });
      fetchDepartments();
    } catch (error) {
      alert('Error adding department');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-blue-600">Department Management</h2>
      
      <form onSubmit={handleSubmit} className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            name="DepartmentCode"
            placeholder="Department Code"
            value={formData.DepartmentCode}
            onChange={handleChange}
            className="px-3 py-2 border rounded"
            required
          />
          <input
            name="DepartmentName"
            placeholder="Department Name"
            value={formData.DepartmentName}
            onChange={handleChange}
            className="px-3 py-2 border rounded"
            required
          />
          <input
            name="GrossSalary"
            type="number"
            placeholder="Gross Salary (RWF)"
            value={formData.GrossSalary}
            onChange={handleChange}
            className="px-3 py-2 border rounded"
            required
          />
        </div>
        <button
          type="submit"
          className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Add Department
        </button>
      </form>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Code</th>
              <th className="border p-2">Department Name</th>
              <th className="border p-2">Gross Salary (RWF)</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dept) => (
              <tr key={dept.DepartmentCode}>
                <td className="border p-2">{dept.DepartmentCode}</td>
                <td className="border p-2">{dept.DepartmentName}</td>
                <td className="border p-2">{parseInt(dept.GrossSalary).toLocaleString()} RWF</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Department;
