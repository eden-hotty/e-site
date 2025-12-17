/**
 * Payment Processor Factory
 *
 * This factory manages all registered payment processors and provides
 * a unified interface for the application to interact with payments.
 *
 * To add a new payment provider:
 * 1. Create a new file implementing PaymentProcessor interface
 * 2. Import and register it in this factory
 * 3. That's it - the frontend checkout will automatically support it
 */

import type {
  PaymentProcessor,
  PaymentProcessorFactory as IPaymentProcessorFactory,
} from '@/types/payment';
import type { PaymentMethod } from '@/types';

class PaymentProcessorFactoryImpl implements IPaymentProcessorFactory {
  private processors: Map<PaymentMethod, PaymentProcessor> = new Map();

  /**
   * Get a payment processor by its method ID
   * @throws Error if processor not found
   */
  getProcessor(method: PaymentMethod): PaymentProcessor {
    const processor = this.processors.get(method);
    if (!processor) {
      throw new Error(
        `Payment processor not found for method: ${method}. ` +
        `Available methods: ${Array.from(this.processors.keys()).join(', ')}`
      );
    }
    return processor;
  }

  /**
   * Get all registered payment processors
   */
  getAllProcessors(): PaymentProcessor[] {
    return Array.from(this.processors.values());
  }

  /**
   * Register a new payment processor
   * @throws Error if a processor with the same methodId already exists
   */
  registerProcessor(processor: PaymentProcessor): void {
    if (this.processors.has(processor.methodId)) {
      console.warn(
        `Payment processor for ${processor.methodId} already registered. Overwriting.`
      );
    }
    this.processors.set(processor.methodId, processor);
    console.log(`Payment processor registered: ${processor.displayName}`);
  }

  /**
   * Check if a payment method is available
   */
  isMethodAvailable(method: PaymentMethod): boolean {
    return this.processors.has(method);
  }

  /**
   * Get available payment methods
   */
  getAvailableMethods(): PaymentMethod[] {
    return Array.from(this.processors.keys());
  }
}

// Singleton instance
export const paymentProcessorFactory = new PaymentProcessorFactoryImpl();
