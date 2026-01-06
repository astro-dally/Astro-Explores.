"use client"

import type { Note, Subject } from "@/lib/types"
import { StickyNote, Calendar, Filter } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { Button } from "@/components/ui/button"

interface NotesTabProps {
  notes: Note[]
  subject: Subject
}

export function NotesTab({ notes, subject }: NotesTabProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const categories = Array.from(new Set(notes.map((n) => n.category)))
  const filteredNotes = selectedCategory ? notes.filter((n) => n.category === selectedCategory) : notes

  if (notes.length === 0) {
    return (
      <div className="glass-card p-12 text-center">
        <StickyNote className="h-12 w-12 mx-auto mb-4 text-primary/50" />
        <p className="text-muted-foreground font-mono">$ echo &quot;No notes yet. Start taking notes!&quot;</p>
      </div>
    )
  }

  return (
    <div>
      {/* Category Filter */}
      {categories.length > 0 && (
        <div className="glass-card p-4 mb-6 border-accent/20">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="h-4 w-4 text-accent" />
            <span className="text-sm font-mono text-accent">filter --category</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedCategory(null)}
              className={`font-mono text-xs ${!selectedCategory ? "bg-accent/20 text-accent border-accent" : "border-muted"}`}
            >
              all ({notes.length})
            </Button>
            {categories.map((category) => (
              <Button
                key={category}
                variant="outline"
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={`font-mono text-xs ${selectedCategory === category ? "bg-accent/20 text-accent border-accent" : "border-muted"}`}
              >
                {category} ({notes.filter((n) => n.category === category).length})
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Notes Grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        {filteredNotes.map((note) => (
          <NoteCard key={note.id} note={note} subject={subject} />
        ))}
      </div>
    </div>
  )
}

function NoteCard({ note, subject }: { note: Note; subject: Subject }) {
  return (
    <div className="glass-card p-6 transition-all hover:-translate-y-1" style={{ borderColor: `${subject.color}30` }}>
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className="text-lg font-bold font-mono text-foreground">{note.title}</h3>
        <Badge variant="outline" className="border-primary/30 font-mono text-xs">
          {note.category}
        </Badge>
      </div>

      <div className="prose prose-sm dark:prose-invert max-w-none mb-4">
        <p className="text-sm text-muted-foreground font-mono whitespace-pre-wrap line-clamp-4">{note.content}</p>
      </div>

      {/* Tags */}
      {note.tags && note.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {note.tags.map((tag) => (
            <span key={tag} className="text-xs font-mono text-muted-foreground px-2 py-1 rounded bg-muted/50">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Date */}
      <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
        <Calendar className="h-3 w-3" />
        <time>{new Date(note.created_at).toLocaleDateString()}</time>
      </div>
    </div>
  )
}
