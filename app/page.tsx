'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation'; // Import useRouter
import { useReviews } from '@/hooks/use-reviews';
import { useProperties } from '@/hooks/use-properties';
import { useReviewFilters } from '@/hooks/use-review-filters';
import DashboardHeader from '@/components/dashboard-header';
import DashboardStats from '@/components/dashboard-stats';
import ReviewList from '@/components/dashboard/reviews-list';
import ReviewFilters from '@/components/dashboard/review-filters';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { NormalizedReview, ReviewFilter } from '@/types/review';

export default function HomePage() {
  const router = useRouter();
  const [selectedListingValue, setSelectedListingValue] =
    useState<string>('ALL');

  const derivedListingId = useMemo(() => {
    if (!selectedListingValue || selectedListingValue === 'ALL') {
      return undefined;
    }
    return selectedListingValue;
  }, [selectedListingValue]);

  const {
    reviews: allReviews,
    stats,
    loading: reviewsLoading,
    error: reviewsError,
    approveReview,
  } = useReviews(derivedListingId);

  const {
    properties,
    loading: propertiesLoading,
    error: propertiesError,
  } = useProperties();

  const { filters, updateFilter, resetFilters } = useReviewFilters();

  const handleViewProperty = (listingId: string) => {
    router.push(`/property/${listingId}`);
  };

  const filteredAndSortedReviews = useMemo(() => {
    let filtered = allReviews;

    // Apply min/max rating filters
    filtered = filtered.filter(
      (review) =>
        (review.overallRating ?? 0) >= filters.minRating &&
        (review.overallRating ?? 0) <= filters.maxRating
    );

    // Apply channel filter
    if (filters.channel !== 'all') {
      filtered = filtered.filter(
        (review) => review.channel === filters.channel
      );
    }

    // Apply category filter
    if (filters.category !== 'all') {
      filtered = filtered.filter((review) => {
        // Assuming reviewCategory exists in NormalizedReview
        switch (filters.category) {
          case 'cleanliness':
            return (review.cleanlinessRating ?? 0) >= filters.minRating;
          case 'communication':
            return (review.communicationRating ?? 0) >= filters.minRating;
          case 'respect_house_rules':
            return (review.respectHouseRulesRating ?? 0) >= filters.minRating;
          default:
            return true;
        }
      });
    }

    // Apply time range filter
    const now = new Date();
    filtered = filtered.filter((review) => {
      const reviewDate = new Date(review.date);
      switch (filters.timeRange) {
        case 'lastMonth':
          return (
            reviewDate.getMonth() === now.getMonth() &&
            reviewDate.getFullYear() === now.getFullYear()
          );
        case 'last3Months':
          const threeMonthsAgo = new Date(now.setMonth(now.getMonth() - 3));
          return reviewDate >= threeMonthsAgo;
        case 'last6Months':
          const sixMonthsAgo = new Date(now.setMonth(now.getMonth() - 6));
          return reviewDate >= sixMonthsAgo;
        case 'lastYear':
          const lastYear = new Date(now.setFullYear(now.getFullYear() - 1));
          return reviewDate >= lastYear;
        case 'allTime':
        default:
          return true;
      }
    });

    // Apply approval status filter
    filtered = filtered.filter(
      (review) => review.isApprovedForDisplay === filters.isApprovedForDisplay
    );

    // Apply sorting
    switch (filters.sortBy) {
      case 'date':
        filtered.sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        break;
      case 'rating':
        filtered.sort(
          (a, b) => (b.overallRating ?? 0) - (a.overallRating ?? 0)
        );
        break;
      case 'listingName':
        filtered.sort((a, b) => a.listingName.localeCompare(b.listingName));
        break;
      case 'guestName':
        filtered.sort((a, b) => a.guestName.localeCompare(b.guestName));
        break;
    }

    return filtered;
  }, [allReviews, filters]);

  const [selectedReviewIds, setSelectedReviewIds] = useState<Set<string>>(
    new Set()
  );

  const handleSelectReview = (reviewId: string, isSelected: boolean) => {
    setSelectedReviewIds((prev) => {
      const newSet = new Set(prev);
      if (isSelected) {
        newSet.add(reviewId);
      } else {
        newSet.delete(reviewId);
      }
      return newSet;
    });
  };

  const handlePropertySelection = (value: string) => {
    setSelectedListingValue(value);
  };

  // Loading state
  if (reviewsLoading || propertiesLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (reviewsError || propertiesError) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-destructive mb-4">
            {reviewsError || propertiesError}
          </p>
          <p className="text-muted-foreground text-sm">
            Make sure the API server is running at{' '}
            {process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <Select
            value={selectedListingValue}
            onValueChange={handlePropertySelection}
          >
            <SelectTrigger className="w-[250px]">
              <SelectValue placeholder="Select a property">
                {selectedListingValue === 'ALL'
                  ? 'All Properties'
                  : properties?.find((p) => p.id === selectedListingValue)
                      ?.name}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Properties</SelectItem>
              {properties?.map((property) => (
                <SelectItem key={property.id} value={property.id}>
                  {property.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="mb-8">
          <ReviewFilters
            filters={filters}
            onFiltersChange={updateFilter}
            onClearFilters={resetFilters}
          />
        </div>
      </div>
      <DashboardStats
        stats={stats}
        selectedListingId={derivedListingId}
        propertyName={
          selectedListingValue === 'ALL'
            ? undefined
            : properties.find((p) => p.id === selectedListingValue)?.name
        }
        onViewProperty={handleViewProperty}
      />
      <ReviewList
        reviews={filteredAndSortedReviews}
        selectedReviewIds={selectedReviewIds}
        onSelectReview={handleSelectReview}
        onApproveReview={approveReview} // Pass the approveReview function
      />
    </div>
  );
}
