"use client"

import { useState, useEffect } from "react"

export function useSelectedReviews(listingId?: string) {
  const [selectedReviewIds, setSelectedReviewIds] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSelectedReviews = async () => {
      try {
        const params = new URLSearchParams()
        if (listingId) params.append("listingId", listingId)

        const response = await fetch(`/api/reviews/selected?${params}`)
        const data = await response.json()
        if (data.success) {
          setSelectedReviewIds(new Set(data.data.selectedReviewIds))
        }
      } catch (error) {
        console.error("Error fetching selected reviews:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchSelectedReviews()
  }, [listingId])

  const toggleReview = async (reviewId: string) => {
    const newSelected = new Set(selectedReviewIds)
    const isSelected = !newSelected.has(reviewId)

    if (isSelected) {
      newSelected.add(reviewId)
    } else {
      newSelected.delete(reviewId)
    }

    setSelectedReviewIds(newSelected)

    // Sync with backend
    try {
      await fetch("/api/reviews/selected", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reviewId, isSelected }),
      })
    } catch (error) {
      console.error("Error updating selected reviews:", error)
    }
  }

  return {
    selectedReviewIds,
    loading,
    toggleReview,
    isSelected: (reviewId: string) => selectedReviewIds.has(reviewId),
  }
}
