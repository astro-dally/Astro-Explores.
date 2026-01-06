"use client"

import type { WatchlistItem } from "@/lib/types"
import { Play, Star, Clock, Film, CheckCircle, ExternalLink } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const statusConfig = {
  watching: { icon: Clock, color: "border-primary/30 text-primary bg-primary/10", label: "WATCHING" },
  completed: { icon: CheckCircle, color: "border-accent/30 text-accent bg-accent/10", label: "COMPLETED" },
  plan_to_watch: { icon: Play, color: "border-amber-500/30 text-amber-500 bg-amber-500/10", label: "QUEUED" },
}

const typeLabel: Record<string, string> = {
  anime: "[ANIME]",
  series: "[SERIES]",
  movie: "[MOVIE]",
}

interface WatchingSectionProps {
  items: WatchlistItem[]
}

export function WatchingSection({ items }: WatchingSectionProps) {
  const watching = items.filter((i) => i.status === "watching")
  const completed = items.filter((i) => i.status === "completed").slice(0, 4)
  const planToWatch = items.filter((i) => i.status === "plan_to_watch").slice(0, 4)

  return (
    <section id="watching" className="relative py-24 px-4">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="mb-16 text-center">
          <div className="inline-block rounded-lg border border-primary/30 bg-primary/5 px-4 py-2 text-sm font-mono mb-4">
            <span className="text-primary">$ stream --watch ./entertainment/</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 glow-text">Watchlist</h2>
          <p className="text-muted-foreground font-mono max-w-2xl mx-auto">
            Anime, series, and movies I&apos;m watching. Because all code and no play makes a dull hacker.
          </p>
        </div>

        {/* Currently watching */}
        {watching.length > 0 && (
          <div className="mb-12">
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2 font-mono">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span className="text-primary">[NOW_STREAMING]</span>
            </h3>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {watching.map((item) => (
                <WatchCard key={item.id} item={item} featured />
              ))}
            </div>
          </div>
        )}

        {/* Recently completed */}
        {completed.length > 0 && (
          <div className="mb-12">
            <h3 className="text-lg font-semibold mb-6 font-mono text-muted-foreground">[COMPLETED]</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {completed.map((item) => (
                <WatchCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        )}

        {/* Plan to watch */}
        {planToWatch.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold mb-6 font-mono text-amber-500">[QUEUED]</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {planToWatch.map((item) => (
                <WatchCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        )}

        {items.length === 0 && (
          <div className="glass-card p-12 text-center">
            <Film className="h-12 w-12 mx-auto mb-4 text-primary/50" />
            <p className="text-muted-foreground font-mono">$ echo &quot;Watchlist empty. Add some shows!&quot;</p>
          </div>
        )}
      </div>
    </section>
  )
}

function WatchCard({ item, featured = false }: { item: WatchlistItem; featured?: boolean }) {
  const StatusIcon = statusConfig[item.status as keyof typeof statusConfig]?.icon || Clock

  return (
    <div className="group relative">
      <div className="glass-card overflow-hidden transition-all duration-300 hover:-translate-y-1">
        {/* Image */}
        <div className={`relative ${featured ? "aspect-[2/3]" : "aspect-video"} overflow-hidden bg-primary/5`}>
          {item.poster_url ? (
            <img
              src={item.poster_url || "/placeholder.svg"}
              alt={item.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center font-mono text-primary">
              {typeLabel[item.type] || "[MEDIA]"}
            </div>
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-90" />

          {/* Type badge */}
          <div className="absolute top-3 left-3">
            <span className="text-xs font-mono text-primary bg-background/80 backdrop-blur-sm px-2 py-1 rounded-lg border border-primary/30">
              {typeLabel[item.type] || "[MEDIA]"}
            </span>
          </div>

          {/* Rating */}
          {item.rating && (
            <div className="absolute top-3 right-3 flex items-center gap-1 bg-background/80 backdrop-blur-sm rounded-lg px-2 py-1 border border-primary/30">
              <Star className="h-3 w-3 text-primary fill-current" />
              <span className="text-xs font-medium text-primary font-mono">{item.rating}</span>
            </div>
          )}

          {/* Bottom info */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h4 className="text-base font-semibold text-foreground mb-2 line-clamp-2 font-mono">{item.title}</h4>
            <div className="flex items-center gap-2">
              <Badge
                variant="outline"
                className={`${statusConfig[item.status as keyof typeof statusConfig]?.color || ""} font-mono text-xs`}
              >
                <StatusIcon className="h-3 w-3 mr-1" />
                {statusConfig[item.status as keyof typeof statusConfig]?.label || item.status.toUpperCase()}
              </Badge>
              {item.watch_url && (
                <a
                  href={item.watch_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs text-primary hover:text-accent transition-colors"
                >
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Notes/progress */}
        {featured && (
          <div className="p-4 border-t border-primary/10">
            {item.current_episode && (
              <p className="text-xs text-primary font-medium mb-1 font-mono">
                EP {item.current_episode} {item.total_episodes && `/ ${item.total_episodes}`}
              </p>
            )}
            {item.notes && <p className="text-sm text-muted-foreground line-clamp-2 font-mono">{item.notes}</p>}
          </div>
        )}
      </div>
    </div>
  )
}
