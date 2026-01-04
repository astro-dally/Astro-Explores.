"use client"

import { Github, Linkedin, Twitter, Mail, Instagram, ExternalLink, Terminal, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

const socialLinks = [
  { icon: Github, label: "GitHub", href: "https://github.com", username: "@yourusername" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com", username: "in/yourusername" },
  { icon: Twitter, label: "Twitter/X", href: "https://twitter.com", username: "@yourusername" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com", username: "@yourusername" },
  { icon: Mail, label: "Email", href: "mailto:hello@example.com", username: "hello@example.com" },
]

export function SocialFooter() {
  return (
    <footer id="connect" className="relative py-24 px-4 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-secondary/50 font-mono text-xs text-muted-foreground mb-4">
            <Terminal className="h-3 w-3 text-primary" />
            CONNECT.sh
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-foreground">
            Let&apos;s <span className="text-primary glow-text">Connect</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Found something interesting? Want to collaborate? Or just want to say hi? My DMs are always open.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-16">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-3 p-6 rounded-xl bg-card/50 border border-border hover:border-primary/30 hover:bg-primary/5 transition-all"
            >
              <div className="p-3 rounded-xl bg-secondary group-hover:bg-primary/10 transition-colors">
                <link.icon className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <div className="text-center">
                <div className="font-semibold text-foreground flex items-center gap-1">
                  {link.label}
                  <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="font-mono text-xs text-muted-foreground">{link.username}</div>
              </div>
            </a>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl border border-primary/20 p-8 sm:p-12 text-center mb-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">Ready to build something amazing?</h3>
          <p className="text-muted-foreground max-w-xl mx-auto mb-6">
            Whether it&apos;s a project collaboration, internship opportunity, or just a tech chat — I&apos;m always
            excited to connect with fellow developers.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button className="font-mono gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
              <Mail className="h-4 w-4" />
              GET_IN_TOUCH
            </Button>
            <Button variant="outline" className="font-mono gap-2 bg-transparent">
              <Github className="h-4 w-4" />
              VIEW_PROJECTS
            </Button>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-border">
          <div className="flex items-center gap-2 font-mono text-sm text-muted-foreground">
            <Terminal className="h-4 w-4 text-primary" />
            <span>./journey_2025</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            Built with <Heart className="h-4 w-4 text-destructive fill-destructive mx-1" /> and lots of
            <span className="font-mono text-primary ml-1">{"<code />"}</span>
          </div>
          <div className="font-mono text-xs text-muted-foreground">© 2025 // ALL_RIGHTS_RESERVED</div>
        </div>
      </div>
    </footer>
  )
}
