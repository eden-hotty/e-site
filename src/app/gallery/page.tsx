'use client';

import { useState, useMemo } from 'react';
import { Lock, Image as ImageIcon } from 'lucide-react';
import {
  MasonryGrid,
  VideoGrid,
  Lightbox,
  ThemeFilter,
  AlbumGrid,
  albumCategoryOptions,
  AlbumUnlockModal,
} from '@/components/gallery';
import { useLightbox } from '@/hooks';
import { mediaCollections, lockedAlbums } from '@/data/media';
import type { MediaTheme, MediaItem, AlbumCategory, LockedAlbum } from '@/types';

const themeOptions: { id: MediaTheme | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'editorial', label: 'Editorial' },
  { id: 'evening', label: 'Evening' },
  { id: 'fitness', label: 'Fitness' },
  { id: 'lifestyle', label: 'Lifestyle' },
  { id: 'travel', label: 'Travel' },
];

type GalleryTab = 'public' | 'premium';

export default function GalleryPage() {
  // Tab state
  const [activeTab, setActiveTab] = useState<GalleryTab>('public');

  // Public gallery state
  const [activeTheme, setActiveTheme] = useState<MediaTheme | 'all'>('all');
  const [viewMode, setViewMode] = useState<'photos' | 'videos'>('photos');
  const lightbox = useLightbox();

  // Premium albums state
  const [albumCategory, setAlbumCategory] = useState<AlbumCategory | 'all'>('all');
  const [selectedAlbum, setSelectedAlbum] = useState<LockedAlbum | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter public gallery items
  const filteredItems = useMemo(() => {
    const allItems = mediaCollections.flatMap((c) => c.items);
    if (activeTheme === 'all') return allItems;
    return allItems.filter((item) => item.theme === activeTheme);
  }, [activeTheme]);

  const photos = filteredItems.filter((item) => item.type === 'image');
  const videos = filteredItems.filter((item) => item.type === 'video');

  // Filter locked albums
  const filteredAlbums = useMemo(() => {
    if (albumCategory === 'all') return lockedAlbums;
    return lockedAlbums.filter((album) => album.category === albumCategory);
  }, [albumCategory]);

  const handleItemClick = (item: MediaItem, index: number) => {
    const items = viewMode === 'photos' ? photos : videos;
    lightbox.open(items, index);
  };

  const handleAlbumClick = (album: LockedAlbum) => {
    setSelectedAlbum(album);
    setIsModalOpen(true);
  };

  const handleAlbumUnlockSuccess = (albumId: string, transactionId: string) => {
    console.log(`Album ${albumId} unlocked with transaction ${transactionId}`);
    // In a real app, you'd update the user's unlocked albums here
  };

  return (
    <div className="page-padding">
      <div className="section-container">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="text-rose-400 text-sm tracking-[0.3em] uppercase mb-3">
            Private Collection
          </p>
          <h1 className="font-display text-4xl md:text-5xl text-brand-cream mb-4">
            See More of Me
          </h1>
          <p className="text-brand-smoke max-w-2xl mx-auto italic">
            Intimate glimpses and sensual moments. Browse my free teasers or
            unlock premium content for the full experience.
          </p>
        </div>

        {/* Main Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-brand-graphite/30 rounded-sm p-1 border border-rose-900/20">
            <button
              onClick={() => setActiveTab('public')}
              className={`flex items-center gap-2 px-6 py-3 rounded-sm text-sm font-medium transition-all ${
                activeTab === 'public'
                  ? 'bg-rose-500 text-white'
                  : 'text-brand-cream/70 hover:text-brand-cream hover:bg-rose-500/10'
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              Free Teasers
            </button>
            <button
              onClick={() => setActiveTab('premium')}
              className={`flex items-center gap-2 px-6 py-3 rounded-sm text-sm font-medium transition-all ${
                activeTab === 'premium'
                  ? 'bg-rose-500 text-white'
                  : 'text-brand-cream/70 hover:text-brand-cream hover:bg-rose-500/10'
              }`}
            >
              <Lock className="w-4 h-4" />
              Premium Content
              <span className="ml-1 px-1.5 py-0.5 text-xs bg-rose-600 rounded-sm">
                {lockedAlbums.length}
              </span>
            </button>
          </div>
        </div>

        {/* Public Gallery Tab */}
        {activeTab === 'public' && (
          <>
            {/* Filters */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
              <ThemeFilter
                themes={themeOptions}
                activeTheme={activeTheme}
                onThemeChange={setActiveTheme}
              />

              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('photos')}
                  className={`px-4 py-2 rounded-sm text-sm font-medium transition-colors ${
                    viewMode === 'photos'
                      ? 'bg-rose-500 text-white'
                      : 'bg-brand-graphite/50 text-brand-cream/70 hover:text-brand-cream hover:bg-rose-500/20'
                  }`}
                >
                  Photos ({photos.length})
                </button>
                <button
                  onClick={() => setViewMode('videos')}
                  className={`px-4 py-2 rounded-sm text-sm font-medium transition-colors ${
                    viewMode === 'videos'
                      ? 'bg-rose-500 text-white'
                      : 'bg-brand-graphite/50 text-brand-cream/70 hover:text-brand-cream hover:bg-rose-500/20'
                  }`}
                >
                  Videos ({videos.length})
                </button>
              </div>
            </div>

            {/* Gallery Content */}
            {viewMode === 'photos' ? (
              photos.length > 0 ? (
                <MasonryGrid
                  items={photos}
                  onItemClick={handleItemClick}
                  columns={3}
                />
              ) : (
                <div className="py-24 text-center text-brand-smoke italic">
                  No photos available for this theme.
                </div>
              )
            ) : videos.length > 0 ? (
              <VideoGrid items={videos} onItemClick={handleItemClick} />
            ) : (
              <div className="py-24 text-center text-brand-smoke italic">
                No videos available for this theme.
              </div>
            )}

            {/* Placeholder notice */}
            <div className="mt-16 p-6 bg-gradient-to-br from-brand-graphite/30 to-rose-950/20 rounded-sm border border-rose-900/20 text-center">
              <p className="text-brand-smoke text-sm italic">
                This gallery uses placeholder paths. Add your actual media files to{' '}
                <code className="text-rose-400">/public/media/</code> and update the
                data in <code className="text-rose-400">src/data/media.ts</code>.
              </p>
            </div>
          </>
        )}

        {/* Premium Content Tab */}
        {activeTab === 'premium' && (
          <>
            {/* Intro */}
            <div className="mb-8 p-6 bg-gradient-to-br from-rose-950/30 to-brand-graphite/30 rounded-sm border border-rose-900/30 text-center">
              <h2 className="font-display text-2xl text-brand-cream mb-2">
                Unlock My Private Albums
              </h2>
              <p className="text-brand-smoke italic max-w-xl mx-auto">
                Exclusive photoshoots, sextapes, and premium content. Once purchased,
                it&apos;s yours forever.
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {albumCategoryOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => setAlbumCategory(option.id)}
                  className={`px-4 py-2 rounded-sm text-sm font-medium transition-all ${
                    albumCategory === option.id
                      ? 'bg-rose-500 text-white'
                      : 'bg-brand-graphite/50 text-brand-cream/70 hover:text-brand-cream hover:bg-rose-500/20'
                  }`}
                >
                  <span>{option.label}</span>
                  <span className="ml-2 text-xs opacity-70">{option.description}</span>
                </button>
              ))}
            </div>

            {/* Albums Grid */}
            <AlbumGrid
              albums={filteredAlbums}
              onAlbumClick={handleAlbumClick}
            />

            {/* Pricing info */}
            <div className="mt-12 grid md:grid-cols-4 gap-4">
              <div className="p-4 bg-brand-graphite/30 rounded-sm border border-rose-900/20 text-center">
                <span className="block text-2xl font-display text-rose-400">$20</span>
                <span className="text-sm text-brand-smoke">Photo Albums</span>
              </div>
              <div className="p-4 bg-brand-graphite/30 rounded-sm border border-rose-900/20 text-center">
                <span className="block text-2xl font-display text-rose-400">$30</span>
                <span className="text-sm text-brand-smoke">Short Videos (10-20 min)</span>
              </div>
              <div className="p-4 bg-brand-graphite/30 rounded-sm border border-rose-900/20 text-center">
                <span className="block text-2xl font-display text-rose-400">$80</span>
                <span className="text-sm text-brand-smoke">Full Length (1h+)</span>
              </div>
              <div className="p-4 bg-brand-graphite/30 rounded-sm border border-rose-900/20 text-center">
                <span className="block text-2xl font-display text-rose-400">$100+</span>
                <span className="text-sm text-brand-smoke">Premium Specialty</span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Lightbox for public gallery */}
      <Lightbox
        items={lightbox.items}
        currentIndex={lightbox.currentIndex}
        isOpen={lightbox.isOpen}
        onClose={lightbox.close}
        onNavigate={lightbox.navigate}
      />

      {/* Album Unlock Modal */}
      <AlbumUnlockModal
        album={selectedAlbum}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedAlbum(null);
        }}
        onSuccess={handleAlbumUnlockSuccess}
      />
    </div>
  );
}
