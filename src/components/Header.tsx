import React from 'react';
import { useCatalog } from '../context/CatalogContext';
import { CURRENCIES } from '../utils/currency';
import { CurrencyKey, ProductCategory } from '../types';
import {
  ShieldCheck,
  ShieldAlert,
  Search,
  Globe,
  PlusCircle,
  FileText,
  Building2,
  Inbox,
  Sparkles,
  Layers,
  ChevronRight,
  SlidersHorizontal,
  Database,
  RefreshCw,
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    selectedCategory,
    setSelectedCategory,
    categories,
    adminMode,
    toggleAdminMode,
    currency,
    setCurrency,
    searchQuery,
    setSearchQuery,
    setIsAddModalOpen,
    quoteRequests,
    setIsAdminInquiriesOpen,
    activeView,
    backToCatalog,
    resetToDefaultData,
    supabaseConnected,
    isSyncing,
    refreshFromSupabase,
    setIsSqlSetupModalOpen,
  } = useCatalog();


  const handleCategoryClick = (cat: string) => {
    setSelectedCategory(cat);
    if (activeView === 'detail') {
      backToCatalog();
    }
  };

  return (
    <header className="bg-slate-900 text-white sticky top-0 z-40 border-b border-slate-800 shadow-xl">
      {/* Admin Mode Top Banner if Active */}
      {adminMode && (
        <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-slate-950 px-4 py-2 text-xs md:text-sm font-medium shadow-inner flex flex-wrap items-center justify-between gap-2 border-b border-amber-400">
          <div className="flex items-center gap-2">
            <span className="bg-slate-950 text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded tracking-wider uppercase">
              Admin Mode Active
            </span>
            <span>
              Edit buttons enabled on all cards & detail pages. State changes persist in live environment.
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="bg-slate-950 hover:bg-slate-900 text-amber-300 hover:text-amber-200 px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1 transition-colors border border-amber-400/30"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              Add Product
            </button>
            <button
              onClick={() => setIsAdminInquiriesOpen(true)}
              className="bg-slate-950 hover:bg-slate-900 text-amber-300 hover:text-amber-200 px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1 transition-colors border border-amber-400/30 relative"
            >
              <Inbox className="w-3.5 h-3.5" />
              RFQs ({quoteRequests.length})
            </button>
            <button
              onClick={resetToDefaultData}
              title="Reset Catalog to Factory Mock Data"
              className="bg-amber-900/40 hover:bg-amber-900/60 text-amber-950 px-2 py-1 rounded text-[11px] font-bold border border-amber-800/40"
            >
              Reset Data
            </button>
            <button
              onClick={toggleAdminMode}
              className="bg-amber-950 text-amber-100 hover:bg-slate-900 px-2.5 py-1 rounded text-xs font-semibold transition-colors"
            >
              Exit Admin
            </button>
          </div>
        </div>
      )}

      {/* Main Top Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Company Branding */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={backToCatalog}>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500 via-teal-500 to-emerald-600 flex items-center justify-center text-slate-950 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <Building2 className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black tracking-tight text-white font-sans">
                  AETHERIA
                </h1>
                <span className="bg-cyan-500/10 text-cyan-400 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-cyan-500/30">
                  Global Export
                </span>
              </div>
              <p className="text-xs font-medium text-slate-400 tracking-wide">
                Aetheria Engineering Products
              </p>
            </div>
          </div>

          {/* Search Bar (Desktop / Tablet) */}
          <div className="hidden md:flex flex-1 max-w-md mx-4 relative">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search SKU, HS code, specs or product name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-800/80 hover:bg-slate-800 focus:bg-slate-950 text-slate-100 text-xs rounded-xl pl-10 pr-8 py-2.5 border border-slate-700/80 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all placeholder:text-slate-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs font-bold"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Supabase Status & Setup Button */}
            <button
              onClick={() => setIsSqlSetupModalOpen(true)}
              title="Supabase Database Status & Admin Accounts (Click to manage)"
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                supabaseConnected
                  ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800/80 hover:bg-emerald-900/80'
                  : 'bg-amber-950/60 text-amber-400 border-amber-800/80 hover:bg-amber-900/80'
              }`}
            >
              <Database className={`w-3.5 h-3.5 ${supabaseConnected ? 'text-emerald-400' : 'text-amber-400'}`} />
              <span className="hidden sm:inline">
                {supabaseConnected ? 'Supabase Database' : 'Supabase Setup'}
              </span>
              <RefreshCw className={`w-3 h-3 text-slate-400 ${isSyncing ? 'animate-spin text-emerald-400' : ''}`} />
            </button>

            {/* Currency Selector */}
            <div className="flex items-center bg-slate-800/90 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-300">
              <Globe className="w-3.5 h-3.5 text-cyan-400 mr-1.5 hidden sm:block" />
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyKey)}
                className="bg-transparent text-xs font-semibold text-white focus:outline-none cursor-pointer"
              >
                {(Object.keys(CURRENCIES) as CurrencyKey[]).map((curr) => (
                  <option key={curr} value={curr} className="bg-slate-900 text-white">
                    {curr} ({CURRENCIES[curr].symbol.trim()})
                  </option>
                ))}
              </select>
            </div>

            {/* Inquiries / RFQ Portal Link */}
            <button
              onClick={() => setIsAdminInquiriesOpen(true)}
              className="hidden lg:flex items-center gap-1.5 bg-slate-800 hover:bg-slate-750 border border-slate-700 hover:border-slate-600 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-medium transition-all relative"
            >
              <Inbox className="w-4 h-4 text-cyan-400" />
              <span>RFQs</span>
              {quoteRequests.length > 0 && (
                <span className="bg-cyan-500 text-slate-950 font-bold text-[10px] px-1.5 py-0.2 rounded-full">
                  {quoteRequests.length}
                </span>
              )}
            </button>

            {/* Admin Toggle Button */}
            <button
              onClick={toggleAdminMode}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                adminMode
                  ? 'bg-amber-500/10 text-amber-400 border-amber-500/40 hover:bg-amber-500/20'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700 hover:text-white'
              }`}
            >
              {adminMode ? (
                <>
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span className="hidden sm:inline">Admin Mode</span>
                </>
              ) : (
                <>
                  <ShieldAlert className="w-4 h-4 text-slate-400" />
                  <span className="hidden sm:inline">Admin Access</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Search Input for Mobile */}
        <div className="md:hidden pb-3">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search products, SKUs, specifications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-800 text-slate-100 text-xs rounded-lg pl-10 pr-8 py-2 border border-slate-700 focus:border-cyan-500 outline-none"
            />
          </div>
        </div>

        {/* 5 Distinct Product Category Tabs */}
        <nav className="flex items-center space-x-1 overflow-x-auto no-scrollbar py-2 border-t border-slate-800/80">
          <button
            onClick={() => handleCategoryClick('All Categories')}
            className={`whitespace-nowrap px-4 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              selectedCategory === 'All Categories'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20 font-bold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            All Categories
          </button>

          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20 font-bold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <span>{cat}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
