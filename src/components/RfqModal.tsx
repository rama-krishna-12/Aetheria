import React, { useState, useEffect } from 'react';
import { useCatalog } from '../context/CatalogContext';
import { formatCurrency } from '../utils/currency';
import {
  X,
  FileSpreadsheet,
  Send,
  Building,
  Mail,
  Phone,
  Globe,
  Ship,
  CheckCircle2,
  Box,
} from 'lucide-react';

export const RfqModal: React.FC = () => {
  const { rfqProduct, setRfqProduct, submitQuoteRequest, currency } = useCatalog();

  const [companyName, setCompanyName] = useState('');
  const [buyerName, setBuyerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('Germany');
  const [destinationPort, setDestinationPort] = useState('Port of Hamburg');
  const [incoterm, setIncoterm] = useState<'FOB' | 'CIF' | 'DDP' | 'EXW'>('FOB');
  const [quantity, setQuantity] = useState(10);
  const [notes, setNotes] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    if (rfqProduct) {
      setQuantity(rfqProduct.moq || 5);
      setSubmittedId(null);
    }
  }, [rfqProduct]);

  if (!rfqProduct) return null;

  // Calculate tier price
  const activeTier = rfqProduct.wholesaleTiers?.find(
    (t) => quantity >= t.minQty && (!t.maxQty || quantity <= t.maxQty)
  ) || rfqProduct.wholesaleTiers?.[rfqProduct.wholesaleTiers.length - 1];

  const unitPriceUSD = activeTier
    ? activeTier.pricePerUnitUSD
    : rfqProduct.basePriceUSD;

  const totalUSD = unitPriceUSD * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    submitQuoteRequest({
      productId: rfqProduct.id,
      productName: rfqProduct.name,
      productSku: rfqProduct.sku,
      quantity,
      unitPriceEstUSD: unitPriceUSD,
      totalEstUSD: totalUSD,
      companyName,
      buyerName,
      email,
      phone,
      country,
      destinationPort,
      incoterm,
      notes,
    });

    const trackingId = `RFQ-${Date.now().toString(36).toUpperCase()}`;
    setSubmittedId(trackingId);
  };

  const handleClose = () => {
    setRfqProduct(null);
    setSubmittedId(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden my-8 text-slate-100 animate-fadeIn">
        
        {/* Header */}
        <div className="bg-slate-900 border-b border-slate-800 p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-xl flex items-center justify-center">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase text-cyan-400">
                Official B2B Export Inquiry
              </span>
              <h2 className="text-lg font-bold text-white">
                Request Wholesale Quotation
              </h2>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="text-slate-400 hover:text-white bg-slate-800 p-2 rounded-xl"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Confirmation Screen */}
        {submittedId ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-2xl border border-emerald-500/30 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white">Quotation Request Transmitted</h3>
            <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
              Your inquiry for <strong className="text-cyan-300">{rfqProduct.name}</strong> ({quantity} units) has been assigned tracking ID:
            </p>
            <div className="bg-slate-950 px-4 py-2 rounded-xl text-cyan-400 font-mono font-bold text-sm inline-block border border-slate-800">
              {submittedId}
            </div>
            <p className="text-[11px] text-slate-400">
              An Aetheria Senior Export Officer will issue your proforma invoice and freight schedule to <strong className="text-white">{email}</strong> within 4 business hours.
            </p>
            <button
              onClick={handleClose}
              className="mt-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs"
            >
              Done & Close
            </button>
          </div>
        ) : (
          /* Inquiry Form */
          <form onSubmit={handleSubmit} className="p-6 space-y-5 text-xs">
            
            {/* Selected Product Summary Box */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold">
                  SKU: {rfqProduct.sku}
                </span>
                <h4 className="font-bold text-white text-sm">{rfqProduct.name}</h4>
                <p className="text-slate-400 text-[11px]">MOQ: {rfqProduct.moq} Units • Origin: {rfqProduct.originCountry}</p>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                  Est. Wholesale Rate
                </span>
                <span className="text-cyan-300 font-mono font-bold text-sm">
                  {formatCurrency(unitPriceUSD, currency)} / unit
                </span>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Target Order Quantity (Min: {rfqProduct.moq}) *
                </label>
                <input
                  type="number"
                  min={rfqProduct.moq}
                  required
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(rfqProduct.moq, Number(e.target.value)))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Preferred Incoterm *
                </label>
                <select
                  value={incoterm}
                  onChange={(e) => setIncoterm(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-semibold"
                >
                  <option value="FOB">FOB (Free On Board)</option>
                  <option value="CIF">CIF (Cost, Insurance & Freight)</option>
                  <option value="DDP">DDP (Delivered Duty Paid)</option>
                  <option value="EXW">EXW (Ex Works Factory)</option>
                </select>
              </div>
            </div>

            {/* Buyer Contact Information */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Company Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Apex Engineering Corp"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Contact Person *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Markus Vance"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Corporate Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="procurement@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Phone / WhatsApp
                </label>
                <input
                  type="text"
                  placeholder="+49 40 123456"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Destination Country *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Germany"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Port of Destination
                </label>
                <input
                  type="text"
                  placeholder="e.g. Port of Hamburg"
                  value={destinationPort}
                  onChange={(e) => setDestinationPort(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>
            </div>

            {/* Custom Notes */}
            <div>
              <label className="block font-semibold text-slate-300 mb-1">
                Custom Specifications / Packaging Instructions
              </label>
              <textarea
                rows={2}
                placeholder="Mention voltage requirements, private labeling, custom calibration or urgent delivery dates..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
              />
            </div>

            {/* Estimated Total Calculation */}
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between font-mono">
              <span className="text-slate-400 font-sans text-xs">Estimated Total FOB Value:</span>
              <span className="text-cyan-400 font-extrabold text-sm">
                {formatCurrency(totalUSD, currency)}
              </span>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 font-black py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Submit RFQ & Request Proforma Invoice</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
