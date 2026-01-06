import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Terminal, Home } from "lucide-react"

export default function NotFound() {
  return (
    <main className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="fixed inset-0 -z-10 gradient-mesh grid-bg" />
      <div className="scanlines" />

      <div className="text-center px-4">
        <div className="glass-card p-8 sm:p-12 max-w-2xl mx-auto">
          <Terminal className="h-16 w-16 mx-auto mb-6 text-primary glow-icon" />

          <h1 className="text-6xl font-bold font-mono mb-4 glow-text">404</h1>

          <div className="mb-6 font-mono text-muted-foreground">
            <p className="text-xl mb-2">$ Error: Resource not found</p>
            <p className="text-sm">The page you&apos;re looking for doesn&apos;t exist in the database.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="bg-primary hover:bg-primary/80 font-mono">
              <Link href="/">
                <Home className="mr-2 h-4 w-4" />
                Return Home
              </Link>
            </Button>
            <Button asChild variant="outline" className="border-primary/30 font-mono bg-transparent">
              <Link href="/admin">
                <Terminal className="mr-2 h-4 w-4" />
                Admin Panel
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
