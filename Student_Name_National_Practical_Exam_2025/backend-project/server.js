const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const session = require('express-session');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(session({
  secret: 'smartpark-secret-key-2025',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Database connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'EPMS'
});

db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('Connected to MySQL database');
});

// Create database and tables
const initializeDatabase = () => {
  // Create database
  db.query('CREATE DATABASE IF NOT EXISTS EPMS', (err) => {
    if (err) {
      console.error('Error creating database:', err);
      return;
    }
    console.log('Database EPMS created or already exists');

    // Use the database
    db.query('USE EPMS', (err) => {
      if (err) {
        console.error('Error using database:', err);
        return;
      }

      // Drop tables in correct order (due to foreign keys)
      db.query('DROP TABLE IF EXISTS Salary', (err) => {
        if (err) console.error('Error dropping Salary table:', err);
      });
      db.query('DROP TABLE IF EXISTS Employee', (err) => {
        if (err) console.error('Error dropping Employee table:', err);
      });
      db.query('DROP TABLE IF EXISTS Department', (err) => {
        if (err) console.error('Error dropping Department table:', err);
      });
      db.query('DROP TABLE IF EXISTS Users', (err) => {
        if (err) console.error('Error dropping Users table:', err);
      });

      // Create Department table
      const createDepartmentTable = `
        CREATE TABLE Department (
          DepartmentCode VARCHAR(10) PRIMARY KEY,
          DepartmentName VARCHAR(100) NOT NULL,
          GrossSalary DECIMAL(15, 2) NOT NULL
        )
      `;

      db.query(createDepartmentTable, (err) => {
        if (err) {
          console.error('Error creating Department table:', err);
        } else {
          console.log('Department table created');
          seedDepartments();
        }
      });

      // Create Employee table
      const createEmployeeTable = `
        CREATE TABLE Employee (
          employeeNumber VARCHAR(20) PRIMARY KEY,
          FirstName VARCHAR(50) NOT NULL,
          LastName VARCHAR(50) NOT NULL,
          Position VARCHAR(50) NOT NULL,
          Address VARCHAR(200),
          Telephone VARCHAR(20),
          Gender VARCHAR(10),
          hiredDate DATE,
          DepartmentCode VARCHAR(10),
          FOREIGN KEY (DepartmentCode) REFERENCES Department(DepartmentCode)
        )
      `;

      db.query(createEmployeeTable, (err) => {
        if (err) {
          console.error('Error creating Employee table:', err);
        } else {
          console.log('Employee table created');
        }
      });

      // Create Salary table
      const createSalaryTable = `
        CREATE TABLE Salary (
          SalaryId INT AUTO_INCREMENT PRIMARY KEY,
          employeeNumber VARCHAR(20),
          GrossSalary DECIMAL(15, 2) NOT NULL,
          TotalDeduction DECIMAL(15, 2) NOT NULL,
          NetSalary DECIMAL(15, 2) NOT NULL,
          month VARCHAR(20) NOT NULL,
          FOREIGN KEY (employeeNumber) REFERENCES Employee(employeeNumber)
        )
      `;

      db.query(createSalaryTable, (err) => {
        if (err) {
          console.error('Error creating Salary table:', err);
        } else {
          console.log('Salary table created');
        }
      });

      // Create Users table for login
      const createUsersTable = `
        CREATE TABLE Users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          username VARCHAR(50) UNIQUE NOT NULL,
          password VARCHAR(255) NOT NULL
        )
      `;

      db.query(createUsersTable, (err) => {
        if (err) {
          console.error('Error creating Users table:', err);
        } else {
          console.log('Users table created');
          seedDefaultUser();
        }
      });
    });
  });
};

// Seed departments
const seedDepartments = () => {
  const departments = [
    { code: 'CW', name: 'Carwash', salary: 300000 },
    { code: 'ST', name: 'Stock', salary: 200000 },
    { code: 'MC', name: 'Mechanic', salary: 450000 },
    { code: 'ADMS', name: 'Administation Staff', salary: 600000 }
  ];

  departments.forEach(dept => {
    const query = 'INSERT IGNORE INTO Department (DepartmentCode, DepartmentName, GrossSalary) VALUES (?, ?, ?)';
    db.query(query, [dept.code, dept.name, dept.salary], (err) => {
      if (err) {
        console.error('Error inserting department:', err);
      }
    });
  });
  console.log('Departments seeded');
};

// Seed default user
const seedDefaultUser = () => {
  const query = 'INSERT IGNORE INTO Users (username, password) VALUES (?, ?)';
  db.query(query, ['admin', 'admin123'], (err) => {
    if (err) {
      console.error('Error inserting default user:', err);
    } else {
      console.log('Default user created (username: admin, password: admin123)');
    }
  });
};

// Login endpoint
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  const query = 'SELECT * FROM Users WHERE username = ? AND password = ?';
  db.query(query, [username, password], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (results.length > 0) {
      req.session.user = { username: results[0].username };
      res.json({ success: true, message: 'Login successful' });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  });
});

// Logout endpoint
app.post('/api/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ success: true, message: 'Logout successful' });
  });
});

// Check session
app.get('/api/check-session', (req, res) => {
  if (req.session.user) {
    res.json({ loggedIn: true, user: req.session.user });
  } else {
    res.json({ loggedIn: false });
  }
});

// Department endpoints
app.get('/api/departments', (req, res) => {
  db.query('SELECT * FROM Department', (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

app.post('/api/departments', (req, res) => {
  const { DepartmentCode, DepartmentName, GrossSalary } = req.body;
  const query = 'INSERT INTO Department (DepartmentCode, DepartmentName, GrossSalary) VALUES (?, ?, ?)';
  db.query(query, [DepartmentCode, DepartmentName, GrossSalary], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ success: true, message: 'Department added successfully' });
  });
});

// Employee endpoints
app.get('/api/employees', (req, res) => {
  const query = `
    SELECT e.*, d.DepartmentName 
    FROM Employee e 
    LEFT JOIN Department d ON e.DepartmentCode = d.DepartmentCode
  `;
  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

app.post('/api/employees', (req, res) => {
  const { employeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, DepartmentCode } = req.body;
  const query = 'INSERT INTO Employee (employeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, DepartmentCode) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';
  db.query(query, [employeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, DepartmentCode], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ success: true, message: 'Employee added successfully' });
  });
});

// Salary endpoints
app.get('/api/salaries', (req, res) => {
  const query = `
    SELECT s.*, e.FirstName, e.LastName, e.Position, d.DepartmentName 
    FROM Salary s 
    JOIN Employee e ON s.employeeNumber = e.employeeNumber 
    LEFT JOIN Department d ON e.DepartmentCode = d.DepartmentCode
  `;
  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

app.post('/api/salaries', (req, res) => {
  const { employeeNumber, GrossSalary, TotalDeduction, NetSalary, month } = req.body;
  const query = 'INSERT INTO Salary (employeeNumber, GrossSalary, TotalDeduction, NetSalary, month) VALUES (?, ?, ?, ?, ?)';
  db.query(query, [employeeNumber, GrossSalary, TotalDeduction, NetSalary, month], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ success: true, message: 'Salary record added successfully' });
  });
});

app.put('/api/salaries/:id', (req, res) => {
  const { GrossSalary, TotalDeduction, NetSalary, month } = req.body;
  const query = 'UPDATE Salary SET GrossSalary = ?, TotalDeduction = ?, NetSalary = ?, month = ? WHERE SalaryId = ?';
  db.query(query, [GrossSalary, TotalDeduction, NetSalary, month, req.params.id], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ success: true, message: 'Salary updated successfully' });
  });
});

app.delete('/api/salaries/:id', (req, res) => {
  const query = 'DELETE FROM Salary WHERE SalaryId = ?';
  db.query(query, [req.params.id], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ success: true, message: 'Salary deleted successfully' });
  });
});

// Monthly payroll report
app.get('/api/payroll-report/:month', (req, res) => {
  const query = `
    SELECT e.FirstName, e.LastName, e.Position, d.DepartmentName, s.NetSalary 
    FROM Salary s 
    JOIN Employee e ON s.employeeNumber = e.employeeNumber 
    LEFT JOIN Department d ON e.DepartmentCode = d.DepartmentCode 
    WHERE s.month = ?
  `;
  db.query(query, [req.params.month], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  initializeDatabase();
});
