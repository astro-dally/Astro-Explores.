"use client"

import type React from "react"

import Link from "next/link"
import type { JourneyEntry } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, ArrowRight, Sparkles, Zap, BookOpen, AlertCircle, Trophy } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

const moodIcons: Record<string, React.ElementType> = {
  excited: Sparkles,
  productive: Zap,
  learning: BookOpen,
  struggling: AlertCircle,
  accomplished: Trophy,
}

const moodColors: Record<string, string> = {
  excited: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  productive: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  learning: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  struggling: "bg-red-500/10 text-red-500 border-red-500/20",
  accomplished: "bg-violet-500/10 text-violet-500 border-violet-500/20",
}

interface RecentEntriesProps {
  entries: Array<
    JourneyEntry & {
      learning_tracks: { name: string; color: string; icon: string } | null
    }
  >
}

export function RecentEntries({ entries }: RecentEntriesProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recent Entries</CardTitle>
        <div className="flex gap-2">
          <Button asChild size="sm" variant="outline">
            <Link href="/dashboard/entries">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/dashboard/entries/new">
              <Plus className="h-4 w-4 mr-2" />
              New Entry
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {entries.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground mb-4">
              No journal entries yet. Start documenting your learning journey.
            </p>
            <Button asChild variant="outline">
              <Link href="/dashboard/entries/new">
                <Plus className="h-4 w-4 mr-2" />
                Write First Entry
              </Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {entries.map((entry) => {
              const MoodIcon = entry.mood ? moodIcons[entry.mood] : null

              return (
                <Link
                  key={entry.id}
                  href={`/dashboard/entries/${entry.id}`}
                  className="block rounded-xl border border-border p-4 transition-all hover:border-primary/50 hover:bg-secondary/30"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium truncate">{entry.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{entry.content}</p>

                      <div className="flex flex-wrap items-center gap-2 mt-3">
                        {entry.learning_tracks && (
                          <Badge variant="outline" className="text-xs">
                            {entry.learning_tracks.name}
                          </Badge>
                        )}
                        {entry.mood && MoodIcon && (
                          <Badge variant="outline" className={moodColors[entry.mood]}>
                            <MoodIcon className="h-3 w-3 mr-1" />
                            {entry.mood}
                          </Badge>
                        )}
                        {entry.tags?.slice(0, 2).map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {formatDistanceToNow(new Date(entry.created_at), { addSuffix: true })}
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
