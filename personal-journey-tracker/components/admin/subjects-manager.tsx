"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createClient } from "@/lib/supabase/client"
import { Plus, Trash2, Video, BookOpen, LinkIcon, FileText } from "lucide-react"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ui/use-toast"
import type { Subject, SubjectVideo, LearningBlog, SubjectResource, Note } from "@/lib/types"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { VideoContentManager } from "./video-content-manager"
import { BlogContentManager } from "./blog-content-manager"
import { ResourceContentManager } from "./resource-content-manager"
import { NoteContentManager } from "./note-content-manager"

interface SubjectsManagerProps {
  subjects: Subject[]
  videos: SubjectVideo[]
  blogs: LearningBlog[]
  resources: SubjectResource[]
  notes: Note[]
}

export function SubjectsManager({ subjects, videos, blogs, resources, notes }: SubjectsManagerProps) {
  const router = useRouter()
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null)

  return (
    <div className="space-y-6">
      {/* Subjects List */}
      <div className="glass-card p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold font-mono text-accent">Manage Subjects</h2>
          <CreateSubjectDialog />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((subject) => (
            <div
              key={subject.id}
              className="glass-card p-4 border-l-4 cursor-pointer hover:scale-105 transition-transform"
              style={{ borderLeftColor: subject.color }}
              onClick={() => setSelectedSubject(subject)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-mono font-bold mb-1">{subject.name}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{subject.description}</p>
                </div>
                <DeleteSubjectButton subjectId={subject.id} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subject Content Management */}
      {selectedSubject && (
        <div className="glass-card p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold font-mono mb-2" style={{ color: selectedSubject.color }}>
              {selectedSubject.name}
            </h2>
            <p className="text-muted-foreground font-mono">{selectedSubject.description}</p>
          </div>

          <Tabs defaultValue="videos" className="w-full">
            <TabsList className="glass-card border-accent/20 p-1 font-mono">
              <TabsTrigger value="videos" className="data-[state=active]:bg-accent/20">
                <Video className="h-4 w-4 mr-2" />
                Videos
              </TabsTrigger>
              <TabsTrigger value="blogs" className="data-[state=active]:bg-accent/20">
                <BookOpen className="h-4 w-4 mr-2" />
                Blogs
              </TabsTrigger>
              <TabsTrigger value="resources" className="data-[state=active]:bg-accent/20">
                <LinkIcon className="h-4 w-4 mr-2" />
                Resources
              </TabsTrigger>
              <TabsTrigger value="notes" className="data-[state=active]:bg-accent/20">
                <FileText className="h-4 w-4 mr-2" />
                Notes
              </TabsTrigger>
            </TabsList>

            <TabsContent value="videos" className="mt-6">
              <VideoContentManager
                subjectId={selectedSubject.id}
                videos={videos.filter((v) => v.subject_id === selectedSubject.id)}
              />
            </TabsContent>

            <TabsContent value="blogs" className="mt-6">
              <BlogContentManager
                subjectId={selectedSubject.id}
                blogs={blogs.filter((b) => b.subject_id === selectedSubject.id)}
              />
            </TabsContent>

            <TabsContent value="resources" className="mt-6">
              <ResourceContentManager
                subjectId={selectedSubject.id}
                resources={resources.filter((r) => r.subject_id === selectedSubject.id)}
              />
            </TabsContent>

            <TabsContent value="notes" className="mt-6">
              <NoteContentManager
                subjectId={selectedSubject.id}
                notes={notes.filter((n) => n.subject_id === selectedSubject.id)}
              />
            </TabsContent>
          </Tabs>
        </div>
      )}
    </div>
  )
}

function CreateSubjectDialog() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    color: "#00ffff",
    icon: "code",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const supabase = createClient()

      const { error } = await supabase.from("subjects").insert([formData])

      if (error) throw error

      setOpen(false)
      setFormData({ name: "", description: "", color: "#00ffff", icon: "code" })
      router.refresh()
    } catch (error) {
      console.error("Error creating subject:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-accent hover:bg-accent/90 text-black font-mono">
          <Plus className="h-4 w-4 mr-2" />
          Add Subject
        </Button>
      </DialogTrigger>
      <DialogContent className="glass-card border-accent/20">
        <DialogHeader>
          <DialogTitle className="font-mono text-accent">Create New Subject</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="font-mono">
              Subject Name
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="glass-input"
              placeholder="e.g., Cybersecurity"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="font-mono">
              Description
            </Label>
            <Input
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="glass-input"
              placeholder="Brief description..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="color" className="font-mono">
                Color
              </Label>
              <Input
                id="color"
                type="color"
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                className="glass-input h-10"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="icon" className="font-mono">
                Icon
              </Label>
              <Input
                id="icon"
                value={formData.icon}
                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                className="glass-input"
                placeholder="icon name"
              />
            </div>
          </div>

          <Button type="submit" disabled={loading} className="w-full bg-accent hover:bg-accent/90 text-black font-mono">
            {loading ? "Creating..." : "Create Subject"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function DeleteSubjectButton({ subjectId }: { subjectId: string }) {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!confirm("Are you sure? This will delete all related content.")) return

    setLoading(true)
    try {
      const supabase = createClient()
      const { error } = await supabase.from("subjects").delete().eq("id", subjectId)
      if (error) throw error

      toast({
        title: "Subject deleted",
        description: "Subject and all related content have been removed.",
      })
      router.refresh()
    } catch (error) {
      console.error("Error deleting subject:", error)
      toast({
        title: "Error",
        description: "Failed to delete subject. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button
      size="icon"
      variant="ghost"
      onClick={handleDelete}
      disabled={loading}
      className="hover:bg-red-500/20 hover:text-red-500"
    >
      <Trash2 className="h-4 w-4" />
    </Button>
  )
}
