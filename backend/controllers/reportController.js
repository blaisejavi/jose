const db = require('../config/database');

exports.onLeaveReport = async (_req, res) => {
  const sql = "SELECT d.DeptName, CONCAT(e.EmpFirstName,' ',e.EmpLastName) AS FullName, " +
              "e.EmpEmail, e.EmpTelephone " +
              "FROM Employee e " +
              "JOIN Department d ON e.DeptID = d.DeptID " +
              "WHERE e.EmpStatus = 'on leave' " +
              "ORDER BY d.DeptName, e.EmpLastName";

  const [rows] = await db.query(sql);

  const grouped = {};
  rows.forEach(row => {
    if (!grouped[row.DeptName]) grouped[row.DeptName] = [];
    grouped[row.DeptName].push({ name: row.FullName, email: row.EmpEmail, phone: row.EmpTelephone });
  });

  const report = Object.entries(grouped).map(([dept, employees]) => ({
    department: dept,
    employees,
    count: employees.length,
  }));

  res.json({ report, grandTotal: rows.length });
};
