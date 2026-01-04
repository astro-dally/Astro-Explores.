"use client"

import { useState } from "react"
import { Gamepad2, Music, Camera, Dumbbell, Coffee, Sparkles, Heart, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

const hobbies = [
  {
    id: "gaming",
    icon: Gamepad2,
    title: "Gaming",
    description: "Valorant, CS2, and story-driven games",
    color: "text-chart-1",
    bgColor: "bg-chart-1/10",
    details: ["Valorant - Gold 3", "CS2 - Casual enjoyer", "Story games addict"],
  },
  {
    id: "music",
    icon: Music,
    title: "Music",
    description: "Lo-fi, anime OSTs, and coding beats",
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
    details: ["Lo-fi hip hop 24/7", "Anime soundtracks", "Electronic/Synthwave"],
  },
  {
    id: "photography",
    icon: Camera,
    title: "Photography",
    description: "Street, night, and urban photography",
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
    details: ["Night photography", "Street captures", "Cyberpunk aesthetics"],
  },
  {
    id: "fitness",
    icon: Dumbbell,
    title: "Fitness",
    description: "Gym sessions and staying active",
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
    details: ["Morning workouts", "Cardio + weights", "Health tracking"],
  },
  {
    id: "coffee",
    icon: Coffee,
    title: "Coffee",
    description: "The fuel that powers the code",
    color: "text-accent",
    bgColor: "bg-accent/10",
    details: ["Black coffee lover", "Espresso shots", "Late night brews"],
  },
]

const funFacts = [
  { icon: Zap, text: "I've written 10,000+ lines of code at 3 AM" },
  { icon: Heart, text: "One Piece made me believe in dreams" },
  { icon: Sparkles, text: "Mr. Robot inspired my cybersec journey" },
  { icon: Coffee, text: "Average: 4 cups of coffee per day" },
]

export function FunZoneSection() {
  const [activeHobby, setActiveHobby] = useState<string | null>(null)

  return (
    <section id="fun" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-secondary/50 font-mono text-xs text-muted-foreground mb-4">
            <Sparkles className="h-3 w-3 text-accent" />
            HOBBY_ZONE
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-foreground">
            Beyond <span className="text-accent glow-text">The Code</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The human side of the developer. What keeps me balanced and inspired.
          </p>
        </div>

        {/* Hobbies Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-16">
          {hobbies.map((hobby) => (
            <div
              key={hobby.id}
              className={cn(
                "relative p-6 rounded-xl border transition-all duration-300 cursor-pointer group",
                activeHobby === hobby.id
                  ? `${hobby.bgColor} border-transparent`
                  : "bg-card/50 border-border hover:bg-card",
              )}
              onMouseEnter={() => setActiveHobby(hobby.id)}
              onMouseLeave={() => setActiveHobby(null)}
            >
              <div
                className={cn(
                  "p-3 rounded-xl w-fit mb-4 transition-colors",
                  activeHobby === hobby.id ? hobby.bgColor : "bg-secondary",
                )}
              >
                <hobby.icon
                  className={cn(
                    "h-6 w-6 transition-colors",
                    activeHobby === hobby.id ? hobby.color : "text-muted-foreground",
                  )}
                />
              </div>
              <h3 className="font-bold text-foreground mb-1">{hobby.title}</h3>
              <p className="text-sm text-muted-foreground">{hobby.description}</p>

              {activeHobby === hobby.id && (
                <div className="absolute inset-x-0 -bottom-2 translate-y-full pt-4 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                  <div className={cn("p-4 rounded-xl border", hobby.bgColor, "border-border bg-card")}>
                    <ul className="space-y-1">
                      {hobby.details.map((detail, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                          <span className={cn("w-1 h-1 rounded-full", hobby.color.replace("text-", "bg-"))} />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Fun Facts */}
        <div className="bg-card/50 rounded-2xl border border-border p-8">
          <h4 className="font-mono text-sm text-muted-foreground mb-6 text-center">FUN_FACTS.json</h4>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {funFacts.map((fact, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50 border border-border group hover:border-primary/30 transition-colors"
              >
                <fact.icon className="h-5 w-5 text-primary flex-shrink-0 group-hover:animate-pulse" />
                <span className="text-sm text-foreground">{fact.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Visualization */}
        <div className="mt-16 grid sm:grid-cols-3 gap-6">
          <div className="bg-card/50 rounded-xl border border-border p-6 text-center group hover:border-primary/30 transition-colors">
            <div className="text-5xl font-mono font-bold text-primary mb-2 group-hover:glow-text transition-all">
              365
            </div>
            <div className="text-sm text-muted-foreground">Days to Level Up</div>
          </div>
          <div className="bg-card/50 rounded-xl border border-border p-6 text-center group hover:border-accent/30 transition-colors">
            <div className="text-5xl font-mono font-bold text-accent mb-2 group-hover:glow-text transition-all">6</div>
            <div className="text-sm text-muted-foreground">Tech Domains</div>
          </div>
          <div className="bg-card/50 rounded-xl border border-border p-6 text-center group hover:border-chart-2/30 transition-colors">
            <div className="text-5xl font-mono font-bold text-chart-2 mb-2 group-hover:glow-text transition-all">∞</div>
            <div className="text-sm text-muted-foreground">Curiosity Level</div>
          </div>
        </div>
      </div>
    </section>
  )
}
