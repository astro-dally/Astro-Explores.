"use client"

import { Plus, Check, Clock, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface JourneyEntry {
  date: string
  title: string
  status: "completed" | "in-progress" | "planned"
}

interface Track {
  id: string
  title: string
  icon: LucideIcon
  color: string
  bgColor: string
  borderColor: string
  description: string
  progress: number
  entries: JourneyEntry[]
}

export function JourneyCard({ track }: { track: Track }) {
  return (
    <div className={cn("rounded-xl border p-6 h-full", track.bgColor, track.borderColor)}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className={cn("p-3 rounded-xl", track.bgColor)}>
            <track.icon className={cn("h-6 w-6", track.color)} />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-foreground">{track.title}</h3>
            <p className="text-sm text-muted-foreground">{track.description}</p>
          </div>
        </div>
        <div className="text-right">
          <div className={cn("text-3xl font-mono font-bold", track.color)}>{track.progress}%</div>
          <div className="text-xs text-muted-foreground">PROGRESS</div>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div className="flex items-center justify-between">
          <h4 className="font-mono text-sm text-muted-foreground">RECENT_LOGS</h4>
          <Button variant="ghost" size="sm" className="font-mono text-xs gap-1 h-7">
            <Plus className="h-3 w-3" />
            ADD_ENTRY
          </Button>
        </div>

        <div className="space-y-3">
          {track.entries.map((entry, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-3 rounded-lg bg-background/50 border border-border/50 group hover:border-border transition-colors"
            >
              <div
                className={cn(
                  "mt-0.5 p-1 rounded-full",
                  entry.status === "completed" ? "bg-primary/20 text-primary" : "bg-accent/20 text-accent",
                )}
              >
                {entry.status === "completed" ? <Check className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
              </div>
              <div className="flex-1">
                <div className="font-medium text-foreground">{entry.title}</div>
                <div className="font-mono text-xs text-muted-foreground">{entry.date}</div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-border/50">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className={cn("text-2xl font-mono font-bold", track.color)}>
              {track.entries.filter((e) => e.status === "completed").length}
            </div>
            <div className="text-xs text-muted-foreground">COMPLETED</div>
          </div>
          <div>
            <div className="text-2xl font-mono font-bold text-accent">
              {track.entries.filter((e) => e.status === "in-progress").length}
            </div>
            <div className="text-xs text-muted-foreground">IN_PROGRESS</div>
          </div>
          <div>
            <div className="text-2xl font-mono font-bold text-muted-foreground">{track.entries.length}</div>
            <div className="text-xs text-muted-foreground">TOTAL_LOGS</div>
          </div>
        </div>
      </div>
    </div>
  )
}
