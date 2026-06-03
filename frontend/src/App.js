import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login       from './components/Login';
import Dashboard   from './components/Dashboard';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';
import DeptPos     from './components/DeptPos';
import LeaveReport from './components/LeaveReport';
import Navbar      from './components/Navbar';

function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="flex items-center justify-center h-screen">Loading...</div>;
  return user ? children : <Navigate to="/login" />;
}

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-6">{children}</main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Protected><Layout><Dashboard /></Layout></Protected>} />
          <Route path="/employees" element={<Protected><Layout><EmployeeList /></Layout></Protected>} />
          <Route path="/employees/new" element={<Protected><Layout><EmployeeForm /></Layout></Protected>} />
          <Route path="/employees/edit/:id" element={<Protected><Layout><EmployeeForm /></Layout></Protected>} />
          <Route path="/departments" element={<Protected><Layout><DeptPos type="department" /></Layout></Protected>} />
          <Route path="/positions"   element={<Protected><Layout><DeptPos type="position"   /></Layout></Protected>} />
          <Route path="/report"      element={<Protected><Layout><LeaveReport /></Layout></Protected>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
