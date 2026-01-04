"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Terminal, X, Minus, Maximize2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

interface TerminalProps {
  onClose: () => void
}

export function InteractiveTerminal({ onClose }: TerminalProps) {
  const [input, setInput] = useState("")
  const [history, setHistory] = useState<{ type: "input" | "output" | "error"; text: string }[]>([
    { type: "output", text: "Welcome to astroroot's terminal" },
    { type: "output", text: "Type 'help' for available commands" },
    { type: "output", text: "" },
  ])
  const [commandHistory, setCommandHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const outputRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight
    }
  }, [history])

  const commands: Record<string, { description: string; action: (args: string[]) => void }> = {
    help: {
      description: "Show available commands",
      action: () => {
        const commandList = Object.entries(commands)
          .map(([cmd, { description }]) => `  ${cmd.padEnd(15)} - ${description}`)
          .join("\n")
        addOutput(`Available commands:\n${commandList}`)
      },
    },
    clear: {
      description: "Clear terminal",
      action: () => {
        setHistory([])
      },
    },
    ls: {
      description: "List available pages",
      action: () => {
        addOutput(
          "Available pages:\n  /           - Home\n  /admin      - Admin Panel\n  /blogs      - Personal Blogs\n  /calendar   - Calendar View\n  /subject/*  - Subject Pages",
        )
      },
    },
    cd: {
      description: "Navigate to page (cd /admin)",
      action: (args) => {
        if (args.length === 0) {
          addError("Usage: cd <path>")
          return
        }
        const path = args[0]
        addOutput(`Navigating to ${path}...`)
        setTimeout(() => router.push(path), 500)
      },
    },
    whoami: {
      description: "Display user info",
      action: () => {
        addOutput("User: Dally\nCodename: astroroot\nRole: Hacker / Developer\nMission: Document 2026 journey")
      },
    },
    date: {
      description: "Show current date",
      action: () => {
        addOutput(new Date().toString())
      },
    },
    echo: {
      description: "Print text",
      action: (args) => {
        addOutput(args.join(" "))
      },
    },
    pwd: {
      description: "Print working directory",
      action: () => {
        addOutput(window.location.pathname)
      },
    },
    status: {
      description: "Show system status",
      action: () => {
        addOutput("System: Online\nDatabase: Connected\nTheme: Hacker Mode 🔓\nStatus: Documenting 2026")
      },
    },
  }

  const addOutput = (text: string) => {
    setHistory((prev) => [...prev, { type: "output", text }])
  }

  const addError = (text: string) => {
    setHistory((prev) => [...prev, { type: "error", text }])
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const trimmedInput = input.trim()
    setHistory((prev) => [...prev, { type: "input", text: `$ ${trimmedInput}` }])
    setCommandHistory((prev) => [...prev, trimmedInput])
    setHistoryIndex(-1)

    const [command, ...args] = trimmedInput.split(" ")

    if (commands[command]) {
      commands[command].action(args)
    } else {
      addError(`Command not found: ${command}. Type 'help' for available commands.`)
    }

    setInput("")
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp") {
      e.preventDefault()
      if (commandHistory.length > 0) {
        const newIndex = historyIndex + 1
        if (newIndex < commandHistory.length) {
          setHistoryIndex(newIndex)
          setInput(commandHistory[commandHistory.length - 1 - newIndex])
        }
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1
        setHistoryIndex(newIndex)
        setInput(commandHistory[commandHistory.length - 1 - newIndex])
      } else if (historyIndex === 0) {
        setHistoryIndex(-1)
        setInput("")
      }
    }
  }

  return (
    <div className="fixed inset-4 sm:inset-auto sm:bottom-4 sm:right-4 sm:w-[600px] sm:h-[500px] z-50 flex flex-col glass-card overflow-hidden">
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-primary/20 bg-primary/5">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-primary" />
          <span className="font-mono text-sm text-primary">astroroot@terminal</span>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-6 w-6 hover:bg-primary/10" onClick={() => {}}>
            <Minus className="h-3 w-3" />
          </Button>
          <Button variant="ghost" size="icon" className="h-6 w-6 hover:bg-primary/10" onClick={() => {}}>
            <Maximize2 className="h-3 w-3" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 hover:bg-destructive/10 hover:text-destructive"
            onClick={onClose}
          >
            <X className="h-3 w-3" />
          </Button>
        </div>
      </div>

      {/* Terminal Output */}
      <div ref={outputRef} className="flex-1 overflow-y-auto p-4 font-mono text-sm bg-background/50 backdrop-blur-sm">
        {history.map((line, i) => (
          <div
            key={i}
            className={`mb-1 ${
              line.type === "input" ? "text-primary" : line.type === "error" ? "text-red-500" : "text-foreground/80"
            }`}
          >
            <pre className="whitespace-pre-wrap font-mono">{line.text}</pre>
          </div>
        ))}
      </div>

      {/* Terminal Input */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 px-4 py-3 border-t border-primary/20 bg-primary/5"
      >
        <span className="text-primary font-mono text-sm">$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent outline-none font-mono text-sm text-foreground"
          placeholder="Type a command..."
          autoFocus
        />
      </form>
    </div>
  )
}
