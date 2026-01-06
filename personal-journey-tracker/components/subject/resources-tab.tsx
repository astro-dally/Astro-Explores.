import type { SubjectResource, Subject } from "@/lib/types"
import { ExternalLink, FileText, Book, Code, Video, Wrench } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface ResourcesTabProps {
  resources: SubjectResource[]
  subject: Subject
}

const typeIcons: Record<string, any> = {
  article: FileText,
  documentation: Book,
  tool: Wrench,
  course: Video,
  code: Code,
}

export function ResourcesTab({ resources, subject }: ResourcesTabProps) {
  if (resources.length === 0) {
    return (
      <div className="glass-card p-12 text-center">
        <Book className="h-12 w-12 mx-auto mb-4 text-primary/50" />
        <p className="text-muted-foreground font-mono">$ echo &quot;No resources yet. Add some learning materials!&quot;</p>
      </div>
    )
  }

  return (
    <div className="grid gap-4">
      {resources.map((resource) => (
        <ResourceCard key={resource.id} resource={resource} subject={subject} />
      ))}
    </div>
  )
}

function ResourceCard({ resource, subject }: { resource: SubjectResource; subject: Subject }) {
  const Icon = typeIcons[resource.type || "article"] || FileText

  return (
    <div
      className="glass-card p-6 group transition-all hover:-translate-y-1"
      style={{ borderColor: `${subject.color}30` }}
    >
      <div className="flex items-start gap-4">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-lg flex-shrink-0"
          style={{ backgroundColor: `${subject.color}20` }}
        >
          <Icon className="h-6 w-6" style={{ color: subject.color }} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-lg font-bold font-mono text-foreground group-hover:text-primary transition-colors">
              {resource.title}
            </h3>
            {resource.type && (
              <Badge variant="outline" className="border-primary/30 font-mono text-xs">
                {resource.type}
              </Badge>
            )}
          </div>

          {resource.description && (
            <p className="text-sm text-muted-foreground font-mono mb-4 line-clamp-2">{resource.description}</p>
          )}

          {resource.url && (
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-mono text-primary hover:text-accent transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
              Open Resource
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
