"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import type { LearningTrack } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Loader2, Sparkles, Zap, BookOpen, AlertCircle, Trophy, X } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const moods = [
  { value: "excited", label: "Excited", icon: Sparkles, color: "bg-amber-500/10 text-amber-500 border-amber-500/30" },
  {
    value: "productive",
    label: "Productive",
    icon: Zap,
    color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/30",
  },
  { value: "learning", label: "Learning", icon: BookOpen, color: "bg-blue-500/10 text-blue-500 border-blue-500/30" },
  {
    value: "struggling",
    label: "Struggling",
    icon: AlertCircle,
    color: "bg-red-500/10 text-red-500 border-red-500/30",
  },
  {
    value: "accomplished",
    label: "Accomplished",
    icon: Trophy,
    color: "bg-violet-500/10 text-violet-500 border-violet-500/30",
  },
]

interface NewEntryFormProps {
  userId: string
  tracks: LearningTrack[]
}

export function NewEntryForm({ userId, tracks }: NewEntryFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [tagInput, setTagInput] = useState("")
  const [form, setForm] = useState({
    title: "",
    content: "",
    track_id: "",
    mood: "",
    tags: [] as string[],
  })

  const handleAddTag = () => {
    if (tagInput.trim() && !form.tags.includes(tagInput.trim())) {
      setForm((prev) => ({ ...prev, tags: [...prev.tags, tagInput.trim()] }))
      setTagInput("")
    }
  }

  const handleRemoveTag = (tag: string) => {
    setForm((prev) => ({ ...prev, tags: prev.tags.filter((t) => t !== tag) }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim() || !form.content.trim()) return

    setIsLoading(true)
    const supabase = createClient()

    const { error } = await supabase.from("journey_entries").insert({
      user_id: userId,
      title: form.title,
      content: form.content,
      track_id: form.track_id || null,
      mood: form.mood || null,
      tags: form.tags.length > 0 ? form.tags : null,
    })

    setIsLoading(false)

    if (!error) {
      router.push("/dashboard")
      router.refresh()
    }
  }

  return (
    <div>
      <Button asChild variant="ghost" className="mb-6">
        <Link href="/dashboard">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Link>
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>New Journal Entry</CardTitle>
          <CardDescription>Document your learning journey. What did you explore today?</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="What did you learn or work on?"
                value={form.title}
                onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">Content</Label>
              <Textarea
                id="content"
                placeholder="Write about your experience, what you learned, challenges you faced..."
                className="min-h-[200px]"
                value={form.content}
                onChange={(e) => setForm((prev) => ({ ...prev, content: e.target.value }))}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="track">Learning Track (Optional)</Label>
                <Select
                  value={form.track_id}
                  onValueChange={(value) => setForm((prev) => ({ ...prev, track_id: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a track" />
                  </SelectTrigger>
                  <SelectContent>
                    {tracks.map((track) => (
                      <SelectItem key={track.id} value={track.id}>
                        {track.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Mood</Label>
                <div className="flex flex-wrap gap-2">
                  {moods.map((mood) => {
                    const Icon = mood.icon
                    const isSelected = form.mood === mood.value

                    return (
                      <button
                        key={mood.value}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, mood: isSelected ? "" : mood.value }))}
                        className={cn(
                          "flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm transition-all",
                          isSelected ? mood.color : "border-border hover:border-primary/50",
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {mood.label}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tags">Tags</Label>
              <div className="flex gap-2">
                <Input
                  id="tags"
                  placeholder="Add a tag"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      handleAddTag()
                    }
                  }}
                />
                <Button type="button" variant="outline" onClick={handleAddTag}>
                  Add
                </Button>
              </div>
              {form.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {form.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="gap-1">
                      {tag}
                      <button type="button" onClick={() => handleRemoveTag(tag)}>
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="button" variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading || !form.title.trim() || !form.content.trim()}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Publish Entry
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
