# Google Reviews Integration - Findings & Recommendations

## Executive Summary

Google Reviews integration is **feasible and recommended** for Flex Living. The Google Places API provides a straightforward way to fetch reviews with minimal setup. Implementation would take approximately 2-4 hours.

## Integration Options Comparison

| Option | Feasibility | Complexity | Cost | Maintenance |
|--------|-------------|-----------|------|-------------|
| **Places API** | ✅ High | Low | Free (1000 req/mo) | Low |
| **Business Profile API** | ✅ High | Medium | Free | Medium |
| **Web Scraping** | ⚠️ Possible | High | Free | High |

## Recommended: Google Places API

### Why Places API?

1. **Simplicity**: Single API call to fetch reviews
2. **Reliability**: Official Google API with SLA
3. **Cost**: Free tier covers most use cases
4. **Speed**: Fast response times
5. **Maintenance**: Minimal changes needed if Google updates UI

### Implementation Steps

#### Step 1: Set Up Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project
3. Enable the Places API
4. Create an API Key (Restrict to Places API)
5. Add to environment variables: `GOOGLE_PLACES_API_KEY`

#### Step 2: Get Place ID

1. Go to [Google Maps](https://maps.google.com)
2. Search for your property
3. Copy the Place ID from the URL or use Places API to search

#### Step 3: Implement Service

\`\`\`typescript
// lib/services/google-places.service.ts
export class GooglePlacesService {
  static async fetchReviews(placeId: string) {
    const url = new URL('https://maps.googleapis.com/maps/api/place/details/json')
    url.searchParams.append('place_id', placeId)
    url.searchParams.append('fields', 'reviews,rating,user_ratings_total')
    url.searchParams.append('key', process.env.GOOGLE_PLACES_API_KEY!)

    const response = await fetch(url.toString())
    const data = await response.json()

    if (!data.result) {
      throw new Error('Place not found')
    }

    return {
      reviews: data.result.reviews || [],
      rating: data.result.rating,
      totalRatings: data.result.user_ratings_total,
    }
  }

  static normalizeReviews(reviews: any[]) {
    return reviews.map((review) => ({
      id: `google-${review.time}`,
      listingId: 'flex-london-pimlico',
      listingName: 'Beautiful Pimlico Flat near Victoria Station - The Flex London',
      guestName: review.author_name,
      rating: review.rating,
      overallRating: review.rating,
      review: review.text,
      categories: [],
      date: new Date(review.time * 1000).toISOString(),
      channel: 'google',
      type: 'guest-to-host' as const,
      status: 'published' as const,
      isSelected: false,
    }))
  }
}
\`\`\`

#### Step 4: Create API Endpoint

\`\`\`typescript
// app/api/reviews/google/route.ts
import { GooglePlacesService } from '@/lib/services/google-places.service'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const placeId = searchParams.get('placeId') || process.env.GOOGLE_PLACE_ID

    if (!placeId) {
      return Response.json(
        { error: 'Place ID required' },
        { status: 400 }
      )
    }

    const data = await GooglePlacesService.fetchReviews(placeId)
    const normalized = GooglePlacesService.normalizeReviews(data.reviews)

    return Response.json({
      success: true,
      data: {
        reviews: normalized,
        stats: {
          totalReviews: data.totalRatings,
          averageRating: data.rating,
        },
      },
    })
  } catch (error) {
    return Response.json(
      { error: 'Failed to fetch Google reviews' },
      { status: 500 }
    )
  }
}
\`\`\`

#### Step 5: Update Dashboard

\`\`\`typescript
// In dashboard/page.tsx
const [googleReviews, setGoogleReviews] = useState([])

useEffect(() => {
  const fetchGoogleReviews = async () => {
    const response = await fetch('/api/reviews/google')
    const data = await response.json()
    if (data.success) {
      setGoogleReviews(data.data.reviews)
    }
  }
  fetchGoogleReviews()
}, [])

// Combine with Hostaway reviews
const allReviews = [...reviews, ...googleReviews]
\`\`\`

### API Rate Limits

- **Free Tier**: 1,000 requests/month
- **Standard Plan**: 100 requests/second
- **Premium Plan**: Custom limits

For Flex Living with ~5 properties, free tier is sufficient.

### Pricing

- **Free**: 1,000 requests/month
- **Pay-as-you-go**: $7 per 1,000 requests after free tier
- **Estimated monthly cost**: $0-5 for typical usage

### Limitations

1. **Read-only**: Cannot modify or delete reviews
2. **Pagination**: Limited to 5 reviews per request
3. **Latency**: ~200-500ms per request
4. **Caching**: Recommended to cache results for 24 hours

### Alternative: Business Profile API

For more advanced features (responding to reviews, detailed analytics), consider Google Business Profile API:

- Requires OAuth 2.0 setup
- More complex authentication
- Better for multi-location management
- Allows review responses

## Recommendation

**Implement Google Places API first** for quick integration, then upgrade to Business Profile API if needed for advanced features.

## Timeline

- **Phase 1** (Week 1): Set up Google Cloud, implement Places API
- **Phase 2** (Week 2): Integrate with dashboard, test with real data
- **Phase 3** (Week 3): Add caching, optimize performance
- **Phase 4** (Future): Implement Business Profile API for responses

## Conclusion

Google Reviews integration is straightforward and highly recommended. The Places API provides a reliable, cost-effective solution for displaying Google reviews alongside Hostaway reviews on the Flex Living platform.
