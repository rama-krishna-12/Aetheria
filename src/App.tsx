import React from 'react';
import { CatalogProvider, useCatalog } from './context/CatalogContext';
import { Header } from './components/Header';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetail } from './components/ProductDetail';
import { AdminModal } from './components/AdminModal';
import { AdminAuthModal } from './components/AdminAuthModal';
import { RfqModal } from './components/RfqModal';
import { AdminInquiriesModal } from './components/AdminInquiriesModal';
import { SupabaseControlModal } from './components/SupabaseControlModal';
import { Footer } from './components/Footer';

const CatalogMainContent: React.FC = () => {
  const { activeView } = useCatalog();

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {activeView === 'grid' ? <ProductGrid /> : <ProductDetail />}
    </main>
  );
};

export default function App() {
  return (
    <CatalogProvider>
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
        <Header />
        <CatalogMainContent />
        <Footer />

        {/* Dynamic Modals */}
        <AdminModal />
        <AdminAuthModal />
        <RfqModal />
        <AdminInquiriesModal />
        <SupabaseControlModal />
      </div>
    </CatalogProvider>
  );
}
