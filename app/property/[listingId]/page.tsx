'use client';

import React, { useEffect, useState } from 'react'; // Import React
import { useReviews } from '@/hooks/use-reviews';
import PropertyGallery from '@/components/property-gallery';
import PropertyHeader from '@/components/property-header';
import PropertyDescription from '@/components/property-description';
import PropertyAmenities from '@/components/property-amenities';
import PropertyCalendar from '@/components/property-calendar';
import PropertyReviews from '@/components/property-reviews';
import PropertyMap from '@/components/property-map';
import PropertyInfo from '@/components/property-info';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { useParams } from 'next/navigation';

// Helper function to convert a string to Title Case
function toTitleCase(str: string): string {
  return str
    .split(' ')
    .map((word) => {
      if (!word) return '';
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(' ');
}

export default function PropertyPage() {
  const params = useParams();
  const decodedListingId = Array.isArray(params.listingId)
    ? decodeURIComponent(params.listingId[0])
    : decodeURIComponent(params.listingId || '');
  const listingId = toTitleCase(decodedListingId); // Apply Title Case
  const { reviews, stats, loading, error } = useReviews(listingId);

  // Only show approved reviews on the property page
  const approvedReviews = reviews.filter(
    (review) => review.isApprovedForDisplay
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-destructive">Failed to load property details</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-7xl mx-auto px-8 py-8">
        <PropertyGallery />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2">
            <PropertyHeader
              listingName={listingId}
              propertyStats={stats || {}}
            />
            <PropertyDescription />
            <PropertyAmenities />
            <PropertyCalendar />
            <PropertyReviews
              listingId={listingId}
              reviews={approvedReviews}
              stats={stats}
            />
            <PropertyMap listingName={listingId} />
            <PropertyInfo />
          </div>
          <div className="lg:col-span-1">
            <div className="sticky top-8 bg-card rounded-lg border border-border p-6 shadow-sm">
              <h3 className="text-lg font-semibold mb-4">
                Select dates and number of guests to see the total price per
                night
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span>Select Dates</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10a3 3 0 11-6 0 3 3 0 016 0zM6 20h12a6 6 0 00-6-6 6 6 0 00-6 6z"
                    />
                  </svg>
                  <span>1 Guest</span>
                </div>
              </div>
              <button className="w-full mt-6 bg-primary text-primary-foreground py-3 rounded-full font-semibold hover:opacity-90 transition">
                Send Inquiry
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
