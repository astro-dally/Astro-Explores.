"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { ArrowLeft, Loader2, Star } from "lucide-react"

interface AddWatchingFormProps {
  userId: string
}

export function AddWatchingForm({ userId }: AddWatchingFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [form, setForm] = useState({
    title: "",
    type: "anime" as "anime" | "series" | "movie",
    status: "watching" as "watching" | "completed" | "planned" | "dropped",
    rating: 0,
    image_url: "",
    notes: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim()) return

    setIsLoading(true)
    const supabase = createClient()

    const { error } = await supabase.from("watching_items").insert({
      user_id: userId,
      title: form.title,
      type: form.type,
      status: form.status,
      rating: form.rating > 0 ? form.rating : null,
      image_url: form.image_url || null,
      notes: form.notes || null,
    })

    setIsLoading(false)

    if (!error) {
      router.push("/dashboard/watching")
      router.refresh()
    }
  }

  return (
    <div>
      <Button asChild variant="ghost" className="mb-6">
        <Link href="/dashboard/watching">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Watchlist
        </Link>
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Add to Watchlist</CardTitle>
          <CardDescription>Add a new anime, series, or movie to track.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="e.g., One Piece, Mr. Robot, Oppenheimer"
                value={form.title}
                onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Type</Label>
                <Select
                  value={form.type}
                  onValueChange={(value: "anime" | "series" | "movie") => setForm((prev) => ({ ...prev, type: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="anime">🎌 Anime</SelectItem>
                    <SelectItem value="series">📺 Series</SelectItem>
                    <SelectItem value="movie">🎬 Movie</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Status</Label>
                <Select
                  value={form.status}
                  onValueChange={(value: "watching" | "completed" | "planned" | "dropped") =>
                    setForm((prev) => ({ ...prev, status: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="watching">Watching</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="planned">Planned</SelectItem>
                    <SelectItem value="dropped">Dropped</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Rating: {form.rating > 0 ? `${form.rating}/10` : "Not rated"}</Label>
              <div className="flex items-center gap-3">
                <Star className="h-4 w-4 text-amber-500" />
                <Slider
                  value={[form.rating]}
                  onValueChange={([value]) => setForm((prev) => ({ ...prev, rating: value }))}
                  max={10}
                  step={1}
                  className="flex-1"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="image">Image URL (Optional)</Label>
              <Input
                id="image"
                placeholder="https://..."
                value={form.image_url}
                onChange={(e) => setForm((prev) => ({ ...prev, image_url: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea
                id="notes"
                placeholder="Your thoughts about this show..."
                className="min-h-[100px]"
                value={form.notes}
                onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="button" variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
              <Button type="submit" disabled={!form.title.trim() || isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Add to Watchlist
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
