import { useEffect, useState } from 'react';
import api from '../services/api';

const cards = [
  { key: 'employees',   label: 'Total Employees',     color: 'border-blue-500',   bg: 'bg-blue-50'   },
  { key: 'departments', label: 'Departments',          color: 'border-green-500',  bg: 'bg-green-50'  },
  { key: 'positions',   label: 'Positions',            color: 'border-purple-500', bg: 'bg-purple-50' },
  { key: 'onLeave',     label: 'Employees on Leave',   color: 'border-orange-500', bg: 'bg-orange-50' },
];

export default function Dashboard() {
  const [stats, setStats] = useState({ employees: 0, departments: 0, positions: 0, onLeave: 0 });

  useEffect(() => {
    Promise.all([
      api.get('/employees'),
      api.get('/departments'),
      api.get('/positions'),
      api.get('/reports/on-leave'),
    ]).then(([e, d, p, r]) => setStats({
      employees:   e.data.length,
      departments: d.data.length,
      positions:   p.data.length,
      onLeave:     r.data.grandTotal,
    }));
  }, []);

  return (
    <div>
      <h2 className="text-xl sm:text-2xl font-bold text-gray-700 mb-6">Dashboard</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
        {cards.map(c => (
          <div key={c.key} className={`${c.bg} rounded-xl shadow p-5 border-l-4 ${c.color}`}>
            <p className="text-gray-500 text-xs sm:text-sm">{c.label}</p>
            <p className="text-2xl sm:text-3xl font-bold text-gray-800 mt-1">{stats[c.key]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
