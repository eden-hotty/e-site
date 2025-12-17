'use client';

import { cn } from '@/lib/utils';
import { Checkbox } from '@/components/ui';
import { experiences, servicesMenu, outfitOptions } from '@/data/media';
import { Heart, Flame, Lock, Check, Shirt, Plane } from 'lucide-react';
import type { ServiceItem } from '@/types';

interface ServiceTierSelectorProps {
  selectedExperience: string | null;
  selectedServices: string[];
  selectedOutfits: string[];
  onExperienceSelect: (experienceId: string | null) => void;
  onServiceToggle: (serviceId: string) => void;
  onOutfitToggle: (outfitId: string) => void;
}

// Map experience IDs to tier numbers
// tier 6 = luxury companion (all services unlocked)
const experienceTiers: Record<string, number> = {
  dinner_date: 1,
  gfe_classic: 2,
  pse_star: 3,
  domme_light: 4,
  degenerate_weekend: 5,
  luxury_companion: 6,
};

export function ServiceTierSelector({
  selectedExperience,
  selectedServices,
  selectedOutfits,
  onExperienceSelect,
  onServiceToggle,
  onOutfitToggle,
}: ServiceTierSelectorProps) {
  const currentTier = selectedExperience ? experienceTiers[selectedExperience] : 0;
  // Luxury tier (6) unlocks everything (treat as tier 5 for service unlocking)
  const effectiveTier = currentTier >= 6 ? 5 : currentTier;

  // Filter services based on current tier
  const filterByTier = (items: ServiceItem[]) =>
    items.map(item => ({
      ...item,
      isUnlocked: effectiveTier >= item.minTier,
    }));

  const availableBasics = filterByTier(servicesMenu.basics);
  const availableKinks = filterByTier(servicesMenu.kinksAndFetish);
  const availableRoleplay = filterByTier(servicesMenu.roleplay);

  const hasAnyServices = currentTier >= 2;
  const isLuxury = selectedExperience === 'luxury_companion';

  return (
    <div className="space-y-8">
      {/* Step 1: Experience Selection */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 mb-4">
          <div className={cn(
            'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold',
            selectedExperience ? 'bg-brand-gold text-brand-charcoal' : 'bg-brand-smoke/30 text-brand-cream'
          )}>
            {selectedExperience ? <Check className="w-4 h-4" /> : '1'}
          </div>
          <span className="text-sm font-medium text-brand-cream">Choose Your Experience</span>
        </div>

        <div className="space-y-3">
          {experiences.map((exp) => {
            const isLuxuryExp = exp.id === 'luxury_companion';
            return (
              <div
                key={exp.id}
                className={cn(
                  'relative p-4 rounded-sm border transition-all duration-200 cursor-pointer',
                  selectedExperience === exp.id
                    ? 'border-brand-gold bg-brand-gold/10'
                    : isLuxuryExp
                    ? 'border-purple-500/30 bg-purple-500/5 hover:border-purple-500/50'
                    : 'border-brand-smoke/30 bg-brand-graphite/30 hover:border-brand-smoke/50'
                )}
                onClick={() => onExperienceSelect(selectedExperience === exp.id ? null : exp.id)}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={cn(
                      'w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 transition-colors',
                      selectedExperience === exp.id
                        ? 'border-brand-gold bg-brand-gold'
                        : 'border-brand-smoke/50'
                    )}
                  >
                    {selectedExperience === exp.id && (
                      <div className="w-2 h-2 rounded-full bg-brand-charcoal" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-brand-cream">{exp.name}</span>
                      {isLuxuryExp && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs bg-purple-500/20 text-purple-300 rounded-full">
                          <Plane className="w-3 h-3" />
                          Travel
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-brand-smoke mt-1">{exp.description}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Flame className="w-3 h-3 text-brand-gold" />
                      <span className="text-xs text-brand-gold">{exp.mood}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={cn(
                      'font-medium',
                      isLuxuryExp ? 'text-purple-300' : 'text-brand-gold'
                    )}>
                      ${exp.pricePerHour}
                    </span>
                    <span className="block text-xs text-brand-smoke">/hour</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step 2: Outfit Selection (shown for all experiences) */}
      {selectedExperience && (
        <div className="space-y-4 pt-4 border-t border-brand-smoke/20">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 rounded-full bg-brand-smoke/30 flex items-center justify-center text-xs font-bold text-brand-cream">
              2
            </div>
            <span className="text-sm font-medium text-brand-cream">Request Outfit</span>
            <span className="text-xs text-brand-smoke">(optional)</span>
          </div>

          <div className="space-y-4">
            {outfitOptions.map((category) => (
              <div key={category.category}>
                <h4 className="text-sm font-medium text-brand-cream mb-2 flex items-center gap-2">
                  <Shirt className="w-4 h-4 text-brand-gold" />
                  {category.title}
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {category.items.map((item) => (
                    <div
                      key={item.id}
                      className={cn(
                        'p-2 rounded-sm border transition-all duration-200 cursor-pointer',
                        selectedOutfits.includes(item.id)
                          ? 'border-brand-gold/50 bg-brand-gold/10'
                          : 'border-brand-smoke/20 bg-brand-graphite/20 hover:border-brand-smoke/40'
                      )}
                      onClick={() => onOutfitToggle(item.id)}
                    >
                      <div className="flex items-start gap-2">
                        <Checkbox
                          checked={selectedOutfits.includes(item.id)}
                          onChange={() => onOutfitToggle(item.id)}
                          className="pointer-events-none mt-0.5"
                        />
                        <div>
                          <span className="text-sm font-medium text-brand-cream block">{item.name}</span>
                          <span className="text-xs text-brand-smoke">{item.description}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Step 3: Services (only shown for intimate experiences) */}
      {selectedExperience && hasAnyServices && (
        <div className="space-y-4 pt-4 border-t border-brand-smoke/20">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 rounded-full bg-brand-smoke/30 flex items-center justify-center text-xs font-bold text-brand-cream">
              3
            </div>
            <span className="text-sm font-medium text-brand-cream">Add Services</span>
            <span className="text-xs text-brand-smoke">
              {isLuxury ? '(all included with Luxury)' : '(included with your experience)'}
            </span>
          </div>

          <div className="space-y-6">
            {/* Basics */}
            <ServiceCategory
              title="Basics"
              items={availableBasics}
              selectedServices={selectedServices}
              onServiceToggle={onServiceToggle}
              allUnlocked={isLuxury}
            />

            {/* Kinks & Fetish */}
            <ServiceCategory
              title="Kinks & Fetish"
              items={availableKinks}
              selectedServices={selectedServices}
              onServiceToggle={onServiceToggle}
              allUnlocked={isLuxury}
            />

            {/* Roleplay */}
            <ServiceCategory
              title="Roleplay"
              items={availableRoleplay}
              selectedServices={selectedServices}
              onServiceToggle={onServiceToggle}
              allUnlocked={isLuxury}
            />
          </div>
        </div>
      )}

      {/* Trophy Arm Candy message */}
      {selectedExperience && !hasAnyServices && (
        <div className="pt-4 border-t border-brand-smoke/20">
          <div className="p-4 rounded-sm bg-brand-graphite/30 border border-brand-smoke/20 text-center">
            <Heart className="w-8 h-8 text-brand-smoke mx-auto mb-2" />
            <p className="text-sm text-brand-smoke">
              The Trophy Arm Candy is a social experience only.
            </p>
            <p className="text-xs text-brand-smoke/70 mt-1">
              Choose a different experience to unlock intimate services.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function ServiceCategory({
  title,
  items,
  selectedServices,
  onServiceToggle,
  allUnlocked,
}: {
  title: string;
  items: (ServiceItem & { isUnlocked: boolean })[];
  selectedServices: string[];
  onServiceToggle: (serviceId: string) => void;
  allUnlocked?: boolean;
}) {
  const unlockedItems = allUnlocked ? items : items.filter(item => item.isUnlocked);
  const lockedItems = allUnlocked ? [] : items.filter(item => !item.isUnlocked);

  if (unlockedItems.length === 0 && lockedItems.length === 0) return null;

  return (
    <div>
      <h4 className="text-sm font-medium text-brand-cream mb-3 uppercase tracking-wider">
        {title}
      </h4>
      <div className="space-y-2">
        {/* Unlocked items */}
        {unlockedItems.map((item) => (
          <div
            key={item.id}
            className={cn(
              'flex items-center gap-3 p-3 rounded-sm border transition-all duration-200 cursor-pointer',
              selectedServices.includes(item.id)
                ? 'border-brand-gold/50 bg-brand-gold/10'
                : 'border-brand-smoke/20 bg-brand-graphite/20 hover:border-brand-smoke/40'
            )}
            onClick={() => onServiceToggle(item.id)}
          >
            <Checkbox
              checked={selectedServices.includes(item.id)}
              onChange={() => onServiceToggle(item.id)}
              className="pointer-events-none"
            />
            <div className="flex-1 min-w-0">
              <span className="text-sm font-medium text-brand-cream">{item.service}</span>
              <span className="text-xs text-brand-smoke ml-2">({item.notes})</span>
            </div>
            <span className="text-xs text-green-400 font-medium">Included</span>
          </div>
        ))}

        {/* Locked items */}
        {lockedItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-3 p-3 rounded-sm border border-brand-smoke/10 bg-brand-graphite/10 opacity-50"
          >
            <Lock className="w-4 h-4 text-brand-smoke" />
            <div className="flex-1 min-w-0">
              <span className="text-sm text-brand-smoke">{item.service}</span>
            </div>
            <span className="text-xs text-brand-smoke">Upgrade to unlock</span>
          </div>
        ))}
      </div>
    </div>
  );
}
