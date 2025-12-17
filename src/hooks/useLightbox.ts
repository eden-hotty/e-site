'use client';

import { useState, useCallback } from 'react';
import type { MediaItem, LightboxState } from '@/types';

const initialState: LightboxState = {
  isOpen: false,
  currentIndex: 0,
  items: [],
};

export function useLightbox() {
  const [state, setState] = useState<LightboxState>(initialState);

  const open = useCallback((items: MediaItem[], startIndex = 0) => {
    setState({
      isOpen: true,
      currentIndex: startIndex,
      items,
    });
  }, []);

  const close = useCallback(() => {
    setState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const navigate = useCallback((index: number) => {
    setState((prev) => ({
      ...prev,
      currentIndex: Math.max(0, Math.min(index, prev.items.length - 1)),
    }));
  }, []);

  const next = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentIndex: prev.currentIndex === prev.items.length - 1 ? 0 : prev.currentIndex + 1,
    }));
  }, []);

  const previous = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentIndex: prev.currentIndex === 0 ? prev.items.length - 1 : prev.currentIndex - 1,
    }));
  }, []);

  return {
    ...state,
    open,
    close,
    navigate,
    next,
    previous,
  };
}
