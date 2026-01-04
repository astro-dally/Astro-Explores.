"use client"

import type { DailyLog, Subject } from "@/lib/types"
import { useState } from "react"
import { Calendar, ChevronLeft, ChevronRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface CalendarViewProps {
  logs: DailyLog[]
  subjects: Subject[]
}

export function CalendarView({ logs, subjects }: CalendarViewProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedLog, setSelectedLog] = useState<DailyLog | null>(null)

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    return { daysInMonth, startingDayOfWeek, year, month }
  }

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentMonth)

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))
  }

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))
  }

  const getLogForDate = (day: number) => {
    const dateString = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
    return logs.find((log) => log.log_date === dateString)
  }

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Calendar Grid */}
      <div className="lg:col-span-2">
        <div className="glass-card p-6">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold font-mono text-primary">
              {monthNames[month]} {year}
            </h2>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={previousMonth}
                className="font-mono border-primary/30 bg-transparent"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={nextMonth}
                className="font-mono border-primary/30 bg-transparent"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="text-center text-sm font-mono text-muted-foreground py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-2">
            {/* Empty cells for days before month starts */}
            {Array.from({ length: startingDayOfWeek }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square" />
            ))}

            {/* Days of the month */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1
              const log = getLogForDate(day)
              const isToday =
                day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear()

              return (
                <button
                  key={day}
                  onClick={() => setSelectedLog(log || null)}
                  className={`aspect-square p-2 rounded-lg border transition-all font-mono ${
                    log
                      ? "border-primary/50 bg-primary/10 hover:bg-primary/20 hover:border-primary"
                      : "border-primary/20 hover:border-primary/30"
                  } ${isToday ? "ring-2 ring-primary" : ""} ${selectedLog?.log_date === log?.log_date ? "bg-primary/30" : ""}`}
                >
                  <div className="text-sm font-bold">{day}</div>
                  {log && <div className="w-1.5 h-1.5 rounded-full bg-primary mx-auto mt-1" />}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Selected Log Details */}
      <div className="lg:col-span-1">
        <div className="glass-card p-6 sticky top-24">
          {selectedLog ? (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-bold font-mono text-primary">
                  {new Date(selectedLog.log_date).toLocaleDateString()}
                </h3>
              </div>

              {selectedLog.title && <h4 className="text-xl font-bold mb-3 font-mono">{selectedLog.title}</h4>}

              {selectedLog.description && (
                <p className="text-sm text-muted-foreground font-mono mb-4 whitespace-pre-wrap">
                  {selectedLog.description}
                </p>
              )}

              {selectedLog.subjects && selectedLog.subjects.length > 0 && (
                <div className="mb-4">
                  <p className="text-sm font-mono text-muted-foreground mb-2">Subjects:</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedLog.subjects.map((slug) => {
                      const subject = subjects.find((s) => s.slug === slug)
                      return subject ? (
                        <Badge
                          key={slug}
                          variant="outline"
                          className="font-mono"
                          style={{ borderColor: `${subject.color}30`, color: subject.color }}
                        >
                          {subject.icon} {subject.name}
                        </Badge>
                      ) : null
                    })}
                  </div>
                </div>
              )}

              {selectedLog.achievements && selectedLog.achievements.length > 0 && (
                <div className="mb-4">
                  <p className="text-sm font-mono text-primary mb-2 flex items-center gap-2">
                    <Sparkles className="h-4 w-4" />
                    Achievements:
                  </p>
                  <ul className="list-disc list-inside space-y-1">
                    {selectedLog.achievements.map((achievement, i) => (
                      <li key={i} className="text-sm text-muted-foreground font-mono">
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedLog.mood && (
                <div className="text-sm font-mono">
                  <span className="text-muted-foreground">Mood: </span>
                  <span className="text-primary">{selectedLog.mood}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 mx-auto mb-4 text-primary/50" />
              <p className="text-muted-foreground font-mono text-sm">Select a date to view log</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
