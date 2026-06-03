import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/',            label: 'Dashboard' },
  { to: '/employees',   label: 'Employees' },
  { to: '/departments', label: 'Departments' },
  { to: '/positions',   label: 'Positions' },
  { to: '/report',      label: 'Leave Report' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => { await logout(); nav('/login'); };

  return (
    <nav className="bg-blue-700 text-white shadow">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <span className="font-bold text-lg tracking-wide">HRMS</span>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-5 font-medium text-sm">
          {links.map(l => (
            <Link key={l.to} to={l.to}
              className={`hover:text-blue-200 transition-colors ${pathname === l.to ? 'border-b-2 border-white pb-0.5' : ''}`}>
              {l.label}
            </Link>
          ))}
        </div>

        {/* Desktop user + logout */}
        <div className="hidden md:flex items-center gap-3 text-sm">
          <span className="opacity-80">{user?.username} <span className="capitalize">({user?.role})</span></span>
          <button onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded transition-colors">
            Logout
          </button>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(o => !o)}
          className="md:hidden focus:outline-none text-white text-2xl">
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-blue-800 px-4 pb-4 space-y-2 text-sm font-medium">
          {links.map(l => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
              className={`block py-2 px-3 rounded hover:bg-blue-700 transition-colors
                ${pathname === l.to ? 'bg-blue-600' : ''}`}>
              {l.label}
            </Link>
          ))}
          <div className="border-t border-blue-600 pt-3 flex items-center justify-between">
            <span className="opacity-80 text-xs">{user?.username} ({user?.role})</span>
            <button onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-xs">
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
