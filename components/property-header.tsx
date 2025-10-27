interface PropertyHeaderProps {
  listingName: string;
  propertyStats: {
    averageRating?: number;
    totalReviews?: number;
    maxGuests?: number;
    bedrooms?: number;
    bathrooms?: number;
  };
}

export default function PropertyHeader({
  listingName,
  propertyStats,
}: PropertyHeaderProps) {
  return (
    <div className="py-6 border-b border-border">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {listingName ||
              'Beautiful Pimlico Flat near Victoria Station - The Flex London'}
          </h1>
          <p className="text-muted-foreground">
            Apartment • {propertyStats.maxGuests || 4} guests •{' '}
            {propertyStats.bedrooms || 1} bedroom •{' '}
            {propertyStats.bathrooms || 1} bathroom
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(propertyStats.averageRating || 0)
                    ? 'fill-yellow-400'
                    : 'fill-gray-300'
                }`}
                viewBox="0 0 20 20"
              >
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
            ))}
          </div>
          <span className="font-semibold text-foreground">
            {(propertyStats.averageRating || 0).toFixed(2)}
          </span>
          <span className="text-muted-foreground">
            {propertyStats.totalReviews || 0} reviews
          </span>
        </div>
      </div>
    </div>
  );
}
