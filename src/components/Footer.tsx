import React from 'react';
import {
  MapPin,
  Mail,
  Phone,
  Building2,
  ShieldCheck,
  Globe2,
  FileCheck2,
  Lock,
} from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 pt-12 pb-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Column 1: Company Profile */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-emerald-600 flex items-center justify-center text-slate-950 font-bold">
                <Building2 className="w-4 h-4 stroke-[2.5]" />
              </div>
              <span className="text-lg font-black text-white tracking-tight">
                AETHERIA
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Aetheria Engineering Products is a premier international manufacturer and global exporter of high-precision robotics, industrial automation systems, process fluid controls, power electronics, and advanced structural materials.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-cyan-400 font-mono">
              <ShieldCheck className="w-4 h-4" />
              <span>D&B Registered • DUNS 48-109-204</span>
            </div>
          </div>

          {/* Column 2: Physical Corporate Address */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-slate-800/80 pb-2 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              <span>Corporate Physical Address</span>
            </h4>
            <div className="text-xs space-y-1.5 leading-relaxed text-slate-300">
              <p className="font-semibold text-white">Aetheria Engineering AG</p>
              <p>Global Technology & Export Center</p>
              <p>Industrial Zone 9, Sector 4</p>
              <p>Technopark Strasse 8</p>
              <p>CH-8005 Zurich, Switzerland</p>
            </div>
          </div>

          {/* Column 3: Corporate Email & Direct Contacts */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-slate-800/80 pb-2 flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              <span>Corporate Contact & Wholesale</span>
            </h4>
            <div className="text-xs space-y-2.5 text-slate-300">
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-semibold block">
                  Export & Wholesale Sales
                </span>
                <a
                  href="mailto:wholesale@aetheria-engineering.com"
                  className="text-cyan-400 hover:underline font-medium"
                >
                  wholesale@aetheria-engineering.com
                </a>
              </div>

              <div>
                <span className="text-[10px] text-slate-500 uppercase font-semibold block">
                  Corporate Inquiries
                </span>
                <a
                  href="mailto:export@aetheria-engineering.com"
                  className="text-cyan-400 hover:underline font-medium"
                >
                  export@aetheria-engineering.com
                </a>
              </div>

              <div>
                <span className="text-[10px] text-slate-500 uppercase font-semibold block">
                  International Phone Line
                </span>
                <p className="font-mono text-slate-200">+41 (0) 44 230 9000</p>
              </div>
            </div>
          </div>

          {/* Column 4: Compliance & Global Accreditation */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-slate-800/80 pb-2 flex items-center gap-2">
              <FileCheck2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Export Compliance</span>
            </h4>
            <div className="flex flex-wrap gap-1.5 text-[10px] font-mono">
              <span className="bg-slate-900 border border-slate-800 text-slate-300 px-2 py-1 rounded">
                ISO 9001:2026
              </span>
              <span className="bg-slate-900 border border-slate-800 text-slate-300 px-2 py-1 rounded">
                CE Certified
              </span>
              <span className="bg-slate-900 border border-slate-800 text-slate-300 px-2 py-1 rounded">
                RoHS 3 Compliant
              </span>
              <span className="bg-slate-900 border border-slate-800 text-slate-300 px-2 py-1 rounded">
                UL Listed
              </span>
              <span className="bg-slate-900 border border-slate-800 text-slate-300 px-2 py-1 rounded">
                ATEX Zone 1
              </span>
              <span className="bg-slate-900 border border-slate-800 text-slate-300 px-2 py-1 rounded">
                ISO 14001:2026
              </span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed pt-1">
              All international shipments comply with Incoterms 2020 rules (FOB, CIF, DDP, EXW) with authenticated certificate of origin.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Aetheria Engineering AG. All Rights Reserved.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Incoterms 2020 Compliant</span>
            <span>•</span>
            <span>AES Customs Certified</span>
            <span>•</span>
            <span>Secure B2B Portal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
