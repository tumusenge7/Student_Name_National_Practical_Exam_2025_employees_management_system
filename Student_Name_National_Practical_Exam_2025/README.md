# Employee Payroll Management System (EPMS)

## Project Overview
SmartPark Employee Payroll Management System - A web-based application for managing employee payroll, departments, and salary records.

## ERD Design

### Entities and Relationships

**Department**
- DepartmentCode (PK)
- DepartmentName
- GrossSalary

**Employee**
- employeeNumber (PK)
- FirstName
- LastName
- Position
- Address
- Telephone
- Gender
- hiredDate
- DepartmentCode (FK → Department.DepartmentCode)

**Salary**
- SalaryId (PK, Auto-increment)
- employeeNumber (FK → Employee.employeeNumber)
- GrossSalary
- TotalDeduction
- NetSalary
- month

**Users** (for login)
- id (PK, Auto-increment)
- username
- password

### Relationships
- Department (1) ---- (N) Employee
- Employee (1) ---- (N) Salary

## Prerequisites
- Node.js installed
- MySQL installed and running
- MySQL root user with no password (or update server.js with your credentials)

## Setup Instructions

### 1. Backend Setup

Navigate to backend-project:
```bash
cd backend-project
```

Install dependencies:
```bash
npm install
```

Start the backend server:
```bash
npm start
```

The backend will run on `http://localhost:5000`

**Note:** The backend automatically creates the EPMS database and all required tables on first run.

### 2. Frontend Setup

Navigate to frontend-project:
```bash
cd frontend-project
```

Install dependencies:
```bash
npm install
```

Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Default Login Credentials
- Username: `admin`
- Password: `admin123`

## Features

### 1. Login System
- Session-based authentication
- Secure login/logout functionality

### 2. Employee Management
- Add new employees
- View all employees with department details
- Fields: Employee Number, First Name, Last Name, Position, Address, Telephone, Gender, Hired Date, Department

### 3. Department Management
- Add new departments
- View all departments with gross salary
- Pre-seeded departments:
  - CW (Carwash) - 300,000 RWF
  - ST (Stock) - 200,000 RWF
  - MC (Mechanic) - 450,000 RWF
  - ADMS (Administration Staff) - 600,000 RWF

### 4. Salary Management
- Add salary records for employees
- Edit existing salary records
- Delete salary records
- Automatic net salary calculation (Gross - Deduction)
- View all salary records with employee details

### 5. Reports
- Generate monthly payroll reports
- View employee details with net salary
- Total net salary calculation
- Employee count per month

## API Endpoints

### Authentication
- POST `/api/login` - User login
- POST `/api/logout` - User logout
- GET `/api/check-session` - Check session status

### Departments
- GET `/api/departments` - Get all departments
- POST `/api/departments` - Add new department

### Employees
- GET `/api/employees` - Get all employees
- POST `/api/employees` - Add new employee

### Salaries
- GET `/api/salaries` - Get all salary records
- POST `/api/salaries` - Add new salary record
- PUT `/api/salaries/:id` - Update salary record
- DELETE `/api/salaries/:id` - Delete salary record

### Reports
- GET `/api/payroll-report/:month` - Get monthly payroll report

## Technology Stack

### Backend
- Node.js
- Express.js
- MySQL
- express-session (for session management)
- cors (for cross-origin requests)

### Frontend
- React.js
- Tailwind CSS
- Axios (for API calls)

## Project Structure
```
Student_Name_National_Practical_Exam_2025/
├── backend-project/
│   ├── server.js
│   ├── package.json
│   └── node_modules/
└── frontend-project/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Login.js
    │   │   ├── Navbar.js
    │   │   ├── Employee.js
    │   │   ├── Department.js
    │   │   ├── Salary.js
    │   │   └── Reports.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    ├── package.json
    ├── tailwind.config.js
    └── node_modules/
```

## Important Notes

1. **MySQL Configuration**: If your MySQL has a password, update the database connection in `backend-project/server.js`:
   ```javascript
   const db = mysql.createConnection({
     host: 'localhost',
     user: 'root',
     password: 'YOUR_PASSWORD', // Update this
     database: 'EPMS'
   });
   ```

2. **Database Creation**: The database and tables are created automatically when you start the backend server.

3. **Department Data**: Departments are automatically seeded with the provided data on first run.

4. **Responsive Design**: The application is fully responsive and works on different screen sizes.

## Running the Application

1. Start MySQL server
2. Start backend server: `cd backend-project && npm start`
3. Start frontend server: `cd frontend-project && npm start`
4. Open browser and navigate to `http://localhost:3000`
5. Login with default credentials (admin/admin123)

## Cleanup

After the exam, to remove the project (with assessor permission):
- Stop both servers (Ctrl+C in each terminal)
- Delete the project folder
- Optionally drop the EPMS database from MySQL
