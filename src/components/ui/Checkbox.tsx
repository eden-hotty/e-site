'use client';

import { forwardRef } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  description?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, description, id, checked, ...props }, ref) => {
    const checkboxId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <label
        htmlFor={checkboxId}
        className={cn(
          'flex items-start gap-3 cursor-pointer group',
          props.disabled && 'cursor-not-allowed opacity-50',
          className
        )}
      >
        <div className="relative flex items-center justify-center">
          <input
            ref={ref}
            type="checkbox"
            id={checkboxId}
            checked={checked}
            className="sr-only peer"
            {...props}
          />
          <div
            className={cn(
              'w-5 h-5 rounded-sm border-2 transition-all duration-200',
              'border-brand-smoke/50 bg-transparent',
              'group-hover:border-brand-gold/50',
              'peer-checked:bg-brand-gold peer-checked:border-brand-gold',
              'peer-focus:ring-2 peer-focus:ring-brand-gold/30'
            )}
          >
            <Check
              className={cn(
                'w-full h-full p-0.5 text-brand-charcoal',
                'transition-all duration-200',
                checked ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
              )}
              strokeWidth={3}
            />
          </div>
        </div>
        {(label || description) && (
          <div className="flex flex-col">
            {label && (
              <span className="text-brand-cream font-medium">{label}</span>
            )}
            {description && (
              <span className="text-sm text-brand-smoke">{description}</span>
            )}
          </div>
        )}
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';
