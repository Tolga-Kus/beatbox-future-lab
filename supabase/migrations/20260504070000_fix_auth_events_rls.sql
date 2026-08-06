-- Fix: allow inserts without requiring an active session
-- (signup events happen before the JWT is fully established)
drop policy if exists "Users can log own auth events" on public.bfl_auth_events;

create policy "Anyone can log auth events"
on public.bfl_auth_events
for insert
with check (true);
