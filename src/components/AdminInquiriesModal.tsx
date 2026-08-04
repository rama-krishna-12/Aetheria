import React from 'react';
import { useCatalog } from '../context/CatalogContext';
import { formatCurrency } from '../utils/currency';
import { X, Inbox, Building, Mail, Globe, Clock, CheckCircle2, FileText, Trash2 } from 'lucide-react';

export const AdminInquiriesModal: React.FC = () => {
  const {
    isAdminInquiriesOpen,
    setIsAdminInquiriesOpen,
    quoteRequests,
    currency,
  } = useCatalog();

  if (!isAdminInquiriesOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-4xl max-h-[85vh] overflow-hidden flex flex-col shadow-2xl my-8 text-slate-100 animate-fadeIn">
        
        {/* Modal Header */}
        <div className="bg-slate-900 border-b border-slate-800 p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-xl flex items-center justify-center">
              <Inbox className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono font-bold bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded border border-amber-500/30">
                Admin Portal
              </span>
              <h2 className="text-lg font-bold text-white mt-0.5">
                Received Wholesale RFQs ({quoteRequests.length})
              </h2>
            </div>
          </div>

          <button
            onClick={() => setIsAdminInquiriesOpen(false)}
            className="text-slate-400 hover:text-white bg-slate-800 p-2 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {quoteRequests.length === 0 ? (
            <div className="p-12 text-center text-slate-400 space-y-3">
              <Inbox className="w-10 h-10 text-slate-600 mx-auto" />
              <p className="text-sm font-semibold text-slate-300">No Wholesale RFQs Submitted Yet</p>
              <p className="text-xs max-w-md mx-auto">
                When international buyers submit quote requests from product pages, they will appear here in real-time.
              </p>
            </div>
          ) : (
            quoteRequests.map((req) => (
              <div
                key={req.id}
                className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-3 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-cyan-500/10 text-cyan-400 font-mono font-bold px-2.5 py-0.5 rounded border border-cyan-500/20">
                      {req.id}
                    </span>
                    <span className="text-slate-400 text-[11px] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(req.timestamp).toLocaleString()}
                    </span>
                  </div>

                  <span className="bg-emerald-500/10 text-emerald-400 font-bold px-2 py-0.5 rounded text-[11px] border border-emerald-500/20">
                    {req.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-bold text-white text-sm">{req.productName}</h4>
                    <p className="text-slate-400 text-[11px] font-mono mt-0.5">
                      SKU: {req.productSku} • Qty: <strong className="text-white">{req.quantity} Units</strong>
                    </p>
                    <p className="text-cyan-300 font-mono font-bold mt-1">
                      Est. Value: {formatCurrency(req.totalEstUSD, currency)} ({req.incoterm})
                    </p>
                  </div>

                  <div className="space-y-1 text-slate-300">
                    <p className="font-semibold text-white flex items-center gap-1.5">
                      <Building className="w-3.5 h-3.5 text-cyan-400" />
                      {req.companyName} ({req.buyerName})
                    </p>
                    <p className="flex items-center gap-1.5 text-slate-400">
                      <Mail className="w-3.5 h-3.5" />
                      {req.email} • {req.phone}
                    </p>
                    <p className="flex items-center gap-1.5 text-slate-400">
                      <Globe className="w-3.5 h-3.5" />
                      {req.country} ({req.destinationPort || 'Standard Port'})
                    </p>
                  </div>
                </div>

                {req.notes && (
                  <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 text-slate-300 text-[11px]">
                    <strong className="text-slate-400">Buyer Notes:</strong> {req.notes}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
