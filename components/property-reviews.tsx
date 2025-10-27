'use client';

import React from 'react';
import { useReviews } from '@/hooks/use-reviews';
import type { NormalizedReview } from '@/types/review';

interface PropertyReviewsProps {
  listingId?: string;
  reviews?: NormalizedReview[];
  stats?: {
    averageRating?: number;
    totalReviews?: number;
  };
}

export default function PropertyReviews({
  listingId,
  reviews = [],
  stats,
}: PropertyReviewsProps) {
  const [showAll, setShowAll] = React.useState(false);

  const {
    reviews: hookReviews,
    stats: hookStats,
    loading,
  } = listingId
    ? useReviews(listingId)
    : { reviews: [], stats: null, loading: false };

  const finalReviews = listingId ? hookReviews : reviews;
  const finalStats = listingId ? hookStats : stats;

  const approvedReviews = finalReviews.filter(
    (r: NormalizedReview) => r.isApprovedForDisplay
  );
  const displayedReviews = showAll
    ? approvedReviews
    : approvedReviews.slice(0, 5);

  if (loading) {
    return (
      <div className="py-6 border-b border-border">
        <p className="text-muted-foreground">Loading reviews...</p>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="py-6 border-b border-border">
        <h2 className="text-2xl font-bold text-foreground mb-4">Reviews</h2>
        <p className="text-muted-foreground">No reviews available yet</p>
      </div>
    );
  }

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <svg
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) ? 'fill-yellow-400' : 'fill-gray-300'
        }`}
        viewBox="0 0 20 20"
      >
        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
      </svg>
    ));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
    });
  };

  const averageRating = stats?.averageRating || 0;

  return (
    <div className="py-6 border-b border-border">
      <div className="flex items-center gap-2 mb-6">
        <h2 className="text-2xl font-bold text-foreground">Reviews</h2>
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className={`w-4 h-4 ${
                i < Math.round(averageRating)
                  ? 'fill-yellow-400'
                  : 'fill-gray-300'
              }`}
              viewBox="0 0 20 20"
            >
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
            </svg>
          ))}
          <span className="font-semibold text-foreground ml-2">
            {averageRating.toFixed(2)} ({reviews.length})
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {displayedReviews.map((review) => (
          <div key={review.id} className="border border-border rounded-lg p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="flex items-center gap-1">
                    {renderStars(review.overallRating || 0)}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    •{' '}
                    {review.date
                      ? formatDate(review.date)
                      : 'Date not available'}
                  </span>
                </div>
                <p className="font-semibold text-foreground">
                  {review.guestName}
                </p>
              </div>
            </div>
            <p className="text-foreground text-sm leading-relaxed line-clamp-4">
              {review.publicReview}
            </p>
            <button className="mt-3 text-primary font-semibold text-sm hover:underline">
              Show more
            </button>
          </div>
        ))}
      </div>

      {reviews.length > 3 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="mt-6 text-primary font-semibold hover:underline"
        >
          {showAll ? 'Show less' : `Show all ${reviews.length} reviews`}
        </button>
      )}
    </div>
  );
}
