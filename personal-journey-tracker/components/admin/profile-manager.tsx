"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { createClient } from "@/lib/supabase/client"
import { Save } from "lucide-react"
import { useRouter } from "next/navigation"
import type { Profile } from "@/lib/types"

interface ProfileManagerProps {
  profile: Profile | null
}

export function ProfileManager({ profile }: ProfileManagerProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: profile?.name || "Dally",
    codename: profile?.codename || "astroroot",
    bio: profile?.bio || "",
    location: profile?.location || "",
    resume_url: profile?.resume_url || "",
    github_url: profile?.github_url || "",
    linkedin_url: profile?.linkedin_url || "",
    twitter_url: profile?.twitter_url || "",
    tryhackme_url: profile?.tryhackme_url || "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const supabase = createClient()

      const { error } = await supabase.from("profile").upsert({
        id: profile?.id || 1,
        ...formData,
        updated_at: new Date().toISOString(),
      })

      if (error) throw error

      router.refresh()
    } catch (error) {
      console.error("Error updating profile:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="glass-card p-8">
      <h2 className="text-2xl font-bold font-mono mb-6 text-accent">Profile Settings</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="font-mono">
              Name
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="glass-input"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="codename" className="font-mono">
              Codename
            </Label>
            <Input
              id="codename"
              value={formData.codename}
              onChange={(e) => setFormData({ ...formData, codename: e.target.value })}
              className="glass-input"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="bio" className="font-mono">
            Bio
          </Label>
          <Textarea
            id="bio"
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            className="glass-input min-h-[100px]"
            placeholder="Tell us about yourself..."
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="location" className="font-mono">
            Location
          </Label>
          <Input
            id="location"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            className="glass-input"
            placeholder="e.g., San Francisco, CA"
          />
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold font-mono text-accent">Links</h3>

          <div className="space-y-2">
            <Label htmlFor="resume_url" className="font-mono">
              Resume URL
            </Label>
            <Input
              id="resume_url"
              type="url"
              value={formData.resume_url}
              onChange={(e) => setFormData({ ...formData, resume_url: e.target.value })}
              className="glass-input"
              placeholder="https://..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="github_url" className="font-mono">
                GitHub
              </Label>
              <Input
                id="github_url"
                type="url"
                value={formData.github_url}
                onChange={(e) => setFormData({ ...formData, github_url: e.target.value })}
                className="glass-input"
                placeholder="https://github.com/..."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="linkedin_url" className="font-mono">
                LinkedIn
              </Label>
              <Input
                id="linkedin_url"
                type="url"
                value={formData.linkedin_url}
                onChange={(e) => setFormData({ ...formData, linkedin_url: e.target.value })}
                className="glass-input"
                placeholder="https://linkedin.com/in/..."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="twitter_url" className="font-mono">
                X (Twitter)
              </Label>
              <Input
                id="twitter_url"
                type="url"
                value={formData.twitter_url}
                onChange={(e) => setFormData({ ...formData, twitter_url: e.target.value })}
                className="glass-input"
                placeholder="https://x.com/..."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tryhackme_url" className="font-mono">
                TryHackMe
              </Label>
              <Input
                id="tryhackme_url"
                type="url"
                value={formData.tryhackme_url}
                onChange={(e) => setFormData({ ...formData, tryhackme_url: e.target.value })}
                className="glass-input"
                placeholder="https://tryhackme.com/p/..."
              />
            </div>
          </div>
        </div>

        <Button type="submit" disabled={loading} className="bg-accent hover:bg-accent/90 text-black font-mono">
          <Save className="h-4 w-4 mr-2" />
          {loading ? "Saving..." : "Save Profile"}
        </Button>
      </form>
    </div>
  )
}
