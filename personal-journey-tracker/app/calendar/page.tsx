import { createClient } from "@/lib/supabase/server"
import { Navbar } from "@/components/landing/navbar"
import { CalendarView } from "@/components/calendar/calendar-view"

export default async function CalendarPage() {
  const supabase = await createClient()

  const { data: logs } = await supabase.from("daily_logs").select("*").order("log_date", { ascending: false })

  const { data: subjects } = await supabase.from("subjects").select("*")

  return (
    <main className="relative min-h-screen bg-background">
      <div className="fixed inset-0 -z-10 gradient-mesh grid-bg" />
      <div className="scanlines" />

      <Navbar />

      <div className="pt-24 pb-16 px-4">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="inline-block rounded-lg border border-primary/30 bg-primary/5 px-4 py-2 text-sm font-mono mb-4">
              <span className="text-primary">$ cal ./2026</span>
            </div>
            <h1 className="text-5xl font-bold mb-4 glow-text">Daily Logs</h1>
            <p className="text-muted-foreground font-mono max-w-2xl mx-auto">
              Tracking my daily progress, achievements, and learning journey throughout 2026.
            </p>
          </div>

          {/* Calendar */}
          <CalendarView logs={logs || []} subjects={subjects || []} />
        </div>
      </div>
    </main>
  )
}
