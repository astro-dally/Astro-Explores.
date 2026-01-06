import type { LearningBlog, Subject } from "@/lib/types"
import { FileText, Calendar } from "lucide-react"
import Link from "next/link"

interface BlogsTabProps {
  blogs: LearningBlog[]
  subject: Subject
}

export function BlogsTab({ blogs, subject }: BlogsTabProps) {
  if (blogs.length === 0) {
    return (
      <div className="glass-card p-12 text-center">
        <FileText className="h-12 w-12 mx-auto mb-4 text-primary/50" />
        <p className="text-muted-foreground font-mono">$ echo &quot;No blogs yet. Document your learnings!&quot;</p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {blogs.map((blog) => (
        <BlogCard key={blog.id} blog={blog} subject={subject} />
      ))}
    </div>
  )
}

function BlogCard({ blog, subject }: { blog: LearningBlog; subject: Subject }) {
  return (
    <Link
      href={`/learning-blog/${blog.id}`}
      className="glass-card p-6 block transition-all hover:-translate-y-1"
      style={{ borderColor: `${subject.color}30` }}
    >
      <h3 className="text-xl font-bold mb-3 font-mono text-foreground hover:text-primary transition-colors">
        {blog.title}
      </h3>

      {/* Tags */}
      {blog.tags && blog.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {blog.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-mono px-2 py-1 rounded border"
              style={{ borderColor: `${subject.color}30`, color: subject.color }}
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Date */}
      <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
        <Calendar className="h-3 w-3" />
        <time>{new Date(blog.created_at).toLocaleDateString()}</time>
      </div>
    </Link>
  )
}
