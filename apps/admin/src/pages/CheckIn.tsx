import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../store';
import { QrCode } from 'lucide-react';

export default function CheckIn() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState('');
  const [keyId, setKeyId] = useState('');
  const [message, setMessage] = useState('');
  const token = useAuthStore((s) => s.token);

  useEffect(() => {
    fetch('/api/events', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(r => r.json())
      .then(data => {
        setEvents(data);
        if (data.length > 0) setSelectedEvent(data[0].id);
      });
  }, [token]);

  const handleCheckIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await fetch(`/api/events/${selectedEvent}/checkin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ keyPublicId: keyId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setMessage(`FÉLICITATIONS ! ${data.pointsAwarded} FLAMMES ACCORDÉES.`);
      setKeyId('');
    } catch (err: any) {
      setMessage(`ERREUR : ${err.message.toUpperCase()}`);
    }
  };

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      <header className="mb-12">
        <h1 className="text-4xl font-bold tracking-[0.1em] text-white uppercase italic">Check-In</h1>
        <p className="text-white/40 mt-2 font-light tracking-widest text-xs uppercase">Validez les clés des participants et attribuez des flammes</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="bg-white/5 border border-white/10 p-10 rounded-3xl backdrop-blur-xl shadow-2xl">
          <form onSubmit={handleCheckIn} className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest text-white/40 uppercase ml-1">Sélectionner l'Événement</label>
              <select
                value={selectedEvent}
                onChange={e => setSelectedEvent(e.target.value)}
                className="w-full bg-white text-marginal-blue p-4 rounded-xl font-medium focus:ring-2 focus:ring-marginal-orange outline-none transition-all appearance-none cursor-pointer"
              >
                {events.map((e: any) => (
                  <option key={e.id} value={e.id}>{e.title}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest text-white/40 uppercase ml-1">Public ID de la Clé</label>
              <input
                type="text"
                value={keyId}
                onChange={e => setKeyId(e.target.value)}
                placeholder="e.g. KEY-001"
                className="w-full bg-white text-marginal-blue p-4 rounded-xl font-medium focus:ring-2 focus:ring-marginal-orange outline-none transition-all"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-marginal-orange text-white py-5 rounded-xl font-black tracking-[0.2em] hover:bg-white hover:text-marginal-blue transition-all transform active:scale-[0.98] shadow-lg shadow-marginal-orange/20 uppercase"
            >
              Scanner / Valider
            </button>
          </form>

          {message && (
            <div className={`mt-8 p-5 rounded-2xl border text-sm font-bold tracking-wider text-center ${message.startsWith('ERREUR') ? 'bg-red-500/10 border-red-500/20 text-red-400' : 'bg-green-500/10 border-green-500/20 text-green-400'}`}>
              {message}
            </div>
          )}
        </div>

        <div className="hidden lg:block relative">
          <div className="absolute inset-0 bg-gradient-to-br from-marginal-orange/10 to-transparent rounded-3xl animate-pulse" />
          <div className="relative h-full border border-white/5 rounded-3xl flex items-center justify-center p-12 text-center">
            <div>
              <QrCode size={120} className="text-white/10 mx-auto mb-6" />
              <p className="text-white/20 text-xs font-light tracking-[0.3em] uppercase max-w-[200px] mx-auto leading-relaxed">
                Utilisez ce module pour valider les tokens physiques lors des événements
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
