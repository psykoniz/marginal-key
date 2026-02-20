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
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Events</h1>
        <button className="bg-slate-900 text-white px-4 py-2 rounded-md">Create Event</button>
      </div>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">City</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Points</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {events.map((e: any) => (
              <tr key={e.id}>
                <td className="px-6 py-4 whitespace-nowrap">{e.title}</td>
                <td className="px-6 py-4 whitespace-nowrap">{e.city}</td>
                <td className="px-6 py-4 whitespace-nowrap">{new Date(e.startsAt).toLocaleDateString()}</td>
                <td className="px-6 py-4 whitespace-nowrap">{e.pointsAward}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
