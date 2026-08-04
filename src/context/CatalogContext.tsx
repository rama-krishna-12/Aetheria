import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { Product, ProductCategory, CurrencyKey, QuoteRequest } from '../types';
import { INITIAL_PRODUCTS } from '../data/mockProducts';
import {
  supabase,
  mapDbProductToAppProduct,
  mapAppProductToDbRow,
  mapDbQuoteToAppQuote,
  mapAppQuoteToDbRow,
} from '../lib/supabase';

const STORAGE_KEY = 'aetheria_products_v1';
const ADMIN_MODE_KEY = 'aetheria_admin_mode_v1';
const QUOTE_REQUESTS_KEY = 'aetheria_quote_requests_v1';

interface CatalogContextType {
  products: Product[];
  categories: ProductCategory[];
  selectedCategory: string; // 'All Categories' or a specific category
  setSelectedCategory: (category: string) => void;
  activeView: 'grid' | 'detail';
  selectedProductId: string | null;
  selectedProduct: Product | null;
  selectProduct: (id: string) => void;
  backToCatalog: () => void;
  
  // Admin Mode
  adminMode: boolean;
  toggleAdminMode: () => void;
  authenticateAdmin: (pin: string) => boolean;
  logoutAdmin: () => void;
  isAdminAuthModalOpen: boolean;
  setIsAdminAuthModalOpen: (open: boolean) => void;
  
  // Product CRUD
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  resetToDefaultData: () => void;
  
  // Modals & Editing
  editingProduct: Product | null;
  setEditingProduct: (p: Product | null) => void;
  isAddModalOpen: boolean;
  setIsAddModalOpen: (open: boolean) => void;
  
  // RFQ Quote
  rfqProduct: Product | null;
  setRfqProduct: (p: Product | null) => void;
  quoteRequests: QuoteRequest[];
  submitQuoteRequest: (req: Omit<QuoteRequest, 'id' | 'timestamp' | 'status'>) => void;
  isAdminInquiriesOpen: boolean;
  setIsAdminInquiriesOpen: (open: boolean) => void;
  
  // Preferences
  currency: CurrencyKey;
  setCurrency: (c: CurrencyKey) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  
  // Stats
  filteredProducts: Product[];

  // Supabase State
  isSupabaseConfigured: boolean;
  supabaseConnected: boolean;
  isSyncing: boolean;
  supabaseNotice: string | null;
  seedSupabaseDatabase: () => Promise<boolean>;
  refreshFromSupabase: () => Promise<void>;
}

const CatalogContext = createContext<CatalogContextType | undefined>(undefined);

export const CatalogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial products from localStorage if available
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Failed to parse saved catalog products:', e);
    }
    return INITIAL_PRODUCTS;
  });

  const [adminMode, setAdminMode] = useState<boolean>(() => {
    return localStorage.getItem(ADMIN_MODE_KEY) === 'true';
  });

  const [quoteRequests, setQuoteRequests] = useState<QuoteRequest[]>(() => {
    try {
      const saved = localStorage.getItem(QUOTE_REQUESTS_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Failed to parse quote requests:', e);
    }
    return [];
  });

  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');
  const [activeView, setActiveView] = useState<'grid' | 'detail'>('grid');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [currency, setCurrency] = useState<CurrencyKey>('USD');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Supabase Status
  const [isSupabaseConfigured] = useState<boolean>(true);
  const [supabaseConnected, setSupabaseConnected] = useState<boolean>(false);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [supabaseNotice, setSupabaseNotice] = useState<string | null>(null);

  // Modals
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [rfqProduct, setRfqProduct] = useState<Product | null>(null);
  const [isAdminAuthModalOpen, setIsAdminAuthModalOpen] = useState<boolean>(false);
  const [isAdminInquiriesOpen, setIsAdminInquiriesOpen] = useState<boolean>(false);

  // Fetch initial data from Supabase
  const refreshFromSupabase = useCallback(async () => {
    setIsSyncing(true);
    setSupabaseNotice(null);
    try {
      // 1. Fetch Products
      const { data: dbProducts, error: prodErr } = await supabase
        .from('products')
        .select('*')
        .order('name');

      if (prodErr) {
        if (prodErr.code === '42P01' || prodErr.message.includes('relation "public.products" does not exist')) {
          setSupabaseNotice('Supabase connected! Tables "products" and "quote_requests" need to be created using the SQL Setup Script.');
          setSupabaseConnected(true);
        } else {
          console.warn('Supabase product fetch warning:', prodErr);
          setSupabaseNotice(`Supabase Notice: ${prodErr.message}`);
        }
      } else {
        setSupabaseConnected(true);
        if (dbProducts && dbProducts.length > 0) {
          const mapped = dbProducts.map(mapDbProductToAppProduct);
          setProducts(mapped);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(mapped));
        } else {
          // Table exists but is empty -> prompt or auto seed
          setSupabaseNotice('Products table is connected but empty. You can seed initial data in 1 click!');
        }
      }

      // 2. Fetch Quote Requests
      const { data: dbQuotes, error: quoteErr } = await supabase
        .from('quote_requests')
        .select('*')
        .order('timestamp', { ascending: false });

      if (!quoteErr && dbQuotes) {
        const mappedQuotes = dbQuotes.map(mapDbQuoteToAppQuote);
        setQuoteRequests(mappedQuotes);
        localStorage.setItem(QUOTE_REQUESTS_KEY, JSON.stringify(mappedQuotes));
      }
    } catch (err: any) {
      console.error('Error connecting to Supabase:', err);
      setSupabaseNotice(`Supabase Connection Error: ${err.message || 'Unknown'}`);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    refreshFromSupabase();
  }, [refreshFromSupabase]);

  // Seed default data to Supabase
  const seedSupabaseDatabase = async (): Promise<boolean> => {
    setIsSyncing(true);
    setSupabaseNotice(null);
    try {
      const rows = INITIAL_PRODUCTS.map(mapAppProductToDbRow);
      const { error } = await supabase.from('products').upsert(rows, { onConflict: 'id' });
      
      if (error) {
        throw error;
      }

      setSupabaseConnected(true);
      setProducts(INITIAL_PRODUCTS);
      setSupabaseNotice('Successfully seeded 5 core products into Supabase Database!');
      return true;
    } catch (err: any) {
      console.error('Failed to seed Supabase database:', err);
      setSupabaseNotice(`Seeding Error: ${err.message || 'Table might not be created yet. Run the SQL script first.'}`);
      return false;
    } finally {
      setIsSyncing(false);
    }
  };

  // Sync products to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch (e) {
      console.error('Failed to save products:', e);
    }
  }, [products]);

  // Sync admin mode to localStorage
  useEffect(() => {
    localStorage.setItem(ADMIN_MODE_KEY, adminMode ? 'true' : 'false');
  }, [adminMode]);

  // Sync quote requests to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(QUOTE_REQUESTS_KEY, JSON.stringify(quoteRequests));
    } catch (e) {
      console.error('Failed to save quote requests:', e);
    }
  }, [quoteRequests]);

  const categories: ProductCategory[] = [
    'Precision Robotics',
    'Industrial Automation',
    'Fluid & Process Control',
    'Power & Energy Systems',
    'Advanced Materials',
  ];

  const selectedProduct = useMemo(() => {
    if (!selectedProductId) return null;
    return products.find((p) => p.id === selectedProductId) || null;
  }, [products, selectedProductId]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category match
      const matchesCategory =
        selectedCategory === 'All Categories' || product.category === selectedCategory;

      // Search match
      const query = searchQuery.trim().toLowerCase();
      if (!query) return matchesCategory;

      const matchesQuery =
        product.name.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query) ||
        product.tagline.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.hsCode.toLowerCase().includes(query) ||
        product.originCountry.toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });
  }, [products, selectedCategory, searchQuery]);

  const selectProduct = (id: string) => {
    setSelectedProductId(id);
    setActiveView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToCatalog = () => {
    setActiveView('grid');
    setSelectedProductId(null);
  };

  const authenticateAdmin = (pin: string) => {
    // Simple pin check: accepts "admin123" or "aetheria" or "1234"
    const validPins = ['admin123', 'aetheria', '1234', 'admin'];
    if (validPins.includes(pin.trim().toLowerCase())) {
      setAdminMode(true);
      setIsAdminAuthModalOpen(false);
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setAdminMode(false);
  };

  const toggleAdminMode = () => {
    if (adminMode) {
      setAdminMode(false);
    } else {
      setIsAdminAuthModalOpen(true);
    }
  };

  const addProduct = async (newProductData: Omit<Product, 'id'>) => {
    const id = `aeth-custom-${Date.now().toString(36)}`;
    const newProduct: Product = {
      ...newProductData,
      id,
    };
    setProducts((prev) => [newProduct, ...prev]);
    setIsAddModalOpen(false);

    // Sync to Supabase
    try {
      const row = mapAppProductToDbRow(newProduct);
      await supabase.from('products').insert([row]);
    } catch (e) {
      console.warn('Supabase product insert background warning:', e);
    }
  };

  const updateProduct = async (updatedProduct: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
    setEditingProduct(null);

    // Sync to Supabase
    try {
      const row = mapAppProductToDbRow(updatedProduct);
      await supabase.from('products').upsert([row], { onConflict: 'id' });
    } catch (e) {
      console.warn('Supabase product update background warning:', e);
    }
  };

  const deleteProduct = async (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    if (selectedProductId === id) {
      backToCatalog();
    }

    // Sync to Supabase
    try {
      await supabase.from('products').delete().eq('id', id);
    } catch (e) {
      console.warn('Supabase product delete background warning:', e);
    }
  };

  const resetToDefaultData = () => {
    setProducts(INITIAL_PRODUCTS);
    localStorage.removeItem(STORAGE_KEY);
  };

  const submitQuoteRequest = async (reqData: Omit<QuoteRequest, 'id' | 'timestamp' | 'status'>) => {
    const newReq: QuoteRequest = {
      ...reqData,
      id: `RFQ-${Date.now().toString(36).toUpperCase()}`,
      timestamp: new Date().toISOString(),
      status: 'Pending',
    };
    setQuoteRequests((prev) => [newReq, ...prev]);

    // Sync to Supabase
    try {
      const row = mapAppQuoteToDbRow(newReq);
      await supabase.from('quote_requests').insert([row]);
    } catch (e) {
      console.warn('Supabase quote request insert background warning:', e);
    }
  };

  return (
    <CatalogContext.Provider
      value={{
        products,
        categories,
        selectedCategory,
        setSelectedCategory,
        activeView,
        selectedProductId,
        selectedProduct,
        selectProduct,
        backToCatalog,
        adminMode,
        toggleAdminMode,
        authenticateAdmin,
        logoutAdmin,
        isAdminAuthModalOpen,
        setIsAdminAuthModalOpen,
        addProduct,
        updateProduct,
        deleteProduct,
        resetToDefaultData,
        editingProduct,
        setEditingProduct,
        isAddModalOpen,
        setIsAddModalOpen,
        rfqProduct,
        setRfqProduct,
        quoteRequests,
        submitQuoteRequest,
        isAdminInquiriesOpen,
        setIsAdminInquiriesOpen,
        currency,
        setCurrency,
        searchQuery,
        setSearchQuery,
        filteredProducts,

        // Supabase
        isSupabaseConfigured,
        supabaseConnected,
        isSyncing,
        supabaseNotice,
        seedSupabaseDatabase,
        refreshFromSupabase,
      }}
    >
      {children}
    </CatalogContext.Provider>
  );
};

export const useCatalog = () => {
  const context = useContext(CatalogContext);
  if (!context) {
    throw new Error('useCatalog must be used within a CatalogProvider');
  }
  return context;
};

