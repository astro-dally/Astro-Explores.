"use client"

import type { SubjectVideo, Subject } from "@/lib/types"
import { Play, CheckCircle, ExternalLink, Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface VideosTabProps {
  videos: SubjectVideo[]
  subject: Subject
}

export function VideosTab({ videos, subject }: VideosTabProps) {
  if (videos.length === 0) {
    return (
      <div className="glass-card p-12 text-center">
        <Play className="h-12 w-12 mx-auto mb-4 text-primary/50" />
        <p className="text-muted-foreground font-mono">$ echo &quot;No videos yet. Start adding some!&quot;</p>
      </div>
    )
  }

  return (
    <div className="grid gap-4">
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} subject={subject} />
      ))}
    </div>
  )
}

function VideoCard({ video, subject }: { video: SubjectVideo; subject: Subject }) {
  const getYouTubeVideoId = (url: string) => {
    const regex = /(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/
    const match = url.match(regex)
    return match ? match[1] : null
  }

  const videoId = getYouTubeVideoId(video.youtube_url)
  const thumbnailUrl = video.thumbnail_url || (videoId ? `https://img.youtube.com/vi/${videoId}/mqdefault.jpg` : null)

  return (
    <div className="glass-card p-4 sm:p-6 group transition-all hover:-translate-y-1">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Thumbnail */}
        <div className="relative w-full sm:w-48 aspect-video rounded-lg overflow-hidden bg-primary/5 flex-shrink-0">
          {thumbnailUrl ? (
            <img src={thumbnailUrl || "/placeholder.svg"} alt={video.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Play className="h-12 w-12 text-primary/50" />
            </div>
          )}

          {video.completed && (
            <div className="absolute top-2 right-2 bg-accent/90 backdrop-blur-sm rounded-full p-1.5">
              <CheckCircle className="h-4 w-4 text-accent-foreground" />
            </div>
          )}

          {video.duration && (
            <div className="absolute bottom-2 right-2 bg-background/90 backdrop-blur-sm rounded px-2 py-1 text-xs font-mono">
              {video.duration}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-lg font-bold font-mono text-foreground group-hover:text-primary transition-colors">
              {video.title}
            </h3>
            <Badge variant="outline" className={video.completed ? "border-accent text-accent" : "border-primary/30"}>
              {video.completed ? "✓ Watched" : "Pending"}
            </Badge>
          </div>

          {video.notes && <p className="text-sm text-muted-foreground font-mono mb-4 line-clamp-2">{video.notes}</p>}

          <div className="flex flex-wrap items-center gap-3">
            <Button
              asChild
              size="sm"
              className="border border-primary/50 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground font-mono"
            >
              <a href={video.youtube_url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-3 w-3 mr-2" />
                Watch on YouTube
              </a>
            </Button>

            {video.completed_at && (
              <span className="text-xs text-muted-foreground font-mono flex items-center gap-1">
                <Clock className="h-3 w-3" />
                Completed {new Date(video.completed_at).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
