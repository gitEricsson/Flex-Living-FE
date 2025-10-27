'use client';

interface PropertyMapProps {
  listingName: string;
}

export default function PropertyMap({ listingName }: PropertyMapProps) {
  // Generate a search query for the map based on listing name
  // Add a generic location suffix for better results
  const searchQuery = encodeURIComponent(
    `${listingName}, London, United Kingdom`
  );

  // Google Maps API key - replace with your actual key or set as env variable
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const hasApiKey = apiKey && apiKey.length > 0;

  const mapUrl = hasApiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${searchQuery}`
    : null;

  return (
    <div className="py-6 border-b border-border">
      <h2 className="text-2xl font-bold text-foreground mb-6">
        Where you'll be
      </h2>
      <div className="w-full h-96 rounded-lg overflow-hidden border border-border relative">
        {hasApiKey && mapUrl ? (
          <iframe
            className="w-full h-full"
            src={mapUrl}
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={`Map of ${listingName}`}
          ></iframe>
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center">
            <div className="text-center">
              <svg
                className="w-16 h-16 text-muted-foreground mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <p className="text-muted-foreground">{listingName}</p>
              <p className="text-sm text-muted-foreground mt-2">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${searchQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Open in Google Maps →
                </a>
              </p>
            </div>
          </div>
        )}
      </div>
      <div className="mt-4 text-center">
        <p className="text-muted-foreground">{listingName}</p>
        <p className="text-sm text-muted-foreground mt-1">
          {hasApiKey
            ? 'Location shown on map'
            : 'Click the link above to view location'}
        </p>
      </div>
    </div>
  );
}
