'use client';

import { useState, useCallback, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, AlertCircle, Loader2 } from 'lucide-react';
import { Button, Card, CardHeader, CardTitle, CardContent } from '@/components/ui';
import { HelioCurrencySelector } from './HelioCurrencySelector';
import { HELIO_PAYLINKS, type HelioCurrency, HelioPaymentProcessor } from '@/lib/payment/processors/HelioPayment';
import { cn } from '@/lib/utils';
import type { PriceBreakdown } from '@/types';

// Dynamic import for HelioCheckout to avoid SSR issues
const HelioCheckout = dynamic(
  () => import('@heliofi/checkout-react').then(mod => mod.HelioCheckout),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 text-brand-gold animate-spin" />
      </div>
    )
  }
);

interface HelioCheckoutWrapperProps {
  breakdown: PriceBreakdown;
  bookingId: string;
  onSuccess?: (transactionId: string) => void;
  onCancel?: () => void;
}

type CheckoutStep = 'currency' | 'payment' | 'success' | 'error';

export function HelioCheckoutWrapper({
  breakdown,
  bookingId,
  onSuccess,
  onCancel,
}: HelioCheckoutWrapperProps) {
  const [step, setStep] = useState<CheckoutStep>('currency');
  const [selectedCurrency, setSelectedCurrency] = useState<HelioCurrency>('USD');
  const [transactionId, setTransactionId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const currencyConfig = HELIO_PAYLINKS[selectedCurrency];

  // Generate Helio config based on selected currency
  const helioConfig = useMemo(() => ({
    paylinkId: currencyConfig.paylinkId,
    theme: { themeMode: 'dark' as const },
    primaryColor: '#C9A962', // brand-gold
    neutralColor: '#4A4A4A', // brand-smoke
    amount: breakdown.total.toFixed(2),
    display: 'inline' as const,
    primaryPaymentMethod: (currencyConfig.type === 'fiat' ? 'fiat' : 'crypto') as 'fiat' | 'crypto',
    onSuccess: (event: any) => {
      console.log('Helio payment success:', event);
      const txId = `helio_${Date.now()}`;
      setTransactionId(txId);
      HelioPaymentProcessor.updateTransactionStatus(txId, 'completed', event?.transactionId);
      setStep('success');
      onSuccess?.(txId);
    },
    onError: (event: any) => {
      console.error('Helio payment error:', event);
      setError(event?.message || 'Payment failed. Please try again.');
      setStep('error');
    },
    onPending: (event: any) => {
      console.log('Helio payment pending:', event);
    },
    onCancel: () => {
      console.log('Helio payment cancelled');
      setStep('currency');
    },
    onStartPayment: () => {
      console.log('Helio payment started');
    },
  }), [currencyConfig.paylinkId, breakdown.total, onSuccess]);

  const handleProceedToPayment = useCallback(() => {
    // Validate paylink is configured
    if (currencyConfig.paylinkId.startsWith('YOUR_')) {
      setError(`Payment in ${currencyConfig.displayName} is not yet configured. Please select another currency.`);
      return;
    }
    setError(null);
    setStep('payment');
  }, [currencyConfig]);

  return (
    <Card variant="elevated" padding="lg" className="max-w-lg mx-auto">
      <AnimatePresence mode="wait">
        {/* Step 1: Currency Selection */}
        {step === 'currency' && (
          <motion.div
            key="currency"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <CardHeader>
              <CardTitle>Select Payment Currency</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <HelioCurrencySelector
                selectedCurrency={selectedCurrency}
                onCurrencyChange={setSelectedCurrency}
              />

              {/* Amount Display */}
              <div className="p-4 bg-brand-charcoal rounded-sm">
                <div className="flex justify-between items-center">
                  <span className="text-brand-smoke">Amount Due</span>
                  <div className="text-right">
                    <span className="block text-2xl font-display text-brand-gold">
                      ${breakdown.total.toFixed(2)}
                    </span>
                    <span className="text-sm text-brand-smoke">
                      {currencyConfig.type === 'crypto'
                        ? `Pay in ${currencyConfig.symbol}`
                        : `Pay with ${currencyConfig.displayName}`}
                    </span>
                  </div>
                </div>
              </div>

              {/* Currency Type Info */}
              <div className={cn(
                'p-3 rounded-sm text-sm',
                currencyConfig.type === 'crypto'
                  ? 'bg-orange-500/10 text-orange-300 border border-orange-500/20'
                  : 'bg-green-500/10 text-green-300 border border-green-500/20'
              )}>
                {currencyConfig.type === 'crypto' ? (
                  <p>You&apos;ll pay using {currencyConfig.displayName}. Make sure you have a compatible wallet ready.</p>
                ) : (
                  <p><strong>No wallet needed.</strong> Pay ${breakdown.total.toFixed(2)} {currencyConfig.currency} securely with your credit/debit card.</p>
                )}
              </div>

              {error && (
                <div className="p-3 rounded-sm bg-red-500/10 text-red-400 text-sm border border-red-500/20">
                  {error}
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <Button variant="ghost" onClick={onCancel} className="flex-1">
                  Cancel
                </Button>
                <Button onClick={handleProceedToPayment} className="flex-1">
                  Continue to Payment
                </Button>
              </div>
            </CardContent>
          </motion.div>
        )}

        {/* Step 2: Helio Payment Widget */}
        {step === 'payment' && (
          <motion.div
            key="payment"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Complete Payment</CardTitle>
                <span className="text-sm text-brand-smoke">
                  Paying in {currencyConfig.symbol}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              {/* Helio Checkout Widget */}
              <div className="min-h-[400px] rounded-sm overflow-hidden">
                <HelioCheckout config={helioConfig} />
              </div>

              <Button
                variant="ghost"
                fullWidth
                className="mt-4"
                onClick={() => setStep('currency')}
              >
                Change Payment Method
              </Button>
            </CardContent>
          </motion.div>
        )}

        {/* Step 3: Success */}
        {step === 'success' && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-xl font-display text-brand-cream mb-2">
                Payment Successful
              </h3>
              <p className="text-brand-smoke mb-2">
                Your booking has been confirmed.
              </p>
              <p className="text-sm text-brand-smoke">
                Transaction: {transactionId}
              </p>
            </div>

            <div className="p-4 bg-brand-charcoal rounded-sm mt-4">
              <div className="flex justify-between text-sm">
                <span className="text-brand-smoke">Amount Paid</span>
                <span className="text-brand-cream">${breakdown.total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm mt-2">
                <span className="text-brand-smoke">Currency</span>
                <span className="text-brand-cream">{currencyConfig.displayName}</span>
              </div>
              <div className="flex justify-between text-sm mt-2">
                <span className="text-brand-smoke">Booking ID</span>
                <span className="text-brand-cream font-mono">{bookingId}</span>
              </div>
            </div>

            <Button
              fullWidth
              className="mt-6"
              onClick={() => window.location.href = '/'}
            >
              Return Home
            </Button>
          </motion.div>
        )}

        {/* Step 4: Error */}
        {step === 'error' && (
          <motion.div
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-8"
          >
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-xl font-display text-brand-cream mb-2">
              Payment Failed
            </h3>
            <p className="text-red-400 mb-6">{error}</p>

            <div className="flex gap-3">
              <Button variant="ghost" onClick={onCancel} className="flex-1">
                Cancel
              </Button>
              <Button onClick={() => setStep('currency')} className="flex-1">
                Try Again
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}
