"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Home, RefreshCw } from "lucide-react"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("[v0] Error caught:", error)
  }, [error])

  return (
    <main className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="fixed inset-0 -z-10 gradient-mesh grid-bg" />
      <div className="scanlines" />

      <div className="text-center px-4">
        <div className="glass-card p-8 sm:p-12 max-w-2xl mx-auto">
          <AlertTriangle className="h-16 w-16 mx-auto mb-6 text-destructive" />

          <h1 className="text-4xl font-bold font-mono mb-4 glow-text">Error</h1>

          <div className="mb-6 font-mono text-muted-foreground">
            <p className="text-lg mb-2">$ Something went wrong</p>
            <p className="text-sm text-destructive/80">{error.message}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={reset} className="bg-primary hover:bg-primary/80 font-mono">
              <RefreshCw className="mr-2 h-4 w-4" />
              Try Again
            </Button>
            <Button asChild variant="outline" className="border-primary/30 font-mono bg-transparent">
              <a href="/">
                <Home className="mr-2 h-4 w-4" />
                Go Home
              </a>
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
