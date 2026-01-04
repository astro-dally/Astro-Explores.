"use client"

import type React from "react"

import { useState } from "react"
import type { LearningTrack } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Plus, Brain, Shield, Server, Layout, Code2, Briefcase } from "lucide-react"
import { CreateTrackDialog } from "./create-track-dialog"
import { cn } from "@/lib/utils"

const iconMap: Record<string, React.ElementType> = {
  brain: Brain,
  shield: Shield,
  server: Server,
  layout: Layout,
  code: Code2,
  briefcase: Briefcase,
}

const defaultTracks = [
  { name: "AI / ML", icon: "brain", color: "violet", description: "Machine learning and AI explorations" },
  { name: "Cyber Security", icon: "shield", color: "emerald", description: "Security and ethical hacking" },
  { name: "DevOps", icon: "server", color: "orange", description: "CI/CD and infrastructure" },
  { name: "Frontend", icon: "layout", color: "blue", description: "Web development and UI/UX" },
  { name: "DSA", icon: "code", color: "pink", description: "Data structures and algorithms" },
  { name: "Internships", icon: "briefcase", color: "indigo", description: "Career and work experience" },
]

interface TracksListProps {
  tracks: LearningTrack[]
  userId: string
}

export function TracksList({ tracks, userId }: TracksListProps) {
  const [isCreateOpen, setIsCreateOpen] = useState(false)

  const colorClasses: Record<string, { bg: string; text: string; border: string }> = {
    violet: { bg: "bg-violet-500/10", text: "text-violet-500", border: "border-violet-500/20" },
    emerald: { bg: "bg-emerald-500/10", text: "text-emerald-500", border: "border-emerald-500/20" },
    orange: { bg: "bg-orange-500/10", text: "text-orange-500", border: "border-orange-500/20" },
    blue: { bg: "bg-blue-500/10", text: "text-blue-500", border: "border-blue-500/20" },
    pink: { bg: "bg-pink-500/10", text: "text-pink-500", border: "border-pink-500/20" },
    indigo: { bg: "bg-indigo-500/10", text: "text-indigo-500", border: "border-indigo-500/20" },
  }

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Learning Tracks</CardTitle>
          <Button size="sm" onClick={() => setIsCreateOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Track
          </Button>
        </CardHeader>
        <CardContent>
          {tracks.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">No tracks yet. Set up your learning tracks to get started.</p>
              <Button variant="outline" onClick={() => setIsCreateOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Create First Track
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {tracks.map((track) => {
                const Icon = iconMap[track.icon] || Brain
                const colors = colorClasses[track.color] || colorClasses.violet

                return (
                  <div
                    key={track.id}
                    className={cn(
                      "rounded-xl border p-4 transition-all hover:shadow-md cursor-pointer",
                      colors.border,
                      colors.bg,
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", colors.bg)}>
                        <Icon className={cn("h-5 w-5", colors.text)} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium truncate">{track.name}</h3>
                        <p className="text-sm text-muted-foreground truncate">{track.description}</p>
                      </div>
                    </div>
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{track.progress}%</span>
                      </div>
                      <Progress value={track.progress} className="h-2" />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <CreateTrackDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        userId={userId}
        defaultTracks={defaultTracks}
      />
    </>
  )
}
