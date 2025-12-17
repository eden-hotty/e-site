'use client';

import { Select } from '@/components/ui';
import { SUPPORTED_CURRENCIES } from '@/lib/utils';
import type { CurrencyCode } from '@/types';

interface CurrencySelectorProps {
  selectedCurrency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  loading?: boolean;
}

export function CurrencySelector({
  selectedCurrency,
  onCurrencyChange,
  loading,
}: CurrencySelectorProps) {
  const currencyOptions = Object.entries(SUPPORTED_CURRENCIES).map(([code, info]) => ({
    value: code,
    label: `${info.symbol} ${info.code} - ${info.name}`,
  }));

  return (
    <div className="space-y-2">
      <Select
        label="Display Currency"
        options={currencyOptions}
        value={selectedCurrency}
        onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
        disabled={loading}
      />
      {loading && (
        <p className="text-xs text-brand-smoke">Fetching exchange rates...</p>
      )}
    </div>
  );
}
