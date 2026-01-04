"use client"

import type React from "react"
import type { Profile, Subject, DailyLog } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Twitter, Mail, MapPin, Terminal, ExternalLink } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

interface HeroSectionProps {
  profile: Profile | null
  subjects: Subject[]
  logs: DailyLog[]
}

const commands = [
  "initializing system...",
  "loading AI/ML modules...",
  "configuring cyber_security...",
  "deploying devops_pipeline...",
  "compiling frontend_components...",
  "optimizing DSA_algorithms...",
  "searching internship_opportunities...",
  "system ready_",
]

export function HeroSection({ profile, subjects, logs }: HeroSectionProps) {
  const [commandIndex, setCommandIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    const command = commands[commandIndex]
    let charIndex = 0

    const typeInterval = setInterval(() => {
      if (charIndex <= command.length) {
        setDisplayText(command.slice(0, charIndex))
        charIndex++
      } else {
        clearInterval(typeInterval)
        setTimeout(() => {
          setCommandIndex((prev) => (prev + 1) % commands.length)
        }, 2000)
      }
    }, 50)

    return () => clearInterval(typeInterval)
  }, [commandIndex])

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev)
    }, 500)
    return () => clearInterval(cursorInterval)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="mx-auto max-w-5xl w-full">
        <div className="text-center mb-16">
          {/* Terminal status */}
          <div className="inline-flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/5 px-4 py-2 text-sm font-mono mb-8">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="text-primary">[ACTIVE]</span>
            <span className="text-muted-foreground">documenting_2026.sh</span>
          </div>

          {/* Avatar */}
          {profile?.avatar_url && (
            <div className="mb-6">
              <div className="relative inline-block">
                <img
                  src={profile.avatar_url || "/placeholder.svg"}
                  alt={profile.name}
                  className="h-32 w-32 rounded-lg border-2 border-primary/50 mx-auto shadow-[0_0_30px_rgba(6,182,212,0.3)]"
                />
                <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-primary border-2 border-background" />
              </div>
            </div>
          )}

          {/* Name & Codename */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-3">
            <span className="text-muted-foreground">{">"} </span>
            <span className="glow-text">{profile?.name || "Dally R"}</span>
          </h1>

          <div className="text-2xl sm:text-3xl font-bold mb-6">
            <span className="text-primary/60">aka </span>
            <span className="text-accent">{profile?.codename || "astroroot"}</span>
          </div>

          {/* Terminal command */}
          <div className="flex items-center justify-center gap-2 mb-8 font-mono text-sm sm:text-base">
            <Terminal className="h-4 w-4 text-primary" />
            <span className="text-primary">$</span>
            <span className="text-muted-foreground">{displayText}</span>
            <span className={`text-primary ${showCursor ? "opacity-100" : "opacity-0"}`}>█</span>
          </div>

          {/* Tagline */}
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-6 font-mono">
            {profile?.tagline || "Hacker. Builder. Explorer."}
          </p>

          {/* Location */}
          {profile?.location && (
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-8 font-mono">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="text-primary">{profile.location}</span>
            </div>
          )}

          {/* Social Links */}
          <div className="flex items-center justify-center gap-3 mb-12">
            {profile?.github_url && <SocialLink href={profile.github_url} icon={Github} label="GitHub" />}
            {profile?.linkedin_url && <SocialLink href={profile.linkedin_url} icon={Linkedin} label="LinkedIn" />}
            {profile?.twitter_url && <SocialLink href={profile.twitter_url} icon={Twitter} label="X (Twitter)" />}
            {profile?.tryhackme_url && (
              <SocialLink href={profile.tryhackme_url} icon={ExternalLink} label="TryHackMe" />
            )}
            {profile?.email && <SocialLink href={`mailto:${profile.email}`} icon={Mail} label="Email" />}
          </div>

          {/* Resume Button */}
          {profile?.resume_url && (
            <div className="mb-12">
              <Button
                asChild
                className="border border-primary/50 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all font-mono"
              >
                <a href={profile.resume_url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Download Resume
                </a>
              </Button>
            </div>
          )}

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-12 max-w-2xl mx-auto">
            <StatCard value={subjects.length} label="subjects_loaded" />
            <StatCard value={logs.length} label="logs_recorded" />
            <StatCard value="2026" label="year_documenting" />
          </div>

          {/* Scroll indicator */}
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="rounded-lg border border-primary/30 hover:bg-primary/10 hover:border-primary/50"
          >
            <Link href="#journey" className="flex items-center gap-2 text-primary">
              <ArrowDown className="h-4 w-4 animate-bounce" />
              <span className="font-mono">explore --all</span>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

function SocialLink({ href, icon: Icon, label }: { href: string; icon: React.ElementType; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-11 w-11 items-center justify-center rounded-lg border border-primary/30 bg-card/50 backdrop-blur-sm text-primary transition-all hover:border-primary hover:bg-primary/10 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:scale-110"
      aria-label={label}
    >
      <Icon className="h-5 w-5" />
    </a>
  )
}

function StatCard({ value, label }: { value: number | string; label: string }) {
  return (
    <div className="glass-card p-5 group">
      <div className="relative font-mono">
        <div className="text-3xl font-bold text-primary glow-text">{value}</div>
        <div className="text-xs text-muted-foreground mt-2">./{label}</div>
      </div>
    </div>
  )
}
