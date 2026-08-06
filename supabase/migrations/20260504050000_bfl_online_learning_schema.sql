-- Beatbox Future Lab Online Learning Backend
-- Safe namespace: bfl_*
-- Does not overwrite Maschine OS tables.

create extension if not exists "pgcrypto";

-- ============================================================
-- Organizations / Jugendzentren
-- ============================================================

create table if not exists public.bfl_organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text,
  contact_email text,
  contact_person text,
  notes text,
  created_at timestamptz not null default now()
);

-- ============================================================
-- Members
-- ============================================================

create table if not exists public.bfl_members (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  organization_id uuid references public.bfl_organizations(id) on delete set null,
  role text not null default 'participant'
    check (role in ('admin', 'facilitator', 'participant')),
  display_name text,
  age_group text,
  created_at timestamptz not null default now(),
  unique(user_id)
);

-- ============================================================
-- Courses / Lernpfade
-- ============================================================

create table if not exists public.bfl_courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  level text default 'beginner',
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ============================================================
-- Lessons / Video-Tutorials
-- ============================================================

create table if not exists public.bfl_lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.bfl_courses(id) on delete cascade,
  title text not null,
  description text,
  video_url text,
  video_provider text default 'youtube',
  duration_minutes integer,
  lesson_type text not null default 'video'
    check (lesson_type in ('video', 'text', 'challenge', 'live')),
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ============================================================
-- Progress
-- ============================================================

create table if not exists public.bfl_lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id uuid not null references public.bfl_lessons(id) on delete cascade,
  completed boolean not null default false,
  completed_at timestamptz,
  progress_percent integer not null default 0 check (progress_percent >= 0 and progress_percent <= 100),
  updated_at timestamptz not null default now(),
  unique(user_id, lesson_id)
);

-- ============================================================
-- Challenges
-- ============================================================

create table if not exists public.bfl_challenges (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  instructions text,
  difficulty text default 'easy',
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.bfl_challenge_submissions (
  id uuid primary key default gen_random_uuid(),
  challenge_id uuid not null references public.bfl_challenges(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  media_url text,
  caption text,
  feedback text,
  status text not null default 'submitted'
    check (status in ('submitted', 'reviewed', 'approved', 'needs_work')),
  created_at timestamptz not null default now()
);

-- ============================================================
-- Video Library
-- ============================================================

create table if not exists public.bfl_video_library (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  artist text,
  source_url text not null,
  provider text default 'youtube',
  category text default 'inspiration',
  description text,
  is_public boolean not null default true,
  created_at timestamptz not null default now()
);

-- ============================================================
-- Contact Requests
-- ============================================================

create table if not exists public.bfl_contact_requests (
  id uuid primary key default gen_random_uuid(),
  organization_name text,
  contact_name text,
  email text not null,
  phone text,
  city text,
  requested_format text,
  group_size text,
  age_group text,
  message text,
  status text not null default 'new'
    check (status in ('new', 'contacted', 'planned', 'closed')),
  created_at timestamptz not null default now()
);

-- ============================================================
-- RLS
-- ============================================================

alter table public.bfl_organizations enable row level security;
alter table public.bfl_members enable row level security;
alter table public.bfl_courses enable row level security;
alter table public.bfl_lessons enable row level security;
alter table public.bfl_lesson_progress enable row level security;
alter table public.bfl_challenges enable row level security;
alter table public.bfl_challenge_submissions enable row level security;
alter table public.bfl_video_library enable row level security;
alter table public.bfl_contact_requests enable row level security;

-- Public read for published learning content

create policy "Public can read published bfl courses"
on public.bfl_courses
for select
using (is_published = true);

create policy "Public can read published bfl lessons"
on public.bfl_lessons
for select
using (is_published = true);

create policy "Public can read published bfl challenges"
on public.bfl_challenges
for select
using (is_published = true);

create policy "Public can read public bfl videos"
on public.bfl_video_library
for select
using (is_public = true);

-- Contact form insert

create policy "Anyone can create bfl contact request"
on public.bfl_contact_requests
for insert
with check (true);

-- Members can read their own member row

create policy "Users can read own bfl member"
on public.bfl_members
for select
using (auth.uid() = user_id);

create policy "Users can update own bfl member"
on public.bfl_members
for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

-- Progress: users manage own progress

create policy "Users can read own bfl progress"
on public.bfl_lesson_progress
for select
using (auth.uid() = user_id);

create policy "Users can insert own bfl progress"
on public.bfl_lesson_progress
for insert
with check (auth.uid() = user_id);

create policy "Users can update own bfl progress"
on public.bfl_lesson_progress
for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

-- Challenge submissions: users manage own submissions

create policy "Users can read own bfl submissions"
on public.bfl_challenge_submissions
for select
using (auth.uid() = user_id);

create policy "Users can create own bfl submissions"
on public.bfl_challenge_submissions
for insert
with check (auth.uid() = user_id);

create policy "Users can update own bfl submissions"
on public.bfl_challenge_submissions
for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

-- ============================================================
-- Seed Content
-- ============================================================

insert into public.bfl_courses (title, slug, description, level, is_published, sort_order)
values
  ('Beatbox Basics', 'beatbox-basics', 'Grundsounds, Atem, Rhythmus und erste Patterns.', 'beginner', true, 1),
  ('Rhythmus & Timing', 'rhythmus-timing', 'Groove, Tempo, Call-and-Response und Gruppenübungen.', 'beginner', true, 2),
  ('Voice Control', 'voice-control', 'Stimme, Ausdruck, Dynamik und Performance-Mut.', 'intermediate', true, 3),
  ('Content & KI Lab', 'content-ki-lab', 'Kreative Videoideen, Storytelling und KI-gestützte Aufgaben.', 'intermediate', true, 4)
on conflict (slug) do nothing;

insert into public.bfl_challenges (title, description, instructions, difficulty, is_published)
values
  ('7-Tage Beatbox Challenge', 'Jeden Tag ein kurzer Sound oder Rhythmus.', 'Nimm täglich einen kurzen Clip auf und lade dein bestes Ergebnis hoch.', 'easy', true),
  ('Call & Response Gruppe', 'Eine Person gibt einen Rhythmus vor, die Gruppe antwortet.', 'Erstellt als Gruppe eine kurze Call-and-Response-Routine.', 'easy', true),
  ('Future Lab Performance', 'Beatbox + Stimme + kreative Story.', 'Entwickle eine 30–60 Sekunden Performance mit Beatbox und eigener Idee.', 'medium', true)
on conflict do nothing;

insert into public.bfl_video_library (title, artist, source_url, category, description, is_public)
values
  ('I Don’t Wanna Know #beatbox', 'Improver', 'https://www.youtube.com/watch?v=nonsdlm7xG4', 'inspiration', 'Melodische Beatbox-Inspiration für Jugendliche.', true)
on conflict do nothing;
