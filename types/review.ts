export interface NormalizedReview {
  id: number;
  listingName: string;
  guestName: string;
  channel: string;
  overallRating: number | null;
  publicReview: string;
  cleanlinessRating: number | null;
  communicationRating: number | null;
  respectHouseRulesRating: number | null;
  location: number | null;
  noise: number | null;
  amenities: number | null;
  decor: number | null;
  modern_amenities: number | null;
  value: number | null;

  submittedAt: string;
  date: string;
  isApprovedForDisplay: boolean;
}

// Export Review as NormalizedReview to maintain consistency
export type Review = NormalizedReview;

export interface ReviewFilter {
  minRating: number;
  maxRating: number;
  channel: string;
  category: string; // e.g., 'cleanliness', 'communication'
  timeRange: string; // e.g., 'allTime', 'lastMonth', 'last3Months', 'last6Months', 'lastYear'
  sortBy: 'date' | 'rating' | 'listingName' | 'guestName';
  isApprovedForDisplay: boolean;
}
