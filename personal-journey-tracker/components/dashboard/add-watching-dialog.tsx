"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Loader2, Star } from "lucide-react"

interface AddWatchingDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  userId: string
}

export function AddWatchingDialog({ open, onOpenChange, userId }: AddWatchingDialogProps) {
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

  const handleSubmit = async () => {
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
      setForm({
        title: "",
        type: "anime",
        status: "watching",
        rating: 0,
        image_url: "",
        notes: "",
      })
      onOpenChange(false)
      router.refresh()
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add to Watchlist</DialogTitle>
          <DialogDescription>Add a new anime, series, or movie to track.</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              placeholder="e.g., One Piece, Mr. Robot"
              value={form.title}
              onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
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
              value={form.notes}
              onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={!form.title.trim() || isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Add to Watchlist
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
