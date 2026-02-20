import React, { useEffect, useState } from 'react';
import { useAuthStore } from '../store';

export default function Advantages() {
  const [advantages, setAdvantages] = useState([]);
  const token = useAuthStore((s) => s.token);

  useEffect(() => {
    fetch('/api/advantages', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(r => r.json())
      .then(setAdvantages);
  }, [token]);

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Advantages</h1>
        <button className="bg-slate-900 text-white px-4 py-2 rounded-md">Create Advantage</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {advantages.map((a: any) => (
          <div key={a.id} className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-xl font-bold">{a.title}</h3>
            <p className="text-gray-600 mt-2">{a.description}</p>
            <div className="mt-4 flex justify-between items-center">
              <span className="font-bold text-orange-500">{a.costFlammes} Flammes</span>
              <span className="text-sm text-gray-400">{a.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
