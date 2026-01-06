"use client"

import type { JourneyEntry } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FileText, ArrowRight } from "lucide-react"
import Link from "next/link"
import { formatDistanceToNow } from "date-fns"

const moodEmoji: Record<string, string> = {
  excited: "🔥",
  productive: "💪",
  learning: "📚",
  struggling: "😤",
  accomplished: "🎉",
}

interface JournalSectionProps {
  entries: JourneyEntry[]
}

export function JournalSection({ entries }: JournalSectionProps) {
  if (entries.length === 0) {
    return (
      <section id="journal" className="relative py-24 px-4 bg-primary/5">
        <div className="mx-auto max-w-7xl text-center font-mono">
          <FileText className="h-12 w-12 mx-auto mb-4 text-primary/50" />
          <h2 className="text-2xl font-bold mb-2 text-primary">$ tail -f ./journal.log</h2>
          <p className="text-muted-foreground">{'// Waiting for entries...'}</p>
        </div>
      </section>
    )
  }

  return (
    <section id="journal" className="relative py-24 px-4 bg-primary/5">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-4 font-mono">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          <FileText className="h-5 w-5 text-primary" />
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        </div>

        <div className="flex items-start justify-between mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 font-mono">
              <span className="text-muted-foreground">{">"} </span>
              <span className="text-primary">tail</span> ./logs
            </h2>
            <p className="text-base text-muted-foreground max-w-2xl font-mono">
              {'// My thoughts, learnings, and milestones documented as I go.'}
            </p>
          </div>
          <Button
            variant="outline"
            asChild
            className="hidden sm:flex rounded border-primary/30 bg-transparent text-primary hover:bg-primary/10 hover:border-primary/50 font-mono"
          >
            <Link href="/journal">
              cat --all
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Entries grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {entries.map((entry) => (
            <EntryCard key={entry.id} entry={entry} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Button
            variant="outline"
            asChild
            className="rounded border-primary/30 bg-transparent text-primary hover:bg-primary/10 font-mono"
          >
            <Link href="/journal">
              View All Entries
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

function EntryCard({ entry }: { entry: JourneyEntry }) {
  return (
    <article className="group relative overflow-hidden rounded border border-primary/20 bg-card/50 p-5 transition-all duration-300 hover:border-primary/40 hover:shadow-[0_0_20px_rgba(0,255,200,0.1)] backdrop-blur-sm">
      {entry.is_milestone && (
        <div className="absolute top-3 right-3">
          <span className="text-xl">⭐</span>
        </div>
      )}

      {/* Track badge */}
      {entry.learning_tracks && (
        <Badge variant="outline" className="mb-3 text-xs border-primary/30 text-primary bg-primary/5 font-mono">
          ./{entry.learning_tracks.name.toLowerCase().replace(/\s/g, "_")}
        </Badge>
      )}

      {/* Title */}
      <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors font-mono">
        {entry.title}
      </h3>

      {/* Content preview */}
      <p className="text-sm text-muted-foreground line-clamp-3 mb-4 font-mono">{entry.content}</p>

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-muted-foreground font-mono">
        <span>{formatDistanceToNow(new Date(entry.created_at), { addSuffix: true })}</span>
        {entry.mood && <span>{moodEmoji[entry.mood]}</span>}
      </div>

      {/* Tags */}
      {entry.tags && entry.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-3 pt-3 border-t border-primary/10">
          {entry.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 font-mono"
            >
              #{tag}
            </span>
          ))}
          {entry.tags.length > 3 && (
            <span className="text-xs text-muted-foreground font-mono">+{entry.tags.length - 3}</span>
          )}
        </div>
      )}
    </article>
  )
}
