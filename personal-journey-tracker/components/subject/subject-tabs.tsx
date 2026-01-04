"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Subject, SubjectVideo, LearningBlog, SubjectResource, Note } from "@/lib/types"
import { VideosTab } from "./videos-tab"
import { BlogsTab } from "./blogs-tab"
import { ResourcesTab } from "./resources-tab"
import { NotesTab } from "./notes-tab"

interface SubjectTabsProps {
  subject: Subject
  videos: SubjectVideo[]
  blogs: LearningBlog[]
  resources: SubjectResource[]
  notes: Note[]
}

export function SubjectTabs({ subject, videos, blogs, resources, notes }: SubjectTabsProps) {
  return (
    <Tabs defaultValue="videos" className="w-full">
      <TabsList className="glass-card border-primary/20 p-1.5 h-auto font-mono flex-wrap justify-start mb-6">
        <TabsTrigger
          value="videos"
          className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:border data-[state=active]:border-primary/50 transition-all"
        >
          <span className="text-primary mr-1">$</span> cd ./videos [{videos.length}]
        </TabsTrigger>
        <TabsTrigger
          value="blogs"
          className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:border data-[state=active]:border-primary/50 transition-all"
        >
          <span className="text-primary mr-1">$</span> cd ./blogs [{blogs.length}]
        </TabsTrigger>
        <TabsTrigger
          value="resources"
          className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:border data-[state=active]:border-primary/50 transition-all"
        >
          <span className="text-primary mr-1">$</span> cd ./resources [{resources.length}]
        </TabsTrigger>
        <TabsTrigger
          value="notes"
          className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:border data-[state=active]:border-primary/50 transition-all"
        >
          <span className="text-primary mr-1">$</span> cd ./notes [{notes.length}]
        </TabsTrigger>
      </TabsList>

      <TabsContent value="videos">
        <VideosTab videos={videos} subject={subject} />
      </TabsContent>

      <TabsContent value="blogs">
        <BlogsTab blogs={blogs} subject={subject} />
      </TabsContent>

      <TabsContent value="resources">
        <ResourcesTab resources={resources} subject={subject} />
      </TabsContent>

      <TabsContent value="notes">
        <NotesTab notes={notes} subject={subject} />
      </TabsContent>
    </Tabs>
  )
}
