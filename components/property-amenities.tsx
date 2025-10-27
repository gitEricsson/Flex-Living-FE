'use client';

import { useState } from 'react';

export default function PropertyAmenities() {
  const [showAll, setShowAll] = useState(false);

  const amenities = [
    { icon: '📶', name: 'Internet' },
    { icon: '🛋️', name: 'Private living room' },
    { icon: '🧴', name: 'Essentials' },
    { icon: '🍳', name: 'Kitchen' },
    { icon: '🛏️', name: 'Towels' },
    { icon: '🧼', name: 'Washer' },
    { icon: '🏊', name: 'Pool' },
    { icon: '🛁', name: 'Hot tub' },
  ];

  const displayedAmenities = showAll ? amenities : amenities.slice(0, 6);

  return (
    <div className="py-6 border-b border-border">
      <h2 className="text-2xl font-bold text-foreground mb-6">Amenities</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {displayedAmenities.map((amenity, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <span className="text-2xl">{amenity.icon}</span>
            <span className="text-foreground">{amenity.name}</span>
          </div>
        ))}
      </div>
      <button
        onClick={() => setShowAll(!showAll)}
        className="mt-6 text-primary font-semibold hover:underline"
      >
        {showAll ? 'Show less' : 'Show all 8 amenities'}
      </button>
    </div>
  );
}
