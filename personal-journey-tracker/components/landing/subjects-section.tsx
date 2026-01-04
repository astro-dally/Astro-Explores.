import type { Subject } from "@/lib/types"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface SubjectsSectionProps {
  subjects: Subject[]
}

export function SubjectsSection({ subjects }: SubjectsSectionProps) {
  return (
    <section id="journey" className="relative py-24 px-4">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <div className="inline-block rounded-lg border border-primary/30 bg-primary/5 px-4 py-2 text-sm font-mono mb-4">
            <span className="text-primary">$ ls -la ./subjects/</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 glow-text">Learning Tracks</h2>
          <p className="text-muted-foreground font-mono max-w-2xl mx-auto">
            Documenting my journey through tech in 2026. Videos, blogs, resources, and notes.
          </p>
        </div>

        {/* Subjects Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </div>
      </div>
    </section>
  )
}

function SubjectCard({ subject }: { subject: Subject }) {
  return (
    <Link
      href={`/subject/${subject.slug}`}
      className="glass-card p-6 group block transition-all duration-300 hover:-translate-y-1"
      style={{
        borderColor: `${subject.color}30`,
      }}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-lg text-3xl"
          style={{
            backgroundColor: `${subject.color}20`,
            color: subject.color,
          }}
        >
          {subject.icon}
        </div>
        <ArrowRight
          className="h-5 w-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
          style={{ color: subject.color }}
        />
      </div>

      <h3 className="text-2xl font-bold mb-2 font-mono" style={{ color: subject.color }}>
        {subject.name}
      </h3>

      <p className="text-sm text-muted-foreground font-mono line-clamp-2">{subject.description}</p>

      <div className="mt-4 flex items-center gap-2 text-xs font-mono text-muted-foreground">
        <span className="text-primary">$ cd</span>
        <span>./{subject.slug}</span>
      </div>
    </Link>
  )
}
