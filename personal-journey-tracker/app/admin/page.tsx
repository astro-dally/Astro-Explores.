"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Navbar } from "@/components/landing/navbar"
import { AdminTabs } from "@/components/admin/admin-tabs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"

export default function AdminPage() {
  const router = useRouter()
  const [authenticated, setAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const [data, setData] = useState<any>(null)

  useEffect(() => {
    const isAuth = sessionStorage.getItem("admin_authenticated")
    if (isAuth === "true") {
      setAuthenticated(true)
      loadData()
    } else {
      setLoading(false)
    }
  }, [])

  const loadData = async () => {
    setLoading(true)
    const supabase = createClient()

    const [
      profileResult,
      subjectsResult,
      videosResult,
      blogsResult,
      resourcesResult,
      notesResult,
      logsResult,
      personalBlogsResult,
      watchlistResult,
      hobbiesResult,
    ] = await Promise.all([
      supabase.from("profile").select("*").maybeSingle(),
      supabase.from("subjects").select("*").order("sort_order", { ascending: true }),
      supabase.from("subject_videos").select("*").order("created_at", { ascending: false }),
      supabase.from("learning_blogs").select("*").order("created_at", { ascending: false }),
      supabase.from("subject_resources").select("*").order("created_at", { ascending: false }),
      supabase.from("notes").select("*").order("created_at", { ascending: false }),
      supabase.from("daily_logs").select("*").order("log_date", { ascending: false }),
      supabase.from("personal_blogs").select("*").order("created_at", { ascending: false }),
      supabase.from("watchlist").select("*").order("created_at", { ascending: false }),
      supabase.from("hobbies").select("*").order("sort_order", { ascending: true }),
    ])

    setData({
      profile: profileResult.data || null,
      subjects: subjectsResult.data || [],
      videos: videosResult.data || [],
      blogs: blogsResult.data || [],
      resources: resourcesResult.data || [],
      notes: notesResult.data || [],
      logs: logsResult.data || [],
      personalBlogs: personalBlogsResult.data || [],
      watchlist: watchlistResult.data || [],
      hobbies: hobbiesResult.data || [],
    })
    setLoading(false)
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()

    if (username === process.env.ADMIN_USERNAME && password === process.env.ADMIN_PASSWORD) {
      sessionStorage.setItem("admin_authenticated", "true")
      setAuthenticated(true)
      setError("")
      loadData()
    } else {
      setError("Access Denied")
    }
  }

  if (loading) {
    return (
      <main className="relative min-h-screen bg-background flex items-center justify-center">
        <div className="fixed inset-0 -z-10 gradient-mesh grid-bg" />
        <div className="scanlines" />
        <p className="text-accent font-mono">Loading...</p>
      </main>
    )
  }

  if (!authenticated) {
    return (
      <main className="relative min-h-screen bg-background flex items-center justify-center">
        <div className="fixed inset-0 -z-10 gradient-mesh grid-bg" />
        <div className="scanlines" />

        <div className="glass-card p-8 max-w-md w-full mx-4">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-accent glow-text font-mono mb-2">$ sudo su</h1>
            <p className="text-muted-foreground font-mono text-sm">Admin authentication required</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username" className="font-mono text-accent">
                Username
              </Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="glass-input font-mono"
                placeholder="Enter username"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="font-mono text-accent">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="glass-input font-mono"
                placeholder="Enter password"
                required
              />
            </div>

            {error && <p className="text-red-500 text-sm font-mono">{error}</p>}

            <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-black font-mono">
              Authenticate
            </Button>
          </form>
        </div>
      </main>
    )
  }

  return (
    <main className="relative min-h-screen bg-background">
      <div className="fixed inset-0 -z-10 gradient-mesh grid-bg" />
      <div className="scanlines" />

      <Navbar />

      <div className="pt-24 pb-16 px-4">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <div className="inline-block rounded-lg border border-accent/30 bg-accent/5 px-4 py-2 text-sm font-mono mb-4">
              <span className="text-accent">$ sudo su</span>
            </div>
            <h1 className="text-5xl font-bold mb-4 text-accent glow-text">Admin Dashboard</h1>
            <p className="text-muted-foreground font-mono max-w-2xl">
              Manage your documentation, watchlist, hobbies, and everything else.
            </p>
          </div>

          <AdminTabs {...data} />
        </div>
      </div>
    </main>
  )
}
