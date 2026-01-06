"use client"

import type React from "react"
import type { Profile, LearningTrack, JourneyEntry, WatchingItem, Hobby } from "@/lib/types"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Terminal, User, BookOpen, Tv, Palette, ArrowLeft, Settings } from "lucide-react"
import Link from "next/link"
import { ProfileForm } from "./profile-form"
import { EntriesManager } from "./entries-manager"
import { WatchingManager } from "./watching-manager"
import { HobbiesManager } from "./hobbies-manager"
import { TracksManager } from "./tracks-manager"

interface AdminDashboardProps {
  profile: Profile | null
  tracks: LearningTrack[]
  entries: JourneyEntry[]
  watching: WatchingItem[]
  hobbies: Hobby[]
}

export function AdminDashboard({ profile, tracks, entries, watching, hobbies }: AdminDashboardProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-primary/20 bg-background/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" asChild className="text-primary hover:bg-primary/10">
                <Link href="/">
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </Button>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded border border-primary/50 bg-primary/10 text-primary">
                  <Settings className="h-4 w-4" />
                </div>
                <span className="font-bold font-mono">
                  <p className="text-muted-foreground font-mono">$ echo &quot;No blogs yet. Start writing!&quot;</p>sudo admin
                </span>
              </div>
            </div>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="border-primary/30 text-primary hover:bg-primary/10 font-mono bg-transparent"
            >
              <Link href="/">exit</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard icon={Terminal} label="tracks" value={tracks.length} />
          <StatCard icon={BookOpen} label="log_entries" value={entries.length} />
          <StatCard icon={Tv} label="watchlist" value={watching.length} />
          <StatCard icon={Palette} label="hobbies" value={hobbies.length} />
        </div>

        {/* Tabs */}
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-grid bg-primary/5 border border-primary/20">
            <TabsTrigger
              value="profile"
              className="gap-2 font-mono data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
            >
              <User className="h-4 w-4 hidden sm:block" />
              profile
            </TabsTrigger>
            <TabsTrigger
              value="tracks"
              className="gap-2 font-mono data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
            >
              <Terminal className="h-4 w-4 hidden sm:block" />
              tracks
            </TabsTrigger>
            <TabsTrigger
              value="journal"
              className="gap-2 font-mono data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
            >
              <BookOpen className="h-4 w-4 hidden sm:block" />
              logs
            </TabsTrigger>
            <TabsTrigger
              value="watching"
              className="gap-2 font-mono data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
            >
              <Tv className="h-4 w-4 hidden sm:block" />
              watching
            </TabsTrigger>
            <TabsTrigger
              value="hobbies"
              className="gap-2 font-mono data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
            >
              <Palette className="h-4 w-4 hidden sm:block" />
              hobbies
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <Card className="border-primary/20 bg-card/50">
              <CardHeader>
                <CardTitle className="font-mono text-primary">$ whoami</CardTitle>
                <CardDescription className="font-mono">
                  {'// Update your personal information and social links.'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ProfileForm profile={profile} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tracks">
            <TracksManager tracks={tracks} />
          </TabsContent>

          <TabsContent value="journal">
            <EntriesManager entries={entries} tracks={tracks} />
          </TabsContent>

          <TabsContent value="watching">
            <WatchingManager items={watching} />
          </TabsContent>

          <TabsContent value="hobbies">
            <HobbiesManager hobbies={hobbies} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

function StatCard({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: number }) {
  return (
    <div className="relative overflow-hidden rounded border border-primary/20 bg-card/50 p-4 backdrop-blur-sm">
      <div className="relative font-mono">
        <Icon className="h-5 w-5 text-primary mb-2" />
        <div className="text-2xl font-bold text-primary">{value}</div>
        <div className="text-xs text-muted-foreground">{label}</div>
      </div>
    </div>
  )
}
