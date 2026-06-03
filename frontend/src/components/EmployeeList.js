import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const STATUS_COLORS = {
  'on leave':   'bg-yellow-100 text-yellow-700',
  'left':       'bg-gray-100 text-gray-600',
  'blacklisted':'bg-red-100 text-red-600',
  'deceased':   'bg-gray-300 text-gray-700',
  'on mission': 'bg-blue-100 text-blue-700',
};

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch]       = useState('');

  const load = (q = '') => api.get(`/employees?search=${q}`).then(r => setEmployees(r.data));
  useEffect(() => { load(); }, []);

  const handleDelete = async id => {
    if (!window.confirm('Delete this employee?')) return;
    await api.delete(`/employees/${id}`);
    load(search);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-700">Employees</h2>
        <Link to="/employees/new"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-center text-sm sm:text-base">
          + Add Employee
        </Link>
      </div>

      {/* Search */}
      <input
        className="border rounded px-3 py-2 mb-4 w-full sm:max-w-xs text-sm"
        placeholder="Search by name or email…"
        value={search}
        onChange={e => { setSearch(e.target.value); load(e.target.value); }}
      />

      {/* Desktop table */}
      <div className="hidden md:block bg-white rounded-xl shadow overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-blue-600 text-white">
            <tr>{['Name','Gender','Email','Phone','Department','Position','Status','Actions'].map(h =>
              <th key={h} className="px-4 py-3 text-left whitespace-nowrap">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {employees.map(e => (
              <tr key={e.EmpID} className="border-b hover:bg-gray-50">
                <td className="px-4 py-2 whitespace-nowrap">{e.EmpFirstName} {e.EmpLastName}</td>
                <td className="px-4 py-2">{e.EmpGender}</td>
                <td className="px-4 py-2">{e.EmpEmail}</td>
                <td className="px-4 py-2 whitespace-nowrap">{e.EmpTelephone}</td>
                <td className="px-4 py-2">{e.DeptName || '—'}</td>
                <td className="px-4 py-2">{e.PosName  || '—'}</td>
                <td className="px-4 py-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${STATUS_COLORS[e.EmpStatus] || ''}`}>
                    {e.EmpStatus}
                  </span>
                </td>
                <td className="px-4 py-2">
                  <div className="flex gap-2">
                    <Link to={`/employees/edit/${e.EmpID}`} className="text-blue-600 hover:underline">Edit</Link>
                    <button onClick={() => handleDelete(e.EmpID)} className="text-red-500 hover:underline">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
            {!employees.length && (
              <tr><td colSpan="8" className="text-center py-8 text-gray-400">No employees found</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-3">
        {employees.map(e => (
          <div key={e.EmpID} className="bg-white rounded-xl shadow p-4">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="font-semibold text-gray-800">{e.EmpFirstName} {e.EmpLastName}</p>
                <p className="text-xs text-gray-500">{e.EmpEmail}</p>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[e.EmpStatus] || ''}`}>
                {e.EmpStatus}
              </span>
            </div>
            <div className="text-xs text-gray-600 space-y-1">
              <p>{e.EmpTelephone || '—'}</p>
              <p>{e.DeptName || '—'} &nbsp;|&nbsp; {e.PosName || '—'}</p>
              <p>{e.EmpGender}</p>
            </div>
            <div className="flex gap-4 mt-3 pt-2 border-t text-sm">
              <Link to={`/employees/edit/${e.EmpID}`} className="text-blue-600 hover:underline">Edit</Link>
              <button onClick={() => handleDelete(e.EmpID)} className="text-red-500 hover:underline">Delete</button>
            </div>
          </div>
        ))}
        {!employees.length && (
          <div className="bg-white rounded-xl shadow p-8 text-center text-gray-400">No employees found</div>
        )}
      </div>
    </div>
  );
}
