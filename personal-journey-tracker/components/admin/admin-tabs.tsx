"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type {
  Profile,
  Subject,
  SubjectVideo,
  LearningBlog,
  SubjectResource,
  Note,
  DailyLog,
  PersonalBlog,
  WatchlistItem,
  Hobby,
} from "@/lib/types"
import { User, Film, Coffee, Calendar, BookOpen, Settings } from "lucide-react"
import { ProfileManager } from "./profile-manager"
import { SubjectsManager } from "./subjects-manager"
import { DailyLogsManager } from "./daily-logs-manager"
import { PersonalBlogsManager } from "./personal-blogs-manager"
import { WatchlistManager } from "./watchlist-manager"
import { HobbiesManager } from "./hobbies-manager"

interface AdminTabsProps {
  profile: Profile | null
  subjects: Subject[]
  videos: SubjectVideo[]
  blogs: LearningBlog[]
  resources: SubjectResource[]
  notes: Note[]
  logs: DailyLog[]
  personalBlogs: PersonalBlog[]
  watchlist: WatchlistItem[]
  hobbies: Hobby[]
}

export function AdminTabs({
  profile,
  subjects,
  videos,
  blogs,
  resources,
  notes,
  logs,
  personalBlogs,
  watchlist,
  hobbies,
}: AdminTabsProps) {
  return (
    <Tabs defaultValue="profile" className="w-full">
      <TabsList className="glass-card border-accent/20 p-1 h-auto flex-wrap font-mono">
        <TabsTrigger value="profile" className="data-[state=active]:bg-accent/20 data-[state=active]:text-accent">
          <User className="h-4 w-4 mr-2" />
          Profile
        </TabsTrigger>
        <TabsTrigger value="subjects" className="data-[state=active]:bg-accent/20 data-[state=active]:text-accent">
          <Settings className="h-4 w-4 mr-2" />
          Subjects
        </TabsTrigger>
        <TabsTrigger value="logs" className="data-[state=active]:bg-accent/20 data-[state=active]:text-accent">
          <Calendar className="h-4 w-4 mr-2" />
          Daily Logs
        </TabsTrigger>
        <TabsTrigger value="blogs" className="data-[state=active]:bg-accent/20 data-[state=active]:text-accent">
          <BookOpen className="h-4 w-4 mr-2" />
          Personal Blogs
        </TabsTrigger>
        <TabsTrigger value="watchlist" className="data-[state=active]:bg-accent/20 data-[state=active]:text-accent">
          <Film className="h-4 w-4 mr-2" />
          Watchlist
        </TabsTrigger>
        <TabsTrigger value="hobbies" className="data-[state=active]:bg-accent/20 data-[state=active]:text-accent">
          <Coffee className="h-4 w-4 mr-2" />
          Hobbies
        </TabsTrigger>
      </TabsList>

      <TabsContent value="profile" className="mt-6">
        <ProfileManager profile={profile} />
      </TabsContent>

      <TabsContent value="subjects" className="mt-6">
        <SubjectsManager subjects={subjects} videos={videos} blogs={blogs} resources={resources} notes={notes} />
      </TabsContent>

      <TabsContent value="logs" className="mt-6">
        <DailyLogsManager logs={logs} subjects={subjects} />
      </TabsContent>

      <TabsContent value="blogs" className="mt-6">
        <PersonalBlogsManager blogs={personalBlogs} />
      </TabsContent>

      <TabsContent value="watchlist" className="mt-6">
        <WatchlistManager watchlist={watchlist} />
      </TabsContent>

      <TabsContent value="hobbies" className="mt-6">
        <HobbiesManager hobbies={hobbies} />
      </TabsContent>
    </Tabs>
  )
}
