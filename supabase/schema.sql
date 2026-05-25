-- Create the courses table
CREATE TABLE IF NOT EXISTS courses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  progress INTEGER NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  icon_name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows anyone to read courses
CREATE POLICY "Allow public read access" ON courses
  FOR SELECT USING (true);

-- Seed data: Insert 4 mock courses
INSERT INTO courses (title, progress, icon_name) VALUES
  ('Advanced React Patterns', 75, 'code'),
  ('TypeScript Mastery', 42, 'file-code-2'),
  ('System Design Fundamentals', 88, 'layout-dashboard'),
  ('Data Structures & Algorithms', 30, 'binary');
