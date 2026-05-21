import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Navbar from './components/Navbar';
import Employee from './components/Employee';
import Department from './components/Department';
import Salary from './components/Salary';
import Reports from './components/Reports';
import axios from 'axios';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/check-session', { withCredentials: true });
      if (response.data.loggedIn) {
        setIsLoggedIn(true);
        setCurrentPage('employee');
      }
    } catch (error) {
      console.error('Session check failed');
    }
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentPage('employee');
  };

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:5000/api/logout', {}, { withCredentials: true });
      setIsLoggedIn(false);
      setCurrentPage('login');
    } catch (error) {
      console.error('Logout failed');
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return <Login onLogin={handleLogin} />;
      case 'employee':
        return <Employee />;
      case 'department':
        return <Department />;
      case 'salary':
        return <Salary />;
      case 'reports':
        return <Reports />;
      default:
        return <Login onLogin={handleLogin} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {isLoggedIn && <Navbar setCurrentPage={setCurrentPage} onLogout={handleLogout} />}
      <div className="container mx-auto p-4">
        {renderPage()}
      </div>
    </div>
  );
}

export default App;
