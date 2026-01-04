"use client"

import { useEffect, useState } from "react"

export function MatrixBackground() {
  const [columns, setColumns] = useState<number[]>([])

  useEffect(() => {
    const chars = "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン"
    const columnCount = Math.floor(window.innerWidth / 20)
    setColumns(Array.from({ length: columnCount }, () => Math.random()))

    const interval = setInterval(() => {
      setColumns((prev) => prev.map(() => Math.random()))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20 z-0">
      {columns.map((offset, i) => (
        <div
          key={i}
          className="absolute top-0 text-primary font-mono text-xs animate-matrix"
          style={{
            left: `${i * 20}px`,
            animationDelay: `${offset * 5}s`,
            animationDuration: `${8 + Math.random() * 4}s`,
          }}
        >
          {Array.from({ length: 50 }, (_, j) => (
            <div key={j} className="opacity-70">
              {"01アカサタナハマヤラワ"[Math.floor(Math.random() * 11)]}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
