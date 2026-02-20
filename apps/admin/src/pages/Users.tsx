import React, { useEffect, useState } from 'react';
import { useAuthStore } from '../store';
import { User, Key } from 'lucide-react';

export default function Users() {
    const [users, setUsers] = useState([]);
    const token = useAuthStore((s) => s.token);

    useEffect(() => {
        fetch('/api/admin/users', {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(r => r.json())
            .then(setUsers);
    }, [token]);

    return (
        <div className="animate-in fade-in duration-500">
            <header className="mb-12">
                <h1 className="text-4xl font-bold tracking-[0.1em] text-white uppercase italic">Membres</h1>
                <p className="text-white/40 mt-2 font-light tracking-widest text-xs uppercase">Gestion de la base d'utilisateurs</p>
            </header>

            <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-sm">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-white/10 text-[10px] font-bold tracking-widest text-white/40 uppercase">
                            <th className="p-6">Utilisateur</th>
                            <th className="p-6">Flammes</th>
                            <th className="p-6">Clés</th>
                            <th className="p-6">Date Inscription</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {users.map((u: any) => (
                            <tr key={u.id} className="hover:bg-white/5 transition-colors group">
                                <td className="p-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-marginal-orange/20 flex items-center justify-center text-marginal-orange">
                                            <User size={20} />
                                        </div>
                                        <div>
                                            <div className="font-bold text-white tracking-wide uppercase">{u.displayName}</div>
                                            <div className="text-xs text-white/40">{u.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-6">
                                    <span className="font-black text-marginal-orange">{u.flammesBalance}</span>
                                </td>
                                <td className="p-6">
                                    <div className="flex gap-2">
                                        {u.keys?.map((k: any) => (
                                            <div key={k.id} className="bg-white/10 px-2 py-1 rounded text-[9px] font-bold text-white/60">
                                                {k.keyPublicId}
                                            </div>
                                        ))}
                                        {(!u.keys || u.keys.length === 0) && <span className="text-white/20 text-[10px]">Aucune</span>}
                                    </div>
                                </td>
                                <td className="p-6 text-white/40 text-xs">
                                    {new Date(u.createdAt).toLocaleDateString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
