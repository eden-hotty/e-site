/**
 * Payment Processor Strategy Pattern Interface
 *
 * This file defines the abstract contract that ALL payment providers must implement.
 * To add a new payment provider (Stripe, BTCPay, etc.), simply:
 * 1. Create a new file in /lib/payment/ implementing PaymentProcessor
 * 2. Register it in the PaymentProcessorFactory
 *
 * The frontend checkout flow is completely agnostic to which provider is used.
 */

import type {
  PaymentMethod,
  PaymentStatus,
  PaymentInitializeParams,
  PaymentInitializeResult,
  PaymentVerifyParams,
  PaymentVerifyResult,
  CurrencyCode,
} from './index';

// ============================================
// CORE PAYMENT PROCESSOR INTERFACE
// ============================================

export interface PaymentProcessor {
  /**
   * Unique identifier for this payment processor
   */
  readonly methodId: PaymentMethod;

  /**
   * Human-readable name for display in UI
   */
  readonly displayName: string;

  /**
   * Supported currencies for this processor
   */
  readonly supportedCurrencies: CurrencyCode[];

  /**
   * Initialize a new payment transaction
   * Returns transaction ID, status, and any redirect/payment info
   */
  initializeTransaction(params: PaymentInitializeParams): Promise<PaymentInitializeResult>;

  /**
   * Verify the status of an existing transaction
   * Used for checking if payment was completed
   */
  verifyStatus(params: PaymentVerifyParams): Promise<PaymentVerifyResult>;

  /**
   * Cancel a pending transaction (if supported)
   */
  cancelTransaction?(transactionId: string): Promise<{ success: boolean; error?: string }>;

  /**
   * Process a refund (if supported)
   */
  refundTransaction?(transactionId: string, amount?: number): Promise<{ success: boolean; error?: string }>;

  /**
   * Get payment instructions for manual payment methods
   */
  getPaymentInstructions?(transactionId: string): Promise<string>;

  /**
   * Webhook handler for async payment notifications
   */
  handleWebhook?(payload: unknown, signature?: string): Promise<{
    transactionId: string;
    status: PaymentStatus;
    metadata?: Record<string, unknown>;
  }>;
}

// ============================================
// PAYMENT PROCESSOR FACTORY INTERFACE
// ============================================

export interface PaymentProcessorFactory {
  /**
   * Get a payment processor by method ID
   */
  getProcessor(method: PaymentMethod): PaymentProcessor;

  /**
   * Get all available payment processors
   */
  getAllProcessors(): PaymentProcessor[];

  /**
   * Register a new payment processor
   */
  registerProcessor(processor: PaymentProcessor): void;

  /**
   * Check if a payment method is available
   */
  isMethodAvailable(method: PaymentMethod): boolean;
}

// ============================================
// CHECKOUT SESSION TYPES
// ============================================

export interface CheckoutSession {
  id: string;
  bookingId: string;
  amount: number;
  currency: CurrencyCode;
  status: 'pending' | 'processing' | 'completed' | 'expired';
  selectedMethod: PaymentMethod | null;
  transactionId: string | null;
  expiresAt: Date;
  createdAt: Date;
}

export interface CheckoutInitParams {
  bookingId: string;
  amount: number;
  currency: CurrencyCode;
  customerEmail: string;
  returnUrl: string;
}
