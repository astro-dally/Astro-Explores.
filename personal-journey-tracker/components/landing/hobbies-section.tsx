import type { Hobby } from "@/lib/types"
import { Music, Coffee, BookOpen, Dribbble } from "lucide-react"

interface HobbiesSectionProps {
  hobbies: Hobby[]
}

const categoryIcons: Record<string, any> = {
  music: Music,
  "coffee-tea": Coffee,
  reading: BookOpen,
  sports: Dribbble,
}

const categoryColors: Record<string, string> = {
  music: "#8b5cf6",
  "coffee-tea": "#f59e0b",
  reading: "#10b981",
  sports: "#ef4444",
}

export function HobbiesSection({ hobbies }: HobbiesSectionProps) {
  return (
    <section id="vibes" className="relative py-24 px-4">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <div className="inline-block rounded-lg border border-primary/30 bg-primary/5 px-4 py-2 text-sm font-mono mb-4">
            <span className="text-primary">$ cat ./vibes.json</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 glow-text">Beyond Code</h2>
          <p className="text-muted-foreground font-mono max-w-2xl mx-auto">
            When I&apos;m not hacking away at code, you&apos;ll find me doing these things.
          </p>
        </div>

        {/* Hobbies Grid */}
        {hobbies.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {hobbies.map((hobby) => (
              <HobbyCard key={hobby.id} hobby={hobby} />
            ))}
          </div>
        ) : (
          <div className="glass-card p-12 text-center">
            <p className="text-base text-muted-foreground max-w-2xl mx-auto font-mono">
              {'//'} My hobbies and interests. What I do when I&apos;m not coding.
            </p></div>
        )}
      </div>
    </section>
  )
}

function HobbyCard({ hobby }: { hobby: Hobby }) {
  const Icon = categoryIcons[hobby.category] || Dribbble
  const color = categoryColors[hobby.category] || "#06b6d4"

  return (
    <div
      className="glass-card p-6 group transition-all duration-300 hover:-translate-y-1"
      style={{ borderColor: `${color}30` }}
    >
      <div className="mb-4">
        {hobby.image_url ? (
          <div className="relative aspect-video rounded-lg overflow-hidden bg-primary/5 mb-4">
            <img
              src={hobby.image_url || "/placeholder.svg"}
              alt={hobby.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        ) : (
          <div
            className="flex h-16 w-16 items-center justify-center rounded-lg mb-4"
            style={{ backgroundColor: `${color}20` }}
          >
            <Icon className="h-8 w-8" style={{ color }} />
          </div>
        )}
      </div>

      <h3 className="text-xl font-bold mb-2 font-mono" style={{ color }}>
        {hobby.name}
      </h3>

      {hobby.description && <p className="text-sm text-muted-foreground font-mono line-clamp-3">{hobby.description}</p>}

      <div className="mt-4 text-xs font-mono text-muted-foreground">
        <span className="text-primary">./</span>
        {hobby.category.replace("-", "_")}
      </div>
    </div>
  )
}
