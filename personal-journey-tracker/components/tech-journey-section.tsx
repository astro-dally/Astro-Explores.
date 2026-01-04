"use client"

import { useState } from "react"
import { Brain, Shield, Container, Code, Binary, Briefcase, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { JourneyCard } from "@/components/journey-card"

const journeyTracks = [
  {
    id: "ai-ml",
    title: "AI / ML",
    icon: Brain,
    color: "text-chart-1",
    bgColor: "bg-chart-1/10",
    borderColor: "border-chart-1/30",
    description: "Neural networks, deep learning, LLMs, and intelligent systems",
    progress: 35,
    entries: [
      { date: "Jan 2", title: "Started Andrew Ng's ML Course", status: "completed" },
      { date: "Jan 5", title: "Built first neural network from scratch", status: "completed" },
      { date: "Jan 10", title: "Exploring transformers architecture", status: "in-progress" },
    ],
  },
  {
    id: "cybersec",
    title: "Cyber Security",
    icon: Shield,
    color: "text-chart-5",
    bgColor: "bg-chart-5/10",
    borderColor: "border-chart-5/30",
    description: "Ethical hacking, penetration testing, and security research",
    progress: 20,
    entries: [
      { date: "Jan 3", title: "Set up home lab with Kali Linux", status: "completed" },
      { date: "Jan 8", title: "Started TryHackMe learning path", status: "in-progress" },
    ],
  },
  {
    id: "devops",
    title: "DevOps",
    icon: Container,
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
    borderColor: "border-chart-4/30",
    description: "CI/CD, Kubernetes, Docker, and cloud infrastructure",
    progress: 45,
    entries: [
      { date: "Jan 1", title: "Dockerized personal projects", status: "completed" },
      { date: "Jan 4", title: "Learning Kubernetes basics", status: "completed" },
      { date: "Jan 7", title: "Setting up GitHub Actions", status: "in-progress" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: Code,
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
    borderColor: "border-chart-2/30",
    description: "React, Next.js, animations, and modern web experiences",
    progress: 60,
    entries: [
      { date: "Jan 1", title: "Built this portfolio!", status: "completed" },
      { date: "Jan 3", title: "Exploring Framer Motion", status: "completed" },
      { date: "Jan 6", title: "Learning Three.js for 3D web", status: "in-progress" },
    ],
  },
  {
    id: "dsa",
    title: "DSA",
    icon: Binary,
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
    borderColor: "border-chart-3/30",
    description: "Data structures, algorithms, and problem solving",
    progress: 25,
    entries: [
      { date: "Jan 2", title: "Started LeetCode daily challenge", status: "in-progress" },
      { date: "Jan 5", title: "Mastered binary search patterns", status: "completed" },
    ],
  },
  {
    id: "internships",
    title: "Internships",
    icon: Briefcase,
    color: "text-accent",
    bgColor: "bg-accent/10",
    borderColor: "border-accent/30",
    description: "Professional experience and industry exposure",
    progress: 10,
    entries: [
      { date: "Jan 1", title: "Updated resume and portfolio", status: "completed" },
      { date: "Jan 4", title: "Applied to 5 companies", status: "in-progress" },
    ],
  },
]

export function TechJourneySection() {
  const [activeTrack, setActiveTrack] = useState(journeyTracks[0].id)
  const selectedTrack = journeyTracks.find((t) => t.id === activeTrack)!

  return (
    <section id="journey" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-secondary/50 font-mono text-xs text-muted-foreground mb-4">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            TECH_STACK_2025
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-foreground">
            Learning <span className="text-primary glow-text">Tracks</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Six domains. One year. Infinite possibilities. Track my progress across the tech landscape.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Track Selector */}
          <div className="space-y-3">
            {journeyTracks.map((track) => (
              <button
                key={track.id}
                onClick={() => setActiveTrack(track.id)}
                className={cn(
                  "w-full flex items-center gap-4 p-4 rounded-lg border transition-all duration-300 text-left group",
                  activeTrack === track.id
                    ? `${track.bgColor} ${track.borderColor} ${track.color}`
                    : "bg-card/50 border-border hover:border-muted-foreground",
                )}
              >
                <div
                  className={cn(
                    "p-2 rounded-lg transition-colors",
                    activeTrack === track.id ? track.bgColor : "bg-secondary",
                  )}
                >
                  <track.icon
                    className={cn("h-5 w-5", activeTrack === track.id ? track.color : "text-muted-foreground")}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-foreground">{track.title}</div>
                  <div className="text-xs text-muted-foreground truncate">{track.description}</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-12 h-1.5 bg-secondary rounded-full overflow-hidden">
                    <div
                      className={cn("h-full rounded-full transition-all", track.color.replace("text-", "bg-"))}
                      style={{ width: `${track.progress}%` }}
                    />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">{track.progress}%</span>
                </div>
                <ChevronRight
                  className={cn(
                    "h-4 w-4 transition-transform",
                    activeTrack === track.id ? "rotate-90" : "text-muted-foreground",
                  )}
                />
              </button>
            ))}
          </div>

          {/* Active Track Detail */}
          <div className="lg:col-span-2">
            <JourneyCard track={selectedTrack} />
          </div>
        </div>
      </div>
    </section>
  )
}
