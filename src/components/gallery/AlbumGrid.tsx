'use client';

import { AlbumCard } from './AlbumCard';
import type { LockedAlbum, AlbumCategory } from '@/types';

interface AlbumGridProps {
  albums: LockedAlbum[];
  onAlbumClick?: (album: LockedAlbum) => void;
}

export function AlbumGrid({ albums, onAlbumClick }: AlbumGridProps) {
  if (albums.length === 0) {
    return (
      <div className="py-24 text-center text-brand-smoke italic">
        No albums available in this category.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {albums.map((album) => (
        <AlbumCard
          key={album.id}
          album={album}
          onClick={onAlbumClick}
        />
      ))}
    </div>
  );
}

// Category filter options
export const albumCategoryOptions: { id: AlbumCategory | 'all'; label: string; description: string }[] = [
  { id: 'all', label: 'All Content', description: 'Browse everything' },
  { id: 'photoshoot', label: 'Photo Albums', description: '$20 each' },
  { id: 'sextape_short', label: 'Short Videos', description: '$30 • 10-20 min' },
  { id: 'sextape_long', label: 'Full Length', description: '$80 • 1h+' },
  { id: 'specialty', label: 'Premium', description: '$100-150' },
];
