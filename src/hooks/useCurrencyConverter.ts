'use client';

import { useState, useEffect, useCallback } from 'react';
import type { CurrencyCode, ExchangeRates } from '@/types';

interface UseCurrencyConverterReturn {
  rates: ExchangeRates | null;
  loading: boolean;
  error: string | null;
  convert: (amount: number, from: CurrencyCode, to: CurrencyCode) => number | null;
  lastUpdated: Date | null;
  refetch: () => Promise<void>;
}

// Cache duration: 5 minutes
const CACHE_DURATION = 5 * 60 * 1000;

let cachedRates: ExchangeRates | null = null;
let cacheTimestamp: number = 0;

export function useCurrencyConverter(): UseCurrencyConverterReturn {
  const [rates, setRates] = useState<ExchangeRates | null>(cachedRates);
  const [loading, setLoading] = useState(!cachedRates);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(
    cachedRates ? new Date(cachedRates.timestamp) : null
  );

  const fetchRates = useCallback(async () => {
    // Check cache first
    const now = Date.now();
    if (cachedRates && now - cacheTimestamp < CACHE_DURATION) {
      setRates(cachedRates);
      setLastUpdated(new Date(cachedRates.timestamp));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/exchange');
      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Failed to fetch exchange rates');
      }

      const newRates = data.data as ExchangeRates;

      // Update cache
      cachedRates = newRates;
      cacheTimestamp = now;

      setRates(newRates);
      setLastUpdated(new Date(newRates.timestamp));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch rates';
      setError(message);
      console.error('Currency converter error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRates();
  }, [fetchRates]);

  const convert = useCallback(
    (amount: number, from: CurrencyCode, to: CurrencyCode): number | null => {
      if (!rates) return null;
      if (from === to) return amount;

      const fromRate = from === 'USD' ? 1 : rates.rates[from];
      const toRate = to === 'USD' ? 1 : rates.rates[to];

      if (!fromRate || !toRate) return null;

      // Convert to USD first, then to target currency
      const usdAmount = amount / fromRate;
      const converted = usdAmount * toRate;

      // Round to 2 decimal places (or 0 for JPY/KRW)
      const decimals = to === 'JPY' || to === 'KRW' ? 0 : 2;
      return Math.round(converted * Math.pow(10, decimals)) / Math.pow(10, decimals);
    },
    [rates]
  );

  return {
    rates,
    loading,
    error,
    convert,
    lastUpdated,
    refetch: fetchRates,
  };
}
