'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function PropertyGallery() {
  const [showAllPhotos, setShowAllPhotos] = useState(false);

  const images = [
    { id: 1, src: '/sitting-room.png', alt: 'Living room' },
    { id: 2, src: '/bedroom.png', alt: 'Bedroom' },
    { id: 3, src: '/kitchen.png', alt: 'Kitchen' },
    { id: 4, src: '/bathroom.png', alt: 'Bathroom' },
    { id: 5, src: '/dining-room.png', alt: 'Dining area' },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 h-96">
        <div className="md:col-span-2 md:row-span-2 relative rounded-lg overflow-hidden">
          <Image
            src={images[0].src || '/placeholder.svg'}
            alt={images[0].alt}
            fill
            className="object-cover"
          />
          <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            All Inclusive
          </div>
        </div>
        {images.slice(1, 5).map((img) => (
          <div key={img.id} className="relative rounded-lg overflow-hidden">
            <Image
              src={img.src || '/placeholder.svg'}
              alt={img.alt}
              fill
              className="object-cover"
            />
          </div>
        ))}
        <div className="absolute bottom-90 right-40 bg-black/80 text-white px-3 py-1 rounded-lg text-sm font-semibold cursor-pointer hover:bg-black transition">
          2 + 17 photos
        </div>
      </div>
    </div>
  );
}
