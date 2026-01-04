"use client"

import { useState } from "react"
import { Play, Star, Clock, Tv, Film, ChevronLeft, ChevronRight, Pause } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const watchList = [
  {
    id: 1,
    title: "One Piece",
    type: "anime",
    status: "watching",
    episode: "1089",
    totalEpisodes: "1100+",
    rating: 9.5,
    image: "/one-piece-anime-poster-with-luffy.jpg",
    description: "Following the Straw Hat crew on their journey to find the One Piece",
    genre: ["Adventure", "Action", "Comedy"],
  },
  {
    id: 2,
    title: "Mr. Robot",
    type: "series",
    status: "watching",
    episode: "S2E05",
    totalEpisodes: "45",
    rating: 9.0,
    image: "/mr-robot-series-poster-with-elliot-hacker-aestheti.jpg",
    description: "A cybersecurity engineer and hacker with social anxiety - hits different",
    genre: ["Thriller", "Drama", "Tech"],
  },
  {
    id: 3,
    title: "Attack on Titan",
    type: "anime",
    status: "completed",
    episode: "94",
    totalEpisodes: "94",
    rating: 9.8,
    image: "/attack-on-titan-anime-poster-with-eren.jpg",
    description: "The masterpiece that changed anime forever",
    genre: ["Action", "Dark Fantasy", "Drama"],
  },
  {
    id: 4,
    title: "Oppenheimer",
    type: "movie",
    status: "completed",
    rating: 9.2,
    image: "/oppenheimer-movie-poster-christopher-nolan.jpg",
    description: "Nolan's epic about the father of the atomic bomb",
    genre: ["Biography", "Drama", "History"],
  },
]

export function WatchingSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeItem = watchList[activeIndex]

  const nextItem = () => setActiveIndex((prev) => (prev + 1) % watchList.length)
  const prevItem = () => setActiveIndex((prev) => (prev - 1 + watchList.length) % watchList.length)

  return (
    <section id="watching" className="relative py-24 px-4 bg-secondary/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-secondary/50 font-mono text-xs text-muted-foreground mb-4">
            <Play className="h-3 w-3 fill-accent text-accent" />
            NOW_WATCHING
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-foreground">
            The <span className="text-accent glow-text">Watch</span> List
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Because even hackers need downtime. Anime, series, and movies that fuel the creative fire.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Featured Card */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
            <div className="relative bg-card rounded-2xl border border-border overflow-hidden">
              <div className="aspect-[3/4] sm:aspect-video relative">
                <img
                  src={activeItem.image || "/placeholder.svg"}
                  alt={activeItem.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span
                    className={cn(
                      "px-2 py-1 rounded-md font-mono text-xs font-medium",
                      activeItem.type === "anime"
                        ? "bg-primary/20 text-primary"
                        : activeItem.type === "series"
                          ? "bg-accent/20 text-accent"
                          : "bg-chart-3/20 text-chart-3",
                    )}
                  >
                    {activeItem.type === "anime" ? (
                      <Tv className="h-3 w-3 inline mr-1" />
                    ) : (
                      <Film className="h-3 w-3 inline mr-1" />
                    )}
                    {activeItem.type.toUpperCase()}
                  </span>
                  {activeItem.status === "watching" && (
                    <span className="px-2 py-1 rounded-md bg-accent/20 text-accent font-mono text-xs flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                      LIVE
                    </span>
                  )}
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-3xl font-bold text-foreground mb-2">{activeItem.title}</h3>
                  <p className="text-muted-foreground text-sm mb-3">{activeItem.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {activeItem.genre.map((g) => (
                      <span key={g} className="px-2 py-0.5 rounded-full bg-secondary text-xs text-muted-foreground">
                        {g}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-4 flex items-center justify-between border-t border-border">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-accent">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="font-mono font-bold">{activeItem.rating}</span>
                  </div>
                  {activeItem.episode && (
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span className="font-mono text-sm">
                        EP {activeItem.episode}
                        {activeItem.totalEpisodes && ` / ${activeItem.totalEpisodes}`}
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" onClick={prevItem} className="h-8 w-8 bg-transparent">
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <span className="font-mono text-xs text-muted-foreground">
                    {activeIndex + 1}/{watchList.length}
                  </span>
                  <Button variant="outline" size="icon" onClick={nextItem} className="h-8 w-8 bg-transparent">
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Watch List */}
          <div className="space-y-4">
            <h4 className="font-mono text-sm text-muted-foreground mb-4">QUEUE.list</h4>
            {watchList.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "w-full flex items-center gap-4 p-3 rounded-lg border transition-all text-left group",
                  idx === activeIndex
                    ? "bg-primary/10 border-primary/30"
                    : "bg-card/50 border-border hover:bg-card hover:border-muted-foreground",
                )}
              >
                <div className="relative w-16 h-20 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={item.image || "/placeholder.svg"} alt={item.title} className="w-full h-full object-cover" />
                  {item.status === "watching" && (
                    <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
                      {idx === activeIndex ? (
                        <Pause className="h-5 w-5 text-primary fill-primary" />
                      ) : (
                        <Play className="h-5 w-5 text-primary fill-primary" />
                      )}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-foreground truncate">{item.title}</div>
                  <div className="text-xs text-muted-foreground capitalize">{item.type}</div>
                  {item.episode && <div className="font-mono text-xs text-primary mt-1">EP {item.episode}</div>}
                </div>
                <div className="flex items-center gap-1 text-accent">
                  <Star className="h-3 w-3 fill-current" />
                  <span className="font-mono text-sm">{item.rating}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
