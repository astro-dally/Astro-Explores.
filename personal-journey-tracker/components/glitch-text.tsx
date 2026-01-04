"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

interface GlitchTextProps {
  text: string
  className?: string
}

export function GlitchText({ text, className }: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsGlitching(true)
      setTimeout(() => setIsGlitching(false), 200)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <h1 className={cn("relative inline-block", className)}>
      <span className={cn(isGlitching && "animate-glitch")}>{text}</span>
      {isGlitching && (
        <>
          <span
            className="absolute inset-0 text-accent opacity-70"
            style={{ clipPath: "inset(20% 0 30% 0)", transform: "translate(-2px, 0)" }}
          >
            {text}
          </span>
          <span
            className="absolute inset-0 text-primary opacity-70"
            style={{ clipPath: "inset(50% 0 20% 0)", transform: "translate(2px, 0)" }}
          >
            {text}
          </span>
        </>
      )}
    </h1>
  )
}
