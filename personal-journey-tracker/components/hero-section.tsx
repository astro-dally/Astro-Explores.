"use client"

import { useEffect, useState } from "react"
import { ChevronDown, Sparkles } from "lucide-react"
import { GlitchText } from "@/components/glitch-text"
import { TerminalWindow } from "@/components/terminal-window"

export function HeroSection() {
  const [currentTime, setCurrentTime] = useState("")
  const [statusText, setStatusText] = useState("")
  const fullStatus = "EXPLORING_THE_DIGITAL_FRONTIER"

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString("en-US", { hour12: false }))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    let i = 0
    const typeTimer = setInterval(() => {
      if (i <= fullStatus.length) {
        setStatusText(fullStatus.slice(0, i))
        i++
      } else {
        clearInterval(typeTimer)
      }
    }, 100)
    return () => clearInterval(typeTimer)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="absolute top-24 left-4 sm:left-8 font-mono text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          <span>SYS_TIME: {currentTime}</span>
        </div>
        <div className="mt-1 text-primary/60">LOC: INDIA</div>
      </div>

      <div className="text-center max-w-4xl mx-auto">
        <div className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 font-mono text-sm text-primary">
            <Sparkles className="h-4 w-4 animate-pulse" />
            <span>2025 JOURNEY INITIALIZED</span>
          </span>
        </div>

        <GlitchText text="TECH EXPLORER" className="text-5xl sm:text-7xl lg:text-8xl font-bold mb-4 text-foreground" />

        <h2 className="text-xl sm:text-2xl lg:text-3xl font-mono text-primary mb-8 glow-text">
          {statusText}
          <span className="animate-pulse">_</span>
        </h2>

        <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
          Documenting my journey through the digital landscape — from neural networks to network security, from
          container orchestration to pixel perfection.
        </p>

        <TerminalWindow />

        <a
          href="#journey"
          className="inline-flex items-center gap-2 mt-12 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="font-mono text-sm">SCROLL_TO_EXPLORE</span>
          <ChevronDown className="h-4 w-4 animate-bounce group-hover:text-primary" />
        </a>
      </div>

      <div className="absolute bottom-8 left-4 sm:left-8 font-mono text-xs text-muted-foreground opacity-50">
        <div>v2025.01.03</div>
        <div>BUILD: ALPHA</div>
      </div>

      <div className="absolute bottom-8 right-4 sm:right-8 font-mono text-xs text-muted-foreground opacity-50 text-right">
        <div>FRAMEWORK: NEXT.JS</div>
        <div>STATUS: ONLINE</div>
      </div>
    </section>
  )
}
