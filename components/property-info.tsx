"use client"

import { useState } from "react"

export default function PropertyInfo() {
  const [expandedSection, setExpandedSection] = useState<string | null>(null)

  const sections = [
    {
      id: "rules",
      title: "House Rules",
      items: [
        { label: "Check-in", value: "3 pm" },
        { label: "Check-out", value: "10 am" },
        { label: "Pets", value: "Not allowed" },
        { label: "Smoking", value: "Not allowed" },
      ],
    },
    {
      id: "cancellation",
      title: "Cancellation policy",
      items: [{ label: "Policy", value: "100% refund up to 14 days before arrival" }],
    },
  ]

  return (
    <div className="py-6">
      <h2 className="text-2xl font-bold text-foreground mb-6">Good to know</h2>
      <div className="space-y-4">
        {sections.map((section) => (
          <div key={section.id} className="border border-border rounded-lg p-4">
            <button
              onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
              className="w-full flex items-center justify-between text-left"
            >
              <h3 className="font-semibold text-foreground">{section.title}</h3>
              <svg
                className={`w-5 h-5 text-muted-foreground transition-transform ${
                  expandedSection === section.id ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </button>
            {expandedSection === section.id && (
              <div className="mt-4 space-y-2">
                {section.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="text-foreground font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
