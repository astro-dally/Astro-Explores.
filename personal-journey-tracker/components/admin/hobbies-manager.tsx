"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { createClient } from "@/lib/supabase/client"
import { Plus, Trash2, Music, Coffee, Dumbbell, BookOpen, Pencil } from "lucide-react"
import { useRouter } from "next/navigation"
import type { Hobby } from "@/lib/types"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"

const categories = [
  { value: "music", label: "Music", icon: Music, color: "#f59e0b" },
  { value: "coffee-tea", label: "Coffee & Tea", icon: Coffee, color: "#8b5cf6" },
  { value: "reading", label: "Reading", icon: BookOpen, color: "#10b981" },
  { value: "sports", label: "Sports", icon: Dumbbell, color: "#3b82f6" },
]

interface HobbiesManagerProps {
  hobbies: Hobby[]
}

export function HobbiesManager({ hobbies }: HobbiesManagerProps) {
  const router = useRouter()
  const { toast } = useToast()

  const deleteHobby = async (hobbyId: string) => {
    if (!confirm("Delete this hobby?")) return

    try {
      const supabase = createClient()
      const { error } = await supabase.from("hobbies").delete().eq("id", hobbyId)
      if (error) throw error
      toast({
        title: "Hobby deleted",
        description: "Hobby removed successfully",
      })
      router.refresh()
    } catch (error) {
      console.error("Error deleting hobby:", error)
      toast({
        title: "Error",
        description: "Failed to delete hobby",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="glass-card p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold font-mono text-accent">Hobbies & Interests</h2>
          <p className="text-sm text-muted-foreground font-mono mt-1">{hobbies.length} hobbies</p>
        </div>
        <HobbyDialog />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {hobbies.map((hobby) => {
          const categoryConfig = categories.find((c) => c.value === hobby.category) || categories[0]
          const IconComponent = categoryConfig.icon
          return (
            <div
              key={hobby.id}
              className="glass-card p-6 group relative overflow-hidden"
              style={{
                borderTop: `2px solid ${categoryConfig.color}`,
              }}
            >
              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100">
                <HobbyDialog hobby={hobby} />
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => deleteHobby(hobby.id)}
                  className="hover:bg-red-500/20 hover:text-red-500 h-8 w-8"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>

              {hobby.image_url ? (
                <img
                  src={hobby.image_url || "/placeholder.svg"}
                  alt={hobby.name}
                  className="h-20 w-20 object-cover rounded mb-3"
                />
              ) : (
                <IconComponent className="h-10 w-10 mb-3" style={{ color: categoryConfig.color }} />
              )}
              <h4 className="font-mono font-bold mb-1">{hobby.name}</h4>
              {hobby.description && <p className="text-sm text-muted-foreground">{hobby.description}</p>}
            </div>
          )
        })}

        {hobbies.length === 0 && (
          <div className="col-span-full text-center text-muted-foreground font-mono py-8">No hobbies yet</div>
        )}
      </div>
    </div>
  )
}

function HobbyDialog({ hobby }: { hobby?: Hobby }) {
  const router = useRouter()
  const { toast } = useToast()
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: hobby?.name || "",
    category: hobby?.category || "music",
    description: hobby?.description || "",
    image_url: hobby?.image_url || "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const supabase = createClient()

      if (hobby) {
        const { error } = await supabase.from("hobbies").update(formData).eq("id", hobby.id)
        if (error) throw error
        toast({
          title: "Hobby updated",
          description: "Your hobby has been updated successfully",
        })
      } else {
        const { error } = await supabase.from("hobbies").insert([formData])
        if (error) throw error
        toast({
          title: "Hobby added",
          description: "New hobby has been added successfully",
        })
      }

      setOpen(false)
      if (!hobby) {
        setFormData({ name: "", category: "music", description: "", image_url: "" })
      }
      router.refresh()
    } catch (error) {
      console.error("Error saving hobby:", error)
      toast({
        title: "Error",
        description: "Failed to save hobby",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {hobby ? (
          <Button size="icon" variant="ghost" className="hover:bg-accent/20 h-8 w-8">
            <Pencil className="h-4 w-4" />
          </Button>
        ) : (
          <Button className="bg-accent hover:bg-accent/90 text-black font-mono">
            <Plus className="h-4 w-4 mr-2" />
            Add Hobby
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="glass-card border-accent/20 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-mono text-accent">{hobby ? "Edit" : "Add"} Hobby</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="font-mono">
              Name
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="glass-input"
              placeholder="e.g., Playing Basketball"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="image_url" className="font-mono text-accent">
              Image URL (Recommended)
            </Label>
            <Input
              id="image_url"
              type="url"
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
              className="glass-input"
              placeholder="https://example.com/image.jpg"
            />
            {formData.image_url && (
              <div className="mt-2 relative aspect-video rounded-lg overflow-hidden border border-primary/20 bg-primary/5">
                <img
                  src={formData.image_url || "/placeholder.svg"}
                  alt="Preview"
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "/placeholder.svg?height=200&width=400"
                  }}
                />
              </div>
            )}
            <p className="text-xs text-muted-foreground">
              Add an image to showcase your hobby. If not provided, an icon will be used instead.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="category" className="font-mono">
              Category
            </Label>
            <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
              <SelectTrigger className="glass-input">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    <span className="flex items-center gap-2">
                      <cat.icon className="h-4 w-4" />
                      {cat.label}
                    </span>
                  </SelectItem>
                ))}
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
              rows={3}
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full bg-accent hover:bg-accent/90 text-black font-mono">
            {loading ? "Saving..." : hobby ? "Update Hobby" : "Add Hobby"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
