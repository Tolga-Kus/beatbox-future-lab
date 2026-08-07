-- bfl_challenge_submissions only ever had "read/update own row" policies.
-- FacilitatorPage and AdminUploadsPage both call approve/reject on other
-- users' submissions, but with no policy granting that, RLS silently
-- updated zero rows — the "Freigeben"/"Ablehnen" buttons have never
-- actually changed anything in the database for anyone else's upload,
-- and neither admins nor facilitators could even see uploads besides
-- their own. Grant admins global moderation, and facilitators moderation
-- over their own organization's members.

create policy "Admins and facilitators can read relevant bfl submissions"
on public.bfl_challenge_submissions
for select
to authenticated
using (
  public.bfl_is_admin(auth.uid())
  or exists (
    select 1 from public.bfl_members submitter
    where submitter.user_id = bfl_challenge_submissions.user_id
      and submitter.organization_id is not null
      and submitter.organization_id = public.bfl_my_organization_id(auth.uid())
  )
);

create policy "Admins and facilitators can moderate relevant bfl submissions"
on public.bfl_challenge_submissions
for update
to authenticated
using (
  public.bfl_is_admin(auth.uid())
  or exists (
    select 1 from public.bfl_members submitter
    where submitter.user_id = bfl_challenge_submissions.user_id
      and submitter.organization_id is not null
      and submitter.organization_id = public.bfl_my_organization_id(auth.uid())
  )
)
with check (
  public.bfl_is_admin(auth.uid())
  or exists (
    select 1 from public.bfl_members submitter
    where submitter.user_id = bfl_challenge_submissions.user_id
      and submitter.organization_id is not null
      and submitter.organization_id = public.bfl_my_organization_id(auth.uid())
  )
);
