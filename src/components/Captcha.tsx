import React, { useState, useEffect } from 'react';
import { ShieldCheck, RefreshCw } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface CaptchaProps {
  onVerify: (success: boolean) => void;
  className?: string;
}

export const Captcha: React.FC<CaptchaProps> = ({ onVerify, className }) => {
  const [captcha, setCaptcha] = useState<{ id: string; question: string } | null>(null);
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [verified, setVerified] = useState(false);

  const fetchCaptcha = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/captcha');
      const data = await res.json();
      setCaptcha(data);
    } catch (err) {
      setError('Gagal memuat captcha');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCaptcha();
  }, []);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!captcha || !answer) return;

    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/captcha/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: captcha.id, answer }),
      });
      const data = await res.json();
      if (data.success) {
        setVerified(true);
        onVerify(true);
      } else {
        setError(data.message);
        fetchCaptcha();
        setAnswer('');
      }
    } catch (err) {
      setError('Terjadi kesalahan verifikasi');
    } finally {
      setLoading(false);
    }
  };

  if (verified) {
    return (
      <div className={cn("flex items-center gap-2 text-emerald-600 font-medium p-3 bg-emerald-50 rounded-lg border border-emerald-100", className)}>
        <ShieldCheck className="w-5 h-5" />
        <span>Verifikasi Berhasil</span>
      </div>
    );
  }

  return (
    <div className={cn("p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-4", className)}>
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-700 uppercase tracking-wider">Verifikasi Keamanan</label>
        <button 
          onClick={fetchCaptcha}
          disabled={loading}
          className="p-1 hover:bg-slate-200 rounded-full transition-colors"
          title="Refresh Captcha"
        >
          <RefreshCw className={cn("w-4 h-4 text-slate-500", loading && "animate-spin")} />
        </button>
      </div>
      
      <div className="flex flex-col gap-3">
        <div className="text-lg font-mono bg-white p-3 rounded border border-slate-200 text-center select-none">
          {captcha?.question || 'Memuat...'}
        </div>
        
        <form onSubmit={handleVerify} className="flex gap-2">
          <input
            type="number"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Jawaban"
            className="flex-1 px-3 py-2 rounded border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            required
          />
          <button
            type="submit"
            disabled={loading || !answer}
            className="px-4 py-2 bg-blue-600 text-white rounded font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            Cek
          </button>
        </form>
      </div>
      
      {error && <p className="text-xs text-red-500 font-medium">{error}</p>}
    </div>
  );
};
