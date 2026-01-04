-- Journey Tracker Database Schema for 2026

-- Profiles table for user information
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  bio TEXT,
  avatar_url TEXT,
  github_url TEXT,
  linkedin_url TEXT,
  twitter_url TEXT,
  website_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Learning tracks/categories
CREATE TABLE IF NOT EXISTS learning_tracks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  icon TEXT NOT NULL,
  color TEXT NOT NULL,
  description TEXT,
  progress INTEGER DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Journey entries/logs
CREATE TABLE IF NOT EXISTS journey_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  track_id UUID REFERENCES learning_tracks(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  tags TEXT[],
  mood TEXT CHECK (mood IN ('excited', 'productive', 'learning', 'struggling', 'accomplished')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Watching list (anime, series, movies)
CREATE TABLE IF NOT EXISTS watching_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('anime', 'series', 'movie')),
  status TEXT NOT NULL CHECK (status IN ('watching', 'completed', 'planned', 'dropped')),
  rating INTEGER CHECK (rating >= 1 AND rating <= 10),
  image_url TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Fun zone / hobbies
CREATE TABLE IF NOT EXISTS hobbies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  icon TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Milestones / achievements
CREATE TABLE IF NOT EXISTS milestones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  track_id UUID REFERENCES learning_tracks(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT,
  achieved_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE journey_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE watching_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE hobbies ENABLE ROW LEVEL SECURITY;
ALTER TABLE milestones ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "profiles_select_own" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "profiles_insert_own" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update_own" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "profiles_delete_own" ON profiles FOR DELETE USING (auth.uid() = id);
-- Allow public read for profiles (portfolio view)
CREATE POLICY "profiles_select_public" ON profiles FOR SELECT USING (true);

-- RLS Policies for learning_tracks
CREATE POLICY "tracks_select_own" ON learning_tracks FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "tracks_insert_own" ON learning_tracks FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "tracks_update_own" ON learning_tracks FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "tracks_delete_own" ON learning_tracks FOR DELETE USING (auth.uid() = user_id);
CREATE POLICY "tracks_select_public" ON learning_tracks FOR SELECT USING (true);

-- RLS Policies for journey_entries
CREATE POLICY "entries_select_own" ON journey_entries FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "entries_insert_own" ON journey_entries FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "entries_update_own" ON journey_entries FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "entries_delete_own" ON journey_entries FOR DELETE USING (auth.uid() = user_id);
CREATE POLICY "entries_select_public" ON journey_entries FOR SELECT USING (true);

-- RLS Policies for watching_items
CREATE POLICY "watching_select_own" ON watching_items FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "watching_insert_own" ON watching_items FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "watching_update_own" ON watching_items FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "watching_delete_own" ON watching_items FOR DELETE USING (auth.uid() = user_id);
CREATE POLICY "watching_select_public" ON watching_items FOR SELECT USING (true);

-- RLS Policies for hobbies
CREATE POLICY "hobbies_select_own" ON hobbies FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "hobbies_insert_own" ON hobbies FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "hobbies_update_own" ON hobbies FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "hobbies_delete_own" ON hobbies FOR DELETE USING (auth.uid() = user_id);
CREATE POLICY "hobbies_select_public" ON hobbies FOR SELECT USING (true);

-- RLS Policies for milestones
CREATE POLICY "milestones_select_own" ON milestones FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "milestones_insert_own" ON milestones FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "milestones_update_own" ON milestones FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "milestones_delete_own" ON milestones FOR DELETE USING (auth.uid() = user_id);
CREATE POLICY "milestones_select_public" ON milestones FOR SELECT USING (true);
