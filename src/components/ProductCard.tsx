import React from 'react';
import { Product } from '../types';
import { useCatalog } from '../context/CatalogContext';
import { formatCurrency } from '../utils/currency';
import {
  ArrowRight,
  Edit3,
  Trash2,
  CheckCircle2,
  Box,
  Globe2,
  FileSpreadsheet,
  Zap,
} from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    selectProduct,
    adminMode,
    setEditingProduct,
    deleteProduct,
    currency,
    setRfqProduct,
  } = useCatalog();

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingProduct(product);
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (
      window.confirm(
        `Are you sure you want to delete "${product.name}" from the wholesale catalog?`
      )
    ) {
      deleteProduct(product.id);
    }
  };

  const handleRfqClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setRfqProduct(product);
  };

  // Determine lowest wholesale tier unit price
  const lowestTierPrice =
    product.wholesaleTiers && product.wholesaleTiers.length > 0
      ? Math.min(...product.wholesaleTiers.map((t) => t.pricePerUnitUSD))
      : product.basePriceUSD;

  return (
    <div
      onClick={() => selectProduct(product.id)}
      className="group bg-slate-900 rounded-2xl border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 shadow-md hover:shadow-2xl hover:shadow-cyan-950/30 flex flex-col overflow-hidden cursor-pointer relative"
    >
      {/* Top Image Container with Zoom */}
      <div className="relative aspect-[16/10] bg-slate-950 overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Category Badge & Stock */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          <span className="bg-slate-950/80 backdrop-blur-md text-cyan-300 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-cyan-500/30 shadow">
            {product.category}
          </span>
          {product.featured && (
            <span className="bg-amber-500 text-slate-950 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md shadow flex items-center gap-1">
              <Zap className="w-3 h-3 fill-slate-950" /> Featured
            </span>
          )}
        </div>

        {/* Admin Quick Control Buttons Overlay */}
        {adminMode && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5 z-20">
            <button
              onClick={handleEditClick}
              title="Edit Product Details"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 p-2 rounded-lg shadow-lg font-semibold transition-transform active:scale-95 flex items-center gap-1 text-xs"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit</span>
            </button>
            <button
              onClick={handleDeleteClick}
              title="Delete Product"
              className="bg-rose-600 hover:bg-rose-500 text-white p-2 rounded-lg shadow-lg transition-transform active:scale-95"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Origin & HS Code Tag */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-slate-300 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-800">
          <span className="flex items-center gap-1 text-slate-300 font-medium">
            <Globe2 className="w-3 h-3 text-cyan-400" />
            Origin: {product.originCountry}
          </span>
          <span className="font-mono text-slate-400">
            HS: {product.hsCode}
          </span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* SKU */}
          <p className="text-[11px] font-mono font-bold tracking-wider text-cyan-400 uppercase mb-1">
            SKU: {product.sku}
          </p>

          {/* Product Title */}
          <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-2 leading-snug">
            {product.name}
          </h3>

          {/* Tagline */}
          <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
            {product.tagline}
          </p>

          {/* Key Engineering Specs Preview */}
          <div className="mt-4 pt-3 border-t border-slate-800/80 grid grid-cols-2 gap-2 text-[11px]">
            <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800/60">
              <span className="text-slate-500 block text-[10px] uppercase font-semibold">
                Minimum Order
              </span>
              <span className="text-slate-200 font-semibold flex items-center gap-1 mt-0.5">
                <Box className="w-3 h-3 text-cyan-400" />
                {product.moq} Units
              </span>
            </div>

            <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800/60">
              <span className="text-slate-500 block text-[10px] uppercase font-semibold">
                Lead Time
              </span>
              <span className="text-slate-200 font-semibold mt-0.5 block truncate">
                {product.leadTimeWeeks}
              </span>
            </div>
          </div>

          {/* Compliance Badges */}
          <div className="mt-3 flex flex-wrap gap-1">
            {product.certifications.slice(0, 3).map((cert) => (
              <span
                key={cert}
                className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700 font-mono"
              >
                {cert}
              </span>
            ))}
            {product.certifications.length > 3 && (
              <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded border border-slate-700">
                +{product.certifications.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Pricing & Footer Actions */}
        <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">
              Wholesale Tiers From
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-black text-white">
                {formatCurrency(lowestTierPrice, currency)}
              </span>
              <span className="text-[11px] text-slate-400 font-normal">/ unit</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleRfqClick}
              title="Request Formal Quotation"
              className="bg-slate-800 hover:bg-slate-700 text-cyan-400 hover:text-cyan-300 p-2 rounded-xl border border-slate-700 transition-colors"
            >
              <FileSpreadsheet className="w-4 h-4" />
            </button>

            <button
              onClick={() => selectProduct(product.id)}
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-md shadow-cyan-500/10 group-hover:translate-x-0.5"
            >
              <span>View Details</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
