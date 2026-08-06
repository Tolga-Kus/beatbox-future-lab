-- Auth event log for admin notifications
-- Stores signup/login events so the admin can be notified

create table if not exists public.bfl_auth_events (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references auth.users(id) on delete set null,
  email       text,
  event_type  text not null
              check (event_type in ('signup', 'login', 'logout', 'password_reset')),
  user_agent  text,
  created_at  timestamptz not null default now()
);

-- Index for admin dashboard queries
create index if not exists bfl_auth_events_created_at_idx
  on public.bfl_auth_events (created_at desc);

create index if not exists bfl_auth_events_event_type_idx
  on public.bfl_auth_events (event_type);

alter table public.bfl_auth_events enable row level security;

-- Users can insert their own events (signup / login tracking)
create policy "Users can log own auth events"
on public.bfl_auth_events
for insert
with check (auth.uid() = user_id);

-- Admins can read all events (add admin check once RLS roles are set up)
create policy "Admin can read all auth events"
on public.bfl_auth_events
for select
using (
  exists (
    select 1 from public.bfl_members m
    where m.user_id = auth.uid()
      and m.role = 'admin'
  )
);
