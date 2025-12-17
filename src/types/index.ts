// ============================================
// MEDIA & GALLERY TYPES
// ============================================

export type MediaTheme = 'editorial' | 'evening' | 'fitness' | 'lifestyle' | 'travel';

export interface MediaItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  thumbnail?: string;
  alt: string;
  theme: MediaTheme;
  aspectRatio: number;
  featured?: boolean;
}

export interface MediaCollection {
  theme: MediaTheme;
  title: string;
  description: string;
  items: MediaItem[];
}

// ============================================
// BOOKING & PRICING TYPES
// ============================================

export type DurationOption = '1h' | '2h' | '4h' | 'half-day' | 'full-day' | 'overnight';

export interface ServiceTier {
  id: string;
  name: string;
  description: string;
  priceMultiplier: number;
  popular?: boolean;
}

// ============================================
// EXPERIENCES & SERVICES TYPES
// ============================================

export interface Experience {
  id: string;
  name: string;
  description: string;
  pricePerHour: number;
  mood: string;
}

export interface ServiceItem {
  id: string;
  service: string;
  price: number;
  notes: string;
  minTier: number; // 1-5, which experience tier unlocks this service
}

export interface ServicesMenu {
  basics: ServiceItem[];
  kinksAndFetish: ServiceItem[];
  roleplay: ServiceItem[];
}

// ============================================
// OUTFIT TYPES
// ============================================

export interface OutfitItem {
  id: string;
  name: string;
  category: 'lingerie' | 'nightwear' | 'clothing';
  description: string;
}

export interface OutfitCategory {
  category: 'lingerie' | 'nightwear' | 'clothing';
  title: string;
  items: OutfitItem[];
}

export interface DurationConfig {
  id: DurationOption;
  label: string;
  hours: number;
  multiplier: number;
}

export interface BookingFormState {
  selectedDate: Date | null;
  duration: DurationOption | null;
  selectedExperience: string | null;
  selectedServices: string[];
  selectedOutfits: string[];
  notes: string;
}

export interface PriceBreakdown {
  baseRate: number;
  durationMultiplier: number;
  durationCost: number;
  serviceCosts: { serviceId: string; name: string; cost: number }[];
  subtotal: number;
  serviceFee: number;
  total: number;
}

export interface AvailabilitySlot {
  date: Date;
  available: boolean;
  bookedSlots?: string[];
}

// ============================================
// CURRENCY & EXCHANGE TYPES
// ============================================

export type CurrencyCode =
  | 'USD' | 'EUR' | 'GBP' | 'JPY' | 'AUD'
  | 'CAD' | 'CHF' | 'CNY' | 'INR' | 'MXN'
  | 'BRL' | 'KRW' | 'SGD' | 'HKD' | 'AED';

export interface ExchangeRates {
  base: 'USD';
  timestamp: number;
  rates: Record<CurrencyCode, number>;
}

export interface CurrencyInfo {
  code: CurrencyCode;
  name: string;
  symbol: string;
}

// ============================================
// PAYMENT TYPES (Strategy Pattern)
// ============================================

export type PaymentStatus =
  | 'pending'
  | 'processing'
  | 'completed'
  | 'failed'
  | 'cancelled'
  | 'refunded';

export type PaymentMethod =
  | 'stripe'
  | 'btcpay'
  | 'manual_crypto'
  | 'bank_transfer';

export interface PaymentTransaction {
  id: string;
  bookingId: string;
  amount: number;
  currency: CurrencyCode;
  status: PaymentStatus;
  method: PaymentMethod;
  createdAt: Date;
  updatedAt: Date;
  metadata?: Record<string, unknown>;
}

export interface PaymentInitializeParams {
  bookingId: string;
  amount: number;
  currency: CurrencyCode;
  customerEmail: string;
  description: string;
  metadata?: Record<string, unknown>;
}

export interface PaymentInitializeResult {
  success: boolean;
  transactionId: string;
  status: PaymentStatus;
  redirectUrl?: string;
  paymentAddress?: string;
  instructions?: string;
  error?: string;
}

export interface PaymentVerifyParams {
  transactionId: string;
  paymentMethod: PaymentMethod;
}

export interface PaymentVerifyResult {
  success: boolean;
  status: PaymentStatus;
  confirmedAt?: Date;
  error?: string;
}

// ============================================
// API RESPONSE TYPES
// ============================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: number;
}

// ============================================
// LOCKED ALBUMS TYPES
// ============================================

export type AlbumCategory = 'photoshoot' | 'sextape_short' | 'sextape_long' | 'specialty';

export interface LockedAlbum {
  id: string;
  title: string;
  description: string;
  category: AlbumCategory;
  coverImage: string;
  previewImages: string[]; // Blurred preview thumbnails
  itemCount: number;
  duration?: string; // For videos: "15 min", "45 min", "1h 20min"
  price: number;
  tags: string[];
  featured?: boolean;
  isPublic?: boolean; // If true, album is free to view
}

export interface AlbumPurchase {
  albumId: string;
  price: number;
  currency: CurrencyCode;
}

// ============================================
// UI STATE TYPES
// ============================================

export interface LightboxState {
  isOpen: boolean;
  currentIndex: number;
  items: MediaItem[];
}
