'use client';

import type { NormalizedReview } from '@/types/review';
import ReviewCard from './review-card';

interface ReviewsListProps {
  reviews: NormalizedReview[];
  selectedReviewIds: Set<string>;
  onSelectReview: (reviewId: string, isSelected: boolean) => void;
  onApproveReview: (reviewId: string, isApproved: boolean) => Promise<void>;
}

export default function ReviewsList({
  reviews,
  selectedReviewIds,
  onSelectReview,
  onApproveReview,
}: ReviewsListProps) {
  if (reviews.length === 0) {
    return (
      <div className="text-center py-12 bg-card rounded-lg border border-border">
        <p className="text-muted-foreground">
          No reviews found matching your filters
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 pr-8 pl-8">
      {reviews.map((review) => (
        <ReviewCard
          key={review.id}
          review={review}
          isSelected={selectedReviewIds.has(String(review.id))}
          onSelect={(isSelected) =>
            onSelectReview(String(review.id), isSelected)
          }
          onApprove={onApproveReview} // Pass the approval function down
        />
      ))}
    </div>
  );
}
