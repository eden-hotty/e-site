'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookingCalendar,
  DurationSelector,
  ServiceTierSelector,
  PriceSummary,
  CurrencySelector,
} from '@/components/booking';
import { HelioCheckoutWrapper } from '@/components/payment';
import { Button, Card, Input } from '@/components/ui';
import { useBookingForm, usePriceCalculator, useCurrencyConverter } from '@/hooks';
import type { CurrencyCode } from '@/types';

type BookingStep = 'select' | 'review' | 'checkout';

export default function BookingPage() {
  const [step, setStep] = useState<BookingStep>('select');
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyCode>('USD');

  const {
    formState,
    setSelectedDate,
    setDuration,
    setSelectedExperience,
    toggleService,
    toggleOutfit,
    setNotes,
    isComplete,
  } = useBookingForm();

  const { breakdown, validationErrors } = usePriceCalculator({
    selectedDate: formState.selectedDate,
    duration: formState.duration,
    selectedExperience: formState.selectedExperience,
    selectedServices: formState.selectedServices,
  });

  const { convert, loading: currencyLoading } = useCurrencyConverter();

  const convertedTotal =
    breakdown && selectedCurrency !== 'USD'
      ? convert(breakdown.total, 'USD', selectedCurrency)
      : null;

  const bookingId = `BK-${Date.now().toString(36).toUpperCase()}`;

  return (
    <div className="page-padding">
      <div className="section-container">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="text-rose-400 text-sm tracking-[0.3em] uppercase mb-3">
            Private Encounters
          </p>
          <h1 className="font-display text-4xl md:text-5xl text-brand-cream mb-4">
            Book Your Fantasy
          </h1>
          <p className="text-brand-smoke max-w-2xl mx-auto italic">
            Choose when, how long, and how you want me. Every detail crafted for your pleasure.
          </p>
        </div>

        {/* Step indicator */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center gap-4">
            {['Desire', 'Confirm', 'Secure'].map((label, index) => {
              const stepOrder: BookingStep[] = ['select', 'review', 'checkout'];
              const isActive = stepOrder.indexOf(step) >= index;
              const isCurrent = stepOrder.indexOf(step) === index;

              return (
                <div key={label} className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-rose-500 text-white'
                          : 'bg-brand-graphite text-brand-smoke'
                      }`}
                    >
                      {index + 1}
                    </div>
                    <span
                      className={`text-sm ${
                        isCurrent ? 'text-rose-300' : 'text-brand-smoke'
                      }`}
                    >
                      {label}
                    </span>
                  </div>
                  {index < 2 && (
                    <div
                      className={`w-12 h-px ${
                        isActive ? 'bg-rose-500' : 'bg-brand-smoke/30'
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Step Content */}
        {step === 'select' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid lg:grid-cols-3 gap-8"
          >
            {/* Left Column - Selection */}
            <div className="lg:col-span-2 space-y-8">
              {/* Calendar */}
              <Card variant="elevated" padding="lg" className="border-rose-900/20">
                <h2 className="font-display text-xl text-brand-cream mb-6">
                  When do you want me?
                </h2>
                <BookingCalendar
                  selectedDate={formState.selectedDate}
                  onDateSelect={(date) => setSelectedDate(date || null)}
                />
              </Card>

              {/* Duration */}
              <Card variant="elevated" padding="lg" className="border-rose-900/20">
                <h2 className="font-display text-xl text-brand-cream mb-6">
                  How long should I stay?
                </h2>
                <DurationSelector
                  selectedDuration={formState.duration}
                  onDurationSelect={setDuration}
                />
              </Card>

              {/* Services */}
              <Card variant="elevated" padding="lg" className="border-rose-900/20">
                <h2 className="font-display text-xl text-brand-cream mb-6">
                  What do you crave?
                </h2>
                <ServiceTierSelector
                  selectedExperience={formState.selectedExperience}
                  selectedServices={formState.selectedServices}
                  selectedOutfits={formState.selectedOutfits}
                  onExperienceSelect={setSelectedExperience}
                  onServiceToggle={toggleService}
                  onOutfitToggle={toggleOutfit}
                />
              </Card>

              {/* Notes */}
              <Card variant="elevated" padding="lg" className="border-rose-900/20">
                <Input
                  label="Whisper your secrets... (Optional)"
                  value={formState.notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell me your fantasies, special requests, or anything you want me to know..."
                />
              </Card>
            </div>

            {/* Right Column - Summary */}
            <div className="space-y-6">
              <div className="sticky top-24">
                <CurrencySelector
                  selectedCurrency={selectedCurrency}
                  onCurrencyChange={setSelectedCurrency}
                  loading={currencyLoading}
                />

                <div className="mt-6">
                  <PriceSummary
                    breakdown={breakdown}
                    selectedCurrency={selectedCurrency}
                    convertedTotal={convertedTotal}
                  />
                </div>

                <Button
                  fullWidth
                  size="lg"
                  className="mt-6 bg-rose-600 hover:bg-rose-500 border-rose-500"
                  disabled={!isComplete}
                  onClick={() => setStep('review')}
                >
                  {isComplete ? 'Continue to Confirm' : 'Complete Your Desires'}
                </Button>

                {validationErrors.length > 0 && (
                  <ul className="mt-4 space-y-1">
                    {validationErrors.map((error, i) => (
                      <li key={i} className="text-sm text-brand-smoke">
                        {error}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {step === 'review' && breakdown && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto"
          >
            <Card variant="elevated" padding="lg" className="border-rose-900/20">
              <h2 className="font-display text-2xl text-brand-cream mb-6 text-center">
                Confirm Your Desires
              </h2>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between py-3 border-b border-rose-900/20">
                  <span className="text-brand-smoke italic">Reference</span>
                  <span className="text-brand-cream font-mono">{bookingId}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-rose-900/20">
                  <span className="text-brand-smoke italic">Our Date</span>
                  <span className="text-brand-cream">
                    {formState.selectedDate?.toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                </div>
                <div className="flex justify-between py-3 border-b border-rose-900/20">
                  <span className="text-brand-smoke italic">Time Together</span>
                  <span className="text-brand-cream capitalize">
                    {formState.duration?.replace('-', ' ')}
                  </span>
                </div>
                <div className="py-3 border-b border-rose-900/20">
                  <span className="text-brand-smoke italic">Your Pleasures</span>
                  <ul className="mt-2 space-y-1">
                    {breakdown.serviceCosts.map((service) => (
                      <li key={service.serviceId} className="text-rose-300 text-sm">
                        • {service.name}
                      </li>
                    ))}
                  </ul>
                </div>
                {formState.notes && (
                  <div className="py-3 border-b border-rose-900/20">
                    <span className="text-brand-smoke italic">Your Whispers</span>
                    <p className="mt-2 text-brand-cream text-sm">{formState.notes}</p>
                  </div>
                )}
              </div>

              <PriceSummary
                breakdown={breakdown}
                selectedCurrency={selectedCurrency}
                convertedTotal={convertedTotal}
              />

              <div className="flex gap-4 mt-8">
                <Button
                  variant="ghost"
                  fullWidth
                  onClick={() => setStep('select')}
                >
                  Go Back
                </Button>
                <Button
                  fullWidth
                  className="bg-rose-600 hover:bg-rose-500 border-rose-500"
                  onClick={() => setStep('checkout')}
                >
                  Secure Your Date
                </Button>
              </div>
            </Card>
          </motion.div>
        )}

        {step === 'checkout' && breakdown && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <HelioCheckoutWrapper
              breakdown={breakdown}
              bookingId={bookingId}
              onCancel={() => setStep('review')}
            />
          </motion.div>
        )}
      </div>
    </div>
  );
}
