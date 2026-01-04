"use client"

import type React from "react"

import type { LearningTrack } from "@/lib/types"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import { Loader2, Save, Brain, Shield, Server, Layout, Code2, Briefcase } from "lucide-react"
import { cn } from "@/lib/utils"

interface TracksManagerProps {
  tracks: LearningTrack[]
}

const iconMap: Record<string, React.ElementType> = {
  brain: Brain,
  shield: Shield,
  server: Server,
  layout: Layout,
  code: Code2,
  briefcase: Briefcase,
}

const colorMap: Record<string, string> = {
  violet: "from-violet-500 to-purple-600",
  emerald: "from-emerald-500 to-teal-600",
  orange: "from-orange-500 to-amber-600",
  blue: "from-blue-500 to-cyan-600",
  pink: "from-pink-500 to-rose-600",
  indigo: "from-indigo-500 to-blue-600",
}

export function TracksManager({ tracks }: TracksManagerProps) {
  const router = useRouter()
  const [saving, setSaving] = useState<string | null>(null)
  const [progressValues, setProgressValues] = useState<Record<string, number>>(
    tracks.reduce((acc, t) => ({ ...acc, [t.id]: t.progress }), {}),
  )

  const handleProgressChange = (id: string, value: number[]) => {
    setProgressValues({ ...progressValues, [id]: value[0] })
  }

  const handleSave = async (track: LearningTrack) => {
    setSaving(track.id)
    const supabase = createClient()

    await supabase
      .from("learning_tracks")
      .update({ progress: progressValues[track.id], updated_at: new Date().toISOString() })
      .eq("id", track.id)

    setSaving(null)
    router.refresh()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Learning Tracks</CardTitle>
        <CardDescription>Update your progress on each learning track.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6">
          {tracks.map((track) => {
            const Icon = iconMap[track.icon] || Brain
            const gradient = colorMap[track.color] || colorMap.violet

            return (
              <div key={track.id} className="flex items-start gap-4 p-4 rounded-xl border bg-card">
                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br shrink-0",
                    gradient,
                  )}
                >
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold">{track.name}</h4>
                    <span className="text-sm font-medium">{progressValues[track.id]}%</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{track.description}</p>
                  <div className="flex items-center gap-4">
                    <Slider
                      value={[progressValues[track.id]]}
                      onValueChange={(v) => handleProgressChange(track.id, v)}
                      max={100}
                      step={5}
                      className="flex-1"
                    />
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleSave(track)}
                      disabled={saving === track.id || progressValues[track.id] === track.progress}
                    >
                      {saving === track.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Save className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
