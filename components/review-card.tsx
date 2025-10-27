"use client"
import type { Review } from "@/lib/types/api"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface ReviewCardProps {
  review: Review
  onApprove: (isApproved: boolean) => void
}

export default function ReviewCard({ review, onApprove }: ReviewCardProps) {
  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"}>
            ★
          </span>
        ))}
      </div>
    )
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-semibold text-foreground">{review.guestName}</h3>
            <p className="text-sm text-muted-foreground">
              {review.channel} • {new Date(review.date).toLocaleDateString()}
            </p>
          </div>
          <div className="text-right">
            {renderStars(review.overallRating)}
            <p className="text-sm font-semibold mt-1">{review.overallRating.toFixed(1)}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-foreground mb-4">{review.publicReview}</p>

        {review.cleanliness && (
          <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
            <div>
              <p className="text-muted-foreground">Cleanliness</p>
              <p className="font-semibold">{review.cleanliness.toFixed(1)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Communication</p>
              <p className="font-semibold">{review.communication?.toFixed(1)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Location</p>
              <p className="font-semibold">{review.location?.toFixed(1)}</p>
            </div>
          </div>
        )}

        <div className="flex gap-2 pt-4 border-t border-border">
          <Button
            variant={review.isApprovedForDisplay ? "default" : "outline"}
            size="sm"
            onClick={() => onApprove(!review.isApprovedForDisplay)}
          >
            {review.isApprovedForDisplay ? "✓ Published" : "Publish"}
          </Button>
          <Button variant="outline" size="sm" onClick={() => onApprove(false)}>
            Hide
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
