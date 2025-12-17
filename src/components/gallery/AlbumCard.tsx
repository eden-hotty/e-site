'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Lock, Play, Camera, Clock, Star } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import type { LockedAlbum } from '@/types';

interface AlbumCardProps {
  album: LockedAlbum;
  onClick?: (album: LockedAlbum) => void;
}

export function AlbumCard({ album, onClick }: AlbumCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const isVideo = album.category !== 'photoshoot';
  const categoryLabel = {
    photoshoot: 'Photo Album',
    sextape_short: 'Short Video',
    sextape_long: 'Full Length',
    specialty: 'Premium',
  }[album.category];

  const categoryColor = {
    photoshoot: 'bg-pink-500/20 text-pink-300',
    sextape_short: 'bg-purple-500/20 text-purple-300',
    sextape_long: 'bg-rose-500/20 text-rose-300',
    specialty: 'bg-amber-500/20 text-amber-300',
  }[album.category];

  return (
    <button
      onClick={() => onClick?.(album)}
      className={cn(
        'relative w-full overflow-hidden rounded-sm group text-left',
        'focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 focus:ring-offset-brand-charcoal',
        'transition-all duration-300 hover:scale-[1.02]'
      )}
    >
      {/* Cover Image with blur/lock effect */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={album.coverImage}
          alt={album.title}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          className={cn(
            'object-cover transition-all duration-500',
            'filter blur-md group-hover:blur-sm',
            imageLoaded ? 'opacity-100' : 'opacity-0'
          )}
          onLoad={() => setImageLoaded(true)}
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30" />

        {/* Lock icon overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-rose-500/80 flex items-center justify-center transform group-hover:scale-110 transition-all duration-300 group-hover:bg-rose-500">
            <Lock className="w-7 h-7 text-white" />
          </div>
        </div>

        {/* Featured badge */}
        {album.featured && (
          <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 bg-amber-500/90 rounded-sm">
            <Star className="w-3 h-3 text-white" fill="currentColor" />
            <span className="text-xs font-medium text-white">Featured</span>
          </div>
        )}

        {/* Category badge */}
        <div className={cn('absolute top-3 right-3 px-2 py-1 rounded-sm text-xs font-medium', categoryColor)}>
          {categoryLabel}
        </div>

        {/* Loading skeleton */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-brand-graphite animate-pulse" />
        )}
      </div>

      {/* Info section */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h3 className="font-display text-lg text-white mb-1 group-hover:text-rose-300 transition-colors">
          {album.title}
        </h3>
        <p className="text-xs text-brand-cream/70 line-clamp-2 mb-3 italic">
          {album.description}
        </p>

        {/* Meta info */}
        <div className="flex items-center gap-3 text-xs text-brand-smoke mb-3">
          {isVideo ? (
            <>
              <div className="flex items-center gap-1">
                <Play className="w-3 h-3" />
                <span>{album.duration}</span>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-1">
              <Camera className="w-3 h-3" />
              <span>{album.itemCount} photos</span>
            </div>
          )}
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <span className="text-lg font-display text-rose-400">
            {formatCurrency(album.price, 'USD')}
          </span>
          <span className="text-xs text-rose-300 group-hover:text-rose-200 transition-colors uppercase tracking-wider">
            Unlock Now
          </span>
        </div>
      </div>
    </button>
  );
}
