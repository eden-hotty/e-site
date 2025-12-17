'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { MediaItem } from '@/types';

interface VideoGridProps {
  items: MediaItem[];
  onItemClick?: (item: MediaItem, index: number) => void;
}

export function VideoGrid({ items, onItemClick }: VideoGridProps) {
  const [loadedThumbnails, setLoadedThumbnails] = useState<Set<string>>(new Set());

  const videoItems = items.filter((item) => item.type === 'video');

  const handleThumbnailLoad = (id: string) => {
    setLoadedThumbnails((prev) => new Set(prev).add(id));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {videoItems.map((item, index) => (
        <button
          key={item.id}
          onClick={() => onItemClick?.(item, index)}
          className={cn(
            'relative overflow-hidden rounded-sm group',
            'focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 focus:ring-offset-brand-charcoal',
            'transition-all duration-300'
          )}
        >
          <div className="relative aspect-video">
            <Image
              src={item.thumbnail || item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className={cn(
                'object-cover transition-all duration-500',
                'group-hover:scale-105',
                loadedThumbnails.has(item.id) ? 'opacity-100' : 'opacity-0'
              )}
              onLoad={() => handleThumbnailLoad(item.id)}
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className={cn(
                  'w-16 h-16 rounded-full flex items-center justify-center',
                  'bg-rose-500/90 transform transition-all duration-300',
                  'group-hover:scale-110 group-hover:bg-rose-500'
                )}
              >
                <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
              </div>
            </div>

            {/* Video info */}
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="text-brand-cream font-medium text-left">{item.alt}</p>
              <div className="flex items-center gap-2 mt-1 text-brand-cream/60 text-sm">
                <Clock className="w-4 h-4" />
                <span>Preview</span>
              </div>
            </div>

            {/* Loading skeleton */}
            {!loadedThumbnails.has(item.id) && (
              <div className="absolute inset-0 bg-brand-graphite animate-pulse" />
            )}
          </div>
        </button>
      ))}
    </div>
  );
}
