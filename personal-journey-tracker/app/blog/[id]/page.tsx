import { createClient } from "@/lib/supabase/server"
import { Navbar } from "@/components/landing/navbar"
import { Calendar, Tag, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const { data: blog, error } = await supabase
    .from("personal_blogs")
    .select("*")
    .eq("id", id)
    .eq("published", true)
    .maybeSingle()

  if (error || !blog) {
    notFound()
  }

  return (
    <main className="relative min-h-screen bg-background">
      <div className="fixed inset-0 -z-10 gradient-mesh grid-bg" />
      <div className="scanlines" />

      <Navbar />

      <div className="pt-24 pb-16 px-4">
        <div className="mx-auto max-w-4xl">
          {/* Back Button */}
          <Button
            asChild
            variant="ghost"
            className="mb-8 font-mono text-primary hover:text-primary/80 hover:bg-primary/5"
          >
            <Link href="/blogs">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blogs
            </Link>
          </Button>

          {/* Blog Header */}
          <article className="glass-card p-8 sm:p-12">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6 font-mono glow-text">{blog.title}</h1>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-4 mb-8 pb-8 border-b border-primary/20">
              <div className="flex items-center gap-2 text-sm font-mono text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <time>{new Date(blog.created_at).toLocaleDateString()}</time>
              </div>

              {blog.tags && blog.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {blog.tags.map((tag: string) => (
                    <Badge key={tag} variant="outline" className="border-primary/30 text-primary font-mono">
                      <Tag className="h-3 w-3 mr-1" />
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            {/* Blog Content */}
            <div className="prose prose-invert prose-cyan max-w-none">
              <div className="text-foreground/90 font-mono leading-relaxed whitespace-pre-wrap">{blog.content}</div>
            </div>
          </article>
        </div>
      </div>
    </main>
  )
}
