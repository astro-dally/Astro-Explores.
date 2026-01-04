"use client"

import { useState } from "react"
import type { WatchingItem } from "@/lib/types"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Star, Play, CheckCircle2, Calendar, Trash2 } from "lucide-react"
import { AddWatchingDialog } from "./add-watching-dialog"
import { cn } from "@/lib/utils"

const statusConfig = {
  watching: { label: "Watching", icon: Play, color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" },
  completed: { label: "Completed", icon: CheckCircle2, color: "bg-blue-500/10 text-blue-500 border-blue-500/20" },
  planned: { label: "Planned", icon: Calendar, color: "bg-amber-500/10 text-amber-500 border-amber-500/20" },
  dropped: { label: "Dropped", icon: Trash2, color: "bg-red-500/10 text-red-500 border-red-500/20" },
}

const typeEmoji = {
  anime: "🎌",
  series: "📺",
  movie: "🎬",
}

interface WatchingListProps {
  items: WatchingItem[]
  userId: string
}

export function WatchingList({ items, userId }: WatchingListProps) {
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("all")

  const filteredItems = activeTab === "all" ? items : items.filter((item) => item.status === activeTab)

  const counts = {
    all: items.length,
    watching: items.filter((i) => i.status === "watching").length,
    completed: items.filter((i) => i.status === "completed").length,
    planned: items.filter((i) => i.status === "planned").length,
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">My Watchlist</h1>
          <p className="text-muted-foreground">Track your anime, series, and movies</p>
        </div>
        <Button onClick={() => setIsAddOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add to Watchlist
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-6">
          <TabsTrigger value="all">All ({counts.all})</TabsTrigger>
          <TabsTrigger value="watching">Watching ({counts.watching})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({counts.completed})</TabsTrigger>
          <TabsTrigger value="planned">Planned ({counts.planned})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab}>
          {filteredItems.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground mb-4">
                  {activeTab === "all"
                    ? "Your watchlist is empty. Start adding shows and movies!"
                    : `No ${activeTab} items yet.`}
                </p>
                <Button variant="outline" onClick={() => setIsAddOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add First Item
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredItems.map((item) => (
                <WatchingCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      <AddWatchingDialog open={isAddOpen} onOpenChange={setIsAddOpen} userId={userId} />
    </>
  )
}

function WatchingCard({ item }: { item: WatchingItem }) {
  const status = statusConfig[item.status]
  const StatusIcon = status.icon

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg hover:border-primary/50">
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
        {item.image_url ? (
          <img
            src={item.image_url || "/placeholder.svg"}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-6xl">{typeEmoji[item.type]}</div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Type badge */}
        <div className="absolute top-3 left-3">
          <span className="text-2xl">{typeEmoji[item.type]}</span>
        </div>

        {/* Rating */}
        {item.rating && (
          <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/50 px-2 py-1 backdrop-blur-sm">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="text-sm font-medium text-white">{item.rating}</span>
          </div>
        )}

        {/* Bottom info */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-lg font-semibold text-white mb-2 line-clamp-1">{item.title}</h3>
          <Badge variant="outline" className={cn("border", status.color)}>
            <StatusIcon className="h-3 w-3 mr-1" />
            {status.label}
          </Badge>
        </div>
      </div>

      {item.notes && (
        <CardContent className="p-4 border-t border-border">
          <p className="text-sm text-muted-foreground line-clamp-2">{item.notes}</p>
        </CardContent>
      )}
    </Card>
  )
}
