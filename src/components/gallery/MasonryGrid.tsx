'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { MediaItem, MediaTheme } from '@/types';

interface MasonryGridProps {
  items: MediaItem[];
  onItemClick?: (item: MediaItem, index: number) => void;
  columns?: number;
}

export function MasonryGrid({ items, onItemClick, columns = 3 }: MasonryGridProps) {
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());

  const distributeItems = useMemo(() => {
    const cols: MediaItem[][] = Array.from({ length: columns }, () => []);
    const colHeights = Array(columns).fill(0);

    items.forEach((item) => {
      const shortestCol = colHeights.indexOf(Math.min(...colHeights));
      cols[shortestCol].push(item);
      colHeights[shortestCol] += 1 / item.aspectRatio;
    });

    return cols;
  }, [items, columns]);

  const handleImageLoad = (id: string) => {
    setLoadedImages((prev) => new Set(prev).add(id));
  };

  const globalIndex = (colIndex: number, itemIndex: number): number => {
    let index = 0;
    for (let c = 0; c < columns; c++) {
      for (let i = 0; i < distributeItems[c].length; i++) {
        if (c === colIndex && i === itemIndex) return index;
        index++;
      }
    }
    return index;
  };

  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
      {distributeItems.map((column, colIndex) => (
        <div key={colIndex} className="flex flex-col gap-4">
          {column.map((item, itemIndex) => (
            <button
              key={item.id}
              onClick={() => onItemClick?.(item, globalIndex(colIndex, itemIndex))}
              className={cn(
                'relative overflow-hidden rounded-sm group',
                'focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 focus:ring-offset-brand-charcoal',
                'transition-all duration-300'
              )}
              style={{ aspectRatio: item.aspectRatio }}
            >
              <Image
                src={item.type === 'video' ? item.thumbnail || item.src : item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className={cn(
                  'object-cover transition-all duration-500',
                  'group-hover:scale-105',
                  loadedImages.has(item.id) ? 'opacity-100' : 'opacity-0'
                )}
                onLoad={() => handleImageLoad(item.id)}
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Video play indicator */}
              {item.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-rose-500/90 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
                  </div>
                </div>
              )}

              {/* Loading skeleton */}
              {!loadedImages.has(item.id) && (
                <div className="absolute inset-0 bg-brand-graphite animate-pulse" />
              )}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
