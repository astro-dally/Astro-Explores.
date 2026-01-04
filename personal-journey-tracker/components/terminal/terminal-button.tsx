"use client"

import { useState } from "react"
import { Terminal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { InteractiveTerminal } from "./interactive-terminal"

export function TerminalButton() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-40 h-14 w-14 rounded-full bg-primary/10 hover:bg-primary/20 border border-primary/30 shadow-lg shadow-primary/20"
        size="icon"
      >
        <Terminal className="h-6 w-6 text-primary" />
      </Button>

      {isOpen && <InteractiveTerminal onClose={() => setIsOpen(false)} />}
    </>
  )
}
