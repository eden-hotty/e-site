/**
 * Helio Payment Processor
 *
 * Supports multiple currencies via different paylinks.
 * Each currency (crypto or fiat) has its own paylinkId configured in Helio dashboard.
 */

import type { PaymentProcessor } from '@/types/payment';
import type {
  PaymentMethod,
  PaymentStatus,
  CurrencyCode,
  PaymentInitializeParams,
  PaymentInitializeResult,
  PaymentVerifyParams,
  PaymentVerifyResult,
} from '@/types';

// Extended currency type to include crypto
export type HelioCurrency =
  | 'USDT'
  | 'BTC'
  | 'SOL'
  | 'ETH'
  | 'USDC'
  | 'USD'
  | 'EUR'
  | 'GBP'
  | 'JPY'
  | 'CNY'
  | 'SGD'
  | 'HKD'
  | 'AUD'
  | 'CAD'
  | 'CHF';

export interface HelioCurrencyConfig {
  currency: HelioCurrency;
  paylinkId: string;
  displayName: string;
  symbol: string;
  type: 'crypto' | 'fiat';
  icon?: string;
}

// Configure your paylink IDs from Helio dashboard here
// Each currency needs its own paylink created in Helio
export const HELIO_PAYLINKS: Record<HelioCurrency, HelioCurrencyConfig> = {
  // Crypto currencies
  USDT: {
    currency: 'USDT',
    paylinkId: '6940252570cc39cea84c3981', // Your USDT paylink
    displayName: 'Tether USD',
    symbol: 'USDT',
    type: 'crypto',
  },
  BTC: {
    currency: 'BTC',
    paylinkId: '694026e068416e6e77b37365',
    displayName: 'Bitcoin',
    symbol: 'BTC',
    type: 'crypto',
  },
  SOL: {
    currency: 'SOL',
    paylinkId: 'YOUR_SOL_PAYLINK_ID',
    displayName: 'Solana',
    symbol: 'SOL',
    type: 'crypto',
  },
  ETH: {
    currency: 'ETH',
    paylinkId: 'YOUR_ETH_PAYLINK_ID',
    displayName: 'Ethereum',
    symbol: 'ETH',
    type: 'crypto',
  },
  USDC: {
    currency: 'USDC',
    paylinkId: 'YOUR_USDC_PAYLINK_ID',
    displayName: 'USD Coin',
    symbol: 'USDC',
    type: 'crypto',
  },
  // Fiat currencies (via Helio's fiat on-ramp)
  USD: {
    currency: 'USD',
    paylinkId: '69402739e732df37e68fb77f',
    displayName: 'US Dollar',
    symbol: '$',
    type: 'fiat',
  },
  EUR: {
    currency: 'EUR',
    paylinkId: '694027b8ae60ba3512be7778',
    displayName: 'Euro',
    symbol: '€',
    type: 'fiat',
  },
  GBP: {
    currency: 'GBP',
    paylinkId: '69415db2d5a4d3b2c7b8b6c9',
    displayName: 'British Pound',
    symbol: '£',
    type: 'fiat',
  },
  JPY: {
    currency: 'JPY',
    paylinkId: 'YOUR_JPY_PAYLINK_ID',
    displayName: 'Japanese Yen',
    symbol: '¥',
    type: 'fiat',
  },
  CNY: {
    currency: 'CNY',
    paylinkId: 'YOUR_CNY_PAYLINK_ID',
    displayName: 'Chinese Yuan',
    symbol: '¥',
    type: 'fiat',
  },
  SGD: {
    currency: 'SGD',
    paylinkId: '694027659cc30561b3997ce2',
    displayName: 'Singapore Dollar',
    symbol: 'S$',
    type: 'fiat',
  },
  HKD: {
    currency: 'HKD',
    paylinkId: '6940278b88a0c48ea3acf91e',
    displayName: 'Hong Kong Dollar',
    symbol: 'HK$',
    type: 'fiat',
  },
  AUD: {
    currency: 'AUD',
    paylinkId: 'YOUR_AUD_PAYLINK_ID',
    displayName: 'Australian Dollar',
    symbol: 'A$',
    type: 'fiat',
  },
  CAD: {
    currency: 'CAD',
    paylinkId: 'YOUR_CAD_PAYLINK_ID',
    displayName: 'Canadian Dollar',
    symbol: 'C$',
    type: 'fiat',
  },
  CHF: {
    currency: 'CHF',
    paylinkId: 'YOUR_CHF_PAYLINK_ID',
    displayName: 'Swiss Franc',
    symbol: 'CHF',
    type: 'fiat',
  },
};

// Transaction store for tracking
const transactionStore = new Map<string, {
  status: PaymentStatus;
  currency: HelioCurrency;
  amount: number;
  helioTransactionId?: string;
  createdAt: Date;
}>();

export class HelioPaymentProcessor implements PaymentProcessor {
  readonly methodId: PaymentMethod = 'manual_crypto'; // Using existing type, or add 'helio' to PaymentMethod
  readonly displayName = 'Helio Pay (Crypto & Fiat)';
  readonly supportedCurrencies: CurrencyCode[] = ['USD', 'EUR', 'GBP', 'JPY', 'SGD', 'HKD', 'AUD', 'CAD', 'CHF'];

  async initializeTransaction(
    params: PaymentInitializeParams
  ): Promise<PaymentInitializeResult> {
    const transactionId = `helio_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    transactionStore.set(transactionId, {
      status: 'pending',
      currency: 'USDT', // Default, will be updated by frontend
      amount: params.amount,
      createdAt: new Date(),
    });

    console.log('Helio payment initialized:', transactionId);

    return {
      success: true,
      transactionId,
      status: 'pending',
    };
  }

  async verifyStatus(params: PaymentVerifyParams): Promise<PaymentVerifyResult> {
    const transaction = transactionStore.get(params.transactionId);

    if (!transaction) {
      return {
        success: false,
        status: 'failed',
        error: 'Transaction not found',
      };
    }

    return {
      success: true,
      status: transaction.status,
    };
  }

  // Called by webhook or frontend callback
  static updateTransactionStatus(
    transactionId: string,
    status: PaymentStatus,
    helioTransactionId?: string
  ): boolean {
    const transaction = transactionStore.get(transactionId);
    if (transaction) {
      transaction.status = status;
      if (helioTransactionId) {
        transaction.helioTransactionId = helioTransactionId;
      }
      transactionStore.set(transactionId, transaction);
      return true;
    }
    return false;
  }
}

export const helioPayment = new HelioPaymentProcessor();
