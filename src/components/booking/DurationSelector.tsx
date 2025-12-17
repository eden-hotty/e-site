'use client';

import { cn } from '@/lib/utils';
import { durationOptions } from '@/data/media';
import type { DurationOption } from '@/types';

interface DurationSelectorProps {
  selectedDuration: DurationOption | null;
  onDurationSelect: (duration: DurationOption) => void;
}

export function DurationSelector({
  selectedDuration,
  onDurationSelect,
}: DurationSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-brand-cream/80">
        Duration
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {durationOptions.map((option) => (
          <button
            key={option.id}
            onClick={() => onDurationSelect(option.id)}
            className={cn(
              'px-4 py-3 rounded-sm text-center',
              'border transition-all duration-200',
              'focus:outline-none focus:ring-2 focus:ring-brand-gold/50',
              selectedDuration === option.id
                ? 'bg-brand-gold border-brand-gold text-brand-charcoal'
                : 'bg-transparent border-brand-smoke/50 text-brand-cream hover:border-brand-gold/50'
            )}
          >
            <span className="block font-medium">{option.label}</span>
            <span className="block text-xs mt-1 opacity-70">
              {option.multiplier}x rate
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
