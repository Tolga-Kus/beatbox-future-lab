-- ============================================================
-- Beatbox Future Lab — Migration 002: RLS Policies
-- ============================================================

-- Enable RLS on all tables
ALTER TABLE organizations          ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles               ENABLE ROW LEVEL SECURITY;
ALTER TABLE badges                 ENABLE ROW LEVEL SECURITY;
ALTER TABLE weekly_modules         ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons                ENABLE ROW LEVEL SECURITY;
ALTER TABLE module_steps           ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_step_progress     ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_notes             ENABLE ROW LEVEL SECURITY;
ALTER TABLE live_sessions          ENABLE ROW LEVEL SECURITY;
ALTER TABLE challenges             ENABLE ROW LEVEL SECURITY;
ALTER TABLE creative_paths         ENABLE ROW LEVEL SECURITY;
ALTER TABLE creative_path_steps    ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_uploads        ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments               ENABLE ROW LEVEL SECURITY;
ALTER TABLE likes                  ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports                ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_badges            ENABLE ROW LEVEL SECURITY;
ALTER TABLE certificates           ENABLE ROW LEVEL SECURITY;
ALTER TABLE group_rooms            ENABLE ROW LEVEL SECURITY;
ALTER TABLE group_messages         ENABLE ROW LEVEL SECURITY;
ALTER TABLE forum_categories       ENABLE ROW LEVEL SECURITY;
ALTER TABLE forum_threads          ENABLE ROW LEVEL SECURITY;
ALTER TABLE forum_replies          ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_tasks               ENABLE ROW LEVEL SECURITY;
ALTER TABLE social_tasks           ENABLE ROW LEVEL SECURITY;
ALTER TABLE facilitator_materials  ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_requests       ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements          ENABLE ROW LEVEL SECURITY;
ALTER TABLE feature_flags          ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- HELPER FUNCTIONS
-- ============================================================

-- Get current user's profile id
CREATE OR REPLACE FUNCTION get_current_profile_id()
RETURNS UUID
LANGUAGE sql STABLE
SECURITY DEFINER SET search_path = public
AS $$
  SELECT id FROM profiles WHERE user_id = auth.uid() LIMIT 1;
$$;

-- Get current user's role
CREATE OR REPLACE FUNCTION get_current_user_role()
RETURNS TEXT
LANGUAGE sql STABLE
SECURITY DEFINER SET search_path = public
AS $$
  SELECT role FROM profiles WHERE user_id = auth.uid() LIMIT 1;
$$;

-- Get current user's organization id
CREATE OR REPLACE FUNCTION get_current_user_organization_id()
RETURNS UUID
LANGUAGE sql STABLE
SECURITY DEFINER SET search_path = public
AS $$
  SELECT organization_id FROM profiles WHERE user_id = auth.uid() LIMIT 1;
$$;

-- Is admin?
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN
LANGUAGE sql STABLE
SECURITY DEFINER SET search_path = public
AS $$
  SELECT get_current_user_role() = 'admin';
$$;

-- Is facilitator of given organization?
CREATE OR REPLACE FUNCTION is_facilitator_of_organization(org_id UUID)
RETURNS BOOLEAN
LANGUAGE sql STABLE
SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles
    WHERE user_id = auth.uid()
      AND role = 'facilitator'
      AND organization_id = org_id
  );
$$;

-- Can user view a project?
CREATE OR REPLACE FUNCTION can_view_project(p_project_id UUID)
RETURNS BOOLEAN
LANGUAGE sql STABLE
SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM project_uploads pu
    WHERE pu.id = p_project_id
      AND pu.status = 'approved'
      AND (
        pu.visibility = 'public'
        OR pu.visibility = 'all'
        OR (pu.visibility = 'organization' AND pu.organization_id = get_current_user_organization_id())
        OR pu.profile_id = get_current_profile_id()
        OR is_admin()
        OR is_facilitator_of_organization(pu.organization_id)
      )
  );
$$;

-- ============================================================
-- ORGANIZATIONS
-- ============================================================
CREATE POLICY "Admin can do everything on organizations"
  ON organizations FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Facilitator/Participant can view own organization"
  ON organizations FOR SELECT TO authenticated
  USING (id = get_current_user_organization_id());

CREATE POLICY "Public organizations viewable by all"
  ON organizations FOR SELECT
  USING (is_public = TRUE);

-- ============================================================
-- PROFILES
-- ============================================================
CREATE POLICY "Admin can do everything on profiles"
  ON profiles FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE TO authenticated
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

CREATE POLICY "Facilitator can view profiles in own organization"
  ON profiles FOR SELECT TO authenticated
  USING (
    get_current_user_role() = 'facilitator'
    AND organization_id = get_current_user_organization_id()
  );

CREATE POLICY "Participants can view profiles in same organization"
  ON profiles FOR SELECT TO authenticated
  USING (organization_id = get_current_user_organization_id());

-- ============================================================
-- BADGES
-- ============================================================
CREATE POLICY "Badges viewable by all authenticated users"
  ON badges FOR SELECT TO authenticated USING (TRUE);

CREATE POLICY "Admin can manage badges"
  ON badges FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

-- ============================================================
-- WEEKLY MODULES
-- ============================================================
CREATE POLICY "Admin can manage weekly modules"
  ON weekly_modules FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Authenticated users can view published modules"
  ON weekly_modules FOR SELECT TO authenticated
  USING (is_published = TRUE AND (release_date IS NULL OR release_date <= CURRENT_DATE));

-- ============================================================
-- LESSONS
-- ============================================================
CREATE POLICY "Admin can manage lessons"
  ON lessons FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Authenticated users can view published lessons"
  ON lessons FOR SELECT TO authenticated
  USING (
    is_published = TRUE
    AND EXISTS (
      SELECT 1 FROM weekly_modules wm
      WHERE wm.id = module_id AND wm.is_published = TRUE
    )
  );

-- ============================================================
-- MODULE STEPS
-- ============================================================
CREATE POLICY "Admin can manage module steps"
  ON module_steps FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Authenticated can view module steps"
  ON module_steps FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM weekly_modules wm
      WHERE wm.id = module_id AND wm.is_published = TRUE
    )
  );

-- ============================================================
-- USER STEP PROGRESS
-- ============================================================
CREATE POLICY "Users manage own step progress"
  ON user_step_progress FOR ALL TO authenticated
  USING (profile_id = get_current_profile_id())
  WITH CHECK (profile_id = get_current_profile_id());

CREATE POLICY "Admin can view all step progress"
  ON user_step_progress FOR SELECT TO authenticated
  USING (is_admin());

CREATE POLICY "Facilitator can view step progress in own org"
  ON user_step_progress FOR SELECT TO authenticated
  USING (
    get_current_user_role() = 'facilitator'
    AND EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = profile_id AND p.organization_id = get_current_user_organization_id()
    )
  );

-- ============================================================
-- USER NOTES
-- ============================================================
CREATE POLICY "Users manage own notes"
  ON user_notes FOR ALL TO authenticated
  USING (profile_id = get_current_profile_id())
  WITH CHECK (profile_id = get_current_profile_id());

CREATE POLICY "Admin can view all notes"
  ON user_notes FOR SELECT TO authenticated
  USING (is_admin());

-- ============================================================
-- LIVE SESSIONS
-- ============================================================
CREATE POLICY "Admin can manage live sessions"
  ON live_sessions FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Authenticated can view published live sessions"
  ON live_sessions FOR SELECT TO authenticated
  USING (is_published = TRUE);

-- ============================================================
-- CHALLENGES
-- ============================================================
CREATE POLICY "Admin can manage challenges"
  ON challenges FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Authenticated can view active challenges"
  ON challenges FOR SELECT TO authenticated
  USING (is_active = TRUE);

-- ============================================================
-- CREATIVE PATHS
-- ============================================================
CREATE POLICY "Admin can manage creative paths"
  ON creative_paths FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Authenticated can view published paths"
  ON creative_paths FOR SELECT TO authenticated
  USING (is_published = TRUE);

CREATE POLICY "Admin can manage creative path steps"
  ON creative_path_steps FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Authenticated can view path steps"
  ON creative_path_steps FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM creative_paths cp
      WHERE cp.id = path_id AND cp.is_published = TRUE
    )
  );

-- ============================================================
-- PROJECT UPLOADS
-- ============================================================
CREATE POLICY "Admin can do everything on uploads"
  ON project_uploads FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Participants can create uploads for own org"
  ON project_uploads FOR INSERT TO authenticated
  WITH CHECK (
    organization_id = get_current_user_organization_id()
    AND profile_id = get_current_profile_id()
  );

CREATE POLICY "Users can view own uploads"
  ON project_uploads FOR SELECT TO authenticated
  USING (profile_id = get_current_profile_id());

CREATE POLICY "Facilitator can view and moderate org uploads"
  ON project_uploads FOR ALL TO authenticated
  USING (
    get_current_user_role() = 'facilitator'
    AND organization_id = get_current_user_organization_id()
  )
  WITH CHECK (
    get_current_user_role() = 'facilitator'
    AND organization_id = get_current_user_organization_id()
  );

CREATE POLICY "Approved uploads visible per visibility setting"
  ON project_uploads FOR SELECT TO authenticated
  USING (
    status = 'approved'
    AND (
      visibility = 'public'
      OR visibility = 'all'
      OR (visibility = 'organization' AND organization_id = get_current_user_organization_id())
    )
  );

-- ============================================================
-- COMMENTS
-- ============================================================
CREATE POLICY "Admin can manage comments"
  ON comments FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Facilitator can manage comments in org"
  ON comments FOR ALL TO authenticated
  USING (
    get_current_user_role() = 'facilitator'
    AND EXISTS (
      SELECT 1 FROM project_uploads pu
      WHERE pu.id = project_id AND pu.organization_id = get_current_user_organization_id()
    )
  );

CREATE POLICY "Users can view visible comments on viewable projects"
  ON comments FOR SELECT TO authenticated
  USING (status = 'visible' AND can_view_project(project_id));

CREATE POLICY "Users can create comments on viewable projects"
  ON comments FOR INSERT TO authenticated
  WITH CHECK (
    profile_id = get_current_profile_id()
    AND can_view_project(project_id)
  );

CREATE POLICY "Users can delete own comments"
  ON comments FOR DELETE TO authenticated
  USING (profile_id = get_current_profile_id());

-- ============================================================
-- LIKES
-- ============================================================
CREATE POLICY "Users can like viewable projects"
  ON likes FOR INSERT TO authenticated
  WITH CHECK (
    profile_id = get_current_profile_id()
    AND can_view_project(project_id)
  );

CREATE POLICY "Users can unlike own likes"
  ON likes FOR DELETE TO authenticated
  USING (profile_id = get_current_profile_id());

CREATE POLICY "Authenticated can view likes"
  ON likes FOR SELECT TO authenticated
  USING (can_view_project(project_id));

-- ============================================================
-- REPORTS
-- ============================================================
CREATE POLICY "Authenticated can create reports"
  ON reports FOR INSERT TO authenticated
  WITH CHECK (reporter_profile_id = get_current_profile_id());

CREATE POLICY "Admin/Facilitator can view reports"
  ON reports FOR SELECT TO authenticated
  USING (is_admin() OR get_current_user_role() = 'facilitator');

CREATE POLICY "Admin can manage reports"
  ON reports FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

-- ============================================================
-- USER BADGES
-- ============================================================
CREATE POLICY "Admin can manage user badges"
  ON user_badges FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Users can view own badges"
  ON user_badges FOR SELECT TO authenticated
  USING (profile_id = get_current_profile_id());

CREATE POLICY "Users in same org can view badges"
  ON user_badges FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = profile_id AND p.organization_id = get_current_user_organization_id()
    )
  );

-- ============================================================
-- CERTIFICATES
-- ============================================================
CREATE POLICY "Admin can manage certificates"
  ON certificates FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Facilitator can create/view org certificates"
  ON certificates FOR ALL TO authenticated
  USING (
    get_current_user_role() = 'facilitator'
    AND organization_id = get_current_user_organization_id()
  )
  WITH CHECK (
    get_current_user_role() = 'facilitator'
    AND organization_id = get_current_user_organization_id()
  );

CREATE POLICY "Users can view own certificates"
  ON certificates FOR SELECT TO authenticated
  USING (profile_id = get_current_profile_id());

-- ============================================================
-- GROUP ROOMS
-- ============================================================
CREATE POLICY "Admin can manage group rooms"
  ON group_rooms FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Facilitator can manage org rooms"
  ON group_rooms FOR ALL TO authenticated
  USING (
    get_current_user_role() = 'facilitator'
    AND organization_id = get_current_user_organization_id()
  )
  WITH CHECK (
    get_current_user_role() = 'facilitator'
    AND organization_id = get_current_user_organization_id()
  );

CREATE POLICY "Members can view active org rooms"
  ON group_rooms FOR SELECT TO authenticated
  USING (
    is_active = TRUE
    AND organization_id = get_current_user_organization_id()
  );

-- ============================================================
-- GROUP MESSAGES
-- ============================================================
CREATE POLICY "Admin can manage group messages"
  ON group_messages FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Facilitator can manage org messages"
  ON group_messages FOR ALL TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM group_rooms gr
      WHERE gr.id = room_id AND gr.organization_id = get_current_user_organization_id()
    )
    AND get_current_user_role() = 'facilitator'
  );

CREATE POLICY "Members can view/send messages in org rooms"
  ON group_messages FOR ALL TO authenticated
  USING (
    status = 'visible'
    AND EXISTS (
      SELECT 1 FROM group_rooms gr
      WHERE gr.id = room_id
        AND gr.organization_id = get_current_user_organization_id()
        AND gr.is_active = TRUE
    )
  )
  WITH CHECK (
    profile_id = get_current_profile_id()
    AND EXISTS (
      SELECT 1 FROM group_rooms gr
      WHERE gr.id = room_id
        AND gr.organization_id = get_current_user_organization_id()
        AND gr.is_active = TRUE
    )
  );

-- ============================================================
-- FORUM
-- ============================================================
CREATE POLICY "Admin can manage forum categories"
  ON forum_categories FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Authenticated can view active categories"
  ON forum_categories FOR SELECT TO authenticated
  USING (is_active = TRUE);

CREATE POLICY "Admin can manage threads"
  ON forum_threads FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Authenticated can view open threads"
  ON forum_threads FOR SELECT TO authenticated
  USING (status IN ('open','pinned'));

CREATE POLICY "Authenticated can create threads"
  ON forum_threads FOR INSERT TO authenticated
  WITH CHECK (profile_id = get_current_profile_id());

CREATE POLICY "Admin can manage replies"
  ON forum_replies FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Authenticated can view visible replies"
  ON forum_replies FOR SELECT TO authenticated
  USING (status = 'visible');

CREATE POLICY "Authenticated can create replies"
  ON forum_replies FOR INSERT TO authenticated
  WITH CHECK (profile_id = get_current_profile_id());

-- ============================================================
-- AI TASKS / SOCIAL TASKS
-- ============================================================
CREATE POLICY "Admin can manage ai_tasks"
  ON ai_tasks FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Authenticated can view published ai_tasks"
  ON ai_tasks FOR SELECT TO authenticated
  USING (is_published = TRUE);

CREATE POLICY "Admin can manage social_tasks"
  ON social_tasks FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Authenticated can view published social_tasks"
  ON social_tasks FOR SELECT TO authenticated
  USING (is_published = TRUE);

-- ============================================================
-- FACILITATOR MATERIALS
-- ============================================================
CREATE POLICY "Admin can manage materials"
  ON facilitator_materials FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Facilitators can view published materials"
  ON facilitator_materials FOR SELECT TO authenticated
  USING (
    is_published = TRUE
    AND get_current_user_role() IN ('admin','facilitator')
  );

-- ============================================================
-- CONTACT REQUESTS (public insert, admin read)
-- ============================================================
CREATE POLICY "Anyone can create contact requests"
  ON contact_requests FOR INSERT
  WITH CHECK (TRUE);

CREATE POLICY "Admin can view contact requests"
  ON contact_requests FOR SELECT TO authenticated
  USING (is_admin());

-- ============================================================
-- ANNOUNCEMENTS
-- ============================================================
CREATE POLICY "Admin can manage announcements"
  ON announcements FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Authenticated can view published announcements"
  ON announcements FOR SELECT TO authenticated
  USING (is_published = TRUE);

-- ============================================================
-- FEATURE FLAGS
-- ============================================================
CREATE POLICY "Admin can manage feature flags"
  ON feature_flags FOR ALL TO authenticated
  USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Authenticated can read feature flags"
  ON feature_flags FOR SELECT TO authenticated
  USING (TRUE);
