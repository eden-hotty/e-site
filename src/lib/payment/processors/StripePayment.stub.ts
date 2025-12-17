/**
 * Stripe Payment Processor - STUB
 *
 * This is a placeholder showing how to implement Stripe.
 * To activate:
 * 1. Install Stripe: npm install stripe @stripe/stripe-js
 * 2. Add STRIPE_SECRET_KEY and NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY to env
 * 3. Implement the methods below
 * 4. Register in the factory
 *
 * This file is intentionally a stub to show the pattern.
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

export class StripePaymentProcessor implements PaymentProcessor {
  readonly methodId: PaymentMethod = 'stripe';
  readonly displayName = 'Credit/Debit Card (Stripe)';
  readonly supportedCurrencies: CurrencyCode[] = [
    'USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD', 'CHF', 'CNY',
    'INR', 'MXN', 'BRL', 'KRW', 'SGD', 'HKD', 'AED',
  ];

  // private stripe: Stripe;

  constructor() {
    // Uncomment when implementing:
    // this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    //   apiVersion: '2024-06-20',
    // });
  }

  async initializeTransaction(
    params: PaymentInitializeParams
  ): Promise<PaymentInitializeResult> {
    // Implementation would create a Stripe Checkout Session:
    //
    // const session = await this.stripe.checkout.sessions.create({
    //   payment_method_types: ['card'],
    //   line_items: [{
    //     price_data: {
    //       currency: params.currency.toLowerCase(),
    //       product_data: { name: params.description },
    //       unit_amount: Math.round(params.amount * 100),
    //     },
    //     quantity: 1,
    //   }],
    //   mode: 'payment',
    //   success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/booking/success?session_id={CHECKOUT_SESSION_ID}`,
    //   cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/booking/cancelled`,
    //   customer_email: params.customerEmail,
    //   metadata: { bookingId: params.bookingId },
    // });

    console.log('STRIPE STUB: Would create checkout session for', params);

    return {
      success: false,
      transactionId: 'stripe_not_configured',
      status: 'failed',
      error: 'Stripe is not configured. Please add API keys.',
    };
  }

  async verifyStatus(params: PaymentVerifyParams): Promise<PaymentVerifyResult> {
    // Implementation would check session status:
    //
    // const session = await this.stripe.checkout.sessions.retrieve(params.transactionId);
    // return {
    //   success: true,
    //   status: session.payment_status === 'paid' ? 'completed' : 'pending',
    // };

    console.log('STRIPE STUB: Would verify status for', params.transactionId);

    return {
      success: false,
      status: 'failed',
      error: 'Stripe is not configured',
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
    // Implementation would verify webhook signature and process events:
    //
    // const event = this.stripe.webhooks.constructEvent(
    //   payload,
    //   signature!,
    //   process.env.STRIPE_WEBHOOK_SECRET!
    // );
    //
    // switch (event.type) {
    //   case 'checkout.session.completed':
    //     const session = event.data.object;
    //     return {
    //       transactionId: session.id,
    //       status: 'completed',
    //       metadata: session.metadata,
    //     };
    // }

    console.log('STRIPE STUB: Would process webhook');

    return {
      transactionId: 'unknown',
      status: 'pending',
    };
  }
}

// Export singleton (don't register until configured)
export const stripePayment = new StripePaymentProcessor();
