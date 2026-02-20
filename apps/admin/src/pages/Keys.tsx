import React, { useEffect, useState } from 'react';
import { useAuthStore } from '../store';
import { QrCode, Plus } from 'lucide-react';

export default function Keys() {
    const [keys, setKeys] = useState([]);
    const [newKey, setNewKey] = useState({ keyPublicId: '', claimCode: '' });
    const [loading, setLoading] = useState(false);
    const token = useAuthStore((s) => s.token);

    const fetchKeys = () => {
        fetch('/api/admin/keys', {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(r => r.json())
            .then(setKeys);
    };

    useEffect(() => {
        fetchKeys();
    }, [token]);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch('/api/admin/keys', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(newKey),
            });
            if (!res.ok) throw new Error('Erreur création');
            setNewKey({ keyPublicId: '', claimCode: '' });
            fetchKeys();
        } catch (err) {
            alert(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="animate-in fade-in duration-500">
            <header className="mb-12">
                <h1 className="text-4xl font-bold tracking-[0.1em] text-white uppercase italic">Clés Physiques</h1>
                <p className="text-white/40 mt-2 font-light tracking-widest text-xs uppercase">Enregistrez les puces NFC Marginal</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-1">
                    <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-xl">
                        <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-white/60 mb-8 border-b border-white/5 pb-4">Ajouter une Clé</h2>
                        <form onSubmit={handleCreate} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold tracking-widest text-white/40 uppercase">Public ID (NFC)</label>
                                <input
                                    type="text"
                                    value={newKey.keyPublicId}
                                    onChange={e => setNewKey({ ...newKey, keyPublicId: e.target.value })}
                                    className="w-full bg-white text-marginal-blue p-4 rounded-xl font-medium focus:ring-2 focus:ring-marginal-orange outline-none"
                                    placeholder="e.g. KEY-042"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold tracking-widest text-white/40 uppercase">Code de Claim</label>
                                <input
                                    type="text"
                                    value={newKey.claimCode}
                                    onChange={e => setNewKey({ ...newKey, claimCode: e.target.value })}
                                    className="w-full bg-white text-marginal-blue p-4 rounded-xl font-medium focus:ring-2 focus:ring-marginal-orange outline-none"
                                    placeholder="Code secret"
                                    required
                                />
                            </div>
                            <button
                                disabled={loading}
                                className="w-full bg-marginal-orange text-white py-4 rounded-xl font-bold tracking-[0.1em] hover:bg-white hover:text-marginal-blue transition-all uppercase flex items-center justify-center gap-2"
                            >
                                <Plus size={18} /> {loading ? 'Création...' : 'Créer la clé'}
                            </button>
                        </form>
                    </div>
                </div>

                <div className="lg:col-span-2 space-y-4">
                    {keys.map((k: any) => (
                        <div key={k.id} className="bg-white/5 border border-white/10 p-5 rounded-2xl flex justify-between items-center group">
                            <div className="flex items-center gap-6">
                                <div className={`p-3 rounded-xl ${k.status === 'CLAIMED' ? 'bg-green-500/10 text-green-400' : 'bg-white/10 text-white/40'}`}>
                                    <QrCode size={24} />
                                </div>
                                <div>
                                    <div className="font-bold tracking-widest text-white uppercase">{k.keyPublicId}</div>
                                    <div className="text-[10px] text-white/20 mt-1 uppercase">Claim Code: <span className="text-white/40">{k.claimCodeHash}</span></div>
                                </div>
                            </div>
                            <div className="text-right">
                                {k.status === 'CLAIMED' ? (
                                    <div className="text-[10px] font-bold text-green-400/60 uppercase">Possédée par {k.owner?.displayName}</div>
                                ) : (
                                    <div className="text-[10px] font-bold text-white/20 uppercase tracking-widest italic">Disponible</div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
