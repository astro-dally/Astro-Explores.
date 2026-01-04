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
import type { DailyLog, Subject } from "@/lib/types"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"

interface DailyLogsManagerProps {
  logs: DailyLog[]
  subjects: Subject[]
}

export function DailyLogsManager({ logs, subjects }: DailyLogsManagerProps) {
  const router = useRouter()
  const { toast } = useToast()

  const deleteLog = async (logId: string) => {
    if (!confirm("Delete this log?")) return

    try {
      const supabase = createClient()
      const { error } = await supabase.from("daily_logs").delete().eq("id", logId)
      if (error) throw error

      toast({
        title: "Log deleted",
        description: "Daily log has been removed successfully.",
      })
      router.refresh()
    } catch (error) {
      console.error("Error deleting log:", error)
      toast({
        title: "Error",
        description: "Failed to delete log. Please try again.",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="glass-card p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold font-mono text-accent">Daily Logs</h2>
          <p className="text-sm text-muted-foreground font-mono mt-1">{logs.length} entries</p>
        </div>
        <AddLogDialog subjects={subjects} />
      </div>

      <div className="space-y-3">
        {logs.map((log) => (
          <div key={log.id} className="glass-card p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-mono text-accent">{new Date(log.log_date).toLocaleDateString()}</span>
                  {log.title && <span className="text-sm font-mono font-semibold">{log.title}</span>}
                </div>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{log.description}</p>
              </div>

              <Button
                size="icon"
                variant="ghost"
                onClick={() => deleteLog(log.id)}
                className="hover:bg-red-500/20 hover:text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}

        {logs.length === 0 && <p className="text-center text-muted-foreground font-mono py-8">No logs yet</p>}
      </div>
    </div>
  )
}

function AddLogDialog({ subjects }: { subjects: Subject[] }) {
  const router = useRouter()
  const { toast } = useToast()
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    log_date: new Date().toISOString().split("T")[0],
    title: "",
    description: "", // Changed from content to description
    subject_slugs: [] as string[],
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const supabase = createClient()
      const { error } = await supabase.from("daily_logs").insert([
        {
          log_date: formData.log_date,
          title: formData.title || null,
          description: formData.description,
          subjects: formData.subject_slugs.length > 0 ? formData.subject_slugs : null,
        },
      ])

      if (error) throw error

      toast({
        title: "Log added",
        description: "Daily log has been saved successfully.",
      })

      setOpen(false)
      setFormData({
        log_date: new Date().toISOString().split("T")[0],
        title: "",
        description: "",
        subject_slugs: [],
      })
      router.refresh()
    } catch (error) {
      console.error("Error adding log:", error)
      toast({
        title: "Error",
        description: "Failed to add log. Please try again.",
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
          Add Log
        </Button>
      </DialogTrigger>
      <DialogContent className="glass-card border-accent/20 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-mono text-accent">Add Daily Log</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="log_date" className="font-mono">
              Date
            </Label>
            <Input
              id="log_date"
              type="date"
              value={formData.log_date}
              onChange={(e) => setFormData({ ...formData, log_date: e.target.value })}
              className="glass-input"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="title" className="font-mono">
              Title (Optional)
            </Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="glass-input"
              placeholder="Daily log title..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="font-mono">
              What did you do today?
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="glass-input min-h-[200px]"
              placeholder="Document your day..."
              required
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full bg-accent hover:bg-accent/90 text-black font-mono">
            {loading ? "Adding..." : "Add Log"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
