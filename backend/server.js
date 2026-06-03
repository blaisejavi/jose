const express      = require('express');
const session      = require('express-session');
const cors         = require('cors');
const helmet       = require('helmet');
const rateLimit    = require('express-rate-limit');
const xssClean     = require('xss-clean');
const hpp          = require('hpp');

const authRoutes     = require('./routes/authRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const deptRoutes     = require('./routes/departmentRoutes');
const posRoutes      = require('./routes/positionRoutes');
const reportRoutes   = require('./routes/reportRoutes');

const app = express();

// ── Trust proxy (fixes express-rate-limit X-Forwarded-For warning)
app.set('trust proxy', 1);

// ── Security headers
app.use(helmet());

// ── CORS — only allow frontend origin
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));

// ── Body parsers with size limit
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// ── Sanitize XSS (strips <script> tags etc from req.body / req.query)
app.use(xssClean());

// ── Prevent HTTP parameter pollution
app.use(hpp());

// ── Session
app.use(session({
  secret: process.env.SESSION_SECRET || 'hrms_secret_change_in_production',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false,           // set true in production with HTTPS
    sameSite: 'strict',
    maxAge: 8 * 60 * 60 * 1000,
  },
}));

// ── Global rate limiter (100 req / 15 min per IP)
app.use('/api', rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { message: 'Too many requests, please try again later.' },
}));

// ── Stricter limiter for login
app.use('/api/auth/login', rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: 'Too many login attempts, please try again in 15 minutes.' },
}));

// ── Routes
app.use('/api/auth',        authRoutes);
app.use('/api/employees',   employeeRoutes);
app.use('/api/departments', deptRoutes);
app.use('/api/positions',   posRoutes);
app.use('/api/reports',     reportRoutes);

// ── Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal server error' });
});

app.listen(5000, () => console.log('HRMS server running on http://localhost:5000'));
