'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import type { ReviewFilter } from '@/types/review';

interface ReviewFiltersProps {
  filters: ReviewFilter;
  onFiltersChange: (filters: Partial<ReviewFilter>) => void;
  onClearFilters: () => void;
}

export default function ReviewFilters({
  filters,
  onFiltersChange,
  onClearFilters,
}: ReviewFiltersProps) {
  const categories = [
    'all',
    'cleanliness',
    'communication',
    'respect_house_rules',
  ];
  const channels = ['all', 'Hostaway', 'Google'];
  const timeRanges = [
    { value: 'allTime', label: 'All Time' },
    { value: 'lastMonth', label: 'Last Month' },
    { value: 'last3Months', label: 'Last 3 Months' },
    { value: 'last6Months', label: 'Last 6 Months' },
    { value: 'lastYear', label: 'Last Year' },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Filters & Sorting</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {/* Min Rating Filter */}
          <div className="space-y-2">
            <Label htmlFor="min-rating">Min Rating</Label>
            <Select
              value={String(filters.minRating)}
              onValueChange={(value) =>
                onFiltersChange({ minRating: Number(value) })
              }
            >
              <SelectTrigger id="min-rating">
                <SelectValue placeholder="Min Rating" />
              </SelectTrigger>
              <SelectContent>
                {[0, 1, 2, 3, 4, 5].map((rating) => (
                  <SelectItem key={`min-${rating}`} value={String(rating)}>
                    {rating} stars
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Max Rating Filter */}
          <div className="space-y-2">
            <Label htmlFor="max-rating">Max Rating</Label>
            <Select
              value={String(filters.maxRating)}
              onValueChange={(value) =>
                onFiltersChange({ maxRating: Number(value) })
              }
            >
              <SelectTrigger id="max-rating">
                <SelectValue placeholder="Max Rating" />
              </SelectTrigger>
              <SelectContent>
                {[0, 1, 2, 3, 4, 5].map((rating) => (
                  <SelectItem key={`max-${rating}`} value={String(rating)}>
                    {rating} stars
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Channel Filter */}
          <div className="space-y-2">
            <Label htmlFor="channel">Channel</Label>
            <Select
              value={filters.channel}
              onValueChange={(value) => onFiltersChange({ channel: value })}
            >
              <SelectTrigger id="channel">
                <SelectValue placeholder="All Channels" />
              </SelectTrigger>
              <SelectContent>
                {channels.map((channel) => (
                  <SelectItem key={channel} value={channel}>
                    {channel === 'all' ? 'All Channels' : channel}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Category Filter */}
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select
              value={filters.category}
              onValueChange={(value) => onFiltersChange({ category: value })}
            >
              <SelectTrigger id="category">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category === 'all'
                      ? 'All Categories'
                      : category.replace(/_/g, ' ')}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Time Range Filter */}
          <div className="space-y-2">
            <Label htmlFor="time-range">Time Range</Label>
            <Select
              value={filters.timeRange}
              onValueChange={(value) => onFiltersChange({ timeRange: value })}
            >
              <SelectTrigger id="time-range">
                <SelectValue placeholder="All Time" />
              </SelectTrigger>
              <SelectContent>
                {timeRanges.map((range) => (
                  <SelectItem key={range.value} value={range.value}>
                    {range.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Sort By */}
          <div className="space-y-2">
            <Label htmlFor="sort-by">Sort By</Label>
            <Select
              value={filters.sortBy}
              onValueChange={(value: ReviewFilter['sortBy']) =>
                onFiltersChange({ sortBy: value })
              }
            >
              <SelectTrigger id="sort-by">
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date">Newest First</SelectItem>
                <SelectItem value="rating">Highest Rating</SelectItem>
                <SelectItem value="listingName">Property Name</SelectItem>
                <SelectItem value="guestName">Guest Name</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Is Approved for Display Filter */}
          <div className="flex items-center space-x-2 mt-2">
            <Switch
              id="approved-for-display"
              checked={filters.isApprovedForDisplay}
              onCheckedChange={(checked) =>
                onFiltersChange({ isApprovedForDisplay: checked })
              }
            />
            <Label htmlFor="approved-for-display">Approved for Display</Label>
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <Button variant="outline" onClick={onClearFilters}>
            Clear Filters
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
