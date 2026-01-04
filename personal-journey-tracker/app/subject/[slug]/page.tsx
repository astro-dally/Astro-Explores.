import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/landing/navbar"
import { SubjectTabs } from "@/components/subject/subject-tabs"

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function SubjectPage({ params }: PageProps) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: subject } = await supabase.from("subjects").select("*").eq("slug", slug).maybeSingle()

  if (!subject) {
    notFound()
  }

  // Fetch all related data
  const [videosResult, blogsResult, resourcesResult, notesResult] = await Promise.all([
    supabase.from("subject_videos").select("*").eq("subject_id", subject.id).order("created_at", { ascending: false }),
    supabase
      .from("learning_blogs")
      .select("*")
      .eq("subject_id", subject.id)
      .eq("published", true)
      .order("created_at", { ascending: false }),
    supabase
      .from("subject_resources")
      .select("*")
      .eq("subject_id", subject.id)
      .order("created_at", { ascending: false }),
    supabase.from("notes").select("*").eq("subject_id", subject.id).order("created_at", { ascending: false }),
  ])

  const videos = videosResult.data || []
  const blogs = blogsResult.data || []
  const resources = resourcesResult.data || []
  const notes = notesResult.data || []

  // Calculate stats
  const completedVideos = videos.filter((v) => v.completed).length
  const totalVideos = videos.length

  return (
    <main className="relative min-h-screen bg-background">
      <div className="fixed inset-0 -z-10 gradient-mesh grid-bg" />
      <div className="scanlines" />

      <Navbar />

      <div className="pt-24 pb-16 px-4">
        <div className="mx-auto max-w-7xl">
          {/* Subject Header */}
          <div className="mb-12">
            <div
              className="inline-flex items-center gap-3 mb-4 px-4 py-2 rounded-lg border"
              style={{ borderColor: `${subject.color}30`, backgroundColor: `${subject.color}10` }}
            >
              <span className="text-3xl">{subject.icon}</span>
              <span className="text-sm font-mono" style={{ color: subject.color }}>
                $ cd ./{subject.slug}
              </span>
            </div>

            <h1 className="text-5xl font-bold mb-4 glow-text" style={{ color: subject.color }}>
              {subject.name}
            </h1>

            <p className="text-lg text-muted-foreground font-mono max-w-3xl">{subject.description}</p>

            {/* Stats */}
            <div className="flex flex-wrap gap-4 mt-6">
              <StatBadge label="Videos" value={`${completedVideos}/${totalVideos}`} color={subject.color} />
              <StatBadge label="Blogs" value={blogs.length} color={subject.color} />
              <StatBadge label="Resources" value={resources.length} color={subject.color} />
              <StatBadge label="Notes" value={notes.length} color={subject.color} />
            </div>
          </div>

          {/* Tabs */}
          <SubjectTabs subject={subject} videos={videos} blogs={blogs} resources={resources} notes={notes} />
        </div>
      </div>
    </main>
  )
}

function StatBadge({ label, value, color }: { label: string; value: string | number; color: string }) {
  return (
    <div className="px-4 py-2 rounded-lg border glass-card font-mono" style={{ borderColor: `${color}30` }}>
      <span className="text-muted-foreground text-sm">{label}: </span>
      <span className="font-bold" style={{ color }}>
        {value}
      </span>
    </div>
  )
}
