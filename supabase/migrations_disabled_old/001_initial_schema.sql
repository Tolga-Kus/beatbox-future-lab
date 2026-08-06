-- ============================================================
-- Beatbox Future Lab — Migration 001: Initial Schema
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- ORGANIZATIONS
-- ============================================================
CREATE TABLE organizations (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name                TEXT NOT NULL,
  slug                TEXT UNIQUE NOT NULL,
  city                TEXT,
  state               TEXT,
  contact_name        TEXT,
  contact_email       TEXT,
  contact_phone       TEXT,
  website             TEXT,
  status              TEXT NOT NULL DEFAULT 'lead'
                        CHECK (status IN ('lead','active','paused','cancelled')),
  plan                TEXT NOT NULL DEFAULT 'future_lab'
                        CHECK (plan IN ('future_lab','future_lab_ultra')),
  subscription_status TEXT NOT NULL DEFAULT 'trial'
                        CHECK (subscription_status IN ('trial','active','paused','cancelled')),
  trial_started_at    TIMESTAMPTZ,
  trial_ends_at       TIMESTAMPTZ,
  banner_url          TEXT,
  description         TEXT,
  is_public           BOOLEAN NOT NULL DEFAULT FALSE,
  comments_enabled    BOOLEAN NOT NULL DEFAULT TRUE,
  likes_enabled       BOOLEAN NOT NULL DEFAULT TRUE,
  ranking_enabled     BOOLEAN NOT NULL DEFAULT TRUE,
  community_enabled   BOOLEAN NOT NULL DEFAULT TRUE,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- PROFILES
-- ============================================================
CREATE TABLE profiles (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name       TEXT,
  display_name    TEXT NOT NULL,
  role            TEXT NOT NULL DEFAULT 'participant'
                    CHECK (role IN ('admin','facilitator','participant')),
  organization_id UUID REFERENCES organizations(id) ON DELETE SET NULL,
  avatar_url      TEXT,
  points          INTEGER NOT NULL DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id)
);

-- ============================================================
-- BADGES
-- ============================================================
CREATE TABLE badges (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title           TEXT NOT NULL,
  description     TEXT,
  icon            TEXT,
  color           TEXT DEFAULT 'cyan',
  points_required INTEGER NOT NULL DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- WEEKLY MODULES
-- ============================================================
CREATE TABLE weekly_modules (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title           TEXT NOT NULL,
  description     TEXT,
  week_number     INTEGER NOT NULL,
  release_date    DATE,
  plan_required   TEXT NOT NULL DEFAULT 'future_lab'
                    CHECK (plan_required IN ('future_lab','future_lab_ultra')),
  video_url       TEXT,
  duration_minutes INTEGER,
  difficulty      TEXT NOT NULL DEFAULT 'beginner'
                    CHECK (difficulty IN ('beginner','intermediate','advanced')),
  checklist       JSONB NOT NULL DEFAULT '[]',
  note_prompts    JSONB NOT NULL DEFAULT '[]',
  points          INTEGER NOT NULL DEFAULT 100,
  badge_id        UUID REFERENCES badges(id) ON DELETE SET NULL,
  is_published    BOOLEAN NOT NULL DEFAULT FALSE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- LESSONS (sub-videos inside a module)
-- ============================================================
CREATE TABLE lessons (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id        UUID NOT NULL REFERENCES weekly_modules(id) ON DELETE CASCADE,
  title            TEXT NOT NULL,
  description      TEXT,
  video_url        TEXT,
  duration_minutes INTEGER,
  order_index      INTEGER NOT NULL DEFAULT 0,
  is_published     BOOLEAN NOT NULL DEFAULT FALSE,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- MODULE STEPS (checklist items)
-- ============================================================
CREATE TABLE module_steps (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id   UUID NOT NULL REFERENCES weekly_modules(id) ON DELETE CASCADE,
  title       TEXT NOT NULL,
  description TEXT,
  step_type   TEXT NOT NULL DEFAULT 'task'
                CHECK (step_type IN ('task','video','note','upload','quiz')),
  order_index INTEGER NOT NULL DEFAULT 0,
  points      INTEGER NOT NULL DEFAULT 10,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- USER STEP PROGRESS
-- ============================================================
CREATE TABLE user_step_progress (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id   UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  module_id    UUID NOT NULL REFERENCES weekly_modules(id) ON DELETE CASCADE,
  step_id      UUID NOT NULL REFERENCES module_steps(id) ON DELETE CASCADE,
  completed    BOOLEAN NOT NULL DEFAULT FALSE,
  completed_at TIMESTAMPTZ,
  notes        TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(profile_id, step_id)
);

-- ============================================================
-- USER NOTES
-- ============================================================
CREATE TABLE user_notes (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id  UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  module_id   UUID NOT NULL REFERENCES weekly_modules(id) ON DELETE CASCADE,
  note_text   TEXT NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- LIVE SESSIONS
-- ============================================================
CREATE TABLE live_sessions (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title        TEXT NOT NULL,
  description  TEXT,
  session_date DATE,
  start_time   TIME,
  end_time     TIME,
  meeting_url  TEXT,
  replay_url   TEXT,
  theme        TEXT,
  homework     TEXT,
  module_id    UUID REFERENCES weekly_modules(id) ON DELETE SET NULL,
  challenge_id UUID,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- CHALLENGES
-- ============================================================
CREATE TABLE challenges (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title        TEXT NOT NULL,
  month        TEXT,
  description  TEXT,
  instructions TEXT,
  points       INTEGER NOT NULL DEFAULT 100,
  starts_at    DATE,
  ends_at      DATE,
  is_active    BOOLEAN NOT NULL DEFAULT FALSE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- CREATIVE PATHS
-- ============================================================
CREATE TABLE creative_paths (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title        TEXT NOT NULL,
  description  TEXT,
  cover_url    TEXT,
  order_index  INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE creative_path_steps (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  path_id         UUID NOT NULL REFERENCES creative_paths(id) ON DELETE CASCADE,
  title           TEXT NOT NULL,
  description     TEXT,
  order_index     INTEGER NOT NULL DEFAULT 0,
  required_action TEXT,
  points          INTEGER NOT NULL DEFAULT 10,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- PROJECT UPLOADS
-- ============================================================
CREATE TABLE project_uploads (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  profile_id      UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  module_id       UUID REFERENCES weekly_modules(id) ON DELETE SET NULL,
  challenge_id    UUID REFERENCES challenges(id) ON DELETE SET NULL,
  title           TEXT NOT NULL,
  description     TEXT,
  media_url       TEXT,
  media_type      TEXT NOT NULL DEFAULT 'video'
                    CHECK (media_type IN ('video','image','audio','link')),
  visibility      TEXT NOT NULL DEFAULT 'organization'
                    CHECK (visibility IN ('private','organization','all','public')),
  status          TEXT NOT NULL DEFAULT 'pending'
                    CHECK (status IN ('pending','approved','rejected')),
  likes_count     INTEGER NOT NULL DEFAULT 0,
  comments_count  INTEGER NOT NULL DEFAULT 0,
  points_awarded  INTEGER NOT NULL DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- COMMENTS
-- ============================================================
CREATE TABLE comments (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES project_uploads(id) ON DELETE CASCADE,
  profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  body       TEXT NOT NULL,
  status     TEXT NOT NULL DEFAULT 'visible'
               CHECK (status IN ('visible','hidden','removed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- LIKES (unique per user per project)
-- ============================================================
CREATE TABLE likes (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES project_uploads(id) ON DELETE CASCADE,
  profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(project_id, profile_id)
);

-- ============================================================
-- REPORTS
-- ============================================================
CREATE TABLE reports (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reporter_profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  project_id          UUID REFERENCES project_uploads(id) ON DELETE CASCADE,
  comment_id          UUID REFERENCES comments(id) ON DELETE CASCADE,
  reason              TEXT NOT NULL,
  status              TEXT NOT NULL DEFAULT 'open'
                        CHECK (status IN ('open','reviewing','resolved','dismissed')),
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (project_id IS NOT NULL OR comment_id IS NOT NULL)
);

-- ============================================================
-- USER BADGES
-- ============================================================
CREATE TABLE user_badges (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  badge_id   UUID NOT NULL REFERENCES badges(id) ON DELETE CASCADE,
  awarded_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(profile_id, badge_id)
);

-- ============================================================
-- CERTIFICATES
-- ============================================================
CREATE TABLE certificates (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id  UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  profile_id       UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  student_name     TEXT NOT NULL,
  certificate_type TEXT NOT NULL DEFAULT 'module'
                     CHECK (certificate_type IN ('module','challenge','friday_live','path','custom')),
  title            TEXT NOT NULL,
  description      TEXT,
  issued_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  download_url     TEXT,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- GROUP ROOMS
-- ============================================================
CREATE TABLE group_rooms (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  title           TEXT NOT NULL,
  description     TEXT,
  room_type       TEXT NOT NULL DEFAULT 'organization'
                    CHECK (room_type IN ('organization','global')),
  is_active       BOOLEAN NOT NULL DEFAULT TRUE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE group_messages (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id    UUID NOT NULL REFERENCES group_rooms(id) ON DELETE CASCADE,
  profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  body       TEXT NOT NULL,
  status     TEXT NOT NULL DEFAULT 'visible'
               CHECK (status IN ('visible','hidden','removed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- FORUM
-- ============================================================
CREATE TABLE forum_categories (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title       TEXT NOT NULL,
  description TEXT,
  order_index INTEGER NOT NULL DEFAULT 0,
  is_active   BOOLEAN NOT NULL DEFAULT TRUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE forum_threads (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id     UUID NOT NULL REFERENCES forum_categories(id) ON DELETE CASCADE,
  organization_id UUID REFERENCES organizations(id) ON DELETE SET NULL,
  profile_id      UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title           TEXT NOT NULL,
  body            TEXT,
  status          TEXT NOT NULL DEFAULT 'open'
                    CHECK (status IN ('open','closed','pinned','removed')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE forum_replies (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  thread_id  UUID NOT NULL REFERENCES forum_threads(id) ON DELETE CASCADE,
  profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  body       TEXT NOT NULL,
  status     TEXT NOT NULL DEFAULT 'visible'
               CHECK (status IN ('visible','hidden','removed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- AI TASKS
-- ============================================================
CREATE TABLE ai_tasks (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title        TEXT NOT NULL,
  description  TEXT,
  prompt_text  TEXT,
  safety_notes TEXT,
  module_id    UUID REFERENCES weekly_modules(id) ON DELETE SET NULL,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- SOCIAL TASKS
-- ============================================================
CREATE TABLE social_tasks (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title            TEXT NOT NULL,
  description      TEXT,
  instructions     TEXT,
  safety_checklist JSONB NOT NULL DEFAULT '[]',
  module_id        UUID REFERENCES weekly_modules(id) ON DELETE SET NULL,
  is_published     BOOLEAN NOT NULL DEFAULT FALSE,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- FACILITATOR MATERIALS
-- ============================================================
CREATE TABLE facilitator_materials (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title        TEXT NOT NULL,
  description  TEXT,
  content      TEXT,
  file_url     TEXT,
  category     TEXT,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- CONTACT REQUESTS
-- ============================================================
CREATE TABLE contact_requests (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name              TEXT NOT NULL,
  organization_name TEXT,
  email             TEXT NOT NULL,
  phone             TEXT,
  city              TEXT,
  message           TEXT,
  request_type      TEXT NOT NULL DEFAULT 'pilot'
                      CHECK (request_type IN ('pilot','info','partnership','school','other')),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- ANNOUNCEMENTS
-- ============================================================
CREATE TABLE announcements (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title        TEXT NOT NULL,
  body         TEXT,
  target_plan  TEXT CHECK (target_plan IN ('all','future_lab','future_lab_ultra')),
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- FEATURE FLAGS (for future toggles)
-- ============================================================
CREATE TABLE feature_flags (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  flag_key    TEXT UNIQUE NOT NULL,
  is_enabled  BOOLEAN NOT NULL DEFAULT FALSE,
  description TEXT,
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- TRIGGER: auto-create profile on new user signup
-- ============================================================
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO profiles (user_id, display_name, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'role', 'participant')
  );
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE handle_new_user();

-- ============================================================
-- TRIGGER: sync likes_count on project_uploads
-- ============================================================
CREATE OR REPLACE FUNCTION sync_likes_count()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE project_uploads SET likes_count = likes_count + 1 WHERE id = NEW.project_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE project_uploads SET likes_count = GREATEST(likes_count - 1, 0) WHERE id = OLD.project_id;
  END IF;
  RETURN NULL;
END;
$$;

CREATE TRIGGER trg_likes_count
  AFTER INSERT OR DELETE ON likes
  FOR EACH ROW EXECUTE PROCEDURE sync_likes_count();

-- ============================================================
-- TRIGGER: sync comments_count on project_uploads
-- ============================================================
CREATE OR REPLACE FUNCTION sync_comments_count()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE project_uploads SET comments_count = comments_count + 1 WHERE id = NEW.project_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE project_uploads SET comments_count = GREATEST(comments_count - 1, 0) WHERE id = OLD.project_id;
  END IF;
  RETURN NULL;
END;
$$;

CREATE TRIGGER trg_comments_count
  AFTER INSERT OR DELETE ON comments
  FOR EACH ROW EXECUTE PROCEDURE sync_comments_count();

-- ============================================================
-- INDEXES for performance
-- ============================================================
CREATE INDEX idx_profiles_user_id          ON profiles(user_id);
CREATE INDEX idx_profiles_organization_id  ON profiles(organization_id);
CREATE INDEX idx_weekly_modules_week        ON weekly_modules(week_number);
CREATE INDEX idx_weekly_modules_published   ON weekly_modules(is_published, release_date);
CREATE INDEX idx_user_step_progress_profile ON user_step_progress(profile_id);
CREATE INDEX idx_user_step_progress_module  ON user_step_progress(module_id);
CREATE INDEX idx_project_uploads_org        ON project_uploads(organization_id);
CREATE INDEX idx_project_uploads_status     ON project_uploads(status, visibility);
CREATE INDEX idx_comments_project           ON comments(project_id, status);
CREATE INDEX idx_group_messages_room        ON group_messages(room_id, created_at DESC);
CREATE INDEX idx_forum_threads_category     ON forum_threads(category_id, status);
CREATE INDEX idx_forum_replies_thread       ON forum_replies(thread_id, status);
