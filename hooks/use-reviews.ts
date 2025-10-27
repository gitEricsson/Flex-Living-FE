'use client';

import { useState, useEffect } from 'react';
import { reviewsApi } from '@/lib/api/reviews';
import type { NormalizedReview } from '@/types/review';

export function useReviews(listingId?: string) {
  const [reviews, setReviews] = useState<NormalizedReview[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Only pass listingId to API if it's defined and not 'ALL'
        const [reviewsData, statsData] = await Promise.all([
          reviewsApi.getHostawayReviews(listingId || undefined),
          reviewsApi.getStats(listingId || undefined),
        ]);

        const fetchedReviews =
          reviewsData?.data?.reviews ??
          reviewsData?.reviews ??
          reviewsData ??
          [];
        const fetchedStats =
          statsData?.data?.stats ?? statsData?.stats ?? statsData ?? null;

        setReviews(fetchedReviews);
        setStats(fetchedStats);
      } catch (err) {
        console.error('Error fetching reviews:', err);
        setError(
          err instanceof Error ? err.message : 'Failed to fetch reviews'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [listingId]);

  const approveReview = async (reviewId: string, isApproved: boolean) => {
    try {
      await reviewsApi.approveReview(reviewId, isApproved);

      // Refetch both reviews and stats to ensure data is in sync
      const [reviewsData, statsData] = await Promise.all([
        reviewsApi.getHostawayReviews(listingId || undefined),
        reviewsApi.getStats(listingId || undefined),
      ]);

      const fetchedReviews =
        reviewsData?.data?.reviews ?? reviewsData?.reviews ?? reviewsData ?? [];
      const fetchedStats =
        statsData?.data?.stats ?? statsData?.stats ?? statsData ?? null;

      setReviews(fetchedReviews);
      setStats(fetchedStats);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to approve review');
    }
  };

  return { reviews, stats, loading, error, approveReview };
}
