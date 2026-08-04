import React, { useState } from 'react';
import { useCatalog } from '../context/CatalogContext';
import { formatCurrency } from '../utils/currency';
import {
  ArrowLeft,
  Box,
  Building2,
  CheckCircle2,
  Download,
  Edit3,
  FileSpreadsheet,
  FileText,
  Globe,
  Globe2,
  HelpCircle,
  Layers,
  Package,
  Printer,
  Shield,
  ShieldCheck,
  Ship,
  Sparkles,
  Trash2,
  Truck,
  Zap,
} from 'lucide-react';

export const ProductDetail: React.FC = () => {
  const {
    selectedProduct,
    backToCatalog,
    adminMode,
    setEditingProduct,
    deleteProduct,
    currency,
    setRfqProduct,
  } = useCatalog();

  if (!selectedProduct) {
    return (
      <div className="bg-slate-900 p-12 text-center rounded-3xl border border-slate-800">
        <p className="text-slate-400 text-sm">Product not found or was removed.</p>
        <button
          onClick={backToCatalog}
          className="mt-4 bg-cyan-500 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs"
        >
          Return to Catalog
        </button>
      </div>
    );
  }

  // Gallery image selection
  const gallery = [
    selectedProduct.imageUrl,
    ...(selectedProduct.galleryImages || []),
  ];
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  // Interactive Wholesale Quantity Calculator state
  const [customQty, setCustomQty] = useState<number>(selectedProduct.moq);

  // Determine current unit price based on customQty tier
  const calculatedTier = selectedProduct.wholesaleTiers?.find(
    (tier) => customQty >= tier.minQty && (!tier.maxQty || customQty <= tier.maxQty)
  ) || selectedProduct.wholesaleTiers?.[selectedProduct.wholesaleTiers.length - 1];

  const currentUnitPriceUSD = calculatedTier
    ? calculatedTier.pricePerUnitUSD
    : selectedProduct.basePriceUSD;

  const totalCostUSD = currentUnitPriceUSD * customQty;
  const leadTimeDays = calculatedTier ? calculatedTier.leadTimeDays : 14;

  const handleEditClick = () => {
    setEditingProduct(selectedProduct);
  };

  const handleDeleteClick = () => {
    if (
      window.confirm(
        `Are you sure you want to delete "${selectedProduct.name}" from the wholesale catalog?`
      )
    ) {
      deleteProduct(selectedProduct.id);
    }
  };

  const handlePrintDatasheet = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Top Navigation Bar with Back Button */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-lg">
        <div className="flex items-center gap-3">
          <button
            onClick={backToCatalog}
            className="bg-slate-800 hover:bg-slate-750 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-2 border border-slate-700 hover:border-cyan-500/50 transition-all shadow"
          >
            <ArrowLeft className="w-4 h-4 text-cyan-400 stroke-[2.5]" />
            <span>Back to Catalog</span>
          </button>

          {/* Breadcrumb path */}
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400 font-medium">
            <span>Catalog</span>
            <span>/</span>
            <span className="text-cyan-400 font-semibold">{selectedProduct.category}</span>
            <span>/</span>
            <span className="text-slate-200 truncate max-w-[200px]">
              {selectedProduct.sku}
            </span>
          </div>
        </div>

        {/* Action Controls (Datasheet, Admin Edit) */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrintDatasheet}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border border-slate-700 transition-colors"
            title="Print or Export PDF Technical Datasheet"
          >
            <Printer className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">Export Datasheet</span>
          </button>

          {adminMode && (
            <div className="flex items-center gap-2">
              <button
                onClick={handleEditClick}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow transition-all"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Product</span>
              </button>
              <button
                onClick={handleDeleteClick}
                className="bg-rose-600 hover:bg-rose-500 text-white p-2 rounded-xl text-xs font-bold transition-all"
                title="Delete Product"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Split-Screen Container (50% Left / 50% Right on large screens) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        {/* LEFT SIDE (50% width on lg+): Images & Technical Specs */}
        <div className="space-y-6">
          {/* Main Image Stage */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 shadow-xl overflow-hidden relative">
            <div className="aspect-[4/3] bg-slate-950 rounded-2xl overflow-hidden relative group">
              <img
                src={gallery[activeImageIndex] || selectedProduct.imageUrl}
                alt={selectedProduct.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              
              <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-lg border border-cyan-500/30 text-cyan-300 text-xs font-bold uppercase tracking-wider">
                {selectedProduct.category}
              </div>

              {adminMode && (
                <button
                  onClick={handleEditClick}
                  className="absolute top-4 right-4 bg-amber-500 hover:bg-amber-400 text-slate-950 px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-xl transition-all active:scale-95 z-10"
                  title="Click to edit product image or details"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Photo & Specs</span>
                </button>
              )}

              <div className="absolute bottom-4 left-4 right-4 bg-slate-950/80 backdrop-blur-md px-3 py-2 rounded-xl border border-slate-800 flex items-center justify-between text-xs text-slate-300">
                <span className="flex items-center gap-1">
                  <Globe2 className="w-3.5 h-3.5 text-cyan-400" />
                  Origin: {selectedProduct.originCountry}
                </span>
                <span className="font-mono text-slate-400">
                  HS: {selectedProduct.hsCode}
                </span>
              </div>
            </div>

            {/* Gallery Thumbnails */}
            {gallery.length > 1 && (
              <div className="flex items-center gap-3 mt-4 overflow-x-auto pb-1">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                      activeImageIndex === idx
                        ? 'border-cyan-500 ring-2 ring-cyan-500/30'
                        : 'border-slate-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`View ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Technical Key Specifications Summary */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>Technical Specifications Matrix</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {Object.entries(selectedProduct.specifications || {}).map(
                ([key, val]) => (
                  <div
                    key={key}
                    className="bg-slate-950/70 border border-slate-800/80 p-3 rounded-xl space-y-1"
                  >
                    <span className="text-slate-400 font-medium block">{key}</span>
                    <span className="text-slate-100 font-semibold font-mono">{val}</span>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Export Shipping & Logistics Box */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Ship className="w-4 h-4 text-cyan-400" />
              <span>Export Packaging & Logistics</span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
              <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-500 block font-semibold text-[10px] uppercase">
                  HS Code
                </span>
                <span className="text-white font-mono font-bold mt-1 block">
                  {selectedProduct.hsCode}
                </span>
              </div>

              <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-500 block font-semibold text-[10px] uppercase">
                  Gross Weight
                </span>
                <span className="text-white font-bold mt-1 block">
                  {selectedProduct.weightKg} kg
                </span>
              </div>

              <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-500 block font-semibold text-[10px] uppercase">
                  Dimensions
                </span>
                <span className="text-white font-bold mt-1 block truncate">
                  {selectedProduct.dimensions}
                </span>
              </div>

              <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-500 block font-semibold text-[10px] uppercase">
                  Origin
                </span>
                <span className="text-white font-bold mt-1 block">
                  {selectedProduct.originCountry}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE (50% width on lg+): Wholesale Tiers, Ordering & Specs */}
        <div className="space-y-6">
          {/* Main Title & Overview Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold tracking-wider text-cyan-400 uppercase">
                SKU: {selectedProduct.sku}
              </span>
              <span
                className={`text-xs font-bold px-3 py-1 rounded-full border ${
                  selectedProduct.inStock
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                }`}
              >
                {selectedProduct.inStock ? 'In Stock (Factory Direct)' : 'Made to Order'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
              {selectedProduct.name}
            </h1>

            <p className="text-sm font-medium text-cyan-300 leading-relaxed">
              {selectedProduct.tagline}
            </p>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800 pt-4">
              {selectedProduct.detailedOverview || selectedProduct.description}
            </p>

            {/* Certifications Badges */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-400 font-semibold mr-1">
                Compliance:
              </span>
              {selectedProduct.certifications.map((cert) => (
                <span
                  key={cert}
                  className="bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold px-2.5 py-1 rounded-lg flex items-center gap-1"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Wholesale Order Tiers Matrix */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>Wholesale Quantity Pricing Tiers</span>
              </h3>
              <span className="text-xs text-slate-400 font-medium">
                MOQ: <strong className="text-white">{selectedProduct.moq} Units</strong>
              </span>
            </div>

            {/* Tiers Table */}
            <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900/90 text-slate-400 border-b border-slate-800 uppercase font-semibold">
                  <tr>
                    <th className="py-3 px-4">Order Quantity</th>
                    <th className="py-3 px-4">Unit Price</th>
                    <th className="py-3 px-4">Est. Lead Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-200">
                  {selectedProduct.wholesaleTiers?.map((tier, idx) => {
                    const isSelected =
                      customQty >= tier.minQty &&
                      (!tier.maxQty || customQty <= tier.maxQty);

                    return (
                      <tr
                        key={idx}
                        className={`transition-colors ${
                          isSelected
                            ? 'bg-cyan-500/10 text-white font-bold'
                            : 'hover:bg-slate-900/60'
                        }`}
                      >
                        <td className="py-3 px-4 font-semibold">
                          {tier.minQty}{' '}
                          {tier.maxQty ? `- ${tier.maxQty} Units` : '+ Units'}
                        </td>
                        <td className="py-3 px-4 text-cyan-400 font-mono text-sm font-bold">
                          {formatCurrency(tier.pricePerUnitUSD, currency)}
                        </td>
                        <td className="py-3 px-4 text-slate-300">
                          {tier.leadTimeDays} Days
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Interactive Quantity Order Estimator */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3 mt-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300 font-bold uppercase tracking-wider">
                  Select Order Quantity:
                </span>
                <span className="text-cyan-400 font-mono font-bold">
                  Target: {customQty} Units
                </span>
              </div>

              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min={selectedProduct.moq}
                  max={Math.max(selectedProduct.moq * 10, 100)}
                  step={1}
                  value={customQty}
                  onChange={(e) => setCustomQty(Number(e.target.value))}
                  className="w-full accent-cyan-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
                />

                <input
                  type="number"
                  min={selectedProduct.moq}
                  value={customQty}
                  onChange={(e) =>
                    setCustomQty(Math.max(selectedProduct.moq, Number(e.target.value)))
                  }
                  className="w-24 bg-slate-900 text-white text-xs font-bold text-center py-2 rounded-xl border border-slate-700 outline-none focus:border-cyan-500"
                />
              </div>

              {/* Total Summary Breakdown */}
              <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                <div>
                  <span className="text-slate-400 text-[10px] font-semibold uppercase block">
                    Tier Unit Rate
                  </span>
                  <span className="text-white font-mono font-bold">
                    {formatCurrency(currentUnitPriceUSD, currency)}
                  </span>
                </div>

                <div>
                  <span className="text-slate-400 text-[10px] font-semibold uppercase block">
                    Est. Lead Time
                  </span>
                  <span className="text-emerald-400 font-semibold">
                    ~{leadTimeDays} Days
                  </span>
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <span className="text-slate-400 text-[10px] font-semibold uppercase block">
                    Total Est. Cost
                  </span>
                  <span className="text-cyan-300 font-mono font-extrabold text-sm">
                    {formatCurrency(totalCostUSD, currency)}
                  </span>
                </div>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setRfqProduct(selectedProduct)}
                className="flex-1 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 font-black py-3.5 px-6 rounded-2xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 active:scale-[0.98] transition-all"
              >
                <FileSpreadsheet className="w-4 h-4 stroke-[2.5]" />
                <span>Request Formal Quote (RFQ)</span>
              </button>

              <button
                onClick={() => {
                  alert(
                    `Sample request for ${selectedProduct.name} initialized. Our export account manager will dispatch engineering sample kit.`
                  );
                }}
                className="bg-slate-800 hover:bg-slate-750 text-slate-200 font-bold py-3.5 px-5 rounded-2xl text-xs flex items-center justify-center gap-2 border border-slate-700 transition-colors"
              >
                <Box className="w-4 h-4 text-cyan-400" />
                <span>Request Sample</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
