'use client';

import { useState, useCallback, useMemo } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, Check, AlertCircle, Loader2, Camera, Play, Star } from 'lucide-react';
import { Button, Card } from '@/components/ui';
import { HelioCurrencySelector } from '@/components/payment/HelioCurrencySelector';
import { HELIO_PAYLINKS, type HelioCurrency, HelioPaymentProcessor } from '@/lib/payment/processors/HelioPayment';
import { cn, formatCurrency } from '@/lib/utils';
import type { LockedAlbum } from '@/types';

// Dynamic import for HelioCheckout to avoid SSR issues
const HelioCheckout = dynamic(
  () => import('@heliofi/checkout-react').then(mod => mod.HelioCheckout),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 text-rose-400 animate-spin" />
      </div>
    )
  }
);

interface AlbumUnlockModalProps {
  album: LockedAlbum | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (albumId: string, transactionId: string) => void;
}

type ModalStep = 'preview' | 'currency' | 'payment' | 'success' | 'error';

export function AlbumUnlockModal({
  album,
  isOpen,
  onClose,
  onSuccess,
}: AlbumUnlockModalProps) {
  const [step, setStep] = useState<ModalStep>('preview');
  const [selectedCurrency, setSelectedCurrency] = useState<HelioCurrency>('USD');
  const [transactionId, setTransactionId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const currencyConfig = HELIO_PAYLINKS[selectedCurrency];

  // Reset state when modal opens/closes
  const handleClose = useCallback(() => {
    setStep('preview');
    setError(null);
    setTransactionId(null);
    onClose();
  }, [onClose]);

  // Generate Helio config
  const helioConfig = useMemo(() => {
    if (!album) return null;

    return {
      paylinkId: currencyConfig.paylinkId,
      theme: { themeMode: 'dark' as const },
      primaryColor: '#F43F5E', // rose-500
      neutralColor: '#4A4A4A',
      amount: album.price.toFixed(2),
      display: 'inline' as const,
      primaryPaymentMethod: (currencyConfig.type === 'fiat' ? 'fiat' : 'crypto') as 'fiat' | 'crypto',
      onSuccess: (event: any) => {
        console.log('Album unlock payment success:', event);
        const txId = `album_${album.id}_${Date.now()}`;
        setTransactionId(txId);
        HelioPaymentProcessor.updateTransactionStatus(txId, 'completed', event?.transactionId);
        setStep('success');
        onSuccess?.(album.id, txId);
      },
      onError: (event: any) => {
        console.error('Album unlock payment error:', event);
        setError(event?.message || 'Payment failed. Please try again.');
        setStep('error');
      },
      onPending: (event: any) => {
        console.log('Album unlock payment pending:', event);
      },
      onCancel: () => {
        console.log('Album unlock payment cancelled');
        setStep('currency');
      },
      onStartPayment: () => {
        console.log('Album unlock payment started');
      },
    };
  }, [album, currencyConfig, onSuccess]);

  const handleProceedToPayment = useCallback(() => {
    if (currencyConfig.paylinkId.startsWith('YOUR_')) {
      setError(`Payment in ${currencyConfig.displayName} is not yet configured. Please select another currency.`);
      return;
    }
    setError(null);
    setStep('payment');
  }, [currencyConfig]);

  if (!album) return null;

  const isVideo = album.category !== 'photoshoot';
  const categoryLabel = {
    photoshoot: 'Photo Album',
    sextape_short: 'Short Video',
    sextape_long: 'Full Length',
    specialty: 'Premium Content',
  }[album.category];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:max-w-lg md:w-full z-50 overflow-auto"
          >
            <Card variant="elevated" padding="none" className="border-rose-900/30 max-h-[90vh] overflow-auto">
              {/* Close button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <AnimatePresence mode="wait">
                {/* Step 1: Preview */}
                {step === 'preview' && (
                  <motion.div
                    key="preview"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Album Cover */}
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={album.coverImage}
                        alt={album.title}
                        fill
                        className="object-cover filter blur-md"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-black/60 to-black/40" />

                      {/* Lock overlay */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 rounded-full bg-rose-500/90 flex items-center justify-center">
                          <Lock className="w-10 h-10 text-white" />
                        </div>
                      </div>

                      {/* Featured badge */}
                      {album.featured && (
                        <div className="absolute top-4 left-4 flex items-center gap-1 px-3 py-1 bg-amber-500/90 rounded-sm">
                          <Star className="w-4 h-4 text-white" fill="currentColor" />
                          <span className="text-sm font-medium text-white">Featured</span>
                        </div>
                      )}
                    </div>

                    {/* Album Info */}
                    <div className="p-6">
                      <div className="text-xs text-rose-400 uppercase tracking-wider mb-2">
                        {categoryLabel}
                      </div>
                      <h2 className="font-display text-2xl text-brand-cream mb-2">
                        {album.title}
                      </h2>
                      <p className="text-brand-smoke italic mb-4">
                        {album.description}
                      </p>

                      {/* Meta */}
                      <div className="flex items-center gap-4 text-sm text-brand-smoke mb-6">
                        {isVideo ? (
                          <div className="flex items-center gap-1">
                            <Play className="w-4 h-4" />
                            <span>{album.duration}</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1">
                            <Camera className="w-4 h-4" />
                            <span>{album.itemCount} photos</span>
                          </div>
                        )}
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {album.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 text-xs bg-rose-500/10 text-rose-300 rounded-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Price and CTA */}
                      <div className="flex items-center justify-between pt-4 border-t border-rose-900/20">
                        <div>
                          <span className="text-sm text-brand-smoke">Unlock for</span>
                          <span className="block text-2xl font-display text-rose-400">
                            {formatCurrency(album.price, 'USD')}
                          </span>
                        </div>
                        <Button
                          size="lg"
                          className="bg-rose-600 hover:bg-rose-500 border-rose-500"
                          onClick={() => setStep('currency')}
                        >
                          <Lock className="w-4 h-4 mr-2" />
                          Unlock Now
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Currency Selection */}
                {step === 'currency' && (
                  <motion.div
                    key="currency"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="p-6"
                  >
                    <h3 className="font-display text-xl text-brand-cream mb-6 text-center">
                      Select Payment Method
                    </h3>

                    <HelioCurrencySelector
                      selectedCurrency={selectedCurrency}
                      onCurrencyChange={setSelectedCurrency}
                    />

                    {/* Amount Display */}
                    <div className="p-4 bg-brand-charcoal rounded-sm mt-6">
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="text-sm text-brand-smoke">Unlocking</span>
                          <span className="block text-brand-cream">{album.title}</span>
                        </div>
                        <div className="text-right">
                          <span className="block text-2xl font-display text-rose-400">
                            {formatCurrency(album.price, 'USD')}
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
                      'p-3 rounded-sm text-sm mt-4',
                      currencyConfig.type === 'crypto'
                        ? 'bg-orange-500/10 text-orange-300 border border-orange-500/20'
                        : 'bg-green-500/10 text-green-300 border border-green-500/20'
                    )}>
                      {currencyConfig.type === 'crypto' ? (
                        <p>You&apos;ll pay using {currencyConfig.displayName}. Make sure you have a compatible wallet ready.</p>
                      ) : (
                        <p><strong>No wallet needed.</strong> Pay securely with your credit/debit card.</p>
                      )}
                    </div>

                    {error && (
                      <div className="p-3 rounded-sm bg-red-500/10 text-red-400 text-sm border border-red-500/20 mt-4">
                        {error}
                      </div>
                    )}

                    <div className="flex gap-3 mt-6">
                      <Button variant="ghost" onClick={() => setStep('preview')} className="flex-1">
                        Back
                      </Button>
                      <Button
                        onClick={handleProceedToPayment}
                        className="flex-1 bg-rose-600 hover:bg-rose-500 border-rose-500"
                      >
                        Continue to Payment
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Payment Widget */}
                {step === 'payment' && helioConfig && (
                  <motion.div
                    key="payment"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="p-6"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-display text-xl text-brand-cream">
                        Complete Payment
                      </h3>
                      <span className="text-sm text-brand-smoke">
                        Paying in {currencyConfig.symbol}
                      </span>
                    </div>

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
                  </motion.div>
                )}

                {/* Step 4: Success */}
                {step === 'success' && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-6 text-center"
                  >
                    <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check className="w-8 h-8 text-green-500" />
                    </div>
                    <h3 className="text-xl font-display text-brand-cream mb-2">
                      Album Unlocked!
                    </h3>
                    <p className="text-brand-smoke mb-2">
                      &quot;{album.title}&quot; is now yours to enjoy.
                    </p>
                    <p className="text-sm text-brand-smoke mb-6">
                      Transaction: {transactionId}
                    </p>

                    <div className="p-4 bg-brand-charcoal rounded-sm">
                      <div className="flex justify-between text-sm">
                        <span className="text-brand-smoke">Amount Paid</span>
                        <span className="text-brand-cream">{formatCurrency(album.price, 'USD')}</span>
                      </div>
                      <div className="flex justify-between text-sm mt-2">
                        <span className="text-brand-smoke">Currency</span>
                        <span className="text-brand-cream">{currencyConfig.displayName}</span>
                      </div>
                    </div>

                    <Button
                      fullWidth
                      className="mt-6 bg-rose-600 hover:bg-rose-500 border-rose-500"
                      onClick={handleClose}
                    >
                      View Content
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
                    className="p-6 text-center"
                  >
                    <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <AlertCircle className="w-8 h-8 text-red-500" />
                    </div>
                    <h3 className="text-xl font-display text-brand-cream mb-2">
                      Payment Failed
                    </h3>
                    <p className="text-red-400 mb-6">{error}</p>

                    <div className="flex gap-3">
                      <Button variant="ghost" onClick={handleClose} className="flex-1">
                        Cancel
                      </Button>
                      <Button
                        onClick={() => setStep('currency')}
                        className="flex-1 bg-rose-600 hover:bg-rose-500 border-rose-500"
                      >
                        Try Again
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
