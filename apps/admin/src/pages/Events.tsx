import React, { useEffect, useState } from 'react';
import { useAuthStore } from '../store';

export default function Events() {
  const [events, setEvents] = useState([]);
  const token = useAuthStore((s) => s.token);

  useEffect(() => {
    fetch('/api/events', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(r => r.json())
      .then(setEvents);
  }, [token]);

  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-12 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold tracking-[0.1em] text-white uppercase italic">Événements</h1>
          <p className="text-white/40 mt-2 font-light tracking-widest text-xs uppercase">Gérez la présence physique de Marginal</p>
        </div>
        <button className="bg-white text-marginal-blue px-6 py-3 rounded-xl font-bold text-xs tracking-widest uppercase hover:bg-marginal-orange hover:text-white transition-all">
          Nouvel Événement
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {events.map((event: any) => (
          <div key={event.id} className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden group hover:border-white/20 transition-all backdrop-blur-sm">
            <div className="h-32 bg-gradient-to-br from-marginal-blue to-blue-900/50 relative p-6 flex flex-col justify-end">
              <div className="absolute top-4 right-4 bg-marginal-orange text-white text-[10px] font-black px-2 py-1 rounded shadow-lg shadow-marginal-orange/20">
                +{event.pointsAward} FLAMMES
              </div>
              <h3 className="text-white font-bold tracking-wider text-xl">{event.title}</h3>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3 text-white/60 text-[10px] tracking-widest uppercase">
                <span className="bg-white/5 border border-white/5 p-2 rounded-lg text-white/80">📍 {event.city}, {event.venue}</span>
              </div>
              <div className="flex items-center gap-3 text-white/40 text-[9px] tracking-[0.2em] uppercase">
                <span>📅 {new Date(event.startsAt).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
              </div>
              <div className="pt-4 flex gap-2">
                <button className="flex-1 bg-white/5 border border-white/5 py-3 rounded-xl text-[10px] font-bold tracking-widest uppercase hover:bg-white/10 transition-all text-white/60 hover:text-white">Détails</button>
                <button className="flex-1 bg-white/5 border border-white/10 py-3 rounded-xl text-[10px] font-bold tracking-widest uppercase hover:bg-white hover:text-marginal-blue transition-all">Modifier</button>
              </div>
            </div>
          </div>
        ))}

        {events.length === 0 && (
          <div className="col-span-full py-20 border border-dashed border-white/10 rounded-3xl text-center text-white/20 uppercase tracking-[0.3em] font-light text-xs">
            Aucun événement programmé
          </div>
        )}
      </div>
    </div>
  );
}
