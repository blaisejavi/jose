-- ============================================================
-- HRMS DATABASE SCHEMA
-- ERD SUMMARY:
--   Department (DeptID PK) ---1:M---> Employee (EmpID PK)
--   Position   (PosID PK)  ---1:M---> Employee
--   Employee   (EmpID PK)  ---1:1---> User (UserID PK)
-- ============================================================

CREATE DATABASE IF NOT EXISTS hrms_db;
USE hrms_db;

CREATE TABLE Department (
  DeptID   INT AUTO_INCREMENT PRIMARY KEY,
  DeptName VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE `Position` (
  PosID                  INT AUTO_INCREMENT PRIMARY KEY,
  PosName                VARCHAR(100) NOT NULL UNIQUE,
  RequiredQualification  VARCHAR(255)
);

CREATE TABLE Employee (
  EmpID         INT AUTO_INCREMENT PRIMARY KEY,
  EmpFirstName  VARCHAR(50)  NOT NULL,
  EmpLastName   VARCHAR(50)  NOT NULL,
  EmpGender     ENUM('Male','Female','Other'),
  EmpDateOfBirth DATE,
  EmpEmail      VARCHAR(100) NOT NULL UNIQUE,
  EmpTelephone  VARCHAR(20),
  EmpAddress    TEXT,
  EmpHireDate   DATE,
  EmpStatus     ENUM('on leave','left','blacklisted','deceased','on mission') DEFAULT 'on mission',
  DeptID        INT,
  PosID         INT,
  FOREIGN KEY (DeptID) REFERENCES Department(DeptID) ON DELETE SET NULL,
  FOREIGN KEY (PosID)  REFERENCES `Position`(PosID)  ON DELETE SET NULL
);

CREATE TABLE User (
  UserID   INT AUTO_INCREMENT PRIMARY KEY,
  UserName VARCHAR(50)  NOT NULL UNIQUE,
  Password VARCHAR(255) NOT NULL,
  Role     ENUM('admin','user') DEFAULT 'user',
  EmpID    INT UNIQUE,
  FOREIGN KEY (EmpID) REFERENCES Employee(EmpID) ON DELETE SET NULL
);

-- ============================================================
-- SAMPLE DATA
-- ============================================================
INSERT INTO Department (DeptName) VALUES ('Human Resources'),('Engineering'),('Finance'),('Marketing');

INSERT INTO `Position` (PosName, RequiredQualification) VALUES
  ('HR Manager',       'Bachelor in HR'),
  ('Software Engineer','Bachelor in CS'),
  ('Accountant',       'Bachelor in Finance'),
  ('Marketing Lead',   'Bachelor in Marketing');

INSERT INTO Employee (EmpFirstName,EmpLastName,EmpGender,EmpDateOfBirth,EmpEmail,EmpTelephone,EmpAddress,EmpHireDate,EmpStatus,DeptID,PosID) VALUES
  ('Alice','Nkurunziza','Female','1990-03-15','alice@hrms.com','0780000001','Kigali','2020-01-10','on mission',1,1),
  ('Bob',  'Mugisha',   'Male',  '1988-07-22','bob@hrms.com',  '0780000002','Huye',  '2019-05-01','on leave', 2,2),
  ('Carol','Uwase',     'Female','1993-11-05','carol@hrms.com','0780000003','Musanze','2021-03-20','on leave', 2,2),
  ('David','Habimana',  'Male',  '1985-01-30','david@hrms.com','0780000004','Kigali','2018-09-15','left',      3,3),
  ('Eve',  'Mutoni',    'Female','1995-06-18','eve@hrms.com',  '0780000005','Kigali','2022-07-01','on leave', 1,1),
  ('Frank','Nzeyimana', 'Male',  '1992-04-12','frank@hrms.com','0780000006','Rubavu','2020-11-10','on mission',4,4);

-- Admin user password: admin123 (bcrypt hashed — replace after first run)
INSERT INTO User (UserName,Password,Role,EmpID) VALUES
  ('admin','$2b$10$placeholder.hash.replace.on.first.run.admin123','admin',NULL);
