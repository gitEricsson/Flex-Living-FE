"use client"

import { useState } from "react"

export default function PropertyDescription() {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="py-6 border-b border-border">
      <p className="text-foreground leading-relaxed mb-4">
        Discover comfort and convenience in this stunning apartment located in the heart of London. Perfect for comfort
        and convenience, it's just a short walk from everything you need. Restaurants, shops, and public transport. The
        apartment has great quality amenities, making it a perfect home away from home. Our made sure it's a
        welcoming...
      </p>
      {expanded && (
        <p className="text-foreground leading-relaxed mb-4">
          This beautiful property offers everything you need for a comfortable stay. With modern furnishings and
          thoughtful design, every detail has been carefully considered to ensure your comfort and satisfaction.
        </p>
      )}
      <button onClick={() => setExpanded(!expanded)} className="text-primary font-semibold hover:underline">
        {expanded ? "Show less" : "Show more"}
      </button>
    </div>
  )
}
