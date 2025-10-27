import type { NormalizedReview } from '@/types/review';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch'; // Import the Switch component

interface ReviewCardProps {
  review: NormalizedReview;
  isSelected: boolean;
  onSelect: (isSelected: boolean) => void;
  onApprove: (reviewId: string, isApproved: boolean) => Promise<void>;
}

export default function ReviewCard({
  review,
  isSelected,
  onSelect,
  onApprove,
}: ReviewCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const renderStars = (rating: number | null) => {
    if (rating === null) return 'N/A';

    const clampedRating = Math.max(0, Math.min(5, rating));

    return '★'.repeat(clampedRating) + '☆'.repeat(5 - clampedRating);
  };

  return (
    <Card
      className={`transition-all
        ${isSelected ? 'border-primary bg-primary/5' : ''} ${
        review.isApprovedForDisplay
          ? 'border-green-500 shadow-md'
          : 'border-gray-200'
      }`}
    >
      <CardContent className="p-6">
        <div className="flex gap-4">
          {/*<Checkbox
            checked={isSelected}
            onCheckedChange={(checked) => onSelect(checked as boolean)}
            className="mt-1"
          />*/}

          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-foreground">
                  {review.listingName}
                </h3>
                <h5 className="text-foreground">{review.guestName}</h5>
                <p className="text-sm text-muted-foreground">
                  {formatDate(review.date)}
                </p>
              </div>
              <div className="flex flex-col items-end">
                <div className="text-lg font-semibold text-primary mb-1">
                  {renderStars(review.overallRating)}
                </div>
                <p className="text-xs text-muted-foreground mb-3">
                  {review.overallRating}/5
                </p>
                <div className="flex items-center space-x-2">
                  <Switch
                    id={`approve-review-${review.id}`}
                    checked={review.isApprovedForDisplay}
                    onCheckedChange={(checked) =>
                      onApprove(String(review.id), checked)
                    }
                  />
                  <label
                    htmlFor={`approve-review-${review.id}`}
                    className="text-sm"
                  >
                    {review.isApprovedForDisplay ? 'Approved' : 'Pending'}
                  </label>
                </div>
              </div>
            </div>

            <p className="text-sm text-foreground mb-3 line-clamp-3">
              {review.publicReview}
            </p>

            <div className="flex flex-wrap gap-2">
              {review.cleanlinessRating !== null && (
                <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                  Cleanliness: {review.cleanlinessRating}/5
                </span>
              )}
              {review.communicationRating !== null && (
                <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                  Communication: {review.communicationRating}/5
                </span>
              )}
              {review.respectHouseRulesRating !== null && (
                <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                  Respect House Rules: {review.respectHouseRulesRating}/5
                </span>
              )}
              {review.location !== null && (
                <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                  Location: {review.location}/5
                </span>
              )}
              {review.value !== null && (
                <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                  Value: {review.value}/5
                </span>
              )}
              {review.noise !== null && (
                <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                  Noise: {review.noise}/5
                </span>
              )}
              {review.amenities !== null && (
                <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                  Amenities: {review.amenities}/5
                </span>
              )}
              {review.decor !== null && (
                <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                  Decor: {review.decor}/5
                </span>
              )}
              {review.modern_amenities !== null && (
                <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                  Modern Amenities: {review.modern_amenities}/5
                </span>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
