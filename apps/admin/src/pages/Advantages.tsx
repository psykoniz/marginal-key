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
    <div className="animate-in fade-in duration-500">
      <header className="mb-12 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold tracking-[0.1em] text-white uppercase italic">Avantages</h1>
          <p className="text-white/40 mt-2 font-light tracking-widest text-xs uppercase">Gérez les récompenses disponibles pour les détenteurs de clés</p>
        </div>
        <button className="bg-white text-marginal-blue px-6 py-3 rounded-xl font-bold text-xs tracking-widest uppercase hover:bg-marginal-orange hover:text-white transition-all">
          Ajouter une Récompense
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {advantages.map((adv: any) => (
          <div key={adv.id} className="bg-white/5 border border-white/10 p-8 rounded-3xl flex justify-between items-center group hover:bg-white/10 transition-all backdrop-blur-sm">
            <div className="flex-1 pr-6 border-r border-white/10">
              <h3 className="text-xl font-bold tracking-wider text-white mb-2">{adv.title}</h3>
              <p className="text-white/40 text-[10px] font-light tracking-wide leading-relaxed uppercase">{adv.description}</p>
            </div>
            <div className="pl-8 text-right min-w-[120px]">
              <div className="text-marginal-orange font-black text-3xl drop-shadow-[0_0_15px_rgba(255,68,0,0.4)]">{adv.costFlammes}</div>
              <div className="text-[9px] font-bold tracking-[0.2em] text-white/40 uppercase mt-1">Flammes</div>
            </div>
          </div>
        ))}

        {advantages.length === 0 && (
          <div className="col-span-full py-20 border border-dashed border-white/10 rounded-3xl text-center text-white/20 uppercase tracking-[0.3em] font-light text-xs">
            Aucun avantage configuré
          </div>
        )}
      </div>
    </div>
  );
}
