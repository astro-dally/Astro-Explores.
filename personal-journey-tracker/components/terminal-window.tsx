"use client"

import { useState, useEffect } from "react"
import { Circle } from "lucide-react"

const terminalLines = [
  { prompt: "whoami", output: "tech_explorer" },
  { prompt: "cat focus.txt", output: "AI/ML | CyberSec | DevOps | Frontend | DSA" },
  { prompt: "echo $STATUS", output: "Learning, Building, Exploring..." },
  { prompt: "ls -la goals/", output: "drwxr-xr-x  internships/\ndrwxr-xr-x  projects/\ndrwxr-xr-x  certifications/" },
]

export function TerminalWindow() {
  const [visibleLines, setVisibleLines] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleLines((prev) => (prev < terminalLines.length ? prev + 1 : prev))
    }, 800)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-card/80 backdrop-blur-sm rounded-lg border border-border overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
          <Circle className="h-3 w-3 fill-destructive text-destructive" />
          <Circle className="h-3 w-3 fill-accent text-accent" />
          <Circle className="h-3 w-3 fill-primary text-primary" />
          <span className="ml-2 font-mono text-xs text-muted-foreground">journey@2025:~</span>
        </div>
        <div className="p-4 font-mono text-sm space-y-2 text-left">
          {terminalLines.slice(0, visibleLines).map((line, idx) => (
            <div key={idx}>
              <div className="flex items-center gap-2">
                <span className="text-primary">❯</span>
                <span className="text-foreground">{line.prompt}</span>
              </div>
              <div className="text-muted-foreground ml-4 whitespace-pre-line">{line.output}</div>
            </div>
          ))}
          {visibleLines < terminalLines.length && (
            <div className="flex items-center gap-2">
              <span className="text-primary">❯</span>
              <span className="w-2 h-4 bg-primary animate-pulse" />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
