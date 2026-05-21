import React from 'react';

function Navbar({ setCurrentPage, onLogout }) {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">SmartPark EPMS</h1>
        <div className="flex space-x-4">
          <button
            onClick={() => setCurrentPage('employee')}
            className="px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Employee
          </button>
          <button
            onClick={() => setCurrentPage('department')}
            className="px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Department
          </button>
          <button
            onClick={() => setCurrentPage('salary')}
            className="px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Salary
          </button>
          <button
            onClick={() => setCurrentPage('reports')}
            className="px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Reports
          </button>
          <button
            onClick={onLogout}
            className="px-4 py-2 rounded bg-red-500 hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
