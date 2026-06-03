import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

const EMPTY = {
  EmpFirstName:'', EmpLastName:'', EmpGender:'Male', EmpDateOfBirth:'',
  EmpEmail:'', EmpTelephone:'', EmpAddress:'', EmpHireDate:'',
  EmpStatus:'on mission', DeptID:'', PosID:'',
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[0-9+\s\-()]{7,20}$/;

function validateForm(form) {
  const e = {};
  if (!form.EmpFirstName.trim())                    e.EmpFirstName = 'First name is required';
  else if (!/^[a-zA-Z\s''-]+$/.test(form.EmpFirstName)) e.EmpFirstName = 'Letters only';

  if (!form.EmpLastName.trim())                     e.EmpLastName = 'Last name is required';
  else if (!/^[a-zA-Z\s''-]+$/.test(form.EmpLastName))  e.EmpLastName = 'Letters only';

  if (!form.EmpEmail.trim())                   e.EmpEmail = 'Email is required';
  else if (!emailRegex.test(form.EmpEmail))    e.EmpEmail = 'Invalid email address';

  if (form.EmpTelephone && !phoneRegex.test(form.EmpTelephone))
    e.EmpTelephone = 'Invalid phone number';

  if (form.EmpDateOfBirth && new Date(form.EmpDateOfBirth) > new Date())
    e.EmpDateOfBirth = 'Date of birth cannot be in the future';

  if (form.EmpHireDate && new Date(form.EmpHireDate) > new Date())
    e.EmpHireDate = 'Hire date cannot be in the future';

  return e;
}

export default function EmployeeForm() {
  const [form, setForm]     = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [depts, setDepts]   = useState([]);
  const [poses, setPoses]   = useState([]);
  const { id } = useParams();
  const nav    = useNavigate();

  useEffect(() => {
    api.get('/departments').then(r => setDepts(r.data));
    api.get('/positions').then(r => setPoses(r.data));
    if (id) api.get(`/employees/${id}`).then(r => setForm(r.data));
  }, [id]);

  const set = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    setErrors(er => ({ ...er, [name]: '' }));
  };

  const submit = async e => {
    e.preventDefault();
    setApiError('');
    const errs = validateForm(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    try {
      if (id) await api.put(`/employees/${id}`, form);
      else    await api.post('/employees', form);
      nav('/employees');
    } catch (err) {
      const msg = err.response?.data?.errors?.join(', ') || err.response?.data?.message || 'Save failed';
      setApiError(msg);
    }
  };

  const Input = ({ label, name, type = 'text', required = false }) => (
    <div>
      <label className="block text-sm font-medium text-gray-600 mb-1">{label}</label>
      <input name={name} type={type} value={form[name] || ''} onChange={set} required={required}
        className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-2
          ${errors[name] ? 'border-red-400 focus:ring-red-300' : 'focus:ring-blue-400'}`} />
      {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name]}</p>}
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow p-8">
      <h2 className="text-2xl font-bold text-gray-700 mb-6">{id ? 'Edit' : 'Add'} Employee</h2>
      {apiError && <p className="bg-red-100 text-red-600 text-sm p-3 rounded mb-4">{apiError}</p>}
      <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-4" noValidate>
        <Input label="First Name"    name="EmpFirstName"   required />
        <Input label="Last Name"     name="EmpLastName"    required />
        <Input label="Email"         name="EmpEmail"       type="email" required />
        <Input label="Telephone"     name="EmpTelephone" />
        <Input label="Date of Birth" name="EmpDateOfBirth" type="date" />
        <Input label="Hire Date"     name="EmpHireDate"    type="date" />

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Gender</label>
          <select name="EmpGender" value={form.EmpGender} onChange={set}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400">
            {['Male','Female','Other'].map(g => <option key={g}>{g}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Status</label>
          <select name="EmpStatus" value={form.EmpStatus} onChange={set}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400">
            {['on leave','left','blacklisted','deceased','on mission'].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Department</label>
          <select name="DeptID" value={form.DeptID} onChange={set}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400">
            <option value="">— Select —</option>
            {depts.map(d => <option key={d.DeptID} value={d.DeptID}>{d.DeptName}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Position</label>
          <select name="PosID" value={form.PosID} onChange={set}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400">
            <option value="">— Select —</option>
            {poses.map(p => <option key={p.PosID} value={p.PosID}>{p.PosName}</option>)}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-600 mb-1">Address</label>
          <textarea name="EmpAddress" value={form.EmpAddress} onChange={set} rows={2}
            maxLength={500}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" />
        </div>

        <div className="sm:col-span-2 flex gap-3 justify-end pt-2">
          <button type="button" onClick={() => nav('/employees')}
            className="px-5 py-2 border rounded hover:bg-gray-50">Cancel</button>
          <button type="submit"
            className="px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            {id ? 'Update' : 'Create'}
          </button>
        </div>
      </form>
    </div>
  );
}
