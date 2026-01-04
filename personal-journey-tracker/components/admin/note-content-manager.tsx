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
import type { Note } from "@/lib/types"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"

interface NoteContentManagerProps {
  subjectId: number
  notes: Note[]
}

export function NoteContentManager({ subjectId, notes }: NoteContentManagerProps) {
  const router = useRouter()
  const { toast } = useToast()

  const deleteNote = async (noteId: number) => {
    if (!confirm("Delete this note?")) return

    try {
      const supabase = createClient()
      const { error } = await supabase.from("notes").delete().eq("id", noteId)
      if (error) throw error
      toast({
        title: "Note deleted",
        description: "Note removed successfully",
      })
      router.refresh()
    } catch (error) {
      console.error("Error deleting note:", error)
      toast({
        title: "Error",
        description: "Failed to delete note",
        variant: "destructive",
      })
    }
  }

  const notesByCategory = notes.reduce(
    (acc, note) => {
      if (!acc[note.category]) {
        acc[note.category] = []
      }
      acc[note.category].push(note)
      return acc
    },
    {} as Record<string, Note[]>,
  )

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <AddNoteDialog subjectId={subjectId} />
      </div>

      {Object.entries(notesByCategory).map(([category, items]) => (
        <div key={category} className="space-y-3">
          <h3 className="font-mono font-semibold text-accent capitalize">{category}</h3>
          {items.map((note) => (
            <div key={note.id} className="glass-card p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h4 className="font-mono font-semibold mb-2">{note.title}</h4>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">{note.content}</p>
                  <p className="text-xs text-muted-foreground mt-2">{new Date(note.created_at).toLocaleDateString()}</p>
                </div>

                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => deleteNote(note.id)}
                  className="hover:bg-red-500/20 hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      ))}

      {notes.length === 0 && <p className="text-center text-muted-foreground font-mono py-8">No notes yet</p>}
    </div>
  )
}

function AddNoteDialog({ subjectId }: { subjectId: number }) {
  const router = useRouter()
  const { toast } = useToast()
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "general",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const supabase = createClient()
      const { error } = await supabase.from("notes").insert([
        {
          ...formData,
          subject_id: subjectId,
        },
      ])

      if (error) throw error

      toast({
        title: "Note added!",
        description: "Your note has been saved successfully",
      })
      setOpen(false)
      setFormData({ title: "", content: "", category: "general" })
      router.refresh()
    } catch (error) {
      console.error("Error adding note:", error)
      toast({
        title: "Error adding note",
        description: error instanceof Error ? error.message : "Failed to add note",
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
          Add Note
        </Button>
      </DialogTrigger>
      <DialogContent className="glass-card border-accent/20 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-mono text-accent">Add Note</DialogTitle>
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
            <Label htmlFor="category" className="font-mono">
              Category
            </Label>
            <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
              <SelectTrigger className="glass-input">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="general">General</SelectItem>
                <SelectItem value="classroom">Classroom</SelectItem>
                <SelectItem value="personal">Personal</SelectItem>
                <SelectItem value="project">Project</SelectItem>
                <SelectItem value="tips">Tips & Tricks</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="content" className="font-mono">
              Content
            </Label>
            <Textarea
              id="content"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="glass-input min-h-[200px]"
              required
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full bg-accent hover:bg-accent/90 text-black font-mono">
            {loading ? "Adding..." : "Add Note"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
