import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../store';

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
      setMessage(`Success! Awarded ${data.pointsAwarded} Flammes.`);
      setKeyId('');
    } catch (err: any) {
      setMessage(`Error: ${err.message}`);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Event Check-In</h1>
      <div className="bg-white p-6 rounded-xl shadow-sm max-w-md">
        <form onSubmit={handleCheckIn} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Select Event</label>
            <select 
              value={selectedEvent} 
              onChange={e => setSelectedEvent(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
            >
              {events.map((e: any) => (
                <option key={e.id} value={e.id}>{e.title}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Key Public ID</label>
            <input 
              type="text" 
              value={keyId} 
              onChange={e => setKeyId(e.target.value)} 
              placeholder="e.g. KEY-001"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border" 
              required 
            />
          </div>
          <button type="submit" className="w-full bg-slate-900 text-white p-2 rounded-md hover:bg-slate-800">
            Check In Key
          </button>
        </form>
        {message && (
          <div className={`mt-4 p-3 rounded ${message.startsWith('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}
