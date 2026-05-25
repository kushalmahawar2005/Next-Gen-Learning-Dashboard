// Setup script to create the courses table and seed data via Supabase
// Run with: node scripts/setup-db.mjs

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://wmnrknlyiwdwinpvgobz.supabase.co';
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_60ujNFWyiF4ysgsI3ruWFw_SrH-cpa0';

const SQL = `
CREATE TABLE IF NOT EXISTS courses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  progress INTEGER NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  icon_name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read access" ON courses;
CREATE POLICY "Allow public read access" ON courses
  FOR SELECT USING (true);

INSERT INTO courses (title, progress, icon_name) VALUES
  ('Advanced React Patterns', 75, 'code'),
  ('TypeScript Mastery', 42, 'file-code-2'),
  ('System Design Fundamentals', 88, 'layout-dashboard'),
  ('Data Structures & Algorithms', 30, 'binary')
ON CONFLICT DO NOTHING;
`;

console.log('='.repeat(60));
console.log('📋 SUPABASE DATABASE SETUP');
console.log('='.repeat(60));
console.log('');
console.log('The courses table does not exist in your Supabase project.');
console.log('You need to create it manually via the Supabase Dashboard.');
console.log('');
console.log('Steps:');
console.log('1. Go to: https://supabase.com/dashboard');
console.log('2. Open your project');
console.log('3. Click "SQL Editor" in the left sidebar');
console.log('4. Click "New query"');
console.log('5. Paste the following SQL and click "Run":');
console.log('');
console.log('-'.repeat(60));
console.log(SQL);
console.log('-'.repeat(60));
console.log('');
console.log('After running this SQL, refresh http://localhost:3000');
console.log('Your dashboard will show the course cards!');
console.log('='.repeat(60));
