import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm]         = useState({ username: '', password: '' });
  const [errors, setErrors]     = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading]   = useState(false);
  const { login } = useAuth();
  const nav = useNavigate();

  const validate = () => {
    const e = {};
    if (!form.username.trim())           e.username = 'Username is required';
    else if (form.username.length > 50)  e.username = 'Username too long';
    if (!form.password)                  e.password = 'Password is required';
    else if (form.password.length < 6)   e.password = 'Password must be at least 6 characters';
    return e;
  };

  const set = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    setErrors(er => ({ ...er, [name]: '' }));
    setApiError('');
  };

  const submit = async e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await login(form.username.trim(), form.password);
      nav('/');
    } catch (err) {
      setApiError(err.response?.data?.message || 'Invalid username or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm">
        <h1 className="text-2xl font-bold text-blue-700 mb-6 text-center">HRMS Login</h1>

        {apiError && (
          <p className="bg-red-100 text-red-600 text-sm p-2 rounded mb-4 text-center">{apiError}</p>
        )}

        <form onSubmit={submit} className="space-y-4" noValidate>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Username</label>
            <input
              name="username"
              type="text"
              value={form.username}
              onChange={set}
              placeholder="Enter username"
              className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-2
                ${errors.username ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400'}`}
            />
            {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Password</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={set}
              placeholder="Enter password"
              className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-2
                ${errors.password ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400'}`}
            />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 font-medium disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>

        </form>
      </div>
    </div>
  );
}
