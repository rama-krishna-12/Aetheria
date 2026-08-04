import { createClient } from '@supabase/supabase-js';
import { Product, QuoteRequest } from '../types';

const env = (import.meta as any).env || {};
const SUPABASE_URL = env.VITE_SUPABASE_URL || 'https://emqxcyknionxicqmgtgg.supabase.co';
const SUPABASE_ANON_KEY = env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVtcXhjeWtuaW9ueGljcW1ndGdnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU4MjA5NDYsImV4cCI6MjEwMTM5Njk0Nn0.eRF_jOkE25je8a5vfXhBtO07XlBb6VUJkwV4Dpvbbmw';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// SQL Setup Script for Supabase SQL Editor
export const SUPABASE_SQL_SETUP = `-- Copy and run this script in your Supabase SQL Editor: https://supabase.com/dashboard/project/emqxcyknionxicqmgtgg/sql/new

-- 1. Create Products Table
CREATE TABLE IF NOT EXISTS public.products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  sku TEXT,
  tagline TEXT,
  category TEXT,
  description TEXT,
  detailed_overview TEXT,
  image_url TEXT,
  gallery_images JSONB,
  moq INT,
  base_price_usd NUMERIC,
  wholesale_tiers JSONB,
  specifications JSONB,
  certifications JSONB,
  hs_code TEXT,
  dimensions TEXT,
  weight_kg NUMERIC,
  origin_country TEXT,
  lead_time_weeks TEXT,
  in_stock BOOLEAN DEFAULT true,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create Quote Requests (RFQs) Table
CREATE TABLE IF NOT EXISTS public.quote_requests (
  id TEXT PRIMARY KEY,
  product_id TEXT,
  product_name TEXT,
  product_sku TEXT,
  quantity INT,
  unit_price_est_usd NUMERIC,
  total_est_usd NUMERIC,
  company_name TEXT,
  buyer_name TEXT,
  email TEXT,
  phone TEXT,
  country TEXT,
  destination_port TEXT,
  incoterm TEXT,
  notes TEXT,
  status TEXT DEFAULT 'Pending',
  timestamp TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Create Admin Credentials Table
CREATE TABLE IF NOT EXISTS public.admin_users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  passcode TEXT NOT NULL,
  role TEXT DEFAULT 'Super Admin',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert Default Admin Account into Supabase
INSERT INTO public.admin_users (id, email, passcode, role)
VALUES ('admin-01', 'admin@aetheria.com', 'admin123', 'Super Admin')
ON CONFLICT (email) DO NOTHING;

-- 4. Enable Row Level Security (RLS) & Allow Public Policies
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read and write on products" ON public.products;
CREATE POLICY "Allow public read and write on products" ON public.products FOR ALL USING (true) WITH CHECK (true);

ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read and write on quote_requests" ON public.quote_requests;
CREATE POLICY "Allow public read and write on quote_requests" ON public.quote_requests FOR ALL USING (true) WITH CHECK (true);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read and write on admin_users" ON public.admin_users;
CREATE POLICY "Allow public read and write on admin_users" ON public.admin_users FOR ALL USING (true) WITH CHECK (true);
`;

// Map Product DB record to app Product
export function mapDbProductToAppProduct(row: any): Product {
  return {
    id: row.id,
    name: row.name || '',
    sku: row.sku || '',
    tagline: row.tagline || '',
    category: row.category || 'Industrial Automation',
    description: row.description || '',
    detailedOverview: row.detailed_overview || '',
    imageUrl: row.image_url || '',
    galleryImages: Array.isArray(row.gallery_images) ? row.gallery_images : [],
    moq: Number(row.moq || 1),
    basePriceUSD: Number(row.base_price_usd || 0),
    wholesaleTiers: Array.isArray(row.wholesale_tiers) ? row.wholesale_tiers : [],
    specifications: typeof row.specifications === 'object' && row.specifications ? row.specifications : {},
    certifications: Array.isArray(row.certifications) ? row.certifications : [],
    hsCode: row.hs_code || '',
    dimensions: row.dimensions || '',
    weightKg: Number(row.weight_kg || 0),
    originCountry: row.origin_country || '',
    leadTimeWeeks: row.lead_time_weeks || '',
    inStock: Boolean(row.in_stock),
  };
}

// Map App Product to DB record
export function mapAppProductToDbRow(product: Product) {
  return {
    id: product.id,
    name: product.name,
    sku: product.sku,
    tagline: product.tagline,
    category: product.category,
    description: product.description,
    detailed_overview: product.detailedOverview,
    image_url: product.imageUrl,
    gallery_images: product.galleryImages || [],
    moq: product.moq,
    base_price_usd: product.basePriceUSD,
    wholesale_tiers: product.wholesaleTiers,
    specifications: product.specifications,
    certifications: product.certifications,
    hs_code: product.hsCode,
    dimensions: product.dimensions,
    weight_kg: product.weightKg,
    origin_country: product.originCountry,
    lead_time_weeks: product.leadTimeWeeks,
    in_stock: product.inStock,
    updated_at: new Date().toISOString(),
  };
}

// Map QuoteRequest DB record
export function mapDbQuoteToAppQuote(row: any): QuoteRequest {
  return {
    id: row.id,
    productId: row.product_id || '',
    productName: row.product_name || '',
    productSku: row.product_sku || '',
    quantity: Number(row.quantity || 1),
    unitPriceEstUSD: Number(row.unit_price_est_usd || 0),
    totalEstUSD: Number(row.total_est_usd || 0),
    companyName: row.company_name || '',
    buyerName: row.buyer_name || '',
    email: row.email || '',
    phone: row.phone || '',
    country: row.country || '',
    destinationPort: row.destination_port || '',
    incoterm: row.incoterm || 'FOB',
    notes: row.notes || '',
    status: row.status || 'Pending',
    timestamp: row.timestamp || new Date().toISOString(),
  };
}

// Map App Quote to DB record
export function mapAppQuoteToDbRow(req: QuoteRequest) {
  return {
    id: req.id,
    product_id: req.productId,
    product_name: req.productName,
    product_sku: req.productSku,
    quantity: req.quantity,
    unit_price_est_usd: req.unitPriceEstUSD,
    total_est_usd: req.totalEstUSD,
    company_name: req.companyName,
    buyer_name: req.buyerName,
    email: req.email,
    phone: req.phone,
    country: req.country,
    destination_port: req.destinationPort,
    incoterm: req.incoterm,
    notes: req.notes,
    status: req.status,
    timestamp: req.timestamp,
  };
}

// Map Admin User DB record
export function mapDbAdminToAppAdmin(row: any) {
  return {
    id: row.id,
    email: row.email || '',
    passcode: row.passcode || '',
    role: row.role || 'Super Admin',
    createdAt: row.created_at || new Date().toISOString(),
  };
}

// Map App Admin User to DB record
export function mapAppAdminToDbRow(admin: { id: string; email: string; passcode: string; role: string }) {
  return {
    id: admin.id,
    email: admin.email,
    passcode: admin.passcode,
    role: admin.role,
    created_at: new Date().toISOString(),
  };
}

