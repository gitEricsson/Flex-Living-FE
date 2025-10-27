'use client';

import { useState, useCallback } from 'react';
import type { ReviewFilter } from '../types/review';

export function useReviewFilters() {
  const [filters, setFilters] = useState<ReviewFilter>({
    minRating: 0,
    maxRating: 5, // Assuming 5 is the max rating
    channel: 'all',
    category: 'all',
    timeRange: 'allTime',
    sortBy: 'date',
    isApprovedForDisplay: false, // Default to showing unapproved reviews for action
  });

  const updateFilter = useCallback((newFilters: Partial<ReviewFilter>) => {
    setFilters((prev) => ({
      ...prev,
      ...newFilters,
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({
      minRating: 0,
      maxRating: 5,
      channel: 'all',
      category: 'all',
      timeRange: 'allTime',
      sortBy: 'date',
      isApprovedForDisplay: false,
    });
  }, []);

  return {
    filters,
    updateFilter,
    resetFilters,
  };
}
