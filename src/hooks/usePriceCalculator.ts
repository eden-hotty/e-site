'use client';

import { useMemo } from 'react';
import { experiences, servicesMenu, durationOptions, pricingConfig } from '@/data/media';
import type { DurationOption, PriceBreakdown } from '@/types';

interface UsePriceCalculatorParams {
  selectedDate: Date | null;
  duration: DurationOption | null;
  selectedExperience: string | null;
  selectedServices: string[];
}

interface UsePriceCalculatorReturn {
  breakdown: PriceBreakdown | null;
  isValid: boolean;
  validationErrors: string[];
}

// Get all services as a flat array for lookup
const allServices = [
  ...servicesMenu.basics,
  ...servicesMenu.kinksAndFetish,
  ...servicesMenu.roleplay,
];

export function usePriceCalculator({
  selectedDate,
  duration,
  selectedExperience,
  selectedServices,
}: UsePriceCalculatorParams): UsePriceCalculatorReturn {
  const result = useMemo(() => {
    const validationErrors: string[] = [];

    // Validation
    if (!selectedDate) {
      validationErrors.push('Please select a date');
    }
    if (!duration) {
      validationErrors.push('Please select a duration');
    }
    if (!selectedExperience) {
      validationErrors.push('Please select an experience');
    }

    const isValid = validationErrors.length === 0;

    if (!isValid) {
      return { breakdown: null, isValid, validationErrors };
    }

    // Get duration config
    const durationConfig = durationOptions.find((d) => d.id === duration);
    if (!durationConfig) {
      return {
        breakdown: null,
        isValid: false,
        validationErrors: ['Invalid duration selected'],
      };
    }

    const hours = durationConfig.hours;

    // Get experience
    const experience = experiences.find((e) => e.id === selectedExperience);
    if (!experience) {
      return {
        breakdown: null,
        isValid: false,
        validationErrors: ['Invalid experience selected'],
      };
    }

    // Calculate experience cost (hourly rate × hours)
    const baseRate = experience.pricePerHour;
    const experienceCost = experience.pricePerHour * hours;

    // Build service costs list (services are free, just for display)
    const serviceCosts: { serviceId: string; name: string; cost: number }[] = [
      {
        serviceId: experience.id,
        name: experience.name,
        cost: experienceCost,
      },
    ];

    // Add selected services (all $0 cost, just for the receipt)
    selectedServices.forEach((serviceId) => {
      const service = allServices.find((s) => s.id === serviceId);
      if (service) {
        serviceCosts.push({
          serviceId: service.id,
          name: service.service,
          cost: 0, // Services are included
        });
      }
    });

    // Subtotal is just the experience cost (services are free)
    const subtotal = experienceCost;

    // No service fee
    const serviceFee = 0;

    // Total equals subtotal (no fees)
    const total = subtotal;

    const breakdown: PriceBreakdown = {
      baseRate,
      durationMultiplier: durationConfig.multiplier,
      durationCost: experienceCost,
      serviceCosts,
      subtotal,
      serviceFee,
      total,
    };

    return { breakdown, isValid: true, validationErrors: [] };
  }, [selectedDate, duration, selectedExperience, selectedServices]);

  return result;
}
