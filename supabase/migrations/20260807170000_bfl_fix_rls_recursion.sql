-- Fix "infinite recursion detected in policy for relation bfl_members".
--
-- The org-teammates and admin-read policies on bfl_members queried
-- bfl_members from inside their own USING clause. Postgres re-applies RLS
-- to that inner query, which hits the same policies again — a genuine
-- infinite recursion that Postgres detects and rejects with a 500 on
-- every single request. This has been breaking the entire app (login,
-- module list, admin pages, org management) since 20260807140000 was
-- pushed: every read of bfl_members failed, and everything else that
-- checks "is this user an admin" does so via a subquery on bfl_members
-- too, so the breakage cascaded to bfl_organizations, bfl_courses,
-- bfl_lessons and bfl_live_sessions as well.
--
-- Fix: two SECURITY DEFINER helper functions (same proven pattern as
-- bfl_has_active_access, which was never broken because SECURITY DEFINER
-- functions bypass RLS on their internal queries) and swap every raw
-- "exists (select 1 from bfl_members ...)" policy over to call them.

create or replace function public.bfl_is_admin(p_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.bfl_members
    where user_id = p_user_id and role = 'admin'
  );
$$;

create or replace function public.bfl_my_organization_id(p_user_id uuid)
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select organization_id from public.bfl_members where user_id = p_user_id limit 1;
$$;

grant execute on function public.bfl_is_admin(uuid) to authenticated;
grant execute on function public.bfl_my_organization_id(uuid) to authenticated;

-- bfl_members: the two recursive policies.

drop policy if exists "Members can read teammates in own bfl organization" on public.bfl_members;
drop policy if exists "Admins can read all bfl members" on public.bfl_members;

create policy "Members can read teammates in own bfl organization"
on public.bfl_members
for select
to authenticated
using (
  organization_id is not null
  and organization_id = public.bfl_my_organization_id(auth.uid())
);

create policy "Admins can read all bfl members"
on public.bfl_members
for select
to authenticated
using (public.bfl_is_admin(auth.uid()));

-- bfl_organizations: admin insert/update (from 20260807120000).

drop policy if exists "Admins can insert bfl organizations" on public.bfl_organizations;
drop policy if exists "Admins can update bfl organizations" on public.bfl_organizations;

create policy "Admins can insert bfl organizations"
on public.bfl_organizations
for insert
to authenticated
with check (public.bfl_is_admin(auth.uid()));

create policy "Admins can update bfl organizations"
on public.bfl_organizations
for update
to authenticated
using (public.bfl_is_admin(auth.uid()))
with check (public.bfl_is_admin(auth.uid()));

-- bfl_courses / bfl_lessons / bfl_live_sessions: admin "for all" policies.

drop policy if exists "Admins can manage bfl courses" on public.bfl_courses;
create policy "Admins can manage bfl courses"
on public.bfl_courses
for all
to authenticated
using (public.bfl_is_admin(auth.uid()))
with check (public.bfl_is_admin(auth.uid()));

drop policy if exists "Admins can manage bfl lessons" on public.bfl_lessons;
create policy "Admins can manage bfl lessons"
on public.bfl_lessons
for all
to authenticated
using (public.bfl_is_admin(auth.uid()))
with check (public.bfl_is_admin(auth.uid()));

drop policy if exists "Admins can manage bfl live sessions" on public.bfl_live_sessions;
create policy "Admins can manage bfl live sessions"
on public.bfl_live_sessions
for all
to authenticated
using (public.bfl_is_admin(auth.uid()))
with check (public.bfl_is_admin(auth.uid()));
