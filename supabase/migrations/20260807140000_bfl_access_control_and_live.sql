-- Beatbox Future Lab: paid-access gating + Friday Live feature.
--
-- Business model (from PricingPage.tsx): Jugendzentren pay per workshop or a
-- monthly "Vor-Ort + Online" plan that includes tutorial videos, Friday Live
-- and uploads. Admin (Tolga) always has full access. New self-registered
-- Jugendzentren get a 14-day trial so they can evaluate before paying;
-- Tolga flips them to 'active' by hand once invoiced (no Stripe yet, matches
-- the "Zahlung per Rechnung" note already on the pricing page).
--
-- Also fixes two dead features found while wiring this up:
--   1. Friday Live queried a `live_sessions` table that does not exist
--      anywhere in this database — the page has been silently broken.
--   2. bfl_courses/bfl_lessons had no admin write policy, so the "publish"
--      toggle in AdminModulesPage has been failing silently, and
--      bfl_members had no policy letting a facilitator see their own
--      group's participants or an admin see all members.

-- ============================================================
-- 1. Subscription fields on the org (source of truth for access)
-- ============================================================

alter table public.bfl_organizations
  add column if not exists subscription_status text not null default 'trial'
    check (subscription_status in ('trial', 'active', 'paused', 'cancelled')),
  add column if not exists trial_ends_at timestamptz;

-- Org-less participants (self-signup, not tied to a Jugendzentrum) get their
-- own individual trial window instead.
alter table public.bfl_members
  add column if not exists access_trial_ends_at timestamptz;

-- ============================================================
-- 2. Signup trigger: start a 14-day trial for new facilitator orgs and
--    for org-less participants.
-- ============================================================

create or replace function public.handle_new_bfl_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  meta jsonb := new.raw_user_meta_data;
  account_type text := meta->>'account_type';
  org_name text := nullif(trim(meta->>'organization_name'), '');
  org_city text := nullif(trim(meta->>'organization_city'), '');
  org_contact text := nullif(trim(meta->>'organization_contact'), '');
  resolved_org_id uuid;
  assigned_role text := 'participant';
  member_trial_ends_at timestamptz := null;
begin
  if account_type = 'facilitator' and org_name is not null then
    select id into resolved_org_id
    from public.bfl_organizations
    where lower(name) = lower(org_name)
      and coalesce(lower(city), '') = coalesce(lower(org_city), '')
    limit 1;

    if resolved_org_id is null then
      insert into public.bfl_organizations (
        name, city, contact_person, contact_email,
        subscription_status, trial_ends_at
      )
      values (
        org_name, org_city, org_contact, new.email,
        'trial', now() + interval '14 days'
      )
      returning id into resolved_org_id;
    end if;

    assigned_role := 'facilitator';
  else
    member_trial_ends_at := now() + interval '14 days';
  end if;

  insert into public.bfl_members (
    user_id,
    display_name,
    role,
    organization_id,
    access_trial_ends_at
  )
  values (
    new.id,
    coalesce(meta->>'display_name', split_part(new.email, '@', 1)),
    assigned_role,
    resolved_org_id,
    member_trial_ends_at
  )
  on conflict (user_id) do nothing;

  return new;
end;
$$;

-- ============================================================
-- 3. Access-check helper. Single source of truth, used by RLS
--    policies below and callable as an RPC from the client so the
--    UI can show/hide the paywall without duplicating the date math.
-- ============================================================

create or replace function public.bfl_has_active_access(p_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (
      select true
      from public.bfl_members m
      left join public.bfl_organizations o on o.id = m.organization_id
      where m.user_id = p_user_id
        and (
          m.role = 'admin'
          or (o.id is not null and o.subscription_status = 'active')
          or (o.id is not null and o.subscription_status = 'trial'
              and (o.trial_ends_at is null or o.trial_ends_at > now()))
          or (o.id is null and m.access_trial_ends_at is not null
              and m.access_trial_ends_at > now())
        )
      limit 1
    ),
    false
  );
$$;

grant execute on function public.bfl_has_active_access(uuid) to authenticated;

-- ============================================================
-- 4. bfl_members: let facilitators see their own group, and admins
--    see everyone (needed for FacilitatorPage, RankingPage and the
--    admin dashboard member count — none of these worked before,
--    since only "read own row" existed).
-- ============================================================

create policy "Members can read teammates in own bfl organization"
on public.bfl_members
for select
to authenticated
using (
  organization_id is not null
  and organization_id in (
    select organization_id from public.bfl_members where user_id = auth.uid()
  )
);

create policy "Admins can read all bfl members"
on public.bfl_members
for select
to authenticated
using (
  exists (
    select 1 from public.bfl_members m
    where m.user_id = auth.uid() and m.role = 'admin'
  )
);

-- ============================================================
-- 5. bfl_courses / bfl_lessons: gate the actual paid curriculum
--    behind active access. Admins keep full read/write for content
--    management (previously missing entirely — publish toggle in
--    AdminModulesPage was a no-op).
-- ============================================================

drop policy if exists "Public can read published bfl courses" on public.bfl_courses;
drop policy if exists "Public can read published bfl lessons" on public.bfl_lessons;

create policy "Members with active access can read bfl courses"
on public.bfl_courses
for select
to authenticated
using (is_published = true and public.bfl_has_active_access(auth.uid()));

create policy "Admins can manage bfl courses"
on public.bfl_courses
for all
to authenticated
using (
  exists (select 1 from public.bfl_members m where m.user_id = auth.uid() and m.role = 'admin')
)
with check (
  exists (select 1 from public.bfl_members m where m.user_id = auth.uid() and m.role = 'admin')
);

create policy "Members with active access can read bfl lessons"
on public.bfl_lessons
for select
to authenticated
using (is_published = true and public.bfl_has_active_access(auth.uid()));

create policy "Admins can manage bfl lessons"
on public.bfl_lessons
for all
to authenticated
using (
  exists (select 1 from public.bfl_members m where m.user_id = auth.uid() and m.role = 'admin')
)
with check (
  exists (select 1 from public.bfl_members m where m.user_id = auth.uid() and m.role = 'admin')
);

-- ============================================================
-- 6. Challenge submissions (uploads) are part of the paid plan too —
--    require active access to submit. Reading/updating your own
--    submission stays unrestricted (existing policies untouched).
-- ============================================================

drop policy if exists "Users can create own bfl submissions" on public.bfl_challenge_submissions;

create policy "Members with active access can create bfl submissions"
on public.bfl_challenge_submissions
for insert
to authenticated
with check (auth.uid() = user_id and public.bfl_has_active_access(auth.uid()));

-- ============================================================
-- 7. Friday Live: the feature the app already had UI for, pointed at
--    a table (`live_sessions`) that was never created. Build the real
--    thing under the bfl_ namespace, plus a registration table so
--    members can actually RSVP ("live anmelden").
-- ============================================================

create table if not exists public.bfl_live_sessions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  session_date date,
  start_time time,
  end_time time,
  meeting_url text,
  replay_url text,
  theme text,
  homework text,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.bfl_live_registrations (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.bfl_live_sessions(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (session_id, user_id)
);

alter table public.bfl_live_sessions enable row level security;
alter table public.bfl_live_registrations enable row level security;

create policy "Members with active access can read bfl live sessions"
on public.bfl_live_sessions
for select
to authenticated
using (is_published = true and public.bfl_has_active_access(auth.uid()));

create policy "Admins can manage bfl live sessions"
on public.bfl_live_sessions
for all
to authenticated
using (
  exists (select 1 from public.bfl_members m where m.user_id = auth.uid() and m.role = 'admin')
)
with check (
  exists (select 1 from public.bfl_members m where m.user_id = auth.uid() and m.role = 'admin')
);

create policy "Users can read own bfl live registrations"
on public.bfl_live_registrations
for select
to authenticated
using (auth.uid() = user_id);

create policy "Members with active access can register for bfl live sessions"
on public.bfl_live_registrations
for insert
to authenticated
with check (auth.uid() = user_id and public.bfl_has_active_access(auth.uid()));

create policy "Users can cancel own bfl live registration"
on public.bfl_live_registrations
for delete
to authenticated
using (auth.uid() = user_id);

-- Seed the next two Friday sessions so the page has real content on launch.

insert into public.bfl_live_sessions (title, description, session_date, start_time, end_time, theme, homework, is_published)
values
  (
    'Friday Live Lab #1',
    'Gemeinsames Live-Training: Grundsounds auffrischen und die Woche gemeinsam abschließen.',
    date '2026-08-14',
    '17:00', '18:00',
    'Grundsounds & Warm-up',
    'Übe die drei Grundsounds (B, T, K) jeweils 5 Minuten vor der Session.',
    true
  ),
  (
    'Friday Live Lab #2',
    'Patterns kombinieren und erste Freestyle-Versuche gemeinsam in der Gruppe.',
    date '2026-08-21',
    '17:00', '18:00',
    'Patterns & Freestyle',
    'Bring dein liebstes Pattern aus Modul 4 mit, um es live vorzuführen.',
    true
  )
on conflict do nothing;
