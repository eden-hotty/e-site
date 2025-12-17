/**
 * Manual Crypto Payment Processor
 *
 * This is a MOCK implementation for manual cryptocurrency payments.
 * It demonstrates the PaymentProcessor interface pattern and can be
 * replaced with real implementations (BTCPay Server, etc.) by
 * implementing the same interface.
 *
 * In production, you would:
 * 1. Generate a unique wallet address per transaction
 * 2. Monitor the blockchain for incoming payments
 * 3. Verify confirmations before marking as complete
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

// In-memory store for demo purposes
// In production, this would be a database
const transactionStore = new Map<string, {
  status: PaymentStatus;
  amount: number;
  currency: CurrencyCode;
  walletAddress: string;
  createdAt: Date;
  metadata?: Record<string, unknown>;
}>();

export class ManualCryptoPaymentProcessor implements PaymentProcessor {
  readonly methodId: PaymentMethod = 'manual_crypto';
  readonly displayName = 'Cryptocurrency (Manual Transfer)';
  readonly supportedCurrencies: CurrencyCode[] = ['USD', 'EUR', 'GBP'];

  // Demo wallet addresses - replace with your actual addresses
  private readonly walletAddresses = {
    BTC: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
    ETH: '0x742d35Cc6634C0532925a3b844Bc9e7595f6b5d4',
    USDT: 'TN3W4H6rK2ce4vX9YnFQHwKENnHjoxb3m9',
  };

  async initializeTransaction(
    params: PaymentInitializeParams
  ): Promise<PaymentInitializeResult> {
    const transactionId = `mc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Log transaction details (for demo)
    console.log('='.repeat(60));
    console.log('MANUAL CRYPTO PAYMENT - Transaction Initialized');
    console.log('='.repeat(60));
    console.log(`Transaction ID: ${transactionId}`);
    console.log(`Booking ID: ${params.bookingId}`);
    console.log(`Amount: ${params.amount} ${params.currency}`);
    console.log(`Customer Email: ${params.customerEmail}`);
    console.log(`Description: ${params.description}`);
    console.log('='.repeat(60));

    // Store transaction
    transactionStore.set(transactionId, {
      status: 'pending',
      amount: params.amount,
      currency: params.currency,
      walletAddress: this.walletAddresses.BTC,
      createdAt: new Date(),
      metadata: params.metadata,
    });

    return {
      success: true,
      transactionId,
      status: 'pending',
      paymentAddress: this.walletAddresses.BTC,
      instructions: await this.getPaymentInstructions(transactionId),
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

    // In production, you would check the blockchain here
    // For demo, we just return the stored status
    console.log(`Verifying transaction ${params.transactionId}: ${transaction.status}`);

    return {
      success: true,
      status: transaction.status,
      confirmedAt: transaction.status === 'completed' ? new Date() : undefined,
    };
  }

  async cancelTransaction(
    transactionId: string
  ): Promise<{ success: boolean; error?: string }> {
    const transaction = transactionStore.get(transactionId);

    if (!transaction) {
      return { success: false, error: 'Transaction not found' };
    }

    if (transaction.status !== 'pending') {
      return { success: false, error: 'Only pending transactions can be cancelled' };
    }

    transaction.status = 'cancelled';
    transactionStore.set(transactionId, transaction);

    console.log(`Transaction ${transactionId} cancelled`);

    return { success: true };
  }

  async getPaymentInstructions(transactionId: string): Promise<string> {
    const transaction = transactionStore.get(transactionId);

    if (!transaction) {
      return 'Transaction not found. Please contact support.';
    }

    return `
PAYMENT INSTRUCTIONS
====================

Please send exactly ${transaction.amount} ${transaction.currency} worth of cryptocurrency to one of the following addresses:

Bitcoin (BTC):
${this.walletAddresses.BTC}

Ethereum (ETH):
${this.walletAddresses.ETH}

USDT (TRC20):
${this.walletAddresses.USDT}

IMPORTANT:
- Include your transaction ID (${transactionId}) in the memo/note field if possible
- Payment must be received within 24 hours
- After sending, please email proof of payment to verify@example.com
- Your booking will be confirmed once payment is verified (typically 1-2 hours)

Transaction Reference: ${transactionId}
    `.trim();
  }

  async handleWebhook(
    payload: unknown,
    signature?: string
  ): Promise<{
    transactionId: string;
    status: PaymentStatus;
    metadata?: Record<string, unknown>;
  }> {
    // In production, validate the webhook signature
    // and update transaction status based on blockchain events
    console.log('Webhook received:', payload);

    // For demo, just return a mock response
    return {
      transactionId: 'unknown',
      status: 'pending',
    };
  }

  // Demo helper: manually mark a transaction as completed
  // This would be replaced by actual blockchain verification in production
  static markAsCompleted(transactionId: string): boolean {
    const transaction = transactionStore.get(transactionId);
    if (transaction) {
      transaction.status = 'completed';
      transactionStore.set(transactionId, transaction);
      console.log(`Transaction ${transactionId} marked as completed`);
      return true;
    }
    return false;
  }
}

// Export singleton instance
export const manualCryptoPayment = new ManualCryptoPaymentProcessor();
