-- Make sure the platform owner always ends up as admin, regardless of which
-- signup path they use (participant/facilitator) or when they sign up.
-- Admin is the only role with unconditional access under the new paywall
-- (see 20260807140000_bfl_access_control_and_live.sql), so this must never
-- depend on manual follow-up.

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

  -- Platform owner: always admin, no org lock-in, no trial expiry.
  if lower(new.email) = 'kustolga46@gmail.com' then
    assigned_role := 'admin';
    resolved_org_id := null;
    member_trial_ends_at := null;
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

-- Promote the owner if they already signed up before this migration ran.
do $$
declare
  v_user_id uuid;
begin
  select id into v_user_id from auth.users where lower(email) = 'kustolga46@gmail.com' limit 1;

  if v_user_id is not null then
    alter table public.bfl_members disable trigger bfl_members_guard_privileged_fields;

    insert into public.bfl_members (user_id, display_name, role)
    values (v_user_id, 'Tolga', 'admin')
    on conflict (user_id) do update set role = 'admin', organization_id = null;

    alter table public.bfl_members enable trigger bfl_members_guard_privileged_fields;
  end if;
end $$;
