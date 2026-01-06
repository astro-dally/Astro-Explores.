"use client"

import type React from "react"
import type { Hobby } from "@/lib/types"
import { Gamepad2, Music, Camera, Dumbbell, Coffee, Plane, BookOpen, Palette, Sparkles, Terminal } from "lucide-react"

const iconMap: Record<string, React.ElementType> = {
  gamepad: Gamepad2,
  music: Music,
  camera: Camera,
  dumbbell: Dumbbell,
  coffee: Coffee,
  plane: Plane,
  book: BookOpen,
  palette: Palette,
}

interface FunZoneSectionProps {
  hobbies: Hobby[]
}

export function FunZoneSection({ hobbies }: FunZoneSectionProps) {
  return (
    <section id="vibes" className="relative py-24 px-4 bg-primary/5">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-4 font-mono">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          <Sparkles className="h-5 w-5 text-primary" />
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        </div>

        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 font-mono">
            <span className="text-muted-foreground">{">"} </span>
            <span className="text-primary">cat</span> ./hobbies.txt
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto font-mono">
            {'// Life is not just about code. Here is what keeps me balanced and inspired.'}
          </p>
        </div>

        {/* Hobby grid */}
        {hobbies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {hobbies.map((hobby, index) => (
              <HobbyCard key={hobby.id} hobby={hobby} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 font-mono">
            <Palette className="h-12 w-12 mx-auto mb-4 text-primary/50" />
            <p className="text-muted-foreground">$ echo &quot;Hobbies coming soon...&quot;</p>
          </div>
        )}
      </div>
    </section>
  )
}

function HobbyCard({ hobby, index }: { hobby: Hobby; index: number }) {
  const Icon = iconMap[hobby.icon] || Terminal

  return (
    <div
      className="group relative overflow-hidden rounded border border-primary/20 bg-card/50 p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-[0_0_20px_rgba(0,255,200,0.1)] cursor-default backdrop-blur-sm"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Icon */}
      <div className="relative z-10 inline-flex items-center justify-center h-12 w-12 rounded border border-primary/30 bg-primary/10 mb-4 transition-all group-hover:border-primary/50 group-hover:shadow-[0_0_20px_rgba(0,255,200,0.2)]">
        <Icon className="h-6 w-6 text-primary" />
      </div>

      {/* Content */}
      <div className="relative z-10 font-mono">
        <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">{hobby.name}</h3>
        {hobby.description && <p className="text-sm text-muted-foreground">{hobby.description}</p>}
      </div>
    </div>
  )
}
