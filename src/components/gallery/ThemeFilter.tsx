'use client';

import { cn } from '@/lib/utils';
import type { MediaTheme } from '@/types';

interface ThemeFilterProps {
  themes: { id: MediaTheme | 'all'; label: string }[];
  activeTheme: MediaTheme | 'all';
  onThemeChange: (theme: MediaTheme | 'all') => void;
}

export function ThemeFilter({ themes, activeTheme, onThemeChange }: ThemeFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {themes.map((theme) => (
        <button
          key={theme.id}
          onClick={() => onThemeChange(theme.id)}
          className={cn(
            'px-4 py-2 rounded-sm text-sm font-medium',
            'transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-rose-500/50',
            activeTheme === theme.id
              ? 'bg-rose-500 text-white'
              : 'bg-brand-graphite/50 text-brand-cream/70 hover:bg-rose-500/20 hover:text-brand-cream'
          )}
        >
          {theme.label}
        </button>
      ))}
    </div>
  );
}
