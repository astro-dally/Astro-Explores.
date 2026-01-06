"use client"

import type React from "react"
import type { LearningTrack } from "@/lib/types"
import { Brain, Shield, Server, Layout, Code2, Briefcase, Terminal } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

const iconMap: Record<string, React.ElementType> = {
  brain: Brain,
  shield: Shield,
  server: Server,
  layout: Layout,
  code: Code2,
  briefcase: Briefcase,
}

interface JourneyTracksSectionProps {
  tracks: LearningTrack[]
}

export function JourneyTracksSection({ tracks }: JourneyTracksSectionProps) {
  return (
    <section id="journey" className="relative py-24 px-4">
      <div className="mx-auto max-w-7xl">
        {/* Section header - terminal style */}
        <div className="flex items-center gap-3 mb-4 font-mono">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          <Terminal className="h-5 w-5 text-primary" />
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        </div>

        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 font-mono">
            <span className="text-muted-foreground">{">"} </span>
            <span className="text-primary">ls</span> ./learning_tracks
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto font-mono">
            {'// Six domains I am conquering this year. Each track represents a skill tree in my tech journey.'}
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tracks.map((track, index) => (
            <TrackCard key={track.id} track={track} index={index} totalTracks={tracks.length} />
          ))}
        </div>

        {tracks.length === 0 && (
          <div className="text-center py-12 font-mono">
            <Terminal className="h-12 w-12 mx-auto mb-4 text-primary/50" />
            <p className="text-muted-foreground">$ echo &quot;No tracks found&quot;</p>
            <p className="text-primary text-sm mt-2">Add tracks from the admin panel</p>
          </div>
        )}
      </div>
    </section>
  )
}

function TrackCard({ track, index, totalTracks }: { track: LearningTrack; index: number; totalTracks: number }) {
  const Icon = (track.icon && iconMap[track.icon]) || Terminal

  return (
    <Link
      href={`/track/${track.slug}`}
      className={cn(
        "group relative overflow-hidden rounded border border-primary/20 p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(0,255,200,0.15)] cursor-pointer bg-card/50 backdrop-blur-sm",
        index === 0 && "lg:col-span-2",
        index === totalTracks - 1 && "lg:col-span-2",
      )}
    >
      {/* Scanline effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent animate-scanline" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Icon */}
        <div className="inline-flex items-center justify-center h-12 w-12 rounded border border-primary/30 bg-primary/10 mb-4 group-hover:border-primary/50 group-hover:shadow-[0_0_20px_rgba(0,255,200,0.2)] transition-all">
          <Icon className="h-6 w-6 text-primary" />
        </div>

        {/* Title and description */}
        <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors font-mono">
          {track.name}
        </h3>
        <p className="text-muted-foreground text-sm mb-6 leading-relaxed font-mono">{track.description}</p>

        {/* Progress bar - terminal style */}
        <div className="space-y-2 font-mono">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">progress:</span>
            <span className="font-medium text-primary">{track.progress}%</span>
          </div>
          <div className="h-2 rounded bg-primary/10 overflow-hidden border border-primary/20">
            <div
              className="h-full bg-primary transition-all duration-1000 shadow-[0_0_10px_rgba(0,255,200,0.5)]"
              style={{ width: `${Math.max(track.progress, 3)}%` }}
            />
          </div>
        </div>

        {/* View more */}
        <div className="mt-4 pt-4 border-t border-primary/10">
          <span className="text-sm font-medium text-primary group-hover:underline font-mono">$ cat ./entries →</span>
        </div>
      </div>
    </Link>
  )
}
