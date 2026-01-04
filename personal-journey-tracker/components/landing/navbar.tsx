"use client"

import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Terminal, Menu, X } from "lucide-react"
import { useState, useEffect } from "react"
import { ThemeToggle } from "@/components/theme-toggle"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass-nav" : ""}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative flex h-9 w-9 items-center justify-center rounded border border-primary/50 bg-primary/10 text-primary transition-all group-hover:bg-primary/20 group-hover:shadow-[0_0_20px_rgba(0,255,200,0.3)]">
              <Terminal className="h-5 w-5" />
            </div>
            <span className="font-bold text-lg tracking-tight text-primary">
              <span className="text-muted-foreground">root@</span>2026
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            <NavLink href="#journey">./subjects</NavLink>
            <NavLink href="#journal">./logs</NavLink>
            <NavLink href="#watching">./watchlist</NavLink>
            <NavLink href="#vibes">./vibes</NavLink>
            <NavLink href="/blogs">./personal</NavLink>
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <Button
              asChild
              size="sm"
              className="border border-primary/50 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] font-mono transition-all"
            >
              <Link href="/admin">$ sudo admin</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button className="p-2 text-primary" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden glass-nav border-t border-primary/20">
          <div className="px-4 py-4 space-y-3">
            <MobileNavLink href="#journey" onClick={() => setIsOpen(false)}>
              ./subjects
            </MobileNavLink>
            <MobileNavLink href="#journal" onClick={() => setIsOpen(false)}>
              ./logs
            </MobileNavLink>
            <MobileNavLink href="#watching" onClick={() => setIsOpen(false)}>
              ./watchlist
            </MobileNavLink>
            <MobileNavLink href="#vibes" onClick={() => setIsOpen(false)}>
              ./vibes
            </MobileNavLink>
            <MobileNavLink href="/blogs" onClick={() => setIsOpen(false)}>
              ./personal
            </MobileNavLink>
            <div className="pt-3 border-t border-primary/20">
              <Button
                asChild
                size="sm"
                className="w-full border border-primary/50 bg-primary/10 text-primary font-mono"
              >
                <Link href="/admin">$ sudo admin</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith("#")) {
      e.preventDefault()
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors rounded hover:bg-primary/5"
    >
      {children}
    </Link>
  )
}

function MobileNavLink({ href, children, onClick }: { href: string; children: React.ReactNode; onClick: () => void }) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith("#")) {
      e.preventDefault()
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }
    onClick()
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      className="block px-3 py-2 text-base font-medium text-muted-foreground hover:text-primary transition-colors rounded hover:bg-primary/5"
    >
      {children}
    </Link>
  )
}
