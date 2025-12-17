/**
 * BTCPay Server Payment Processor - STUB
 *
 * This placeholder shows how to implement BTCPay Server integration.
 * To activate:
 * 1. Set up BTCPay Server instance
 * 2. Add BTCPAY_URL and BTCPAY_API_KEY to env
 * 3. Implement the methods below
 * 4. Register in the factory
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

export class BTCPayPaymentProcessor implements PaymentProcessor {
  readonly methodId: PaymentMethod = 'btcpay';
  readonly displayName = 'Bitcoin & Crypto (BTCPay)';
  readonly supportedCurrencies: CurrencyCode[] = ['USD', 'EUR', 'GBP'];

  private readonly btcpayUrl = process.env.BTCPAY_URL;
  private readonly apiKey = process.env.BTCPAY_API_KEY;

  async initializeTransaction(
    params: PaymentInitializeParams
  ): Promise<PaymentInitializeResult> {
    // Implementation would create a BTCPay invoice:
    //
    // const response = await fetch(`${this.btcpayUrl}/api/v1/stores/{storeId}/invoices`, {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `token ${this.apiKey}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     amount: params.amount,
    //     currency: params.currency,
    //     checkout: {
    //       redirectURL: `${process.env.NEXT_PUBLIC_BASE_URL}/booking/success`,
    //     },
    //     metadata: { bookingId: params.bookingId },
    //   }),
    // });
    //
    // const invoice = await response.json();
    // return {
    //   success: true,
    //   transactionId: invoice.id,
    //   status: 'pending',
    //   redirectUrl: invoice.checkoutLink,
    // };

    console.log('BTCPAY STUB: Would create invoice for', params);

    return {
      success: false,
      transactionId: 'btcpay_not_configured',
      status: 'failed',
      error: 'BTCPay Server is not configured. Please add API credentials.',
    };
  }

  async verifyStatus(params: PaymentVerifyParams): Promise<PaymentVerifyResult> {
    // Implementation would check invoice status:
    //
    // const response = await fetch(
    //   `${this.btcpayUrl}/api/v1/stores/{storeId}/invoices/${params.transactionId}`,
    //   { headers: { 'Authorization': `token ${this.apiKey}` } }
    // );
    // const invoice = await response.json();
    //
    // const statusMap: Record<string, PaymentStatus> = {
    //   'New': 'pending',
    //   'Processing': 'processing',
    //   'Settled': 'completed',
    //   'Expired': 'cancelled',
    //   'Invalid': 'failed',
    // };
    //
    // return {
    //   success: true,
    //   status: statusMap[invoice.status] || 'pending',
    // };

    console.log('BTCPAY STUB: Would verify status for', params.transactionId);

    return {
      success: false,
      status: 'failed',
      error: 'BTCPay Server is not configured',
    };
  }

  async handleWebhook(
    payload: unknown,
    signature?: string
  ): Promise<{
    transactionId: string;
    status: PaymentStatus;
    metadata?: Record<string, unknown>;
  }> {
    // Implementation would verify webhook and process events
    console.log('BTCPAY STUB: Would process webhook');

    return {
      transactionId: 'unknown',
      status: 'pending',
    };
  }
}

export const btcpayPayment = new BTCPayPaymentProcessor();
