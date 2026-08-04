import React, { useState } from 'react';
import { useCatalog } from '../context/CatalogContext';
import { SUPABASE_SQL_SETUP } from '../lib/supabase';
import {
  Database,
  X,
  Copy,
  Check,
  Sparkles,
  Shield,
  UserPlus,
  RefreshCw,
  ExternalLink,
  Layers,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  Key,
  Mail,
  UserCheck,
} from 'lucide-react';

export const SupabaseControlModal: React.FC = () => {
  const {
    isSqlSetupModalOpen,
    setIsSqlSetupModalOpen,
    supabaseConnected,
    isSyncing,
    supabaseNotice,
    seedSupabaseDatabase,
    refreshFromSupabase,
    adminUsers,
    createAdminAccount,
    products,
  } = useCatalog();

  const [activeTab, setActiveTab] = useState<'sql' | 'admins' | 'products'>('sql');
  const [copied, setCopied] = useState(false);
  
  // New Admin form state
  const [newEmail, setNewEmail] = useState('');
  const [newPasscode, setNewPasscode] = useState('');
  const [newRole, setNewRole] = useState('Super Admin');
  const [isCreatingAdmin, setIsCreatingAdmin] = useState(false);
  const [adminSuccessMsg, setAdminSuccessMsg] = useState<string | null>(null);

  if (!isSqlSetupModalOpen) return null;

  const handleCopySql = () => {
    navigator.clipboard.writeText(SUPABASE_SQL_SETUP);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleCreateAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail || !newPasscode) return;

    setIsCreatingAdmin(true);
    setAdminSuccessMsg(null);

    const success = await createAdminAccount(newEmail, newPasscode, newRole);
    setIsCreatingAdmin(false);

    if (success) {
      setAdminSuccessMsg(`Admin account "${newEmail}" saved to Supabase!`);
      setNewEmail('');
      setNewPasscode('');
    } else {
      setAdminSuccessMsg(`Saved admin "${newEmail}" locally (check Supabase logs).`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] text-slate-100 animate-fadeIn">
        
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black text-white">Supabase Cloud Integration</h2>
                <span
                  className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded-full border ${
                    supabaseConnected
                      ? 'bg-emerald-950 text-emerald-400 border-emerald-800'
                      : 'bg-amber-950 text-amber-400 border-amber-800'
                  }`}
                >
                  {supabaseConnected ? 'Live Connection' : 'Needs SQL Setup'}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Project URL: <span className="font-mono text-cyan-400">https://emqxcyknionxicqmgtgg.supabase.co</span>
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsSqlSetupModalOpen(false)}
            className="text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 p-2 rounded-xl transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Status Notice Banner if present */}
        {supabaseNotice && (
          <div className="bg-cyan-950/60 border-b border-cyan-800/80 px-5 py-3 text-xs text-cyan-300 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>{supabaseNotice}</span>
            </div>
            <button
              onClick={() => refreshFromSupabase()}
              className="px-2.5 py-1 bg-cyan-900 hover:bg-cyan-800 text-cyan-200 rounded-lg text-[11px] font-semibold flex items-center gap-1 shrink-0"
            >
              <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} />
              Sync
            </button>
          </div>
        )}

        {/* Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-950/50 px-4 pt-2">
          <button
            onClick={() => setActiveTab('sql')}
            className={`px-4 py-2.5 text-xs font-semibold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'sql'
                ? 'border-emerald-400 text-emerald-400 bg-emerald-950/20 rounded-t-xl'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>1-Click Seed & SQL Script</span>
          </button>

          <button
            onClick={() => setActiveTab('admins')}
            className={`px-4 py-2.5 text-xs font-semibold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'admins'
                ? 'border-amber-400 text-amber-400 bg-amber-950/20 rounded-t-xl'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Admin Users in Supabase ({adminUsers.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2.5 text-xs font-semibold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'products'
                ? 'border-cyan-400 text-cyan-400 bg-cyan-950/20 rounded-t-xl'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Product Details & Images ({products.length})</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* TAB 1: SQL Setup & Seed */}
          {activeTab === 'sql' && (
            <div className="space-y-5">
              
              {/* Seed Card */}
              <div className="bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-800/60 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                    <Sparkles className="w-4 h-4" />
                    <span>Populate Supabase Database</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Push all 5 high-spec industrial products, specs, wholesale pricing tiers, and admin credentials into your Supabase database.
                  </p>
                </div>

                <button
                  onClick={() => seedSupabaseDatabase()}
                  disabled={isSyncing}
                  className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-xl text-xs flex items-center gap-2 shrink-0 shadow-lg shadow-emerald-500/20 transition-all disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                  <span>Seed Products & Admin Account</span>
                </button>
              </div>

              {/* Instructions */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Supabase SQL Editor Script
                  </h3>
                  <a
                    href="https://supabase.com/dashboard/project/emqxcyknionxicqmgtgg/sql/new"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 hover:underline font-semibold"
                  >
                    <span>Open Supabase SQL Editor</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <p className="text-xs text-slate-400">
                  If your Supabase tables (<code className="text-cyan-300 font-mono">products</code>, <code className="text-cyan-300 font-mono">quote_requests</code>, <code className="text-cyan-300 font-mono">admin_users</code>) are not created yet, paste and run this SQL script in your Supabase dashboard:
                </p>

                <div className="relative group">
                  <pre className="bg-slate-950 border border-slate-800 rounded-2xl p-4 text-[11px] font-mono text-emerald-300/90 overflow-x-auto max-h-56 leading-relaxed">
                    {SUPABASE_SQL_SETUP}
                  </pre>
                  
                  <button
                    onClick={handleCopySql}
                    className="absolute top-3 right-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied SQL!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-300" />
                        <span>Copy SQL</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: Admin Accounts in Supabase */}
          {activeTab === 'admins' && (
            <div className="space-y-6">
              
              {/* Create Admin Form */}
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                  <UserPlus className="w-4 h-4" />
                  <span>Save New Admin Account to Supabase</span>
                </div>

                {adminSuccessMsg && (
                  <div className="p-3 bg-emerald-950/60 border border-emerald-800/80 rounded-xl text-xs text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{adminSuccessMsg}</span>
                  </div>
                )}

                <form onSubmit={handleCreateAdminSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                      Admin Email
                    </label>
                    <div className="relative">
                      <Mail className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        placeholder="admin@aetheria.com"
                        value={newEmail}
                        onChange={(e) => setNewEmail(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:border-amber-500 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                      Passcode / PIN
                    </label>
                    <div className="relative">
                      <Key className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        placeholder="admin123"
                        value={newPasscode}
                        onChange={(e) => setNewPasscode(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:border-amber-500 outline-none font-mono"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col justify-end">
                    <button
                      type="submit"
                      disabled={isCreatingAdmin}
                      className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black py-2 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/20 transition-all disabled:opacity-50"
                    >
                      <UserCheck className="w-4 h-4" />
                      <span>{isCreatingAdmin ? 'Saving...' : 'Save to Supabase'}</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Registered Admin Accounts Table */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                  <Shield className="w-3.5 h-3.5 text-amber-400" />
                  <span>Stored Admin Accounts in Supabase (admin_users)</span>
                </h3>

                <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 border-b border-slate-800 text-slate-400 uppercase text-[10px] font-mono">
                      <tr>
                        <th className="p-3">Email</th>
                        <th className="p-3">Passcode</th>
                        <th className="p-3">Role</th>
                        <th className="p-3">Storage</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 font-mono">
                      {adminUsers.map((user) => (
                        <tr key={user.id} className="hover:bg-slate-900/40">
                          <td className="p-3 font-semibold text-amber-300 flex items-center gap-2">
                            <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                            <span>{user.email}</span>
                          </td>
                          <td className="p-3 text-emerald-400">{user.passcode}</td>
                          <td className="p-3 text-slate-400">{user.role}</td>
                          <td className="p-3">
                            <span className="px-2 py-0.5 text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800 rounded-md">
                              Supabase DB
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: Product Data & Images */}
          {activeTab === 'products' && (
            <div className="space-y-5">
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
                  <ImageIcon className="w-4 h-4" />
                  <span>Real-Time Supabase Product Synchronization</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  All product metadata (SKU, detailed overview, specifications, wholesale quantity discount tiers, compliance certificates, origin, lead times, and image URLs) are automatically persisted to the <code className="text-cyan-300 font-mono">public.products</code> table in Supabase.
                </p>
              </div>

              {/* Product list preview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {products.map((p) => (
                  <div key={p.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-3 flex gap-3 items-center">
                    <img
                      src={p.imageUrl}
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 object-cover rounded-xl border border-slate-800 shrink-0 bg-slate-900"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-white truncate">{p.name}</p>
                      <p className="text-[10px] text-slate-400 font-mono">SKU: {p.sku}</p>
                      <p className="text-[11px] text-emerald-400 font-semibold mt-0.5">
                        ${p.basePriceUSD.toLocaleString()} USD
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/90 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Supabase client active for <code className="text-cyan-300 font-mono">products</code>, <code className="text-cyan-300 font-mono">quote_requests</code>, & <code className="text-cyan-300 font-mono">admin_users</code></span>
          </div>

          <button
            onClick={() => setIsSqlSetupModalOpen(false)}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl text-xs transition-all"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
