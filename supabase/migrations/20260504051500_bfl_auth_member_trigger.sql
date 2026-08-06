-- Auto-create Beatbox Future Lab member profile after Supabase Auth signup

create or replace function public.handle_new_bfl_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.bfl_members (
    user_id,
    display_name,
    role
  )
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data->>'display_name',
      split_part(new.email, '@', 1)
    ),
    'participant'
  )
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_bfl_member on auth.users;

create trigger on_auth_user_created_bfl_member
after insert on auth.users
for each row
execute function public.handle_new_bfl_user();
