-- Seed data for testing the journey tracker
-- Run this script after running the schema migrations

-- Clear existing data (optional, for testing)
DELETE FROM subject_videos;
DELETE FROM learning_blogs;
DELETE FROM subject_resources;
DELETE FROM notes;
DELETE FROM daily_logs;
DELETE FROM personal_blogs;
DELETE FROM watchlist;
DELETE FROM hobbies;
DELETE FROM subjects;
DELETE FROM profile;

-- Insert profile data
INSERT INTO profile (name, codename, bio, location, email, github_url, linkedin_url, twitter_url, tryhackme_url, resume_url, tagline)
VALUES (
  'Dally',
  'astroroot',
  'Cybersecurity enthusiast and full-stack developer documenting my journey through tech in 2026. Passionate about ethical hacking, AI/ML, and building secure applications.',
  'India',
  'dally@astroroot.dev',
  'https://github.com/astroroot',
  'https://linkedin.com/in/dally-r',
  'https://x.com/astroroot',
  'https://tryhackme.com/p/astroroot',
  'https://example.com/resume.pdf',
  'Hacker. Developer. Learner.'
);

-- Insert subjects
INSERT INTO subjects (name, slug, description, color, icon, sort_order) VALUES
('AI/ML', 'ai-ml', 'Exploring artificial intelligence and machine learning concepts, from neural networks to LLMs', '#8b5cf6', '🤖', 1),
('Cyber Security', 'cyber-security', 'Learning ethical hacking, penetration testing, and security best practices', '#00ff9f', '🛡️', 2),
('DevOps', 'devops', 'Mastering CI/CD pipelines, containerization, and cloud infrastructure', '#3b82f6', '⚙️', 3),
('Frontend', 'frontend', 'Building modern web applications with React, Next.js, and cutting-edge frameworks', '#ec4899', '🎨', 4),
('DSA', 'dsa', 'Conquering data structures and algorithms for technical interviews', '#f59e0b', '📊', 5),
('Internships', 'internships', 'Documenting my internship experiences and learnings from real-world projects', '#10b981', '💼', 6);

-- Get subject IDs for reference
DO $$
DECLARE
  aiml_id uuid;
  cybersec_id uuid;
  devops_id uuid;
  frontend_id uuid;
  dsa_id uuid;
  internships_id uuid;
BEGIN
  SELECT id INTO aiml_id FROM subjects WHERE slug = 'ai-ml';
  SELECT id INTO cybersec_id FROM subjects WHERE slug = 'cyber-security';
  SELECT id INTO devops_id FROM subjects WHERE slug = 'devops';
  SELECT id INTO frontend_id FROM subjects WHERE slug = 'frontend';
  SELECT id INTO dsa_id FROM subjects WHERE slug = 'dsa';
  SELECT id INTO internships_id FROM subjects WHERE slug = 'internships';

  -- Insert videos for AI/ML
  INSERT INTO subject_videos (subject_id, title, youtube_url, duration, notes, completed) VALUES
  (aiml_id, 'Neural Networks Explained', 'https://youtube.com/watch?v=aircAruvnKk', '19:13', 'Great introduction to how neural networks work', true),
  (aiml_id, 'Introduction to Transformers', 'https://youtube.com/watch?v=wjZofJX0v4M', '45:30', 'Deep dive into transformer architecture', false),
  (aiml_id, 'Building LLMs from Scratch', 'https://youtube.com/watch?v=kCc8FmEb1nY', '1:32:15', 'Complete guide to understanding LLMs', false);

  -- Insert videos for Cyber Security
  INSERT INTO subject_videos (subject_id, title, youtube_url, duration, notes, completed) VALUES
  (cybersec_id, 'OWASP Top 10 Explained', 'https://youtube.com/watch?v=rWHvp7rUka8', '28:45', 'Understanding common web vulnerabilities', true),
  (cybersec_id, 'SQL Injection Tutorial', 'https://youtube.com/watch?v=ciNHn38EyRc', '15:22', 'Hands-on SQL injection techniques', true),
  (cybersec_id, 'Metasploit Framework Basics', 'https://youtube.com/watch?v=8lR27r8Y_ik', '42:10', 'Getting started with Metasploit', false);

  -- Insert videos for DevOps
  INSERT INTO subject_videos (subject_id, title, youtube_url, duration, notes, completed) VALUES
  (devops_id, 'Docker Tutorial for Beginners', 'https://youtube.com/watch?v=fqMOX6JJhGo', '51:16', 'Complete Docker crash course', true),
  (devops_id, 'Kubernetes Explained', 'https://youtube.com/watch?v=X48VuDVv0do', '1:08:33', 'K8s concepts and architecture', false);

  -- Insert learning blogs
  INSERT INTO learning_blogs (subject_id, title, slug, content, tags, published) VALUES
  (aiml_id, 'Understanding Backpropagation', 'understanding-backpropagation', 'Today I finally grasped how backpropagation works in neural networks. The key insight is that it is just the chain rule applied repeatedly...', ARRAY['neural-networks', 'deep-learning'], true),
  (cybersec_id, 'My First CTF Experience', 'my-first-ctf-experience', 'Participated in my first Capture The Flag competition today. Learned so much about web exploitation and privilege escalation...', ARRAY['ctf', 'hacking'], true),
  (frontend_id, 'Server Components in Next.js', 'server-components-nextjs', 'Explored React Server Components in Next.js 15. The mental model shift from client-side to server-first is fascinating...', ARRAY['nextjs', 'react'], true);

  -- Insert resources
  INSERT INTO subject_resources (subject_id, title, url, type, description) VALUES
  (aiml_id, 'Deep Learning Book', 'https://www.deeplearningbook.org/', 'book', 'Comprehensive textbook on deep learning'),
  (cybersec_id, 'HackTheBox Academy', 'https://academy.hackthebox.com/', 'course', 'Interactive cybersecurity learning platform'),
  (devops_id, 'Docker Documentation', 'https://docs.docker.com/', 'documentation', 'Official Docker docs'),
  (frontend_id, 'Next.js Documentation', 'https://nextjs.org/docs', 'documentation', 'Official Next.js documentation');

  -- Insert notes
  INSERT INTO notes (subject_id, title, content, category, tags) VALUES
  (cybersec_id, 'Common Linux Commands', 'ls -la, grep, find, chmod, netstat, nc...', 'tips', ARRAY['linux', 'commands']),
  (dsa_id, 'Binary Search Template', 'def binary_search(arr, target):\n    left, right = 0, len(arr) - 1...', 'general', ARRAY['algorithms', 'search']),
  (frontend_id, 'React Hooks Cheatsheet', 'useState, useEffect, useContext, useReducer...', 'tips', ARRAY['react', 'hooks']);

END $$;

-- Insert personal blogs
INSERT INTO personal_blogs (title, slug, content, excerpt, tags, published) VALUES
('Starting My 2026 Journey', 'starting-2026-journey', 
'This year I am committing to documenting everything I learn. No more silent learning - it is time to build in public and share my journey with the community.

I will be focusing on cybersecurity, AI/ML, and full-stack development. The goal is not just to learn, but to truly understand and be able to explain concepts to others.

Let the journey begin!', 
'Committing to documenting my tech journey in 2026',
ARRAY['journey', 'goals', 'learning'], true),

('Why I Chose Cybersecurity', 'why-cybersecurity',
'The moment I realized I wanted to pursue cybersecurity was during a college workshop on ethical hacking. The instructor demonstrated a simple SQL injection attack, and I was hooked.

There is something incredibly fascinating about understanding how systems work at a deep level and being able to find creative ways to break (and fix) them.

Security is not just about protecting systems - it is about understanding the human element, thinking like an attacker, and always staying curious.',
'My journey into the world of ethical hacking',
ARRAY['cybersecurity', 'career', 'personal'], true);

-- Insert watchlist items
INSERT INTO watchlist (title, type, status, current_episode, total_episodes, rating, watch_url, poster_url, notes) VALUES
('One Piece', 'anime', 'watching', '1050', '1100+', 5, 'https://www.crunchyroll.com/one-piece', 'https://image.tmdb.org/t/p/w500/cMD9Ygz11zjJzAovURpO75Qg7rT.jpg', 'Epic adventure! Currently in the Egghead arc'),
('Mr. Robot', 'series', 'watching', 'S3E5', 'S4E13', 5, 'https://www.amazon.com/Mr-Robot/dp/B00YBX664Q', 'https://image.tmdb.org/t/p/w500/oKIBhzZzDX07SoE2bOLhq2EE8rf.jpg', 'Mind-blowing hacker series. The realism is incredible'),
('Attack on Titan', 'anime', 'completed', '87', '87', 5, 'https://www.crunchyroll.com/attack-on-titan', 'https://image.tmdb.org/t/p/w500/hTP1DtLGFamjfu8WqjnuQdP1n4i.jpg', 'Finished! What an ending'),
('The Matrix', 'movie', 'plan-to-watch', NULL, NULL, NULL, 'https://www.netflix.com', 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg', 'Classic hacker movie - need to rewatch');

-- Insert hobbies
INSERT INTO hobbies (name, category, description, image_url, sort_order) VALUES
('Music Production', 'music', 'Creating beats and electronic music in FL Studio', 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400', 1),
('Coffee Brewing', 'coffee+tea', 'Exploring different brewing methods and coffee beans', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400', 2),
('Reading Tech Books', 'reading', 'Always have a technical book on my nightstand', 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400', 3),
('Basketball', 'sports', 'Weekly pickup games at the local court', 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400', 4),
('Volleyball', 'sports', 'Beach volleyball enthusiast', 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=400', 5),
('Foosball', 'sports', 'Office foosball champion', 'https://images.unsplash.com/photo-1534158914592-062992fbe900?w=400', 6),
('Pool/Billiards', 'sports', 'Practicing trick shots', 'https://images.unsplash.com/photo-1604147706283-d7119b5b822c?w=400', 7);

-- Insert daily logs
INSERT INTO daily_logs (log_date, title, description, mood, achievements, subjects) VALUES
('2026-01-02', 'First Day of 2026', 'Started the year strong with setting up this documentation system', 'motivated', ARRAY['Built journey tracker', 'Learned Next.js Server Components'], ARRAY['frontend', 'devops']),
('2026-01-03', 'Deep Dive into Neural Networks', 'Spent the day understanding backpropagation and gradient descent', 'focused', ARRAY['Completed 3 videos on neural networks', 'Built a simple perceptron'], ARRAY['ai-ml']);
