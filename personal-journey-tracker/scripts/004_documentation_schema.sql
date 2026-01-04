-- Drop old tables
DROP TABLE IF EXISTS journal_entries CASCADE;
DROP TABLE IF EXISTS watching CASCADE;
DROP TABLE IF EXISTS hobbies CASCADE;
DROP TABLE IF EXISTS learning_tracks CASCADE;
DROP TABLE IF EXISTS profile CASCADE;

-- Profile for astroroot (Dally)
CREATE TABLE profile (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL DEFAULT 'Dally R',
  codename TEXT NOT NULL DEFAULT 'astroroot',
  tagline TEXT,
  bio TEXT,
  location TEXT,
  email TEXT,
  phone TEXT,
  github_url TEXT,
  linkedin_url TEXT,
  twitter_url TEXT,
  tryhackme_url TEXT,
  resume_url TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Subjects (AI/ML, Cyber Security, DevOps, Frontend, DSA, Internships)
CREATE TABLE subjects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  color TEXT NOT NULL, -- subject-specific color
  icon TEXT, -- emoji or icon name
  sort_order INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Videos for each subject (YouTube links)
CREATE TABLE subject_videos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  youtube_url TEXT NOT NULL,
  thumbnail_url TEXT,
  duration TEXT,
  completed BOOLEAN DEFAULT FALSE,
  notes TEXT,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Learning blogs (what I learned)
CREATE TABLE learning_blogs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  content TEXT NOT NULL,
  tags TEXT[],
  published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Resources for each subject
CREATE TABLE subject_resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  url TEXT,
  type TEXT, -- article, documentation, tool, course, etc.
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Notes with categories
CREATE TABLE notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL, -- personal, classroom, quick-notes, etc.
  tags TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Calendar/Daily logs
CREATE TABLE daily_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  log_date DATE NOT NULL,
  title TEXT,
  description TEXT,
  subjects TEXT[], -- array of subject slugs
  achievements TEXT[],
  mood TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Personal/Experience blogs
CREATE TABLE personal_blogs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT,
  tags TEXT[],
  published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Watchlist (anime, series, movies)
CREATE TABLE watchlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  type TEXT NOT NULL, -- anime, series, movie
  poster_url TEXT,
  watch_url TEXT,
  status TEXT NOT NULL, -- watching, completed, plan-to-watch
  rating INTEGER,
  notes TEXT,
  current_episode TEXT,
  total_episodes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Hobbies
CREATE TABLE hobbies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL, -- music, coffee-tea, reading, sports
  description TEXT,
  image_url TEXT,
  sort_order INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default profile
INSERT INTO profile (name, codename, tagline, email, phone, github_url, linkedin_url)
VALUES (
  'Dally R',
  'astroroot',
  'Hacker. Builder. Explorer.',
  'dally.r23csai@nst.rishihood.edu.in',
  '+918438081209',
  'https://github.com/dally',
  'https://www.linkedin.com/in/dally'
);

-- Insert subjects with colors
INSERT INTO subjects (name, slug, description, color, icon, sort_order) VALUES
  ('AI/ML', 'ai-ml', 'Artificial Intelligence and Machine Learning', '#8b5cf6', '🤖', 1),
  ('Cyber Security', 'cyber-security', 'Security, Hacking, and Defense', '#10b981', '🔐', 2),
  ('DevOps', 'devops', 'Infrastructure, Deployment, and Automation', '#3b82f6', '⚙️', 3),
  ('Frontend', 'frontend', 'UI/UX and Web Development', '#f59e0b', '🎨', 4),
  ('DSA', 'dsa', 'Data Structures and Algorithms', '#ef4444', '🧮', 5),
  ('Internships', 'internships', 'Work Experience and Projects', '#06b6d4', '💼', 6);

-- Enable RLS
ALTER TABLE profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE subject_videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE subject_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE personal_blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE watchlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE hobbies ENABLE ROW LEVEL SECURITY;

-- Create policies (allow all since this is personal)
CREATE POLICY "Allow all on profile" ON profile FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on subjects" ON subjects FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on subject_videos" ON subject_videos FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on learning_blogs" ON learning_blogs FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on subject_resources" ON subject_resources FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on notes" ON notes FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on daily_logs" ON daily_logs FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on personal_blogs" ON personal_blogs FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on watchlist" ON watchlist FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on hobbies" ON hobbies FOR ALL USING (true) WITH CHECK (true);
