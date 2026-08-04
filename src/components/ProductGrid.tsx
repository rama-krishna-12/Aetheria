import React, { useState, useMemo } from 'react';
import { useCatalog } from '../context/CatalogContext';
import { ProductCard } from './ProductCard';
import {
  Filter,
  PlusCircle,
  SlidersHorizontal,
  PackageSearch,
  Sparkles,
  ShieldCheck,
  CheckCircle,
  Layers,
} from 'lucide-react';

export const ProductGrid: React.FC = () => {
  const {
    filteredProducts,
    selectedCategory,
    adminMode,
    setIsAddModalOpen,
    searchQuery,
    setSearchQuery,
    products,
  } = useCatalog();

  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'name' | 'moq'>('featured');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);

  // Apply sorting and additional stock filtering
  const sortedProducts = useMemo(() => {
    let list = [...filteredProducts];

    if (inStockOnly) {
      list = list.filter((p) => p.inStock);
    }

    switch (sortBy) {
      case 'price-asc':
        return list.sort((a, b) => a.basePriceUSD - b.basePriceUSD);
      case 'price-desc':
        return list.sort((a, b) => b.basePriceUSD - a.basePriceUSD);
      case 'name':
        return list.sort((a, b) => a.name.localeCompare(b.name));
      case 'moq':
        return list.sort((a, b) => a.moq - b.moq);
      case 'featured':
      default:
        return list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
  }, [filteredProducts, sortBy, inStockOnly]);

  return (
    <div className="space-y-8">
      {/* Category Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold px-3 py-1 rounded-full border border-cyan-500/20 uppercase tracking-widest">
                Wholesale Catalog 2026
              </span>
              <span className="text-slate-500 text-xs font-semibold">• ISO 9001:2026 Certified</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {selectedCategory === 'All Categories' ? 'Full Wholesale Engineering Catalog' : selectedCategory}
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Industrial B2B export specification hardware, direct factory tiers, certified compliance, and express international shipping.
            </p>
          </div>

          {/* Quick Stat Badges & Add Button */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-slate-950/80 border border-slate-800 px-4 py-2.5 rounded-2xl text-center min-w-[110px]">
              <span className="block text-2xl font-black text-cyan-400">{sortedProducts.length}</span>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Products</span>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 px-4 py-2.5 rounded-2xl text-center min-w-[110px]">
              <span className="block text-2xl font-black text-emerald-400">100%</span>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">QC Verified</span>
            </div>

            {adminMode && (
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-3 rounded-2xl text-xs flex items-center gap-2 transition-all shadow-lg shadow-amber-500/20 active:scale-95"
              >
                <PlusCircle className="w-4 h-4 stroke-[2.5]" />
                <span>Add Product</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Filter & Sort Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
        {/* Left Filter Info */}
        <div className="flex items-center gap-3 text-xs text-slate-400 w-full sm:w-auto">
          <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
          <span>
            Showing <strong className="text-white">{sortedProducts.length}</strong> of{' '}
            <strong className="text-slate-300">{products.length}</strong> catalog items
          </span>
        </div>

        {/* Right Controls: Stock Toggle & Sorting */}
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-end">
          {/* In Stock Toggle */}
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 cursor-pointer bg-slate-950/60 px-3 py-1.5 rounded-xl border border-slate-800 hover:border-slate-700">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="rounded text-cyan-500 focus:ring-cyan-500 bg-slate-900 border-slate-700 w-3.5 h-3.5"
            />
            <span>Ready Stock Only</span>
          </label>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 text-xs bg-slate-950/60 border border-slate-800 rounded-xl px-3 py-1.5 text-slate-300">
            <span className="text-slate-500 font-medium">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent font-semibold text-white focus:outline-none cursor-pointer"
            >
              <option value="featured" className="bg-slate-900">Featured First</option>
              <option value="price-asc" className="bg-slate-900">Price: Low to High</option>
              <option value="price-desc" className="bg-slate-900">Price: High to Low</option>
              <option value="name" className="bg-slate-900">Product Name</option>
              <option value="moq" className="bg-slate-900">Lowest MOQ</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid Layout */}
      {sortedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 sm:gap-8">
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-12 text-center space-y-4 max-w-lg mx-auto">
          <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 mx-auto">
            <PackageSearch className="w-8 h-8 text-cyan-400" />
          </div>
          <h3 className="text-xl font-bold text-white">No Matching Products Found</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            We couldn't find any engineering products matching your current category filter or search query "{searchQuery}".
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setInStockOnly(false);
            }}
            className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs transition-all shadow-lg"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
};
