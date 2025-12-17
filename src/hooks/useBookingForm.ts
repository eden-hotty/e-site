'use client';

import { useState, useCallback } from 'react';
import type { BookingFormState, DurationOption } from '@/types';

const initialState: BookingFormState = {
  selectedDate: null,
  duration: null,
  selectedExperience: null,
  selectedServices: [],
  selectedOutfits: [],
  notes: '',
};

export function useBookingForm() {
  const [formState, setFormState] = useState<BookingFormState>(initialState);

  const setSelectedDate = useCallback((date: Date | null) => {
    setFormState((prev) => ({ ...prev, selectedDate: date }));
  }, []);

  const setDuration = useCallback((duration: DurationOption | null) => {
    setFormState((prev) => ({ ...prev, duration }));
  }, []);

  const setSelectedExperience = useCallback((experienceId: string | null) => {
    setFormState((prev) => ({ ...prev, selectedExperience: experienceId }));
  }, []);

  const toggleService = useCallback((serviceId: string) => {
    setFormState((prev) => {
      const isSelected = prev.selectedServices.includes(serviceId);
      return {
        ...prev,
        selectedServices: isSelected
          ? prev.selectedServices.filter((id) => id !== serviceId)
          : [...prev.selectedServices, serviceId],
      };
    });
  }, []);

  const toggleOutfit = useCallback((outfitId: string) => {
    setFormState((prev) => {
      const isSelected = prev.selectedOutfits.includes(outfitId);
      return {
        ...prev,
        selectedOutfits: isSelected
          ? prev.selectedOutfits.filter((id) => id !== outfitId)
          : [...prev.selectedOutfits, outfitId],
      };
    });
  }, []);

  const setNotes = useCallback((notes: string) => {
    setFormState((prev) => ({ ...prev, notes }));
  }, []);

  const resetForm = useCallback(() => {
    setFormState(initialState);
  }, []);

  // Booking is complete if date, duration, and experience are selected (services/outfits are optional)
  const isComplete =
    formState.selectedDate !== null &&
    formState.duration !== null &&
    formState.selectedExperience !== null;

  return {
    formState,
    setSelectedDate,
    setDuration,
    setSelectedExperience,
    toggleService,
    toggleOutfit,
    setNotes,
    resetForm,
    isComplete,
  };
}
