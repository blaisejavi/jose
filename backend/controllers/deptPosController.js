const db = require('../config/database');

// ---------- DEPARTMENT ----------
exports.getDepts = async (_req, res) => {
  const [rows] = await db.query('SELECT * FROM Department');
  res.json(rows);
};
exports.createDept = async (req, res) => {
  const [r] = await db.query('INSERT INTO Department (DeptName) VALUES (?)', [req.body.DeptName]);
  res.status(201).json({ DeptID: r.insertId });
};
exports.updateDept = async (req, res) => {
  await db.query('UPDATE Department SET DeptName=? WHERE DeptID=?', [req.body.DeptName, req.params.id]);
  res.json({ message: 'Updated' });
};
exports.deleteDept = async (req, res) => {
  await db.query('DELETE FROM Department WHERE DeptID=?', [req.params.id]);
  res.json({ message: 'Deleted' });
};

// ---------- POSITION ----------
exports.getPos = async (_req, res) => {
  const [rows] = await db.query('SELECT * FROM `Position`');
  res.json(rows);
};
exports.createPos = async (req, res) => {
  const { PosName, RequiredQualification } = req.body;
  const [r] = await db.query('INSERT INTO `Position` (PosName,RequiredQualification) VALUES (?,?)', [PosName, RequiredQualification]);
  res.status(201).json({ PosID: r.insertId });
};
exports.updatePos = async (req, res) => {
  const { PosName, RequiredQualification } = req.body;
  await db.query('UPDATE `Position` SET PosName=?,RequiredQualification=? WHERE PosID=?', [PosName, RequiredQualification, req.params.id]);
  res.json({ message: 'Updated' });
};
exports.deletePos = async (req, res) => {
  await db.query('DELETE FROM `Position` WHERE PosID=?', [req.params.id]);
  res.json({ message: 'Deleted' });
};
