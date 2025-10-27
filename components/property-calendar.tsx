"use client"

import { useState } from "react"

export default function PropertyCalendar() {
  const [selectedDates, setSelectedDates] = useState<[number | null, number | null]>([null, null])

  const daysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay()

  const renderCalendar = (date: Date) => {
    const days = []
    const firstDay = firstDayOfMonth(date)
    const totalDays = daysInMonth(date)

    for (let i = 0; i < firstDay; i++) {
      days.push(
        <div key={`empty-${i}`} className="text-center py-2 text-muted-foreground">
          -
        </div>,
      )
    }

    for (let i = 1; i <= totalDays; i++) {
      days.push(
        <div key={i} className="text-center py-2 cursor-pointer hover:bg-primary/10 rounded text-foreground">
          {i}
        </div>,
      )
    }

    return days
  }

  const currentDate = new Date()
  const nextMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1)

  return (
    <div className="py-6 border-b border-border">
      <h2 className="text-2xl font-bold text-foreground mb-6">Available days</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="font-semibold text-foreground mb-4">
            {currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </h3>
          <div className="grid grid-cols-7 gap-1 text-sm">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
              <div key={day} className="text-center font-semibold text-muted-foreground py-2">
                {day}
              </div>
            ))}
            {renderCalendar(currentDate)}
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-foreground mb-4">
            {nextMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </h3>
          <div className="grid grid-cols-7 gap-1 text-sm">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
              <div key={day} className="text-center font-semibold text-muted-foreground py-2">
                {day}
              </div>
            ))}
            {renderCalendar(nextMonth)}
          </div>
        </div>
      </div>
      <button className="mt-6 text-primary font-semibold hover:underline">Clear dates</button>
    </div>
  )
}
