"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { createClient } from "@/lib/supabase/client"
import { Plus, Trash2, ExternalLink, Pencil } from "lucide-react"
import { useRouter } from "next/navigation"
import type { WatchlistItem } from "@/lib/types"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"

interface WatchlistManagerProps {
  watchlist: WatchlistItem[]
}

export function WatchlistManager({ watchlist }: WatchlistManagerProps) {
  const router = useRouter()
  const { toast } = useToast()

  const deleteItem = async (itemId: string) => {
    if (!confirm("Delete this item?")) return

    try {
      const supabase = createClient()
      const { error } = await supabase.from("watchlist").delete().eq("id", itemId)
      if (error) throw error

      toast({
        title: "Item removed",
        description: "Watchlist item has been deleted successfully.",
      })
      router.refresh()
    } catch (error) {
      console.error("Error deleting item:", error)
      toast({
        title: "Error",
        description: "Failed to delete item. Please try again.",
        variant: "destructive",
      })
    }
  }

  const updateStatus = async (itemId: string, status: string) => {
    try {
      const supabase = createClient()
      const { error } = await supabase.from("watchlist").update({ status }).eq("id", itemId)
      if (error) throw error

      toast({
        title: "Status updated",
        description: "Watchlist item status has been changed.",
      })
      router.refresh()
    } catch (error) {
      console.error("Error updating status:", error)
      toast({
        title: "Error",
        description: "Failed to update status. Please try again.",
        variant: "destructive",
      })
    }
  }

  const itemsByStatus = watchlist.reduce(
    (acc, item) => {
      if (!acc[item.status]) {
        acc[item.status] = []
      }
      acc[item.status].push(item)
      return acc
    },
    {} as Record<string, WatchlistItem[]>,
  )

  return (
    <div className="glass-card p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold font-mono text-accent">Watchlist</h2>
          <p className="text-sm text-muted-foreground font-mono mt-1">{watchlist.length} items</p>
        </div>
        <WatchlistDialog />
      </div>

      {["watching", "completed", "plan_to_watch"].map((status) => {
        const items = itemsByStatus[status] || []
        if (items.length === 0) return null

        return (
          <div key={status} className="mb-6">
            <h3 className="font-mono font-semibold text-accent mb-3 capitalize">
              {status.replace("_", " ")} ({items.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((item) => (
                <div key={item.id} className="glass-card p-4 group">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className="font-mono font-semibold text-sm">{item.title}</h4>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100">
                      <WatchlistDialog item={item} />
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => deleteItem(item.id)}
                        className="hover:bg-red-500/20 hover:text-red-500 h-6 w-6"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>

                  <span
                    className="inline-block text-xs px-2 py-0.5 rounded mb-2"
                    style={{
                      backgroundColor:
                        item.type === "anime" ? "#ff69b420" : item.type === "series" ? "#00d4ff20" : "#9333ea20",
                      color: item.type === "anime" ? "#ff69b4" : item.type === "series" ? "#00d4ff" : "#9333ea",
                    }}
                  >
                    {item.type}
                  </span>

                  {item.notes && <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{item.notes}</p>}

                  <div className="flex items-center gap-2 mt-3">
                    <Select value={item.status} onValueChange={(value) => updateStatus(item.id, value)}>
                      <SelectTrigger className="glass-input h-7 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="watching">Watching</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="plan_to_watch">Plan to Watch</SelectItem>
                      </SelectContent>
                    </Select>

                    {item.watch_url && (
                      <a
                        href={item.watch_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:text-accent/80"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      })}

      {watchlist.length === 0 && (
        <p className="text-center text-muted-foreground font-mono py-8">No watchlist items yet</p>
      )}
    </div>
  )
}

function WatchlistDialog({ item }: { item?: WatchlistItem }) {
  const router = useRouter()
  const { toast } = useToast()
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: item?.title || "",
    type: item?.type || "anime",
    status: item?.status || "plan_to_watch",
    watch_url: item?.watch_url || "",
    poster_url: item?.poster_url || "",
    notes: item?.notes || "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const supabase = createClient()

      if (item) {
        // Update existing item
        const { error } = await supabase.from("watchlist").update(formData).eq("id", item.id)
        if (error) throw error
        toast({
          title: "Item updated",
          description: "Watchlist item has been updated successfully",
        })
      } else {
        // Add new item
        const { error } = await supabase.from("watchlist").insert([formData])
        if (error) throw error
        toast({
          title: "Item added",
          description: "New item has been added to your watchlist",
        })
      }

      setOpen(false)
      if (!item) {
        setFormData({ title: "", type: "anime", status: "plan_to_watch", watch_url: "", poster_url: "", notes: "" })
      }
      router.refresh()
    } catch (error) {
      console.error("Error saving watchlist item:", error)
      toast({
        title: "Error",
        description: "Failed to save item",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {item ? (
          <Button size="icon" variant="ghost" className="hover:bg-accent/20 h-6 w-6">
            <Pencil className="h-3 w-3" />
          </Button>
        ) : (
          <Button className="bg-accent hover:bg-accent/90 text-black font-mono">
            <Plus className="h-4 w-4 mr-2" />
            Add Item
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="glass-card border-accent/20">
        <DialogHeader>
          <DialogTitle className="font-mono text-accent">{item ? "Edit" : "Add to"} Watchlist</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title" className="font-mono">
              Title
            </Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="glass-input"
              placeholder="One Piece, Mr. Robot, etc."
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type" className="font-mono">
                Type
              </Label>
              <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                <SelectTrigger className="glass-input">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="anime">Anime</SelectItem>
                  <SelectItem value="series">Series</SelectItem>
                  <SelectItem value="movie">Movie</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="status" className="font-mono">
                Status
              </Label>
              <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                <SelectTrigger className="glass-input">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="watching">Watching</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="plan_to_watch">Plan to Watch</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="watch_url" className="font-mono">
              Watch Link (Optional)
            </Label>
            <Input
              id="watch_url"
              type="url"
              value={formData.watch_url}
              onChange={(e) => setFormData({ ...formData, watch_url: e.target.value })}
              className="glass-input"
              placeholder="https://..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="poster_url" className="font-mono">
              Poster Image URL (Optional)
            </Label>
            <Input
              id="poster_url"
              type="url"
              value={formData.poster_url}
              onChange={(e) => setFormData({ ...formData, poster_url: e.target.value })}
              className="glass-input"
              placeholder="https://image-url.com/poster.jpg"
            />
            {formData.poster_url && (
              <div className="mt-2 relative h-32 rounded-lg overflow-hidden border border-primary/20">
                <img
                  src={formData.poster_url || "/placeholder.svg"}
                  alt="Preview"
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "/placeholder.svg?height=128&width=128"
                  }}
                />
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="font-mono">
              Notes (Optional)
            </Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="glass-input"
              rows={3}
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full bg-accent hover:bg-accent/90 text-black font-mono">
            {loading ? "Saving..." : item ? "Update Item" : "Add to Watchlist"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
