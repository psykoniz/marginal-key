import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { useAuthStore } from './store';
import { LayoutDashboard, Calendar, Gift, QrCode, LogOut } from 'lucide-react';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Events from './pages/Events';
import Advantages from './pages/Advantages';
import CheckIn from './pages/CheckIn';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { token, user } = useAuthStore();
  if (!token || user?.role !== 'ADMIN') {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  const logout = useAuthStore((s) => s.logout);
  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6 text-xl font-bold tracking-wider">MARGINAL ADMIN</div>
        <nav className="flex-1 px-4 space-y-2">
          <Link to="/" className="flex items-center gap-3 p-3 rounded hover:bg-slate-800">
            <LayoutDashboard size={20} /> Dashboard
          </Link>
          <Link to="/events" className="flex items-center gap-3 p-3 rounded hover:bg-slate-800">
            <Calendar size={20} /> Events
          </Link>
          <Link to="/advantages" className="flex items-center gap-3 p-3 rounded hover:bg-slate-800">
            <Gift size={20} /> Advantages
          </Link>
          <Link to="/checkin" className="flex items-center gap-3 p-3 rounded hover:bg-slate-800">
            <QrCode size={20} /> Check-In
          </Link>
        </nav>
        <div className="p-4">
          <button onClick={logout} className="flex items-center gap-3 p-3 w-full text-left rounded hover:bg-slate-800 text-red-400">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto p-8">
        {children}
      </main>
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter basename="/admin">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<ProtectedRoute><Layout><Dashboard /></Layout></ProtectedRoute>} />
        <Route path="/events" element={<ProtectedRoute><Layout><Events /></Layout></ProtectedRoute>} />
        <Route path="/advantages" element={<ProtectedRoute><Layout><Advantages /></Layout></ProtectedRoute>} />
        <Route path="/checkin" element={<ProtectedRoute><Layout><CheckIn /></Layout></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}
