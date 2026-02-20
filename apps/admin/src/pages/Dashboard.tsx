import React, { useEffect, useState } from 'react';
import { useAuthStore } from '../store';

export default function Dashboard() {
  const [stats, setStats] = useState({ userCount: 0, keyCount: 0, tapCount: 0 });
  const token = useAuthStore((s) => s.token);

  useEffect(() => {
    fetch('/api/admin/stats', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(r => r.json())
      .then(setStats);
  }, [token]);

  return (
    <div className="animate-in fade-in duration-700">
      <header className="mb-12">
        <h1 className="text-4xl font-bold tracking-[0.1em] text-white uppercase italic">Dashboard</h1>
        <p className="text-white/40 mt-2 font-light tracking-widest text-xs uppercase">Vue d'ensemble de l'écosystème Marginal</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm group hover:border-white/20 transition-all">
          <h3 className="text-white/40 text-[10px] font-bold tracking-[0.2em] uppercase mb-4">Utilisateurs Totaux</h3>
          <p className="text-5xl font-bold tracking-tight text-white group-hover:scale-105 transition-transform origin-left">{stats.userCount}</p>
          <div className="mt-6 h-1 w-12 bg-white/20 rounded-full" />
        </div>

        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm group hover:border-marginal-orange/30 transition-all">
          <h3 className="text-white/40 text-[10px] font-bold tracking-[0.2em] uppercase mb-4 text-marginal-orange/60">Clés Actives</h3>
          <p className="text-5xl font-bold tracking-tight text-marginal-orange group-hover:scale-105 transition-transform origin-left">{stats.keyCount}</p>
          <div className="mt-6 h-1 w-12 bg-marginal-orange/30 rounded-full" />
        </div>

        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm group hover:border-white/20 transition-all">
          <h3 className="text-white/40 text-[10px] font-bold tracking-[0.2em] uppercase mb-4">Total Taps</h3>
          <p className="text-5xl font-bold tracking-tight text-white group-hover:scale-105 transition-transform origin-left">{stats.tapCount}</p>
          <div className="mt-6 h-1 w-12 bg-white/20 rounded-full" />
        </div>
      </div>

      <div className="mt-12 group bg-white/5 border border-white/10 p-12 rounded-3xl border-dashed hover:border-white/20 transition-all cursor-default overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-marginal-orange/5 blur-[100px] rounded-full -mr-32 -mt-32" />
        <p className="text-center text-white/20 text-[10px] font-black tracking-[0.4em] uppercase relative z-10">Statistiques temps réel actives</p>
      </div>
    </div>
  );
}
