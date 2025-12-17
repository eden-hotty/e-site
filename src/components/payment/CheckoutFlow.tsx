'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, AlertCircle, Loader2 } from 'lucide-react';
import { Button, Input, Card, CardHeader, CardTitle, CardContent } from '@/components/ui';
import { PaymentMethodSelector } from './PaymentMethodSelector';
import { cn } from '@/lib/utils';
import type { PaymentMethod, PriceBreakdown } from '@/types';

interface CheckoutFlowProps {
  breakdown: PriceBreakdown;
  bookingId: string;
  onSuccess?: (transactionId: string) => void;
  onCancel?: () => void;
}

type CheckoutStep = 'details' | 'payment' | 'processing' | 'success' | 'error';

export function CheckoutFlow({
  breakdown,
  bookingId,
  onSuccess,
  onCancel,
}: CheckoutFlowProps) {
  const [step, setStep] = useState<CheckoutStep>('details');
  const [email, setEmail] = useState('');
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
  const [paymentInstructions, setPaymentInstructions] = useState<string | null>(null);
  const [transactionId, setTransactionId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleProceedToPayment = () => {
    if (!email || !selectedMethod) return;
    setStep('payment');
  };

  const handleInitiatePayment = async () => {
    if (!selectedMethod) return;

    setStep('processing');
    setError(null);

    try {
      const response = await fetch('/api/payment/initialize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentMethod: selectedMethod,
          bookingId,
          amount: breakdown.total,
          currency: 'USD',
          customerEmail: email,
          description: `Talent Booking - ${bookingId}`,
        }),
      });

      const data = await response.json();

      if (data.success && data.data?.success) {
        setTransactionId(data.data.transactionId);
        setPaymentInstructions(data.data.instructions || null);
        setStep('success');
        onSuccess?.(data.data.transactionId);
      } else {
        throw new Error(data.data?.error || data.error || 'Payment initialization failed');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setStep('error');
    }
  };

  return (
    <Card variant="elevated" padding="lg" className="max-w-lg mx-auto">
      <AnimatePresence mode="wait">
        {/* Step 1: Details */}
        {step === 'details' && (
          <motion.div
            key="details"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <CardHeader>
              <CardTitle>Complete Your Booking</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
              />

              <PaymentMethodSelector
                selectedMethod={selectedMethod}
                onMethodSelect={setSelectedMethod}
              />

              <div className="pt-4 border-t border-brand-smoke/20">
                <div className="flex justify-between text-lg mb-4">
                  <span className="text-brand-cream">Total</span>
                  <span className="text-brand-gold font-display">
                    ${breakdown.total.toFixed(2)} USD
                  </span>
                </div>

                <div className="flex gap-3">
                  <Button variant="ghost" onClick={onCancel} className="flex-1">
                    Cancel
                  </Button>
                  <Button
                    onClick={handleProceedToPayment}
                    disabled={!email || !selectedMethod}
                    className="flex-1"
                  >
                    Continue
                  </Button>
                </div>
              </div>
            </CardContent>
          </motion.div>
        )}

        {/* Step 2: Confirm Payment */}
        {step === 'payment' && (
          <motion.div
            key="payment"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <CardHeader>
              <CardTitle>Confirm Payment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 bg-brand-graphite/50 rounded-sm space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-brand-smoke">Amount</span>
                  <span className="text-brand-cream">${breakdown.total.toFixed(2)} USD</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-brand-smoke">Email</span>
                  <span className="text-brand-cream">{email}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-brand-smoke">Method</span>
                  <span className="text-brand-cream capitalize">
                    {selectedMethod?.replace('_', ' ')}
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="ghost" onClick={() => setStep('details')} className="flex-1">
                  Back
                </Button>
                <Button onClick={handleInitiatePayment} className="flex-1">
                  Confirm & Pay
                </Button>
              </div>
            </CardContent>
          </motion.div>
        )}

        {/* Step 3: Processing */}
        {step === 'processing' && (
          <motion.div
            key="processing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-12"
          >
            <Loader2 className="w-12 h-12 text-brand-gold mx-auto animate-spin" />
            <p className="mt-4 text-brand-cream">Processing your payment...</p>
          </motion.div>
        )}

        {/* Step 4: Success */}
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
                Payment Initiated
              </h3>
              <p className="text-brand-smoke mb-4">
                Transaction ID: {transactionId}
              </p>
            </div>

            {paymentInstructions && (
              <div className="mt-4 p-4 bg-brand-charcoal rounded-sm">
                <h4 className="text-sm font-medium text-brand-gold mb-2">
                  Payment Instructions
                </h4>
                <pre className="text-xs text-brand-cream/80 whitespace-pre-wrap font-mono">
                  {paymentInstructions}
                </pre>
              </div>
            )}

            <Button
              variant="outline"
              fullWidth
              className="mt-6"
              onClick={() => window.location.href = '/'}
            >
              Return Home
            </Button>
          </motion.div>
        )}

        {/* Step 5: Error */}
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

            <Button onClick={() => setStep('details')}>Try Again</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}
