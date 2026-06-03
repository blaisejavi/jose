import { useEffect, useState } from 'react';
import api from '../services/api';

export default function DeptPos({ type }) {
  const isDept  = type === 'department';
  const url     = isDept ? '/departments' : '/positions';
  const idKey   = isDept ? 'DeptID'   : 'PosID';
  const nameKey = isDept ? 'DeptName' : 'PosName';

  const [items, setItems] = useState([]);
  const [form,  setForm]  = useState({ [nameKey]: '', RequiredQualification: '' });
  const [editId, setEditId] = useState(null);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');

  const load = () => api.get(url).then(r => setItems(r.data));
  useEffect(() => { load(); }, [url]);

  const validate = () => {
    const e = {};
    const name = form[nameKey]?.trim();
    if (!name)            e[nameKey] = 'Name is required';
    else if (name.length < 2)  e[nameKey] = 'Name must be at least 2 characters';
    else if (name.length > 100) e[nameKey] = 'Name must be under 100 characters';
    if (!isDept && form.RequiredQualification?.length > 255)
      e.RequiredQualification = 'Max 255 characters';
    return e;
  };

  const save = async e => {
    e.preventDefault();
    setApiError('');
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    try {
      if (editId) await api.put(`${url}/${editId}`, form);
      else        await api.post(url, form);
      setForm({ [nameKey]: '', RequiredQualification: '' });
      setEditId(null);
      load();
    } catch (err) {
      setApiError(err.response?.data?.errors?.join(', ') || err.response?.data?.message || 'Save failed');
    }
  };

  const startEdit = item => {
    setEditId(item[idKey]);
    setForm({ [nameKey]: item[nameKey], RequiredQualification: item.RequiredQualification || '' });
    setErrors({});
    setApiError('');
  };

  const del = async id => {
    if (!window.confirm('Delete?')) return;
    await api.delete(`${url}/${id}`);
    load();
  };

  const title = isDept ? 'Departments' : 'Positions';

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-700 mb-4">{title}</h2>

      <form onSubmit={save} className="bg-white rounded-xl shadow p-6 mb-6 space-y-3">
        <h3 className="font-semibold text-gray-600">{editId ? 'Edit' : 'Add'} {isDept ? 'Department' : 'Position'}</h3>

        {apiError && <p className="text-red-500 text-sm bg-red-50 px-3 py-2 rounded">{apiError}</p>}

        <div>
          <input
            value={form[nameKey]}
            onChange={e => { setForm(f => ({ ...f, [nameKey]: e.target.value })); setErrors({}); }}
            placeholder={isDept ? 'Department name' : 'Position name'}
            className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-2
              ${errors[nameKey] ? 'border-red-400 focus:ring-red-300' : 'focus:ring-blue-400'}`}
          />
          {errors[nameKey] && <p className="text-red-500 text-xs mt-1">{errors[nameKey]}</p>}
        </div>

        {!isDept && (
          <div>
            <input
              value={form.RequiredQualification}
              onChange={e => { setForm(f => ({ ...f, RequiredQualification: e.target.value })); setErrors({}); }}
              placeholder="Required qualification"
              className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-2
                ${errors.RequiredQualification ? 'border-red-400 focus:ring-red-300' : 'focus:ring-blue-400'}`}
            />
            {errors.RequiredQualification && <p className="text-red-500 text-xs mt-1">{errors.RequiredQualification}</p>}
          </div>
        )}

        <div className="flex gap-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            {editId ? 'Update' : 'Add'}
          </button>
          {editId && (
            <button type="button" onClick={() => { setEditId(null); setErrors({}); setApiError(''); setForm({ [nameKey]: '', RequiredQualification: '' }); }}
              className="border px-4 py-2 rounded hover:bg-gray-50">Cancel</button>
          )}
        </div>
      </form>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="min-w-full text-sm">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-4 py-3 text-left">#</th>
              <th className="px-4 py-3 text-left">Name</th>
              {!isDept && <th className="px-4 py-3 text-left">Qualification</th>}
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr key={item[idKey]} className="border-b hover:bg-gray-50">
                <td className="px-4 py-2">{i + 1}</td>
                <td className="px-4 py-2">{item[nameKey]}</td>
                {!isDept && <td className="px-4 py-2">{item.RequiredQualification}</td>}
                <td className="px-4 py-2 flex gap-3">
                  <button onClick={() => startEdit(item)} className="text-blue-600 hover:underline">Edit</button>
                  <button onClick={() => del(item[idKey])} className="text-red-500 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
            {!items.length && <tr><td colSpan="4" className="text-center py-6 text-gray-400">No records</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
