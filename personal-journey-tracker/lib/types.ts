export interface Profile {
  id: string
  name: string
  codename: string
  tagline: string | null
  bio: string | null
  location: string | null
  email: string | null
  phone: string | null
  github_url: string | null
  linkedin_url: string | null
  twitter_url: string | null
  tryhackme_url: string | null
  resume_url: string | null
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export interface Subject {
  id: string
  name: string
  slug: string
  description: string | null
  color: string
  icon: string | null
  sort_order: number | null
  created_at: string
}

export interface SubjectVideo {
  id: string
  subject_id: string
  title: string
  youtube_url: string
  thumbnail_url: string | null
  duration: string | null
  completed: boolean
  notes: string | null
  completed_at: string | null
  created_at: string
}

export interface LearningBlog {
  id: string
  subject_id: string
  title: string
  slug: string
  content: string
  tags: string[] | null
  published: boolean
  created_at: string
  updated_at: string
}

export interface SubjectResource {
  id: string
  subject_id: string
  title: string
  url: string | null
  type: string | null
  description: string | null
  created_at: string
}

export interface Note {
  id: string
  subject_id: string
  title: string
  content: string
  category: string
  tags: string[] | null
  created_at: string
  updated_at: string
}

export interface DailyLog {
  id: string
  log_date: string
  title: string | null
  description: string | null
  subjects: string[] | null
  achievements: string[] | null
  mood: string | null
  created_at: string
  updated_at: string
}

export interface PersonalBlog {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string | null
  tags: string[] | null
  published: boolean
  created_at: string
  updated_at: string
}

export interface WatchlistItem {
  id: string
  title: string
  type: string
  poster_url: string | null
  watch_url: string | null
  status: string
  rating: number | null
  notes: string | null
  current_episode: string | null
  total_episodes: string | null
  created_at: string
  updated_at: string
}

export interface Hobby {
  icon: any
  id: string
  name: string
  category: string
  description: string | null
  image_url: string | null
  sort_order: number | null
  created_at: string
}

export interface LearningTrack extends Subject {
  progress: number
}

export interface JourneyEntry extends DailyLog {
  is_milestone?: boolean
  learning_tracks?: { name: string } | null
  content?: string
  tags?: string[]
}

export type WatchingItem = WatchlistItem
