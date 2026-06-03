const bcrypt = require('bcrypt');
const db = require('./config/database');

async function seed() {
  console.log('🌱 Seeding database...');

  // Departments
  await db.query(`
    INSERT IGNORE INTO Department (DeptName) VALUES
      ('Human Resources'), ('Engineering'), ('Finance'), ('Marketing')
  `);
  console.log('✅ Departments seeded');

  // Positions
  await db.query(`
    INSERT IGNORE INTO \`Position\` (PosName, RequiredQualification) VALUES
      ('HR Manager',        'Bachelor in HR'),
      ('Software Engineer', 'Bachelor in CS'),
      ('Accountant',        'Bachelor in Finance'),
      ('Marketing Lead',    'Bachelor in Marketing')
  `);
  console.log('✅ Positions seeded');

  // Employees
  await db.query(`
    INSERT IGNORE INTO Employee
      (EmpFirstName, EmpLastName, EmpGender, EmpDateOfBirth, EmpEmail, EmpTelephone, EmpAddress, EmpHireDate, EmpStatus, DeptID, PosID)
    VALUES
      ('Alice', 'Nkurunziza', 'Female', '1990-03-15', 'alice@hrms.com', '0780000001', 'Kigali',  '2020-01-10', 'on mission', 1, 1),
      ('Bob',   'Mugisha',    'Male',   '1988-07-22', 'bob@hrms.com',   '0780000002', 'Huye',    '2019-05-01', 'on leave',  2, 2),
      ('Carol', 'Uwase',      'Female', '1993-11-05', 'carol@hrms.com', '0780000003', 'Musanze', '2021-03-20', 'on leave',  2, 2),
      ('David', 'Habimana',   'Male',   '1985-01-30', 'david@hrms.com', '0780000004', 'Kigali',  '2018-09-15', 'left',      3, 3),
      ('Eve',   'Mutoni',     'Female', '1995-06-18', 'eve@hrms.com',   '0780000005', 'Kigali',  '2022-07-01', 'on leave',  1, 1),
      ('Frank', 'Nzeyimana',  'Male',   '1992-04-12', 'frank@hrms.com', '0780000006', 'Rubavu',  '2020-11-10', 'on mission',4, 4)
  `);
  console.log('✅ Employees seeded');

  // Admin user with hashed password
  const hash = await bcrypt.hash('admin123', 10);
  await db.query(`
    INSERT INTO User (UserName, Password, Role, EmpID)
    VALUES ('admin', ?, 'admin', NULL)
    ON DUPLICATE KEY UPDATE Password = ?
  `, [hash, hash]);
  console.log('✅ Admin user seeded  →  username: admin  |  password: admin123');

  console.log('\n🎉 Seeding complete!');
  process.exit(0);
}

seed().catch(err => {
  console.error('❌ Seed failed:', err.message);
  process.exit(1);
});
