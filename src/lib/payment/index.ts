/**
 * Payment Module Entry Point
 *
 * This file initializes the payment system and registers all available processors.
 * To add a new payment method:
 * 1. Create your processor in /processors
 * 2. Import and register it here
 * 3. Done - it will automatically be available in the checkout
 */

import { paymentProcessorFactory } from './PaymentProcessorFactory';
import { manualCryptoPayment } from './processors/ManualCryptoPayment';
import { bankTransferPayment } from './processors/BankTransferPayment';
// Import stubs for reference (don't register until configured)
// import { stripePayment } from './processors/StripePayment.stub';
// import { btcpayPayment } from './processors/BTCPayPayment.stub';

// Register active payment processors
paymentProcessorFactory.registerProcessor(manualCryptoPayment);
paymentProcessorFactory.registerProcessor(bankTransferPayment);

// To enable Stripe, uncomment:
// paymentProcessorFactory.registerProcessor(stripePayment);

// To enable BTCPay Server, uncomment:
// paymentProcessorFactory.registerProcessor(btcpayPayment);

export { paymentProcessorFactory };
export type { PaymentProcessor, PaymentProcessorFactory } from '@/types/payment';
