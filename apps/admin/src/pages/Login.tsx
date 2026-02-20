import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const setAuth = useAuthStore((s) => s.setAuth);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      if (data.user.role !== 'ADMIN') throw new Error('Accès réservé aux administrateurs');
      setAuth(data.token, data.user);
      navigate('/');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-marginal-blue p-6">
      <div className="w-full max-w-md bg-white/5 border border-white/10 p-10 rounded-3xl backdrop-blur-xl shadow-2xl">
        <div className="flex justify-center mb-10">
          <img src="/admin/assets/logo-white.png" alt="Marginal" className="h-12 object-contain" />
        </div>
        <h2 className="text-xl font-light tracking-[0.2em] text-center mb-10 text-white/80 uppercase">Administration</h2>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-medium tracking-widest text-white/40 uppercase ml-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-white text-marginal-blue p-4 rounded-xl font-medium focus:ring-2 focus:ring-marginal-orange outline-none transition-all"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-medium tracking-widest text-white/40 uppercase ml-1">Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-white text-marginal-blue p-4 rounded-xl font-medium focus:ring-2 focus:ring-marginal-orange outline-none transition-all"
              required
            />
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-xs text-center font-medium">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-white text-marginal-blue py-4 rounded-xl font-bold tracking-[0.1em] hover:bg-marginal-orange hover:text-white transition-all transform active:scale-[0.98] uppercase"
          >
            Se Connecter
          </button>
        </form>
      </div>
    </div>
  );
}
