import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FileQuestion, ArrowLeft } from "lucide-react"
import { Navbar } from "@/components/landing/navbar"

export default function LearningBlogNotFound() {
  return (
    <main className="relative min-h-screen bg-background">
      <div className="fixed inset-0 -z-10 gradient-mesh grid-bg" />
      <div className="scanlines" />

      <Navbar />

      <div className="pt-24 pb-16 px-4 flex items-center justify-center min-h-[80vh]">
        <div className="text-center">
          <div className="glass-card p-8 sm:p-12 max-w-lg mx-auto">
            <FileQuestion className="h-16 w-16 mx-auto mb-6 text-primary glow-icon" />

            <h1 className="text-3xl font-bold font-mono mb-4 glow-text">Learning Blog Not Found</h1>

            <p className="mb-6 font-mono text-muted-foreground">
              This learning blog post doesn't exist or hasn't been published yet.
            </p>

            <Button asChild className="bg-primary hover:bg-primary/80 font-mono">
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
