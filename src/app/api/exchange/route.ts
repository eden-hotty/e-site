import { NextResponse } from 'next/server';
import type { CurrencyCode, ExchangeRates, ApiResponse } from '@/types';

// Static fallback rates (updated manually as backup)
// In production, you'd fetch from a real API like exchangerate-api.com
const FALLBACK_RATES: Record<CurrencyCode, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 149.50,
  AUD: 1.53,
  CAD: 1.36,
  CHF: 0.88,
  CNY: 7.24,
  INR: 83.12,
  MXN: 17.15,
  BRL: 4.97,
  KRW: 1318.50,
  SGD: 1.34,
  HKD: 7.82,
  AED: 3.67,
};

// Cache for live rates
let cachedRates: ExchangeRates | null = null;
let cacheExpiry = 0;
const CACHE_DURATION = 60 * 60 * 1000; // 1 hour

async function fetchLiveRates(): Promise<ExchangeRates> {
  // Check cache first
  if (cachedRates && Date.now() < cacheExpiry) {
    return cachedRates;
  }

  try {
    // Using free exchangerate API - replace with your preferred provider
    // Options: exchangerate-api.com, fixer.io, openexchangerates.org
    const apiKey = process.env.EXCHANGE_RATE_API_KEY;

    if (apiKey) {
      const response = await fetch(
        `https://v6.exchangerate-api.com/v6/${apiKey}/latest/USD`,
        { next: { revalidate: 3600 } } // Cache for 1 hour
      );

      if (response.ok) {
        const data = await response.json();

        const rates: Record<CurrencyCode, number> = {} as Record<CurrencyCode, number>;
        const currencies: CurrencyCode[] = [
          'USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD', 'CHF', 'CNY',
          'INR', 'MXN', 'BRL', 'KRW', 'SGD', 'HKD', 'AED',
        ];

        currencies.forEach((code) => {
          rates[code] = data.conversion_rates[code] ?? FALLBACK_RATES[code];
        });

        cachedRates = {
          base: 'USD',
          timestamp: Date.now(),
          rates,
        };
        cacheExpiry = Date.now() + CACHE_DURATION;

        return cachedRates;
      }
    }
  } catch (error) {
    console.error('Failed to fetch live exchange rates:', error);
  }

  // Fallback to static rates
  return {
    base: 'USD',
    timestamp: Date.now(),
    rates: FALLBACK_RATES,
  };
}

export async function GET() {
  try {
    const rates = await fetchLiveRates();

    const response: ApiResponse<ExchangeRates> = {
      success: true,
      data: rates,
      timestamp: Date.now(),
    };

    return NextResponse.json(response, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    });
  } catch (error) {
    console.error('Exchange rate API error:', error);

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch exchange rates',
        timestamp: Date.now(),
      },
      { status: 500 }
    );
  }
}
