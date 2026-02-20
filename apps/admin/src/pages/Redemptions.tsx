import React, { useState } from 'react';
import { useAuthStore } from '../store';
import { Ticket, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Redemptions() {
    const [code, setCode] = useState('');
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const token = useAuthStore((s) => s.token);

    const handleValidate = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setResult(null);
        try {
            const res = await fetch('/api/admin/redemptions/validate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ code }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);
            setResult({ success: true, ...data.redemption });
            setCode('');
        } catch (err: any) {
            setResult({ success: false, error: err.message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="animate-in fade-in duration-500">
            <header className="mb-12 text-center">
                <h1 className="text-4xl font-bold tracking-[0.1em] text-white uppercase italic">Validation</h1>
                <p className="text-white/40 mt-2 font-light tracking-widest text-xs uppercase text-center">Vérifiez les coupons Avantages des utilisateurs</p>
            </header>

            <div className="max-w-xl mx-auto">
                <div className="bg-white/5 border border-white/10 p-10 rounded-3xl backdrop-blur-xl shadow-2xl">
                    <form onSubmit={handleValidate} className="space-y-8">
                        <div className="space-y-4">
                            <label className="block text-center text-xs font-bold tracking-[0.4em] text-white/40 uppercase">Entrer le code coupon</label>
                            <input
                                type="text"
                                value={code}
                                onChange={e => setCode(e.target.value.toUpperCase())}
                                placeholder="X7Y2Z9..."
                                className="w-full bg-white text-marginal-blue text-center text-3xl font-black py-8 rounded-2xl focus:ring-4 focus:ring-marginal-orange outline-none transition-all placeholder:text-marginal-blue/20"
                                required
                            />
                        </div>

                        <button
                            disabled={loading}
                            className="w-full bg-marginal-orange text-white py-6 rounded-2xl font-black tracking-[0.3em] hover:bg-white hover:text-marginal-blue transition-all transform active:scale-95 shadow-xl shadow-marginal-orange/20 uppercase text-lg"
                        >
                            {loading ? 'Vérification...' : 'Valider le coupon'}
                        </button>
                    </form>

                    {result && (
                        <div className={`mt-10 p-8 rounded-2xl border animate-in zoom-in duration-300 ${result.success ? 'bg-green-500/10 border-green-500/20' : 'bg-red-500/10 border-red-500/20'}`}>
                            <div className="flex flex-col items-center text-center">
                                {result.success ? (
                                    <>
                                        <CheckCircle2 size={48} className="text-green-400 mb-4" />
                                        <h3 className="text-xl font-bold text-green-400 uppercase tracking-widest mb-2">Coupon Validé !</h3>
                                        <div className="bg-white/5 p-4 rounded-xl mt-4 w-full">
                                            <p className="text-white font-bold text-lg uppercase tracking-wider">{result.advantage?.title}</p>
                                            <p className="text-white/40 text-[10px] mt-1 uppercase">Bénéficiaire: {result.user?.displayName}</p>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <AlertCircle size={48} className="text-red-400 mb-4" />
                                        <h3 className="text-xl font-bold text-red-400 uppercase tracking-widest mb-2">Erreur</h3>
                                        <p className="text-red-400/80 font-medium">{result.error.toUpperCase()}</p>
                                    </>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                <div className="mt-12 text-center">
                    <Ticket size={80} className="text-white/5 mx-auto mb-4" />
                    <p className="text-white/20 text-[10px] font-bold tracking-[0.4em] uppercase">Marginal Rewards System</p>
                </div>
            </div>
        </div>
    );
}
