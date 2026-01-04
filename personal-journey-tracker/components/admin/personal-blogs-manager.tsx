"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { createClient } from "@/lib/supabase/client"
import { Plus, Trash2, Eye } from "lucide-react"
import { useRouter } from "next/navigation"
import type { PersonalBlog } from "@/lib/types"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

interface PersonalBlogsManagerProps {
  blogs: PersonalBlog[]
}

export function PersonalBlogsManager({ blogs }: PersonalBlogsManagerProps) {
  const router = useRouter()
  const { toast } = useToast()

  const deleteBlog = async (blogId: string) => {
    if (!confirm("Delete this blog post?")) return

    try {
      const supabase = createClient()
      const { error } = await supabase.from("personal_blogs").delete().eq("id", blogId)
      if (error) throw error

      toast({
        title: "Blog deleted",
        description: "Blog post has been removed successfully.",
      })
      router.refresh()
    } catch (error) {
      console.error("Error deleting blog:", error)
      toast({
        title: "Error",
        description: "Failed to delete blog. Please try again.",
        variant: "destructive",
      })
    }
  }

  const togglePublished = async (blogId: string, currentStatus: boolean) => {
    try {
      const supabase = createClient()
      const { error } = await supabase.from("personal_blogs").update({ published: !currentStatus }).eq("id", blogId)
      if (error) throw error

      toast({
        title: "Blog updated",
        description: `Blog ${!currentStatus ? "published" : "unpublished"} successfully.`,
      })
      router.refresh()
    } catch (error) {
      console.error("Error updating blog:", error)
      toast({
        title: "Error",
        description: "Failed to update blog status. Please try again.",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="glass-card p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold font-mono text-accent">Personal Blogs</h2>
          <p className="text-sm text-muted-foreground font-mono mt-1">
            {blogs.filter((b) => b.published).length} published / {blogs.length} total
          </p>
        </div>
        <AddBlogDialog />
      </div>

      <div className="space-y-3">
        {blogs.map((blog) => (
          <div key={blog.id} className="glass-card p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-mono font-bold">{blog.title}</h3>
                  <span
                    className={`text-xs px-2 py-0.5 rounded ${blog.published ? "bg-accent/20 text-accent" : "bg-muted-foreground/20 text-muted-foreground"}`}
                  >
                    {blog.published ? "Published" : "Draft"}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{blog.excerpt}</p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{new Date(blog.created_at).toLocaleDateString()}</span>
                  <Link
                    href={`/blog/${blog.slug}`}
                    className="text-accent hover:underline inline-flex items-center gap-1"
                  >
                    <Eye className="h-3 w-3" />
                    View
                  </Link>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => togglePublished(blog.id, blog.published)}
                  className="text-xs font-mono"
                >
                  {blog.published ? "Unpublish" : "Publish"}
                </Button>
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
          </div>
        ))}

        {blogs.length === 0 && <p className="text-center text-muted-foreground font-mono py-8">No blogs yet</p>}
      </div>
    </div>
  )
}

function AddBlogDialog() {
  const router = useRouter()
  const { toast } = useToast()
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    published: false,
  })

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const supabase = createClient()
      const { error } = await supabase.from("personal_blogs").insert([
        {
          ...formData,
          slug: generateSlug(formData.title),
        },
      ])

      if (error) throw error

      toast({
        title: "Blog created",
        description: "Your personal blog post has been created successfully.",
      })

      setOpen(false)
      setFormData({ title: "", excerpt: "", content: "", published: false })
      router.refresh()
    } catch (error) {
      console.error("Error adding blog:", error)
      toast({
        title: "Error",
        description: "Failed to create blog post. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-accent hover:bg-accent/90 text-black font-mono">
          <Plus className="h-4 w-4 mr-2" />
          New Blog Post
        </Button>
      </DialogTrigger>
      <DialogContent className="glass-card border-accent/20 max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-mono text-accent">Write Personal Blog</DialogTitle>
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
              placeholder="My Journey in 2026..."
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="excerpt" className="font-mono">
              Excerpt
            </Label>
            <Textarea
              id="excerpt"
              value={formData.excerpt}
              onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
              className="glass-input"
              placeholder="A brief summary..."
              rows={2}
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
              placeholder="Write your story..."
              required
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="published"
              checked={formData.published}
              onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
              className="rounded"
            />
            <Label htmlFor="published" className="font-mono cursor-pointer">
              Publish immediately
            </Label>
          </div>

          <Button type="submit" disabled={loading} className="w-full bg-accent hover:bg-accent/90 text-black font-mono">
            {loading ? "Creating..." : "Create Blog Post"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
