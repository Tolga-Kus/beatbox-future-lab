-- Allow Jugendzentren (facilitators) to self-register during signup, and lock
-- down the RLS gaps that this change would otherwise open up.

-- ============================================================
-- 1. bfl_organizations had RLS enabled but zero policies, so the
--    app's own org lookups (AuthContext, admin dashboard, ranking,
--    facilitator page) were silently returning nothing.
-- ============================================================

create policy "Authenticated can read bfl organizations"
on public.bfl_organizations
for select
to authenticated
using (true);

create policy "Admins can insert bfl organizations"
on public.bfl_organizations
for insert
to authenticated
with check (
  exists (
    select 1 from public.bfl_members m
    where m.user_id = auth.uid() and m.role = 'admin'
  )
);

create policy "Admins can update bfl organizations"
on public.bfl_organizations
for update
to authenticated
using (
  exists (
    select 1 from public.bfl_members m
    where m.user_id = auth.uid() and m.role = 'admin'
  )
)
with check (
  exists (
    select 1 from public.bfl_members m
    where m.user_id = auth.uid() and m.role = 'admin'
  )
);

-- ============================================================
-- 2. Signup trigger: read account_type/organization_* from the
--    auth signup metadata. Facilitator signups find-or-create their
--    Jugendzentrum and get role='facilitator' attached to it.
--    Runs as SECURITY DEFINER so it can create the org row even
--    though regular users may not INSERT into bfl_organizations directly.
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
begin
  if account_type = 'facilitator' and org_name is not null then
    select id into resolved_org_id
    from public.bfl_organizations
    where lower(name) = lower(org_name)
      and coalesce(lower(city), '') = coalesce(lower(org_city), '')
    limit 1;

    if resolved_org_id is null then
      insert into public.bfl_organizations (name, city, contact_person, contact_email)
      values (org_name, org_city, org_contact, new.email)
      returning id into resolved_org_id;
    end if;

    assigned_role := 'facilitator';
  end if;

  insert into public.bfl_members (
    user_id,
    display_name,
    role,
    organization_id
  )
  values (
    new.id,
    coalesce(meta->>'display_name', split_part(new.email, '@', 1)),
    assigned_role,
    resolved_org_id
  )
  on conflict (user_id) do nothing;

  return new;
end;
$$;

-- ============================================================
-- 3. "Users can update own bfl member" (existing policy) lets any
--    signed-in user PATCH their own row with no column restriction —
--    including role and organization_id. Since facilitator status
--    is now attainable by anyone who fills in an org name, that
--    policy would let a participant promote themselves to admin or
--    hop into another Jugendzentrum. Revert those two columns
--    server-side unless the change was made by an admin.
-- ============================================================

create or replace function public.guard_bfl_member_privileged_fields()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  acting_is_admin boolean;
begin
  if new.role is distinct from old.role or new.organization_id is distinct from old.organization_id then
    select exists(
      select 1 from public.bfl_members
      where user_id = auth.uid() and role = 'admin'
    ) into acting_is_admin;

    if not coalesce(acting_is_admin, false) then
      new.role := old.role;
      new.organization_id := old.organization_id;
    end if;
  end if;

  return new;
end;
$$;

drop trigger if exists bfl_members_guard_privileged_fields on public.bfl_members;

create trigger bfl_members_guard_privileged_fields
before update on public.bfl_members
for each row
execute function public.guard_bfl_member_privileged_fields();
