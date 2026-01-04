import type { LearningBlog } from "@/lib/types"
import Link from "next/link"
import { Calendar, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface BlogsSectionProps {
  blogs: LearningBlog[]
}

export function BlogsSection({ blogs }: BlogsSectionProps) {
  return (
    <section id="journal" className="relative py-24 px-4">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <div className="inline-block rounded-lg border border-primary/30 bg-primary/5 px-4 py-2 text-sm font-mono mb-4">
            <span className="text-primary">$ cat ./logs/*.md</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 glow-text">Learning Logs</h2>
          <p className="text-muted-foreground font-mono max-w-2xl mx-auto">
            Documenting what I learn, explore, and build. One entry at a time.
          </p>
        </div>

        {/* Blogs Grid */}
        {blogs.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-12">
            {blogs.slice(0, 6).map((blog: any) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        ) : (
          <div className="glass-card p-12 text-center">
            <p className="text-muted-foreground font-mono">No logs yet. Start documenting your journey!</p>
          </div>
        )}

        {/* View All Button */}
        {blogs.length > 6 && (
          <div className="text-center">
            <Button
              asChild
              variant="outline"
              className="border-primary/30 text-primary hover:bg-primary/10 font-mono bg-transparent"
            >
              <Link href="/blogs">
                View All Logs
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}

function BlogCard({ blog }: { blog: any }) {
  const subjectColor = blog.subjects?.color || "#06b6d4"

  return (
    <Link
      href={`/learning-blog/${blog.id}`}
      className="glass-card p-6 group block transition-all duration-300 hover:-translate-y-1"
    >
      {/* Subject Tag */}
      {blog.subjects && (
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl">{blog.subjects.icon}</span>
          <span
            className="text-xs font-mono px-2 py-1 rounded border"
            style={{ borderColor: `${subjectColor}50`, color: subjectColor }}
          >
            {blog.subjects.name}
          </span>
        </div>
      )}

      <h3 className="text-xl font-bold mb-3 font-mono text-foreground group-hover:text-primary transition-colors">
        {blog.title}
      </h3>

      {/* Tags */}
      {blog.tags && blog.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {blog.tags.slice(0, 3).map((tag: string) => (
            <span key={tag} className="text-xs font-mono text-muted-foreground px-2 py-1 rounded bg-muted/50">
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
