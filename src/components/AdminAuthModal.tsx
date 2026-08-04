import React, { useState } from 'react';
import { useCatalog } from '../context/CatalogContext';
import { ShieldCheck, Lock, Key, X, AlertCircle } from 'lucide-react';

export const AdminAuthModal: React.FC = () => {
  const { isAdminAuthModalOpen, setIsAdminAuthModalOpen, authenticateAdmin } = useCatalog();
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  if (!isAdminAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = authenticateAdmin(pin);
    if (!success) {
      setError(true);
    } else {
      setError(false);
      setPin('');
    }
  };

  const handleQuickBypass = () => {
    authenticateAdmin('admin123');
    setPin('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md p-6 sm:p-8 shadow-2xl relative text-slate-100 animate-fadeIn">
        
        <button
          onClick={() => setIsAdminAuthModalOpen(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 p-2 rounded-xl"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center space-y-3">
          <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-2xl flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>

          <h2 className="text-xl font-black text-white">Admin Authentication</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Enter admin passcode to unlock full CMS product editing, tier modification, and inquiry management.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Admin Passcode
            </label>
            <div className="relative">
              <Key className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                autoFocus
                placeholder="Enter passcode (e.g. admin123)"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  setError(false);
                }}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:border-amber-500 outline-none font-mono"
              />
            </div>
            {error && (
              <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1 font-semibold">
                <AlertCircle className="w-3.5 h-3.5" /> Incorrect passcode. Try "admin123".
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Unlock Admin Access</span>
          </button>

          {/* Demo Bypass Link */}
          <div className="pt-2 text-center border-t border-slate-800">
            <button
              type="button"
              onClick={handleQuickBypass}
              className="text-[11px] text-amber-400 hover:text-amber-300 underline font-semibold"
            >
              Demo Quick Access (Use "admin123")
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
