"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { createClient } from "@/lib/supabase/client"
import { Plus, Trash2, ExternalLink, CheckCircle, Pencil } from "lucide-react"
import { useRouter } from "next/navigation"
import type { SubjectVideo } from "@/lib/types"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"

interface VideoContentManagerProps {
  subjectId: number
  videos: SubjectVideo[]
}

export function VideoContentManager({ subjectId, videos }: VideoContentManagerProps) {
  const router = useRouter()
  const { toast } = useToast()

  const toggleCompleted = async (videoId: number, completed: boolean) => {
    try {
      const supabase = createClient()
      const { error } = await supabase.from("subject_videos").update({ completed: !completed }).eq("id", videoId)

      if (error) throw error
      toast({
        title: "Video updated",
        description: completed ? "Marked as incomplete" : "Marked as complete!",
      })
      router.refresh()
    } catch (error) {
      console.error("Error toggling video:", error)
      toast({
        title: "Error",
        description: "Failed to update video",
        variant: "destructive",
      })
    }
  }

  const deleteVideo = async (videoId: number) => {
    if (!confirm("Delete this video?")) return

    try {
      const supabase = createClient()
      const { error } = await supabase.from("subject_videos").delete().eq("id", videoId)
      if (error) throw error
      toast({
        title: "Video deleted",
        description: "Video removed successfully",
      })
      router.refresh()
    } catch (error) {
      console.error("Error deleting video:", error)
      toast({
        title: "Error",
        description: "Failed to delete video",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-muted-foreground font-mono">
          {videos.filter((v) => v.completed).length} / {videos.length} completed
        </p>
        <VideoDialog subjectId={subjectId} />
      </div>

      <div className="space-y-3">
        {videos.map((video) => (
          <div key={video.id} className="glass-card p-4 flex items-start gap-4 group">
            <button onClick={() => toggleCompleted(video.id, video.completed)} className="mt-1">
              <CheckCircle
                className={`h-5 w-5 ${video.completed ? "text-accent fill-accent" : "text-muted-foreground"}`}
              />
            </button>

            <div className="flex-1">
              <h4 className="font-mono font-semibold mb-1">{video.title}</h4>
              {video.notes && <p className="text-sm text-muted-foreground mb-2">{video.notes}</p>}
              <a
                href={video.youtube_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-accent hover:underline inline-flex items-center gap-1"
              >
                Watch Video <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="flex gap-1 opacity-0 group-hover:opacity-100">
              <VideoDialog subjectId={subjectId} video={video} />
              <Button
                size="icon"
                variant="ghost"
                onClick={() => deleteVideo(video.id)}
                className="hover:bg-red-500/20 hover:text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}

        {videos.length === 0 && <p className="text-center text-muted-foreground font-mono py-8">No videos yet</p>}
      </div>
    </div>
  )
}

function VideoDialog({ subjectId, video }: { subjectId: number; video?: SubjectVideo }) {
  const router = useRouter()
  const { toast } = useToast()
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: video?.title || "",
    youtube_url: video?.youtube_url || "",
    notes: video?.notes || "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const supabase = createClient()

      if (video) {
        // Update existing video
        const { error } = await supabase.from("subject_videos").update(formData).eq("id", video.id)
        if (error) throw error
        toast({
          title: "Video updated",
          description: "Video has been updated successfully",
        })
      } else {
        // Add new video
        const { error } = await supabase.from("subject_videos").insert([
          {
            ...formData,
            subject_id: subjectId,
            completed: false,
          },
        ])
        if (error) throw error
        toast({
          title: "Video added",
          description: "Video saved successfully to your subject",
        })
      }

      setOpen(false)
      if (!video) {
        setFormData({ title: "", youtube_url: "", notes: "" })
      }
      router.refresh()
    } catch (error) {
      console.error("Error saving video:", error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to save video",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {video ? (
          <Button size="icon" variant="ghost" className="hover:bg-accent/20">
            <Pencil className="h-4 w-4" />
          </Button>
        ) : (
          <Button size="sm" className="bg-accent hover:bg-accent/90 text-black font-mono">
            <Plus className="h-4 w-4 mr-2" />
            Add Video
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="glass-card border-accent/20">
        <DialogHeader>
          <DialogTitle className="font-mono text-accent">{video ? "Edit" : "Add"} Video</DialogTitle>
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
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="youtube_url" className="font-mono">
              YouTube URL
            </Label>
            <Input
              id="youtube_url"
              type="url"
              value={formData.youtube_url}
              onChange={(e) => setFormData({ ...formData, youtube_url: e.target.value })}
              className="glass-input"
              placeholder="https://youtube.com/watch?v=..."
              required
            />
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
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full bg-accent hover:bg-accent/90 text-black font-mono">
            {loading ? "Saving..." : video ? "Update Video" : "Add Video"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
