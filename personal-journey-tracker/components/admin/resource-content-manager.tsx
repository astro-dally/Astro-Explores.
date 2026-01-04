"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { createClient } from "@/lib/supabase/client"
import { Plus, Trash2, ExternalLink } from "lucide-react"
import { useRouter } from "next/navigation"
import type { SubjectResource } from "@/lib/types"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"

interface ResourceContentManagerProps {
  subjectId: number
  resources: SubjectResource[]
}

export function ResourceContentManager({ subjectId, resources }: ResourceContentManagerProps) {
  const router = useRouter()
  const { toast } = useToast()

  const deleteResource = async (resourceId: number) => {
    if (!confirm("Delete this resource?")) return

    try {
      const supabase = createClient()
      const { error } = await supabase.from("subject_resources").delete().eq("id", resourceId)
      if (error) throw error
      toast({
        title: "Resource deleted",
        description: "Resource removed successfully",
      })
      router.refresh()
    } catch (error) {
      console.error("Error deleting resource:", error)
      toast({
        title: "Error",
        description: "Failed to delete resource",
        variant: "destructive",
      })
    }
  }

  const resourcesByType = resources.reduce(
    (acc, resource) => {
      if (!acc[resource.type]) {
        acc[resource.type] = []
      }
      acc[resource.type].push(resource)
      return acc
    },
    {} as Record<string, SubjectResource[]>,
  )

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <AddResourceDialog subjectId={subjectId} />
      </div>

      {Object.entries(resourcesByType).map(([type, items]) => (
        <div key={type} className="space-y-3">
          <h3 className="font-mono font-semibold text-accent capitalize">{type}</h3>
          {items.map((resource) => (
            <div key={resource.id} className="glass-card p-4 flex items-start gap-4">
              <div className="flex-1">
                <h4 className="font-mono font-semibold mb-1">{resource.title}</h4>
                {resource.description && <p className="text-sm text-muted-foreground mb-2">{resource.description}</p>}
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-accent hover:underline inline-flex items-center gap-1"
                >
                  Open Resource <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <Button
                size="icon"
                variant="ghost"
                onClick={() => deleteResource(resource.id)}
                className="hover:bg-red-500/20 hover:text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      ))}

      {resources.length === 0 && <p className="text-center text-muted-foreground font-mono py-8">No resources yet</p>}
    </div>
  )
}

function AddResourceDialog({ subjectId }: { subjectId: number }) {
  const router = useRouter()
  const { toast } = useToast()
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    url: "",
    description: "",
    type: "documentation",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const supabase = createClient()
      const { error } = await supabase.from("subject_resources").insert([
        {
          ...formData,
          subject_id: subjectId,
        },
      ])

      if (error) throw error

      toast({
        title: "Resource added!",
        description: "Resource saved successfully",
      })
      setOpen(false)
      setFormData({ title: "", url: "", description: "", type: "documentation" })
      router.refresh()
    } catch (error) {
      console.error("Error adding resource:", error)
      toast({
        title: "Error adding resource",
        description: error instanceof Error ? error.message : "Failed to add resource",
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
          Add Resource
        </Button>
      </DialogTrigger>
      <DialogContent className="glass-card border-accent/20">
        <DialogHeader>
          <DialogTitle className="font-mono text-accent">Add Resource</DialogTitle>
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
            <Label htmlFor="url" className="font-mono">
              URL
            </Label>
            <Input
              id="url"
              type="url"
              value={formData.url}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              className="glass-input"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="type" className="font-mono">
              Type
            </Label>
            <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
              <SelectTrigger className="glass-input">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="documentation">Documentation</SelectItem>
                <SelectItem value="article">Article</SelectItem>
                <SelectItem value="tutorial">Tutorial</SelectItem>
                <SelectItem value="book">Book</SelectItem>
                <SelectItem value="course">Course</SelectItem>
                <SelectItem value="tool">Tool</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="font-mono">
              Description (Optional)
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="glass-input"
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full bg-accent hover:bg-accent/90 text-black font-mono">
            {loading ? "Adding..." : "Add Resource"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
