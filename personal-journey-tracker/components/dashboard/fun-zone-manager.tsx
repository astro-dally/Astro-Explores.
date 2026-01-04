"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import type { Hobby } from "@/lib/types"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Plus,
  Loader2,
  Gamepad2,
  Music,
  Camera,
  Dumbbell,
  Coffee,
  Plane,
  BookOpen,
  Palette,
  Utensils,
  Bike,
  Headphones,
  Film,
  Trash2,
} from "lucide-react"
import { cn } from "@/lib/utils"

const iconOptions = [
  { value: "gamepad", label: "Gaming", Icon: Gamepad2 },
  { value: "music", label: "Music", Icon: Music },
  { value: "camera", label: "Photography", Icon: Camera },
  { value: "dumbbell", label: "Fitness", Icon: Dumbbell },
  { value: "coffee", label: "Coffee", Icon: Coffee },
  { value: "plane", label: "Travel", Icon: Plane },
  { value: "book", label: "Reading", Icon: BookOpen },
  { value: "palette", label: "Art", Icon: Palette },
  { value: "utensils", label: "Cooking", Icon: Utensils },
  { value: "bike", label: "Cycling", Icon: Bike },
  { value: "headphones", label: "Podcasts", Icon: Headphones },
  { value: "film", label: "Movies", Icon: Film },
]

const iconMap: Record<string, React.ElementType> = {
  gamepad: Gamepad2,
  music: Music,
  camera: Camera,
  dumbbell: Dumbbell,
  coffee: Coffee,
  plane: Plane,
  book: BookOpen,
  palette: Palette,
  utensils: Utensils,
  bike: Bike,
  headphones: Headphones,
  film: Film,
}

const colorGradients = [
  "from-purple-500 to-pink-500",
  "from-emerald-500 to-teal-500",
  "from-amber-500 to-orange-500",
  "from-red-500 to-rose-500",
  "from-yellow-600 to-amber-600",
  "from-blue-500 to-cyan-500",
  "from-indigo-500 to-violet-500",
  "from-pink-500 to-fuchsia-500",
]

interface FunZoneManagerProps {
  hobbies: Hobby[]
  userId: string
}

export function FunZoneManager({ hobbies, userId }: FunZoneManagerProps) {
  const router = useRouter()
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [form, setForm] = useState({
    name: "",
    icon: "gamepad",
    description: "",
  })

  const handleAdd = async () => {
    if (!form.name.trim()) return

    setIsLoading(true)
    const supabase = createClient()

    const { error } = await supabase.from("hobbies").insert({
      user_id: userId,
      name: form.name,
      icon: form.icon,
      description: form.description || null,
    })

    setIsLoading(false)

    if (!error) {
      setForm({ name: "", icon: "gamepad", description: "" })
      setIsAddOpen(false)
      router.refresh()
    }
  }

  const handleDelete = async (id: string) => {
    setDeletingId(id)
    const supabase = createClient()
    await supabase.from("hobbies").delete().eq("id", id)
    setDeletingId(null)
    router.refresh()
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Fun Zone</h1>
          <p className="text-muted-foreground">Your hobbies and interests outside of tech</p>
        </div>
        <Button onClick={() => setIsAddOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Hobby
        </Button>
      </div>

      {hobbies.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground mb-4">Your fun zone is empty. Add your hobbies and interests!</p>
            <Button variant="outline" onClick={() => setIsAddOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add First Hobby
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {hobbies.map((hobby, index) => {
            const Icon = iconMap[hobby.icon] || Gamepad2
            const gradient = colorGradients[index % colorGradients.length]

            return (
              <Card
                key={hobby.id}
                className="group relative overflow-hidden transition-all hover:shadow-lg hover:border-primary/50"
              >
                <CardContent className="p-6">
                  {/* Delete button */}
                  <button
                    onClick={() => handleDelete(hobby.id)}
                    disabled={deletingId === hobby.id}
                    className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20"
                  >
                    {deletingId === hobby.id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                  </button>

                  {/* Icon */}
                  <div
                    className={cn(
                      "inline-flex items-center justify-center h-12 w-12 rounded-xl mb-4 bg-gradient-to-br transition-transform group-hover:scale-110",
                      gradient,
                    )}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="font-semibold text-foreground mb-1">{hobby.name}</h3>
                  {hobby.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">{hobby.description}</p>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      {/* Add Hobby Dialog */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add Hobby</DialogTitle>
            <DialogDescription>Add a new hobby or interest to your fun zone.</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="hobby-name">Name</Label>
              <Input
                id="hobby-name"
                placeholder="e.g., Gaming, Photography"
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label>Icon</Label>
              <div className="grid grid-cols-4 gap-2">
                {iconOptions.map(({ value, Icon }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, icon: value }))}
                    className={cn(
                      "flex h-12 items-center justify-center rounded-lg border transition-all",
                      form.icon === value ? "border-primary bg-primary/10" : "border-border hover:border-primary/50",
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="hobby-description">Description (Optional)</Label>
              <Textarea
                id="hobby-description"
                placeholder="What do you enjoy about this hobby?"
                value={form.description}
                onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAdd} disabled={!form.name.trim() || isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Add Hobby
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
