'use client';

import { useState } from 'react';
import { ChevronDown, Coins, Banknote } from 'lucide-react';
import { cn } from '@/lib/utils';
import { HELIO_PAYLINKS, type HelioCurrency, type HelioCurrencyConfig } from '@/lib/payment/processors/HelioPayment';

interface HelioCurrencySelectorProps {
  selectedCurrency: HelioCurrency;
  onCurrencyChange: (currency: HelioCurrency) => void;
}

// Filter out unconfigured currencies and group by type
const isConfigured = (c: HelioCurrencyConfig) => !c.paylinkId.startsWith('YOUR_');
const fiatCurrencies = Object.values(HELIO_PAYLINKS).filter(c => c.type === 'fiat' && isConfigured(c));
const cryptoCurrencies = Object.values(HELIO_PAYLINKS).filter(c => c.type === 'crypto' && isConfigured(c));

export function HelioCurrencySelector({
  selectedCurrency,
  onCurrencyChange,
}: HelioCurrencySelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const selected = HELIO_PAYLINKS[selectedCurrency];

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-brand-cream/80 mb-2">
        Payment Currency
      </label>

      {/* Selected Currency Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'w-full flex items-center justify-between gap-3 p-4 rounded-sm',
          'bg-brand-graphite/50 border border-brand-smoke/50',
          'text-brand-cream transition-all duration-200',
          'hover:border-brand-gold/50 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/50',
          isOpen && 'border-brand-gold ring-1 ring-brand-gold/50'
        )}
      >
        <div className="flex items-center gap-3">
          <div className={cn(
            'w-10 h-10 rounded-sm flex items-center justify-center',
            selected.type === 'crypto' ? 'bg-orange-500/20 text-orange-400' : 'bg-green-500/20 text-green-400'
          )}>
            {selected.type === 'crypto' ? <Coins className="w-5 h-5" /> : <Banknote className="w-5 h-5" />}
          </div>
          <div className="text-left">
            <span className="block font-medium">{selected.displayName}</span>
            <span className="block text-sm text-brand-smoke">{selected.symbol}</span>
          </div>
        </div>
        <ChevronDown className={cn(
          'w-5 h-5 text-brand-smoke transition-transform duration-200',
          isOpen && 'rotate-180'
        )} />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />

          {/* Dropdown Menu */}
          <div className={cn(
            'absolute top-full left-0 right-0 z-20 mt-2',
            'bg-brand-graphite border border-brand-smoke/30 rounded-sm shadow-xl',
            'max-h-80 overflow-y-auto'
          )}>
            {/* Fiat Section - Shown First */}
            <div className="p-2">
              <div className="px-3 py-2 text-xs font-medium text-green-400 uppercase tracking-wider flex items-center gap-2">
                <Banknote className="w-4 h-4" />
                Pay by Card
                <span className="text-[10px] text-green-400/70 normal-case ml-1">No wallet needed</span>
              </div>
              {fiatCurrencies.map((currency) => (
                <CurrencyOption
                  key={currency.currency}
                  config={currency}
                  isSelected={selectedCurrency === currency.currency}
                  onClick={() => {
                    onCurrencyChange(currency.currency);
                    setIsOpen(false);
                  }}
                />
              ))}
            </div>

            {/* Divider */}
            <div className="border-t border-brand-smoke/20 mx-2" />

            {/* Crypto Section */}
            <div className="p-2">
              <div className="px-3 py-2 text-xs font-medium text-brand-smoke uppercase tracking-wider flex items-center gap-2">
                <Coins className="w-4 h-4" />
                Cryptocurrency
                <span className="text-[10px] text-brand-smoke/70 normal-case ml-1">Wallet required</span>
              </div>
              {cryptoCurrencies.map((currency) => (
                <CurrencyOption
                  key={currency.currency}
                  config={currency}
                  isSelected={selectedCurrency === currency.currency}
                  onClick={() => {
                    onCurrencyChange(currency.currency);
                    setIsOpen(false);
                  }}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function CurrencyOption({
  config,
  isSelected,
  onClick,
}: {
  config: HelioCurrencyConfig;
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'w-full flex items-center gap-3 px-3 py-3 rounded-sm',
        'transition-colors duration-150',
        isSelected
          ? 'bg-brand-gold/20 text-brand-gold'
          : 'text-brand-cream hover:bg-brand-smoke/20'
      )}
    >
      <div className={cn(
        'w-8 h-8 rounded-sm flex items-center justify-center text-xs font-bold',
        config.type === 'crypto'
          ? 'bg-orange-500/20 text-orange-400'
          : 'bg-green-500/20 text-green-400'
      )}>
        {config.symbol.slice(0, 2)}
      </div>
      <div className="flex-1 text-left">
        <span className="block font-medium text-sm">{config.displayName}</span>
        <span className="block text-xs text-brand-smoke">{config.currency}</span>
      </div>
      {isSelected && (
        <div className="w-2 h-2 rounded-full bg-brand-gold" />
      )}
    </button>
  );
}
