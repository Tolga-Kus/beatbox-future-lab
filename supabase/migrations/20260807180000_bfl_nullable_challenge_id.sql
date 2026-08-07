-- bfl_challenge_submissions.challenge_id was NOT NULL, but UploadProjectPage
-- has always let users submit without picking a challenge ("Keine Challenge
-- ausgewählt" sends null). Every challenge-less upload has been failing
-- with a 23502 not-null violation since the table was created — this is
-- the first end-to-end test that ever exercised that path.

alter table public.bfl_challenge_submissions
  alter column challenge_id drop not null;
