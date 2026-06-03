import { useEffect, useState } from 'react';
import api from '../services/api';

export default function LeaveReport() {
  const [data, setData] = useState({ report: [], grandTotal: 0 });

  useEffect(() => { api.get('/reports/on-leave').then(r => setData(r.data)); }, []);

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-700">
          Employee Status Report — On Leave
        </h2>
        <span className="bg-orange-100 text-orange-700 font-bold px-4 py-2 rounded-full text-sm self-start sm:self-auto">
          Grand Total: {data.grandTotal}
        </span>
      </div>

      {data.report.length === 0 && (
        <div className="bg-white rounded-xl shadow p-8 text-center text-gray-400">
          No employees currently on leave.
        </div>
      )}

      {data.report.map(dept => (
        <div key={dept.department} className="bg-white rounded-xl shadow mb-4 overflow-hidden">

          {/* Dept header */}
          <div className="bg-blue-600 text-white px-4 sm:px-6 py-3 flex justify-between items-center">
            <span className="font-semibold text-sm sm:text-base">{dept.department}</span>
            <span className="bg-white text-blue-600 text-xs sm:text-sm font-bold px-3 py-1 rounded-full">
              {dept.count} employee{dept.count !== 1 ? 's' : ''}
            </span>
          </div>

          {/* Desktop table */}
          <div className="hidden sm:block">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 text-gray-500">
                <tr>
                  {['#','Name','Email','Phone'].map(h =>
                    <th key={h} className="px-6 py-2 text-left">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {dept.employees.map((emp, i) => (
                  <tr key={emp.email} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-2 text-gray-400">{i + 1}</td>
                    <td className="px-6 py-2 font-medium">{emp.name}</td>
                    <td className="px-6 py-2 text-gray-600">{emp.email}</td>
                    <td className="px-6 py-2 text-gray-600">{emp.phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="sm:hidden divide-y">
            {dept.employees.map((emp, i) => (
              <div key={emp.email} className="px-4 py-3">
                <p className="font-medium text-gray-800 text-sm">{i + 1}. {emp.name}</p>
                <p className="text-xs text-gray-500 mt-1">{emp.email}</p>
                <p className="text-xs text-gray-500">{emp.phone || '—'}</p>
              </div>
            ))}
          </div>

        </div>
      ))}
    </div>
  );
}
