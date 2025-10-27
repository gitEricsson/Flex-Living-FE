"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ReviewFiltersProps {
  onFilterChange: (filters: FilterState) => void
}

export interface FilterState {
  rating: number | null
  channel: string | null
  status: string | null
  searchTerm: string
}

export default function ReviewFilters({ onFilterChange }: ReviewFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    rating: null,
    channel: null,
    status: null,
    searchTerm: "",
  })

  const handleFilterChange = (newFilters: Partial<FilterState>) => {
    const updated = { ...filters, ...newFilters }
    setFilters(updated)
    onFilterChange(updated)
  }

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>Filter Reviews</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">Search</label>
            <input
              type="text"
              placeholder="Guest name or review text..."
              className="w-full px-3 py-2 border border-border rounded-md text-sm"
              value={filters.searchTerm}
              onChange={(e) => handleFilterChange({ searchTerm: e.target.value })}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground block mb-2">Rating</label>
            <select
              className="w-full px-3 py-2 border border-border rounded-md text-sm"
              value={filters.rating || ""}
              onChange={(e) => handleFilterChange({ rating: e.target.value ? Number.parseInt(e.target.value) : null })}
            >
              <option value="">All Ratings</option>
              <option value="5">5 Stars</option>
              <option value="4">4+ Stars</option>
              <option value="3">3+ Stars</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground block mb-2">Channel</label>
            <select
              className="w-full px-3 py-2 border border-border rounded-md text-sm"
              value={filters.channel || ""}
              onChange={(e) => handleFilterChange({ channel: e.target.value || null })}
            >
              <option value="">All Channels</option>
              <option value="Hostaway">Hostaway</option>
              <option value="Google">Google</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground block mb-2">Status</label>
            <select
              className="w-full px-3 py-2 border border-border rounded-md text-sm"
              value={filters.status || ""}
              onChange={(e) => handleFilterChange({ status: e.target.value || null })}
            >
              <option value="">All Status</option>
              <option value="published">Published</option>
              <option value="pending">Pending</option>
            </select>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
