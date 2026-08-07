-- Every account created before the paywall migration (20260807140000) has
-- access_trial_ends_at = null, which reads as "no access" — including the
-- accounts used to test the app during this same build. Grandfather them
-- in with a fresh 14-day trial instead of locking out everyone who signed
-- up before the feature existed.

update public.bfl_members
set access_trial_ends_at = now() + interval '14 days'
where role = 'participant'
  and organization_id is null
  and access_trial_ends_at is null;
