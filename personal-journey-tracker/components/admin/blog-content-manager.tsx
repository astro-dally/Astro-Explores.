"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { createClient } from "@/lib/supabase/client"
import { Plus, Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"
import type { LearningBlog } from "@/lib/types"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"

interface BlogContentManagerProps {
  subjectId: number
  blogs: LearningBlog[]
}

export function BlogContentManager({ subjectId, blogs }: BlogContentManagerProps) {
  const router = useRouter()
  const { toast } = useToast()

  const deleteBlog = async (blogId: number) => {
    if (!confirm("Delete this blog?")) return

    try {
      const supabase = createClient()
      const { error } = await supabase.from("learning_blogs").delete().eq("id", blogId)
      if (error) throw error
      toast({
        title: "Blog deleted",
        description: "Learning blog removed successfully",
      })
      router.refresh()
    } catch (error) {
      console.error("Error deleting blog:", error)
      toast({
        title: "Error",
        description: "Failed to delete blog",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <AddBlogDialog subjectId={subjectId} />
      </div>

      <div className="space-y-3">
        {blogs.map((blog) => (
          <div key={blog.id} className="glass-card p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h4 className="font-mono font-semibold mb-1">{blog.title}</h4>
                <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{blog.content}</p>
                <p className="text-xs text-muted-foreground">{new Date(blog.created_at).toLocaleDateString()}</p>
              </div>

              <Button
                size="icon"
                variant="ghost"
                onClick={() => deleteBlog(blog.id)}
                className="hover:bg-red-500/20 hover:text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}

        {blogs.length === 0 && <p className="text-center text-muted-foreground font-mono py-8">No blogs yet</p>}
      </div>
    </div>
  )
}

function AddBlogDialog({ subjectId }: { subjectId: number }) {
  const router = useRouter()
  const { toast } = useToast()
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    content: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const supabase = createClient()
      const slug = formData.title
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^\w-]/g, "")

      const { error } = await supabase.from("learning_blogs").insert([
        {
          ...formData,
          slug,
          subject_id: subjectId,
        },
      ])

      if (error) throw error

      toast({
        title: "Blog published!",
        description: "Your learning blog has been saved successfully",
      })
      setOpen(false)
      setFormData({ title: "", content: "" })
      router.refresh()
    } catch (error) {
      console.error("Error adding blog:", error)
      toast({
        title: "Error publishing blog",
        description: error instanceof Error ? error.message : "Failed to publish blog",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="bg-accent hover:bg-accent/90 text-black font-mono">
          <Plus className="h-4 w-4 mr-2" />
          Add Blog
        </Button>
      </DialogTrigger>
      <DialogContent className="glass-card border-accent/20 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-mono text-accent">Write Learning Blog</DialogTitle>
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
            <Label htmlFor="content" className="font-mono">
              Content
            </Label>
            <Textarea
              id="content"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="glass-input min-h-[300px]"
              placeholder="What did you learn today?"
              required
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full bg-accent hover:bg-accent/90 text-black font-mono">
            {loading ? "Publishing..." : "Publish Blog"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
