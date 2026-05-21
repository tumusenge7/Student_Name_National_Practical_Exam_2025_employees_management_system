import React, { useState } from 'react';
import axios from 'axios';

function Reports() {
  const [month, setMonth] = useState('');
  const [reportData, setReportData] = useState([]);

  const generateReport = async () => {
    if (!month) {
      alert('Please select a month');
      return;
    }
    try {
      const response = await axios.get(`http://localhost:5000/api/payroll-report/${month}`);
      setReportData(response.data);
    } catch (error) {
      alert('Error generating report');
    }
  };

  const totalNetSalary = reportData.reduce((sum, emp) => sum + parseFloat(emp.NetSalary), 0);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-blue-600">Monthly Payroll Report</h2>
      
      <div className="mb-6">
        <label className="block text-gray-700 mb-2">Select Month</label>
        <input
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          className="px-3 py-2 border rounded"
        />
        <button
          onClick={generateReport}
          className="ml-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Generate Report
        </button>
      </div>

      {reportData.length > 0 && (
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Payroll Report for {month}
          </h3>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse border">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-2">First Name</th>
                  <th className="border p-2">Last Name</th>
                  <th className="border p-2">Position</th>
                  <th className="border p-2">Department</th>
                  <th className="border p-2">Net Salary (RWF)</th>
                </tr>
              </thead>
              <tbody>
                {reportData.map((emp, index) => (
                  <tr key={index}>
                    <td className="border p-2">{emp.FirstName}</td>
                    <td className="border p-2">{emp.LastName}</td>
                    <td className="border p-2">{emp.Position}</td>
                    <td className="border p-2">{emp.DepartmentName || 'N/A'}</td>
                    <td className="border p-2">{parseInt(emp.NetSalary).toLocaleString()} RWF</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-blue-50 p-4 rounded">
            <p className="text-lg font-semibold">
              Total Net Salary: {totalNetSalary.toLocaleString()} RWF
            </p>
            <p className="text-gray-600">
              Number of Employees: {reportData.length}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Reports;
