"use client"

import type React from "react"

import type { JourneyEntry, LearningTrack } from "@/lib/types"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { useRouter } from "next/navigation"
import { Plus, Trash2, Loader2, BookOpen, Sparkles } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

interface EntriesManagerProps {
  entries: JourneyEntry[]
  tracks: LearningTrack[]
}

const moods = [
  { value: "excited", label: "Excited 🔥" },
  { value: "productive", label: "Productive 💪" },
  { value: "learning", label: "Learning 📚" },
  { value: "struggling", label: "Struggling 😤" },
  { value: "accomplished", label: "Accomplished 🎉" },
]

export function EntriesManager({ entries, tracks }: EntriesManagerProps) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    track_id: "",
    mood: "",
    tags: "",
    is_milestone: false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    const supabase = createClient()

    const { error } = await supabase.from("journey_entries").insert({
      title: formData.title,
      content: formData.content,
      track_id: formData.track_id || null,
      mood: formData.mood || null,
      tags: formData.tags ? formData.tags.split(",").map((t) => t.trim()) : null,
      is_milestone: formData.is_milestone,
    })

    setSaving(false)

    if (!error) {
      setFormData({ title: "", content: "", track_id: "", mood: "", tags: "", is_milestone: false })
      setOpen(false)
      router.refresh()
    }
  }

  const handleDelete = async (id: string) => {
    setDeleting(id)
    const supabase = createClient()
    await supabase.from("journey_entries").delete().eq("id", id)
    setDeleting(null)
    router.refresh()
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Journal Entries</CardTitle>
          <CardDescription>Document your learnings and milestones.</CardDescription>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              New Entry
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create Journal Entry</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="What did you learn today?"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="track">Track</Label>
                  <Select value={formData.track_id} onValueChange={(v) => setFormData({ ...formData, track_id: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select track" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">No track</SelectItem>
                      {tracks.map((track) => (
                        <SelectItem key={track.id} value={track.id}>
                          {track.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mood">Mood</Label>
                  <Select value={formData.mood} onValueChange={(v) => setFormData({ ...formData, mood: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="How are you feeling?" />
                    </SelectTrigger>
                    <SelectContent>
                      {moods.map((mood) => (
                        <SelectItem key={mood.value} value={mood.value}>
                          {mood.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Content</Label>
                <Textarea
                  id="content"
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Write about your experience..."
                  rows={6}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags">Tags (comma separated)</Label>
                <Input
                  id="tags"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  placeholder="react, nextjs, learning"
                />
              </div>

              <div className="flex items-center gap-2">
                <Switch
                  id="milestone"
                  checked={formData.is_milestone}
                  onCheckedChange={(v) => setFormData({ ...formData, is_milestone: v })}
                />
                <Label htmlFor="milestone" className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-amber-500" />
                  Mark as milestone
                </Label>
              </div>

              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={saving}>
                  {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Create Entry
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {entries.length === 0 ? (
          <div className="text-center py-12">
            <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">No entries yet. Start documenting your journey!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {entries.map((entry) => (
              <div key={entry.id} className="flex items-start justify-between p-4 rounded-lg border bg-card">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {entry.is_milestone && <Sparkles className="h-4 w-4 text-amber-500" />}
                    <h4 className="font-medium">{entry.title}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{entry.content}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    {entry.learning_tracks && <Badge variant="secondary">{entry.learning_tracks.name}</Badge>}
                    <span>{formatDistanceToNow(new Date(entry.created_at), { addSuffix: true })}</span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(entry.id)}
                  disabled={deleting === entry.id}
                >
                  {deleting === entry.id ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Trash2 className="h-4 w-4 text-destructive" />
                  )}
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
