-- Two more admin surfaces with missing policies, found by exercising every
-- admin page end-to-end:
--
-- 1. bfl_challenges had a public SELECT policy but no admin write policy,
--    so AdminChallengesPage's publish/unpublish toggle silently updated
--    zero rows.
-- 2. bfl_contact_requests had an insert-only policy (public contact form)
--    but no SELECT policy at all, so AdminContactsPage has never been able
--    to show a single submitted pilot/contact inquiry — real sales leads,
--    invisible since launch.

create policy "Admins can manage bfl challenges"
on public.bfl_challenges
for all
to authenticated
using (public.bfl_is_admin(auth.uid()))
with check (public.bfl_is_admin(auth.uid()));

create policy "Admins can read bfl contact requests"
on public.bfl_contact_requests
for select
to authenticated
using (public.bfl_is_admin(auth.uid()));

create policy "Admins can update bfl contact requests"
on public.bfl_contact_requests
for update
to authenticated
using (public.bfl_is_admin(auth.uid()))
with check (public.bfl_is_admin(auth.uid()));
