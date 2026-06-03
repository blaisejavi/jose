import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
});

// Redirect to login if session expires mid-use (but not on the initial auth check)
api.interceptors.response.use(
  res => res,
  err => {
    const isAuthCheck = err.config?.url === '/auth/me';
    if (err.response?.status === 401 && !isAuthCheck)
      window.location.href = '/login';
    return Promise.reject(err);
  }
);

export default api;
