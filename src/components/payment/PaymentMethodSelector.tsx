'use client';

import { useEffect, useState } from 'react';
import { CreditCard, Bitcoin, Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { PaymentMethod } from '@/types';

interface PaymentMethodInfo {
  id: PaymentMethod;
  displayName: string;
  supportedCurrencies: string[];
}

interface PaymentMethodSelectorProps {
  selectedMethod: PaymentMethod | null;
  onMethodSelect: (method: PaymentMethod) => void;
}

const methodIcons: Record<PaymentMethod, React.ReactNode> = {
  stripe: <CreditCard className="w-5 h-5" />,
  btcpay: <Bitcoin className="w-5 h-5" />,
  manual_crypto: <Bitcoin className="w-5 h-5" />,
  bank_transfer: <Building2 className="w-5 h-5" />,
};

export function PaymentMethodSelector({
  selectedMethod,
  onMethodSelect,
}: PaymentMethodSelectorProps) {
  const [methods, setMethods] = useState<PaymentMethodInfo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMethods() {
      try {
        const response = await fetch('/api/payment/methods');
        const data = await response.json();
        if (data.success) {
          setMethods(data.data.methods);
        }
      } catch (error) {
        console.error('Failed to fetch payment methods:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchMethods();
  }, []);

  if (loading) {
    return (
      <div className="space-y-3">
        <label className="block text-sm font-medium text-brand-cream/80">
          Payment Method
        </label>
        <div className="grid gap-3">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="h-20 bg-brand-graphite/30 rounded-sm animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-brand-cream/80">
        Payment Method
      </label>
      <div className="grid gap-3">
        {methods.map((method) => (
          <button
            key={method.id}
            onClick={() => onMethodSelect(method.id)}
            className={cn(
              'flex items-center gap-4 p-4 rounded-sm border transition-all duration-200',
              'text-left focus:outline-none focus:ring-2 focus:ring-brand-gold/50',
              selectedMethod === method.id
                ? 'border-brand-gold bg-brand-gold/10'
                : 'border-brand-smoke/30 bg-brand-graphite/30 hover:border-brand-smoke/50'
            )}
          >
            <div
              className={cn(
                'w-12 h-12 rounded-sm flex items-center justify-center',
                selectedMethod === method.id
                  ? 'bg-brand-gold text-brand-charcoal'
                  : 'bg-brand-smoke/20 text-brand-cream'
              )}
            >
              {methodIcons[method.id]}
            </div>
            <div className="flex-1">
              <span className="block font-medium text-brand-cream">
                {method.displayName}
              </span>
              <span className="text-sm text-brand-smoke">
                Supports: {method.supportedCurrencies.slice(0, 5).join(', ')}
                {method.supportedCurrencies.length > 5 && '...'}
              </span>
            </div>
            <div
              className={cn(
                'w-5 h-5 rounded-full border-2 transition-colors',
                selectedMethod === method.id
                  ? 'border-brand-gold bg-brand-gold'
                  : 'border-brand-smoke/50'
              )}
            >
              {selectedMethod === method.id && (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-brand-charcoal" />
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
