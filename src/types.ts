export type ProductCategory =
  | 'Precision Robotics'
  | 'Industrial Automation'
  | 'Fluid & Process Control'
  | 'Power & Energy Systems'
  | 'Advanced Materials';

export const CATEGORIES: ProductCategory[] = [
  'Precision Robotics',
  'Industrial Automation',
  'Fluid & Process Control',
  'Power & Energy Systems',
  'Advanced Materials',
];

export interface WholesaleTier {
  minQty: number;
  maxQty?: number;
  pricePerUnitUSD: number;
  leadTimeDays: number;
}

export type ComplianceCert =
  | 'ISO 9001:2026'
  | 'CE Mark'
  | 'RoHS Compliant'
  | 'UL Listed'
  | 'IP68 Certified'
  | 'ATEX Zone 1'
  | 'FDA Grade'
  | 'ISO 14001'
  | 'UN 38.3 Transport';

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: ProductCategory;
  tagline: string;
  description: string;
  detailedOverview: string;
  imageUrl: string;
  galleryImages?: string[];
  moq: number; // Minimum Order Quantity
  basePriceUSD: number;
  wholesaleTiers: WholesaleTier[];
  specifications: Record<string, string>;
  certifications: ComplianceCert[];
  hsCode: string; // Harmonized System Code for international export
  dimensions: string;
  weightKg: number;
  originCountry: string;
  leadTimeWeeks: string;
  inStock: boolean;
  featured?: boolean;
}

export type CurrencyKey = 'USD' | 'EUR' | 'GBP' | 'AED' | 'JPY';

export interface CurrencyInfo {
  code: CurrencyKey;
  symbol: string;
  rateToUSD: number; // multiplier from USD
}

export interface QuoteRequest {
  id: string;
  productId: string;
  productName: string;
  productSku: string;
  quantity: number;
  unitPriceEstUSD: number;
  totalEstUSD: number;
  companyName: string;
  buyerName: string;
  email: string;
  phone: string;
  country: string;
  destinationPort?: string;
  incoterm: 'FOB' | 'CIF' | 'DDP' | 'EXW';
  notes?: string;
  timestamp: string;
  status: 'Pending' | 'Reviewed' | 'Approved' | 'Closed';
}

export interface AdminUser {
  id: string;
  email: string;
  passcode: string;
  role: string;
  createdAt?: string;
}
