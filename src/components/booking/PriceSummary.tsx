'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { formatCurrency } from '@/lib/utils';
import type { PriceBreakdown, CurrencyCode } from '@/types';

interface PriceSummaryProps {
  breakdown: PriceBreakdown | null;
  selectedCurrency: CurrencyCode;
  convertedTotal: number | null;
  isCalculating?: boolean;
}

export function PriceSummary({
  breakdown,
  selectedCurrency,
  convertedTotal,
}: PriceSummaryProps) {
  if (!breakdown) {
    return (
      <div className="p-6 bg-gradient-to-br from-brand-graphite/40 to-rose-950/20 rounded-sm border border-rose-900/20">
        <p className="text-brand-smoke text-center italic">
          Select your desires to see the investment...
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 bg-gradient-to-br from-brand-graphite/50 to-rose-950/30 rounded-sm border border-rose-900/30 backdrop-blur-sm"
    >
      <h3 className="text-lg font-display text-brand-cream mb-4">Your Investment</h3>

      <div className="space-y-3 text-sm">
        {/* Experience rate */}
        <div className="flex justify-between text-brand-cream/70">
          <span className="italic">Hourly rate</span>
          <span>{formatCurrency(breakdown.baseRate, 'USD')}/hr</span>
        </div>

        {/* Duration total */}
        <div className="flex justify-between text-brand-cream/70">
          <span className="italic">Time together</span>
          <span>{formatCurrency(breakdown.durationCost, 'USD')}</span>
        </div>

        {/* Selected services (display only, no cost) */}
        {breakdown.serviceCosts.filter(s => s.cost === 0).length > 0 && (
          <div className="pt-2 border-t border-rose-900/20">
            <span className="text-xs text-rose-300/70 uppercase tracking-wider">Included pleasures</span>
            <div className="mt-1 space-y-1">
              {breakdown.serviceCosts.filter(s => s.cost === 0).map((service) => (
                <div key={service.serviceId} className="text-brand-cream/50 text-xs">
                  • {service.name}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Total */}
        <div className="pt-4 mt-2 border-t border-rose-500/30 flex justify-between items-center">
          <span className="text-lg font-medium text-brand-cream">Total</span>
          <div className="text-right">
            <AnimatePresence mode="wait">
              <motion.span
                key={breakdown.total}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="block text-2xl font-display text-rose-400"
              >
                {formatCurrency(breakdown.total, 'USD')}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* Converted currency */}
        {selectedCurrency !== 'USD' && convertedTotal !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="pt-2 text-center text-rose-300/70"
          >
            ≈ {formatCurrency(convertedTotal, selectedCurrency)} {selectedCurrency}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
