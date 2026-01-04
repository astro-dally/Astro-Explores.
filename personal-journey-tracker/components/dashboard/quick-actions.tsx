"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PenLine, Tv, Gamepad2, Target, Loader2 } from "lucide-react"

interface QuickActionsProps {
  userId: string
  hasTracksSetup: boolean
}

export function QuickActions({ userId, hasTracksSetup }: QuickActionsProps) {
  const router = useRouter()
  const [isSettingUp, setIsSettingUp] = useState(false)

  const handleQuickSetup = async () => {
    setIsSettingUp(true)
    const supabase = createClient()

    const defaultTracks = [
      { name: "AI / ML", icon: "brain", color: "violet", description: "Machine learning and AI explorations" },
      { name: "Cyber Security", icon: "shield", color: "emerald", description: "Security and ethical hacking" },
      { name: "DevOps", icon: "server", color: "orange", description: "CI/CD and infrastructure" },
      { name: "Frontend", icon: "layout", color: "blue", description: "Web development and UI/UX" },
      { name: "DSA", icon: "code", color: "pink", description: "Data structures and algorithms" },
      { name: "Internships", icon: "briefcase", color: "indigo", description: "Career and work experience" },
    ]

    const tracksToCreate = defaultTracks.map((t) => ({
      user_id: userId,
      name: t.name,
      icon: t.icon,
      color: t.color,
      description: t.description,
      progress: 0,
    }))

    await supabase.from("learning_tracks").insert(tracksToCreate)
    setIsSettingUp(false)
    router.refresh()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {!hasTracksSetup && (
          <Button
            onClick={handleQuickSetup}
            disabled={isSettingUp}
            className="w-full justify-start bg-transparent"
            variant="outline"
          >
            {isSettingUp ? <Loader2 className="h-4 w-4 mr-3 animate-spin" /> : <Target className="h-4 w-4 mr-3" />}
            Quick Setup All Tracks
          </Button>
        )}

        <Button asChild className="w-full justify-start bg-transparent" variant="outline">
          <Link href="/dashboard/entries/new">
            <PenLine className="h-4 w-4 mr-3" />
            Write New Entry
          </Link>
        </Button>

        <Button asChild className="w-full justify-start bg-transparent" variant="outline">
          <Link href="/dashboard/watching/add">
            <Tv className="h-4 w-4 mr-3" />
            Add to Watchlist
          </Link>
        </Button>

        <Button asChild className="w-full justify-start bg-transparent" variant="outline">
          <Link href="/dashboard/fun">
            <Gamepad2 className="h-4 w-4 mr-3" />
            Update Fun Zone
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
