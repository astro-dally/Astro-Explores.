import type React from "react"
import type { Profile } from "@/lib/types"
import Link from "next/link"
import { Github, Linkedin, Twitter, Mail, Terminal, Heart, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

interface FooterProps {
  profile: Profile | null
}

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="relative py-20 px-4 border-t border-primary/20">
      <div className="mx-auto max-w-7xl">
        {/* CTA Section */}
        <div className="text-center mb-16 pb-16 border-b border-primary/20">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 font-mono">
            <span className="text-muted-foreground">{">"} </span>
            <span className="text-primary">ping</span> astroroot
          </h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto font-mono">
            {'// Always open to discussing tech, collaborating on projects, or just having a chat.'}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {profile?.email && (
              <Button
                asChild
                size="lg"
                className="rounded-lg border border-primary bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] font-mono transition-all"
              >
                <a href={`mailto:${profile.email}`}>
                  <Mail className="mr-2 h-4 w-4" />$ mail --send
                </a>
              </Button>
            )}
            {profile?.github_url && (
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-lg border-primary/30 bg-transparent text-primary hover:bg-primary/10 hover:border-primary/50 font-mono"
              >
                <a href={profile.github_url} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-4 w-4" />$ git clone
                </a>
              </Button>
            )}
          </div>
        </div>

        {/* Footer content */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/50 bg-primary/10 text-primary">
              <Terminal className="h-4 w-4" />
            </div>
            <span className="font-bold font-mono">
              <span className="text-muted-foreground">root@</span>
              <span className="text-primary">2026</span>
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {profile?.github_url && <SocialLink href={profile.github_url} icon={Github} label="GitHub" />}
            {profile?.linkedin_url && <SocialLink href={profile.linkedin_url} icon={Linkedin} label="LinkedIn" />}
            {profile?.twitter_url && <SocialLink href={profile.twitter_url} icon={Twitter} label="X (Twitter)" />}
            {profile?.tryhackme_url && (
              <SocialLink href={profile.tryhackme_url} icon={ExternalLink} label="TryHackMe" />
            )}
            {profile?.email && <SocialLink href={`mailto:${profile.email}`} icon={Mail} label="Email" />}
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground flex items-center gap-1 font-mono">
            <span className="text-primary">{'//'}</span> Made with{" "}
            <Heart className="h-3.5 w-3.5 text-red-500 fill-current" /> by astroroot
          </p>
        </div>

        {/* Quick links */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-8 pt-8 border-t border-primary/20 font-mono text-sm">
          <Link href="#journey" className="text-muted-foreground hover:text-primary transition-colors">
            ./subjects
          </Link>
          <Link href="#journal" className="text-muted-foreground hover:text-primary transition-colors">
            ./logs
          </Link>
          <Link href="#watching" className="text-muted-foreground hover:text-primary transition-colors">
            ./watchlist
          </Link>
          <Link href="#vibes" className="text-muted-foreground hover:text-primary transition-colors">
            ./vibes
          </Link>
          <Link href="/blogs" className="text-muted-foreground hover:text-primary transition-colors">
            ./personal_blogs
          </Link>
          <Link href="/admin" className="text-muted-foreground hover:text-primary transition-colors">
            $ sudo admin
          </Link>
        </div>
      </div>
    </footer>
  )
}

function SocialLink({ href, icon: Icon, label }: { href: string; icon: React.ElementType; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/30 text-primary transition-all hover:border-primary hover:bg-primary/10 hover:shadow-[0_0_15px_rgba(6,182,212,0.2)] hover:scale-110"
      aria-label={label}
    >
      <Icon className="h-4 w-4" />
    </a>
  )
}
