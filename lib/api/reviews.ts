const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001';

export const reviewsApi = {
  async getHostawayReviews(listingId?: string) {
    const qs = listingId ? `?listingId=${encodeURIComponent(listingId)}` : '';
    const res = await fetch(`${API_BASE_URL}/api/reviews/hostaway${qs}`);
    return res.json();
  },

  async getGoogleReviews(placeId: string, listingName?: string) {
    const qs = `?placeId=${encodeURIComponent(placeId)}${
      listingName ? `&listingName=${encodeURIComponent(listingName)}` : ''
    }`;
    const res = await fetch(`${API_BASE_URL}/api/reviews/google${qs}`);

    return res.json();
  },

  async searchGooglePlaces(query: string) {
    const res = await fetch(
      `${API_BASE_URL}/api/reviews/google/search?q=${encodeURIComponent(query)}`
    );
    return res.json();
  },

  async getStats(listingId?: string) {
    const qs = listingId ? `?listingId=${encodeURIComponent(listingId)}` : '';
    const res = await fetch(`${API_BASE_URL}/api/reviews/stats${qs}`);

    return res.json();
  },

  async approveReview(reviewId: string, isApproved: boolean) {
    const res = await fetch(
      `${API_BASE_URL}/api/reviews/${encodeURIComponent(reviewId)}/approve`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isApproved }),
      }
    );
    return res.json();
  },

  async getProperties() {
    const res = await fetch(`${API_BASE_URL}/api/reviews/properties`);
    return res.json();
  },
};
