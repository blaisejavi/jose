const bcrypt = require('bcrypt');
const db = require('../config/database');

exports.login = async (req, res) => {
  const { username, password } = req.body;
  try {
    const [rows] = await db.query('SELECT * FROM User WHERE UserName = ?', [username]);
    if (!rows.length) return res.status(401).json({ message: 'Invalid credentials' });

    const user = rows[0];
    const match = await bcrypt.compare(password, user.Password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    req.session.user = { id: user.UserID, username: user.UserName, role: user.Role };
    res.json({ message: 'Login successful', user: req.session.user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => res.json({ message: 'Logged out' }));
};

exports.me = (req, res) => {
  // Return 200 with null instead of 401 to avoid browser console noise
  res.json(req.session.user || null);
};

// One-time helper: POST /api/auth/seed-admin  (remove after first use)
exports.seedAdmin = async (req, res) => {
  const hash = await bcrypt.hash('admin123', 10);
  await db.query(`UPDATE User SET Password = ? WHERE UserName = 'admin'`, [hash]);
  res.json({ message: 'Admin password set to admin123' });
};
