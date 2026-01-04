"use client"

import type React from "react"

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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Brain, Shield, Server, Layout, Code2, Briefcase, Check, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

const iconMap: Record<string, React.ElementType> = {
  brain: Brain,
  shield: Shield,
  server: Server,
  layout: Layout,
  code: Code2,
  briefcase: Briefcase,
}

interface CreateTrackDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  userId: string
  defaultTracks: Array<{
    name: string
    icon: string
    color: string
    description: string
  }>
}

export function CreateTrackDialog({ open, onOpenChange, userId, defaultTracks }: CreateTrackDialogProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [selectedDefaults, setSelectedDefaults] = useState<string[]>([])
  const [customTrack, setCustomTrack] = useState({
    name: "",
    description: "",
    icon: "brain",
    color: "violet",
  })

  const toggleDefault = (name: string) => {
    setSelectedDefaults((prev) => (prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]))
  }

  const handleCreateDefaults = async () => {
    if (selectedDefaults.length === 0) return

    setIsLoading(true)
    const supabase = createClient()

    const tracksToCreate = defaultTracks
      .filter((t) => selectedDefaults.includes(t.name))
      .map((t) => ({
        user_id: userId,
        name: t.name,
        icon: t.icon,
        color: t.color,
        description: t.description,
        progress: 0,
      }))

    const { error } = await supabase.from("learning_tracks").insert(tracksToCreate)

    setIsLoading(false)

    if (!error) {
      setSelectedDefaults([])
      onOpenChange(false)
      router.refresh()
    }
  }

  const handleCreateCustom = async () => {
    if (!customTrack.name.trim()) return

    setIsLoading(true)
    const supabase = createClient()

    const { error } = await supabase.from("learning_tracks").insert({
      user_id: userId,
      name: customTrack.name,
      icon: customTrack.icon,
      color: customTrack.color,
      description: customTrack.description,
      progress: 0,
    })

    setIsLoading(false)

    if (!error) {
      setCustomTrack({ name: "", description: "", icon: "brain", color: "violet" })
      onOpenChange(false)
      router.refresh()
    }
  }

  const colorOptions = [
    { value: "violet", label: "Violet" },
    { value: "emerald", label: "Emerald" },
    { value: "orange", label: "Orange" },
    { value: "blue", label: "Blue" },
    { value: "pink", label: "Pink" },
    { value: "indigo", label: "Indigo" },
  ]

  const iconOptions = [
    { value: "brain", label: "Brain", Icon: Brain },
    { value: "shield", label: "Shield", Icon: Shield },
    { value: "server", label: "Server", Icon: Server },
    { value: "layout", label: "Layout", Icon: Layout },
    { value: "code", label: "Code", Icon: Code2 },
    { value: "briefcase", label: "Briefcase", Icon: Briefcase },
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add Learning Track</DialogTitle>
          <DialogDescription>Choose from preset tracks or create your own custom track.</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="presets" className="mt-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="presets">Presets</TabsTrigger>
            <TabsTrigger value="custom">Custom</TabsTrigger>
          </TabsList>

          <TabsContent value="presets" className="mt-4">
            <div className="grid grid-cols-2 gap-3">
              {defaultTracks.map((track) => {
                const Icon = iconMap[track.icon]
                const isSelected = selectedDefaults.includes(track.name)

                return (
                  <button
                    key={track.name}
                    type="button"
                    onClick={() => toggleDefault(track.name)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border p-3 text-left transition-all",
                      isSelected ? "border-primary bg-primary/5" : "border-border hover:border-primary/50",
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-lg",
                        `bg-${track.color}-500/10`,
                      )}
                    >
                      <Icon className={cn("h-5 w-5", `text-${track.color}-500`)} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{track.name}</p>
                    </div>
                    {isSelected && <Check className="h-4 w-4 text-primary" />}
                  </button>
                )
              })}
            </div>

            <DialogFooter className="mt-6">
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateDefaults} disabled={selectedDefaults.length === 0 || isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Add {selectedDefaults.length} Track{selectedDefaults.length !== 1 ? "s" : ""}
              </Button>
            </DialogFooter>
          </TabsContent>

          <TabsContent value="custom" className="mt-4 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Track Name</Label>
              <Input
                id="name"
                placeholder="e.g., Cloud Computing"
                value={customTrack.name}
                onChange={(e) => setCustomTrack((prev) => ({ ...prev, name: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="What will you learn in this track?"
                value={customTrack.description}
                onChange={(e) => setCustomTrack((prev) => ({ ...prev, description: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Icon</Label>
                <div className="grid grid-cols-3 gap-2">
                  {iconOptions.map(({ value, Icon }) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setCustomTrack((prev) => ({ ...prev, icon: value }))}
                      className={cn(
                        "flex h-10 items-center justify-center rounded-lg border transition-all",
                        customTrack.icon === value
                          ? "border-primary bg-primary/10"
                          : "border-border hover:border-primary/50",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Color</Label>
                <div className="grid grid-cols-3 gap-2">
                  {colorOptions.map(({ value }) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setCustomTrack((prev) => ({ ...prev, color: value }))}
                      className={cn(
                        "h-10 rounded-lg border transition-all",
                        `bg-${value}-500/20`,
                        customTrack.color === value ? "border-primary ring-2 ring-primary/20" : "border-transparent",
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>

            <DialogFooter className="mt-6">
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateCustom} disabled={!customTrack.name.trim() || isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Create Track
              </Button>
            </DialogFooter>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
