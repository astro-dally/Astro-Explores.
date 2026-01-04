-- Personal Journey Tracker Schema (No Auth Required)
-- This is a single-user personal portfolio/tracker

-- Drop old tables if they exist (start fresh)
DROP TABLE IF EXISTS milestones CASCADE;
DROP TABLE IF EXISTS hobbies CASCADE;
DROP TABLE IF EXISTS watching_items CASCADE;
DROP TABLE IF EXISTS journey_entries CASCADE;
DROP TABLE IF EXISTS learning_tracks CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;

-- Personal profile (single user)
CREATE TABLE profile (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1), -- Ensures only one row
  name TEXT NOT NULL DEFAULT 'Your Name',
  title TEXT DEFAULT 'Tech Explorer',
  bio TEXT,
  avatar_url TEXT,
  github_url TEXT,
  linkedin_url TEXT,
  twitter_url TEXT,
  email TEXT,
  location TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Learning tracks
CREATE TABLE learning_tracks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  icon TEXT NOT NULL,
  color TEXT NOT NULL,
  description TEXT,
  progress INTEGER DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Journey entries/logs
CREATE TABLE journey_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  track_id UUID REFERENCES learning_tracks(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  tags TEXT[],
  mood TEXT CHECK (mood IN ('excited', 'productive', 'learning', 'struggling', 'accomplished')),
  is_milestone BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Watching list
CREATE TABLE watching_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('anime', 'series', 'movie', 'documentary')),
  status TEXT NOT NULL CHECK (status IN ('watching', 'completed', 'planned', 'dropped')),
  rating INTEGER CHECK (rating >= 1 AND rating <= 10),
  image_url TEXT,
  notes TEXT,
  current_episode TEXT,
  total_episodes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Hobbies / Fun zone
CREATE TABLE hobbies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  icon TEXT NOT NULL,
  color TEXT NOT NULL,
  description TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Disable RLS for personal use (no auth needed)
ALTER TABLE profile DISABLE ROW LEVEL SECURITY;
ALTER TABLE learning_tracks DISABLE ROW LEVEL SECURITY;
ALTER TABLE journey_entries DISABLE ROW LEVEL SECURITY;
ALTER TABLE watching_items DISABLE ROW LEVEL SECURITY;
ALTER TABLE hobbies DISABLE ROW LEVEL SECURITY;

-- Insert default profile
INSERT INTO profile (name, title, bio, github_url, linkedin_url, twitter_url, location) 
VALUES (
  'Your Name',
  'Tech Explorer | 2026 Journey',
  'Documenting my exploration through AI/ML, Cyber Security, DevOps, Frontend, DSA, and beyond. Welcome to my journey!',
  'https://github.com/yourusername',
  'https://linkedin.com/in/yourusername',
  'https://twitter.com/yourusername',
  'Earth, Milky Way'
);

-- Insert default learning tracks
INSERT INTO learning_tracks (name, slug, icon, color, description, sort_order) VALUES
  ('AI / ML', 'ai-ml', 'brain', 'violet', 'Deep learning, neural networks, LLMs, and intelligent systems', 1),
  ('Cyber Security', 'cyber-security', 'shield', 'emerald', 'Ethical hacking, penetration testing, and security research', 2),
  ('DevOps', 'devops', 'server', 'orange', 'CI/CD, containerization, Kubernetes, and cloud infrastructure', 3),
  ('Frontend', 'frontend', 'layout', 'blue', 'React, Next.js, animations, and modern web experiences', 4),
  ('DSA', 'dsa', 'code', 'pink', 'Data structures, algorithms, and competitive programming', 5),
  ('Internships', 'internships', 'briefcase', 'indigo', 'Real-world experience, projects, and career milestones', 6);

-- Insert sample watching items
INSERT INTO watching_items (title, type, status, rating, notes, current_episode, total_episodes) VALUES
  ('One Piece', 'anime', 'watching', 10, 'The greatest adventure of all time. Currently in Egghead arc!', 'Episode 1120', '1200+'),
  ('Mr. Robot', 'series', 'watching', 9, 'Mind-bending hacker drama. Elliot is incredible.', 'Season 2', '4 Seasons');

-- Insert sample hobbies
INSERT INTO hobbies (name, icon, color, description, sort_order) VALUES
  ('Gaming', 'gamepad', 'purple', 'PC & console gaming adventures', 1),
  ('Music', 'music', 'emerald', 'Discovering new artists & vibes', 2),
  ('Coffee', 'coffee', 'amber', 'Specialty brews enthusiast', 3),
  ('Reading', 'book', 'indigo', 'Tech books & sci-fi novels', 4);
