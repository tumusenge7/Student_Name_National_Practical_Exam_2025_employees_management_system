import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Salary() {
  const [salaries, setSalaries] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({
    employeeNumber: '',
    GrossSalary: '',
    TotalDeduction: '',
    NetSalary: '',
    month: ''
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchSalaries();
    fetchEmployees();
  }, []);

  const fetchSalaries = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/salaries');
      setSalaries(response.data);
    } catch (error) {
      console.error('Error fetching salaries');
    }
  };

  const fetchEmployees = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/employees');
      setEmployees(response.data);
    } catch (error) {
      console.error('Error fetching employees');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/salaries/${editingId}`, formData);
        alert('Salary updated successfully');
        setEditingId(null);
      } else {
        await axios.post('http://localhost:5000/api/salaries', formData);
        alert('Salary added successfully');
      }
      setFormData({
        employeeNumber: '',
        GrossSalary: '',
        TotalDeduction: '',
        NetSalary: '',
        month: ''
      });
      fetchSalaries();
    } catch (error) {
      alert('Error saving salary');
    }
  };

  const handleEdit = (salary) => {
    setFormData({
      employeeNumber: salary.employeeNumber,
      GrossSalary: salary.GrossSalary,
      TotalDeduction: salary.TotalDeduction,
      NetSalary: salary.NetSalary,
      month: salary.month
    });
    setEditingId(salary.SalaryId);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this salary record?')) {
      try {
        await axios.delete(`http://localhost:5000/api/salaries/${id}`);
        alert('Salary deleted successfully');
        fetchSalaries();
      } catch (error) {
        alert('Error deleting salary');
      }
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const calculateNetSalary = () => {
    const gross = parseFloat(formData.GrossSalary) || 0;
    const deduction = parseFloat(formData.TotalDeduction) || 0;
    setFormData({ ...formData, NetSalary: gross - deduction });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-blue-600">Salary Management</h2>
      
      <form onSubmit={handleSubmit} className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <select
            name="employeeNumber"
            value={formData.employeeNumber}
            onChange={handleChange}
            className="px-3 py-2 border rounded"
            required
          >
            <option value="">Select Employee</option>
            {employees.map((emp) => (
              <option key={emp.employeeNumber} value={emp.employeeNumber}>
                {emp.FirstName} {emp.LastName} - {emp.employeeNumber}
              </option>
            ))}
          </select>
          <input
            name="GrossSalary"
            type="number"
            placeholder="Gross Salary (RWF)"
            value={formData.GrossSalary}
            onChange={handleChange}
            onBlur={calculateNetSalary}
            className="px-3 py-2 border rounded"
            required
          />
          <input
            name="TotalDeduction"
            type="number"
            placeholder="Total Deduction (RWF)"
            value={formData.TotalDeduction}
            onChange={handleChange}
            onBlur={calculateNetSalary}
            className="px-3 py-2 border rounded"
            required
          />
          <input
            name="NetSalary"
            type="number"
            placeholder="Net Salary (RWF)"
            value={formData.NetSalary}
            onChange={handleChange}
            className="px-3 py-2 border rounded bg-gray-100"
            readOnly
          />
          <input
            name="month"
            type="month"
            value={formData.month}
            onChange={handleChange}
            className="px-3 py-2 border rounded"
            required
          />
        </div>
        <button
          type="submit"
          className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          {editingId ? 'Update Salary' : 'Add Salary'}
        </button>
        {editingId && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setFormData({
                employeeNumber: '',
                GrossSalary: '',
                TotalDeduction: '',
                NetSalary: '',
                month: ''
              });
            }}
            className="mt-4 ml-2 bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600"
          >
            Cancel
          </button>
        )}
      </form>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Employee</th>
              <th className="border p-2">Position</th>
              <th className="border p-2">Department</th>
              <th className="border p-2">Gross Salary</th>
              <th className="border p-2">Deduction</th>
              <th className="border p-2">Net Salary</th>
              <th className="border p-2">Month</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {salaries.map((salary) => (
              <tr key={salary.SalaryId}>
                <td className="border p-2">{salary.FirstName} {salary.LastName}</td>
                <td className="border p-2">{salary.Position}</td>
                <td className="border p-2">{salary.DepartmentName || 'N/A'}</td>
                <td className="border p-2">{parseInt(salary.GrossSalary).toLocaleString()} RWF</td>
                <td className="border p-2">{parseInt(salary.TotalDeduction).toLocaleString()} RWF</td>
                <td className="border p-2">{parseInt(salary.NetSalary).toLocaleString()} RWF</td>
                <td className="border p-2">{salary.month}</td>
                <td className="border p-2">
                  <button
                    onClick={() => handleEdit(salary)}
                    className="bg-yellow-500 text-white px-2 py-1 rounded mr-2 hover:bg-yellow-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(salary.SalaryId)}
                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Salary;
