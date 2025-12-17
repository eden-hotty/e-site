/**
 * Bank Transfer Payment Processor
 *
 * Another MOCK implementation demonstrating the strategy pattern.
 * Shows how easy it is to add new payment methods.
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

const transactionStore = new Map<string, {
  status: PaymentStatus;
  amount: number;
  currency: CurrencyCode;
  reference: string;
  createdAt: Date;
}>();

export class BankTransferPaymentProcessor implements PaymentProcessor {
  readonly methodId: PaymentMethod = 'bank_transfer';
  readonly displayName = 'Bank Transfer (Wire)';
  readonly supportedCurrencies: CurrencyCode[] = [
    'USD', 'EUR', 'GBP', 'CHF', 'CAD', 'AUD',
  ];

  // Demo bank details - replace with actual details
  private readonly bankDetails = {
    bankName: 'Example Bank International',
    accountName: 'Exclusive Talent Booking LLC',
    accountNumber: 'XXXX-XXXX-XXXX-1234',
    routingNumber: '021000021',
    swiftCode: 'EXBKUS33XXX',
    iban: 'US00EXBK0000000000001234',
  };

  async initializeTransaction(
    params: PaymentInitializeParams
  ): Promise<PaymentInitializeResult> {
    const transactionId = `bt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const reference = `REF-${transactionId.slice(-8).toUpperCase()}`;

    console.log('='.repeat(60));
    console.log('BANK TRANSFER - Transaction Initialized');
    console.log('='.repeat(60));
    console.log(`Transaction ID: ${transactionId}`);
    console.log(`Reference: ${reference}`);
    console.log(`Amount: ${params.amount} ${params.currency}`);
    console.log('='.repeat(60));

    transactionStore.set(transactionId, {
      status: 'pending',
      amount: params.amount,
      currency: params.currency,
      reference,
      createdAt: new Date(),
    });

    return {
      success: true,
      transactionId,
      status: 'pending',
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

    return {
      success: true,
      status: transaction.status,
    };
  }

  async getPaymentInstructions(transactionId: string): Promise<string> {
    const transaction = transactionStore.get(transactionId);

    if (!transaction) {
      return 'Transaction not found.';
    }

    return `
BANK TRANSFER INSTRUCTIONS
==========================

Please wire ${transaction.amount} ${transaction.currency} to:

Bank Name: ${this.bankDetails.bankName}
Account Name: ${this.bankDetails.accountName}
Account Number: ${this.bankDetails.accountNumber}
Routing Number (US): ${this.bankDetails.routingNumber}
SWIFT Code: ${this.bankDetails.swiftCode}
IBAN: ${this.bankDetails.iban}

IMPORTANT:
- Use reference "${transaction.reference}" in the payment description
- Transfers typically take 1-3 business days to process
- Email wire confirmation to payments@example.com

Reference: ${transaction.reference}
Transaction ID: ${transactionId}
    `.trim();
  }
}

export const bankTransferPayment = new BankTransferPaymentProcessor();
