-- Extend bfl_members with fields needed by the app
-- (avatar_url, points, full_name were previously in the old 'profiles' table)

alter table public.bfl_members
  add column if not exists full_name text,
  add column if not exists avatar_url text,
  add column if not exists points integer not null default 0,
  add column if not exists updated_at timestamptz not null default now();

-- Index for leaderboard queries
create index if not exists bfl_members_points_idx on public.bfl_members (points desc);
