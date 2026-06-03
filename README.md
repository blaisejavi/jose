# HRMS — Human Resource Management System
### Denyse_HRMS_Exam

---

## PART 1: ERD (Entity-Relationship Diagram)

```
┌─────────────────┐        ┌──────────────────────────────────────┐        ┌─────────────────────┐
│   Department    │        │              Employee                │        │      Position       │
│─────────────────│        │──────────────────────────────────────│        │─────────────────────│
│ DeptID (PK)     │1     M │ EmpID (PK)                           │ M     1│ PosID (PK)          │
│ DeptName        ├───────>│ EmpFirstName                         │<───────┤ PosName             │
└─────────────────┘        │ EmpLastName                          │        │ RequiredQualif...   │
                            │ EmpGender                            │        └─────────────────────┘
                            │ EmpDateOfBirth                       │
                            │ EmpEmail                             │        ┌─────────────────────┐
                            │ EmpTelephone                         │        │        User         │
                            │ EmpAddress                           │        │─────────────────────│
                            │ EmpHireDate                          │1     1 │ UserID (PK)         │
                            │ EmpStatus (ENUM)                     ├───────>│ UserName            │
                            │ DeptID (FK → Department)             │        │ Password (bcrypt)   │
                            │ PosID  (FK → Position)               │        │ Role (admin/user)   │
                            └──────────────────────────────────────┘        │ EmpID (FK, UNIQUE)  │
                                                                             └─────────────────────┘
Relationships:
  Department 1 ──< Employee   (one department has many employees)
  Position   1 ──< Employee   (one position has many employees)
  Employee   1 ──  User       (one employee has at most one user account)
```

---

## PART 2: Level 0 DFD (Context Diagram)

```
                          ┌─────────────────────────────────────┐
                          │                                     │
  [HR Admin] ────────────>│                                     │────────────> [HR Admin]
  (login, manage          │      HRMS Web Application           │  (employee data, reports,
   employees, depts,      │         (System)                    │   confirmations)
   positions, reports)    │                                     │
                          │                                     │
  [Regular User] ────────>│                                     │────────────> [Regular User]
  (view employees,        └──────────────┬──────────────────────┘  (read-only data)
   view reports)                         │
                                         │ SQL queries / results
                                         ▼
                                   [ MySQL Database ]
                                   (hrms_db)

External Entities:
  1. HR Admin   — full CRUD access, manages all data
  2. Regular User — read-only access to employee data and reports
  3. MySQL DB   — persistent storage for all HRMS data
```

---

## PART 3: API Endpoints

| Method | URL                        | Description                        | Auth Required |
|--------|----------------------------|------------------------------------|---------------|
| POST   | /api/auth/login            | Login with username + password     | No            |
| POST   | /api/auth/logout           | Destroy session                    | No            |
| GET    | /api/auth/me               | Get current session user           | No            |
| POST   | /api/auth/seed-admin       | Set admin password (run once)      | No            |
| GET    | /api/employees             | List all employees (search=?)      | Yes           |
| GET    | /api/employees/:id         | Get single employee                | Yes           |
| POST   | /api/employees             | Create employee                    | Yes           |
| PUT    | /api/employees/:id         | Update employee                    | Yes           |
| DELETE | /api/employees/:id         | Delete employee                    | Yes           |
| GET    | /api/departments           | List all departments               | Yes           |
| POST   | /api/departments           | Create department                  | Yes           |
| PUT    | /api/departments/:id       | Update department                  | Yes           |
| DELETE | /api/departments/:id       | Delete department                  | Yes           |
| GET    | /api/positions             | List all positions                 | Yes           |
| POST   | /api/positions             | Create position                    | Yes           |
| PUT    | /api/positions/:id         | Update position                    | Yes           |
| DELETE | /api/positions/:id         | Delete position                    | Yes           |
| GET    | /api/reports/on-leave      | On-leave report grouped by dept    | Yes           |

---

## PART 4: Setup Instructions

### Prerequisites
- Node.js v18+
- MySQL 8+
- npm

---

### Step 1 — Database Setup

```sql
-- Open MySQL Workbench or CLI and run:
SOURCE /path/to/Denyse_HRMS_Exam/database.sql
```

---

### Step 2 — Backend Setup

```bash
cd Denyse_HRMS_Exam/backend
npm install
```

Edit `config/database.js` and set your MySQL password.

```bash
npm run dev        # starts on http://localhost:5000
```

Then open a browser or Postman and call once:
```
POST http://localhost:5000/api/auth/seed-admin
```
This sets the admin password to `admin123`.

---

### Step 3 — Frontend Setup

```bash
cd Denyse_HRMS_Exam/frontend
npm install
npm start          # starts on http://localhost:3000
```

---

### Step 4 — Login

Open `http://localhost:3000`

| Username | Password  | Role  |
|----------|-----------|-------|
| admin    | admin123  | admin |

---

## Folder Structure

```
Denyse_HRMS_Exam/
├── database.sql
├── README.md
├── backend/
│   ├── package.json
│   ├── server.js
│   ├── config/
│   │   └── database.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── employeeController.js
│   │   ├── deptPosController.js
│   │   └── reportController.js
│   └── routes/
│       ├── authRoutes.js
│       ├── employeeRoutes.js
│       ├── departmentRoutes.js
│       ├── positionRoutes.js
│       └── reportRoutes.js
└── frontend/
    ├── package.json
    ├── tailwind.config.js
    └── src/
        ├── index.js
        ├── index.css
        ├── App.js
        ├── context/
        │   └── AuthContext.js
        ├── services/
        │   └── api.js
        └── components/
            ├── Navbar.js
            ├── Login.js
            ├── Dashboard.js
            ├── EmployeeList.js
            ├── EmployeeForm.js
            ├── DeptPos.js
            └── LeaveReport.js
```
