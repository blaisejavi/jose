const db = require('../config/database');

const baseQuery =
  'SELECT e.*, d.DeptName, p.PosName ' +
  'FROM Employee e ' +
  'LEFT JOIN Department d ON e.DeptID = d.DeptID ' +
  'LEFT JOIN `Position` p ON e.PosID  = p.PosID ';

exports.getAll = async (req, res) => {
  const { search } = req.query;
  let sql = baseQuery;
  const params = [];
  if (search) {
    sql += 'WHERE e.EmpFirstName LIKE ? OR e.EmpLastName LIKE ? OR e.EmpEmail LIKE ?';
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  const [rows] = await db.query(sql, params);
  res.json(rows);
};

exports.getOne = async (req, res) => {
  const [rows] = await db.query(baseQuery + 'WHERE e.EmpID = ?', [req.params.id]);
  if (!rows.length) return res.status(404).json({ message: 'Not found' });
  res.json(rows[0]);
};

exports.create = async (req, res) => {
  const { EmpFirstName, EmpLastName, EmpGender, EmpDateOfBirth, EmpEmail,
          EmpTelephone, EmpAddress, EmpHireDate, EmpStatus, DeptID, PosID } = req.body;
  const [result] = await db.query(
    'INSERT INTO Employee (EmpFirstName,EmpLastName,EmpGender,EmpDateOfBirth,EmpEmail,' +
    'EmpTelephone,EmpAddress,EmpHireDate,EmpStatus,DeptID,PosID) VALUES (?,?,?,?,?,?,?,?,?,?,?)',
    [EmpFirstName, EmpLastName, EmpGender, EmpDateOfBirth, EmpEmail,
     EmpTelephone, EmpAddress, EmpHireDate, EmpStatus, DeptID, PosID]
  );
  res.status(201).json({ EmpID: result.insertId });
};

exports.update = async (req, res) => {
  const { EmpFirstName, EmpLastName, EmpGender, EmpDateOfBirth, EmpEmail,
          EmpTelephone, EmpAddress, EmpHireDate, EmpStatus, DeptID, PosID } = req.body;
  await db.query(
    'UPDATE Employee SET EmpFirstName=?,EmpLastName=?,EmpGender=?,EmpDateOfBirth=?,EmpEmail=?,' +
    'EmpTelephone=?,EmpAddress=?,EmpHireDate=?,EmpStatus=?,DeptID=?,PosID=? WHERE EmpID=?',
    [EmpFirstName, EmpLastName, EmpGender, EmpDateOfBirth, EmpEmail,
     EmpTelephone, EmpAddress, EmpHireDate, EmpStatus, DeptID, PosID, req.params.id]
  );
  res.json({ message: 'Updated' });
};

exports.remove = async (req, res) => {
  await db.query('DELETE FROM Employee WHERE EmpID = ?', [req.params.id]);
  res.json({ message: 'Deleted' });
};
