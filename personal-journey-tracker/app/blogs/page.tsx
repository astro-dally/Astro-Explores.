import { createClient } from "@/lib/supabase/server"
import { Navbar } from "@/components/landing/navbar"
import { BookOpen, Calendar, Tag } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

export default async function BlogsPage() {
  const supabase = await createClient()

  const { data: blogs } = await supabase
    .from("personal_blogs")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false })

  return (
    <main className="relative min-h-screen bg-background">
      <div className="fixed inset-0 -z-10 gradient-mesh grid-bg" />
      <div className="scanlines" />

      <Navbar />

      <div className="pt-24 pb-16 px-4">
        <div className="mx-auto max-w-5xl">
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="inline-block rounded-lg border border-primary/30 bg-primary/5 px-4 py-2 text-sm font-mono mb-4">
              <span className="text-primary">$ cat ./personal_blogs/*.md</span>
            </div>
            <h1 className="text-5xl font-bold mb-4 glow-text">Personal Blogs</h1>
            <p className="text-muted-foreground font-mono max-w-2xl mx-auto">
              Thoughts, experiences, and stories from my journey. Beyond the code.
            </p>
          </div>

          {/* Blogs List */}
          {blogs && blogs.length > 0 ? (
            <div className="space-y-6">
              {blogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          ) : (
            <div className="glass-card p-12 text-center">
              <BookOpen className="h-12 w-12 mx-auto mb-4 text-primary/50" />
              <p className="text-muted-foreground font-mono">$ echo &quot;No blogs yet. Start writing!&quot;</p>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}

function BlogCard({ blog }: { blog: any }) {
  return (
    <Link href={`/blog/${blog.id}`} className="glass-card p-8 block group transition-all hover:-translate-y-1">
      <h2 className="text-3xl font-bold mb-3 font-mono text-foreground group-hover:text-primary transition-colors">
        {blog.title}
      </h2>

      {blog.excerpt && <p className="text-muted-foreground font-mono mb-4 leading-relaxed">{blog.excerpt}</p>}

      {/* Tags */}
      {blog.tags && blog.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {blog.tags.map((tag: string) => (
            <Badge key={tag} variant="outline" className="border-primary/30 text-primary font-mono">
              <Tag className="h-3 w-3 mr-1" />
              {tag}
            </Badge>
          ))}
        </div>
      )}

      {/* Date */}
      <div className="flex items-center gap-2 text-sm font-mono text-muted-foreground">
        <Calendar className="h-4 w-4" />
        <time>{new Date(blog.created_at).toLocaleDateString()}</time>
      </div>
    </Link>
  )
}
