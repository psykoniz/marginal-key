import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { useAuthStore } from './store';
import { LayoutDashboard, Calendar, Gift, QrCode, LogOut, Users as UsersIcon, Key as KeyIcon, CheckSquare } from 'lucide-react';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Events from './pages/Events';
import Advantages from './pages/Advantages';
import CheckIn from './pages/CheckIn';
import Users from './pages/Users';
import Keys from './pages/Keys';
import Redemptions from './pages/Redemptions';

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
    <div className="flex h-screen bg-marginal-blue text-white">
      <aside className="w-72 bg-black/30 border-r border-white/10 flex flex-col backdrop-blur-md">
        <div className="p-8 flex justify-center border-b border-white/5">
          <img src="/admin/assets/logo-white.png" alt="Marginal" className="h-10 object-contain" />
        </div>
        <nav className="flex-1 px-6 py-8 space-y-2 overflow-y-auto">
          <Link to="/" className="flex items-center gap-4 p-4 rounded-xl transition-all hover:bg-white/10 group">
            <LayoutDashboard size={20} className="text-white/60 group-hover:text-white" />
            <span className="font-light tracking-[0.1em] text-xs uppercase">Dashboard</span>
          </Link>
          <Link to="/users" className="flex items-center gap-4 p-4 rounded-xl transition-all hover:bg-white/10 group">
            <UsersIcon size={20} className="text-white/60 group-hover:text-white" />
            <span className="font-light tracking-[0.1em] text-xs uppercase">Membres</span>
          </Link>
          <div className="h-px bg-white/5 my-2 mx-4" />
          <Link to="/keys" className="flex items-center gap-4 p-4 rounded-xl transition-all hover:bg-white/10 group">
            <KeyIcon size={20} className="text-white/60 group-hover:text-white" />
            <span className="font-light tracking-[0.1em] text-xs uppercase">Gestion Clés</span>
          </Link>
          <Link to="/events" className="flex items-center gap-4 p-4 rounded-xl transition-all hover:bg-white/10 group">
            <Calendar size={20} className="text-white/60 group-hover:text-white" />
            <span className="font-light tracking-[0.1em] text-xs uppercase">Événements</span>
          </Link>
          <Link to="/advantages" className="flex items-center gap-4 p-4 rounded-xl transition-all hover:bg-white/10 group">
            <Gift size={20} className="text-white/60 group-hover:text-white" />
            <span className="font-light tracking-[0.1em] text-xs uppercase">Avantages</span>
          </Link>
          <div className="h-px bg-white/5 my-2 mx-4" />
          <Link to="/redemptions" className="flex items-center gap-4 p-4 rounded-xl transition-all bg-marginal-orange/10 border border-marginal-orange/20 group hover:bg-marginal-orange/20">
            <CheckSquare size={20} className="text-marginal-orange" />
            <span className="font-bold tracking-[0.1em] text-xs uppercase text-marginal-orange">Validation Rewards</span>
          </Link>
          <Link to="/checkin" className="flex items-center gap-4 p-4 rounded-xl transition-all hover:bg-white/10 group">
            <QrCode size={20} className="text-white/60 group-hover:text-white" />
            <span className="font-light tracking-[0.1em] text-xs uppercase">Check-In Event</span>
          </Link>
        </nav>
        <div className="p-6 border-t border-white/5">
          <button onClick={logout} className="flex items-center gap-4 p-4 w-full text-left rounded-xl transition-all hover:bg-red-500/10 text-red-400/80 hover:text-red-400 group">
            <LogOut size={20} />
            <span className="font-light tracking-[0.1em] text-xs uppercase">Déconnexion</span>
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent">
        <div className="max-w-7xl mx-auto p-12">
          {children}
        </div>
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
        <Route path="/users" element={<ProtectedRoute><Layout><Users /></Layout></ProtectedRoute>} />
        <Route path="/keys" element={<ProtectedRoute><Layout><Keys /></Layout></ProtectedRoute>} />
        <Route path="/events" element={<ProtectedRoute><Layout><Events /></Layout></ProtectedRoute>} />
        <Route path="/advantages" element={<ProtectedRoute><Layout><Advantages /></Layout></ProtectedRoute>} />
        <Route path="/redemptions" element={<ProtectedRoute><Layout><Redemptions /></Layout></ProtectedRoute>} />
        <Route path="/checkin" element={<ProtectedRoute><Layout><CheckIn /></Layout></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}
