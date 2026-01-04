import { createClient } from "@/lib/supabase/server"
import { HeroSection } from "@/components/landing/hero-section"
import { SubjectsSection } from "@/components/landing/subjects-section"
import { BlogsSection } from "@/components/landing/blogs-section"
import { WatchingSection } from "@/components/landing/watching-section"
import { HobbiesSection } from "@/components/landing/hobbies-section"
import { Footer } from "@/components/landing/footer"
import { Navbar } from "@/components/landing/navbar"

export default async function Home() {
  const supabase = await createClient()

  const [profileResult, subjectsResult, blogsResult, watchlistResult, hobbiesResult, logsResult] = await Promise.all([
    supabase.from("profile").select("*").maybeSingle(),
    supabase.from("subjects").select("*").order("sort_order", { ascending: true }),
    supabase
      .from("learning_blogs")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false })
      .limit(6),
    supabase.from("watchlist").select("*").order("created_at", { ascending: false }),
    supabase.from("hobbies").select("*").order("sort_order", { ascending: true }),
    supabase.from("daily_logs").select("*").order("log_date", { ascending: false }).limit(10),
  ])

  const profile = profileResult.data || null
  const subjects = subjectsResult.data || []
  const blogs = blogsResult.data || []
  const watchlist = watchlistResult.data || []
  const hobbies = hobbiesResult.data || []
  const logs = logsResult.data || []

  const blogsWithSubjects = blogs.map((blog: any) => {
    const subject = subjects.find((s) => s.id === blog.subject_id)
    return {
      ...blog,
      subjects: subject || null,
    }
  })

  return (
    <main className="relative min-h-screen bg-background">
      <div className="fixed inset-0 -z-10 gradient-mesh grid-bg" />
      <div className="scanlines" />

      <Navbar />
      <HeroSection profile={profile} subjects={subjects} logs={logs} />
      <SubjectsSection subjects={subjects} />
      <BlogsSection blogs={blogsWithSubjects} />
      <WatchingSection items={watchlist} />
      <HobbiesSection hobbies={hobbies} />
      <Footer profile={profile} />
    </main>
  )
}
