// ============================================================
// Beatbox Future Lab — Raw database row types (mirrors schema)
// ============================================================

export type UserRole = 'admin' | 'facilitator' | 'participant'
export type OrgStatus = 'lead' | 'active' | 'paused' | 'cancelled'
export type OrgPlan = 'future_lab' | 'future_lab_ultra'
export type SubStatus = 'trial' | 'active' | 'paused' | 'cancelled'
export type Difficulty = 'beginner' | 'intermediate' | 'advanced'
export type UploadStatus = 'pending' | 'approved' | 'rejected'
export type UploadVisibility = 'private' | 'organization' | 'all' | 'public'
export type MediaType = 'video' | 'image' | 'audio' | 'link'
export type CommentStatus = 'visible' | 'hidden' | 'removed'
export type ReportStatus = 'open' | 'reviewing' | 'resolved' | 'dismissed'
export type ThreadStatus = 'open' | 'closed' | 'pinned' | 'removed'
export type CertType = 'module' | 'challenge' | 'friday_live' | 'path' | 'custom'
export type StepType = 'task' | 'video' | 'note' | 'upload' | 'quiz'
export type RoomType = 'organization' | 'global'
export type RequestType = 'pilot' | 'info' | 'partnership' | 'school' | 'other'

export interface DbOrganization {
  id: string
  name: string
  slug: string
  city: string | null
  state: string | null
  contact_name: string | null
  contact_email: string | null
  contact_phone: string | null
  website: string | null
  status: OrgStatus
  plan: OrgPlan
  subscription_status: SubStatus
  trial_started_at: string | null
  trial_ends_at: string | null
  banner_url: string | null
  description: string | null
  is_public: boolean
  comments_enabled: boolean
  likes_enabled: boolean
  ranking_enabled: boolean
  community_enabled: boolean
  created_at: string
}

export interface DbProfile {
  id: string
  user_id: string
  full_name: string | null
  display_name: string
  role: UserRole
  organization_id: string | null
  avatar_url: string | null
  points: number
  created_at: string
}

export interface DbBadge {
  id: string
  title: string
  description: string | null
  icon: string | null
  color: string | null
  points_required: number
  created_at: string
}

export interface DbWeeklyModule {
  id: string
  title: string
  description: string | null
  week_number: number
  release_date: string | null
  plan_required: OrgPlan
  video_url: string | null
  duration_minutes: number | null
  difficulty: Difficulty
  checklist: string[]
  note_prompts: string[]
  points: number
  badge_id: string | null
  is_published: boolean
  created_at: string
}

export interface DbLesson {
  id: string
  module_id: string
  title: string
  description: string | null
  video_url: string | null
  duration_minutes: number | null
  order_index: number
  is_published: boolean
  created_at: string
}

export interface DbModuleStep {
  id: string
  module_id: string
  title: string
  description: string | null
  step_type: StepType
  order_index: number
  points: number
  created_at: string
}

export interface DbUserStepProgress {
  id: string
  profile_id: string
  module_id: string
  step_id: string
  completed: boolean
  completed_at: string | null
  notes: string | null
  created_at: string
}

export interface DbUserNote {
  id: string
  profile_id: string
  module_id: string
  note_text: string
  created_at: string
}

export interface DbLiveSession {
  id: string
  title: string
  description: string | null
  session_date: string | null
  start_time: string | null
  end_time: string | null
  meeting_url: string | null
  replay_url: string | null
  theme: string | null
  homework: string | null
  module_id: string | null
  challenge_id: string | null
  is_published: boolean
  created_at: string
}

export interface DbChallenge {
  id: string
  title: string
  month: string | null
  description: string | null
  instructions: string | null
  points: number
  starts_at: string | null
  ends_at: string | null
  is_active: boolean
  created_at: string
}

export interface DbCreativePath {
  id: string
  title: string
  description: string | null
  cover_url: string | null
  order_index: number
  is_published: boolean
  created_at: string
}

export interface DbCreativePathStep {
  id: string
  path_id: string
  title: string
  description: string | null
  order_index: number
  required_action: string | null
  points: number
  created_at: string
}

export interface DbProjectUpload {
  id: string
  organization_id: string
  profile_id: string
  module_id: string | null
  challenge_id: string | null
  title: string
  description: string | null
  media_url: string | null
  media_type: MediaType
  visibility: UploadVisibility
  status: UploadStatus
  likes_count: number
  comments_count: number
  points_awarded: number
  created_at: string
}

export interface DbComment {
  id: string
  project_id: string
  profile_id: string
  body: string
  status: CommentStatus
  created_at: string
}

export interface DbLike {
  id: string
  project_id: string
  profile_id: string
  created_at: string
}

export interface DbReport {
  id: string
  reporter_profile_id: string
  project_id: string | null
  comment_id: string | null
  reason: string
  status: ReportStatus
  created_at: string
}

export interface DbUserBadge {
  id: string
  profile_id: string
  badge_id: string
  awarded_at: string
}

export interface DbCertificate {
  id: string
  organization_id: string
  profile_id: string
  student_name: string
  certificate_type: CertType
  title: string
  description: string | null
  issued_at: string
  download_url: string | null
  created_at: string
}

export interface DbGroupRoom {
  id: string
  organization_id: string
  title: string
  description: string | null
  room_type: RoomType
  is_active: boolean
  created_at: string
}

export interface DbGroupMessage {
  id: string
  room_id: string
  profile_id: string
  body: string
  status: CommentStatus
  created_at: string
}

export interface DbForumCategory {
  id: string
  title: string
  description: string | null
  order_index: number
  is_active: boolean
  created_at: string
}

export interface DbForumThread {
  id: string
  category_id: string
  organization_id: string | null
  profile_id: string
  title: string
  body: string | null
  status: ThreadStatus
  created_at: string
}

export interface DbForumReply {
  id: string
  thread_id: string
  profile_id: string
  body: string
  status: CommentStatus
  created_at: string
}

export interface DbAiTask {
  id: string
  title: string
  description: string | null
  prompt_text: string | null
  safety_notes: string | null
  module_id: string | null
  is_published: boolean
  created_at: string
}

export interface DbSocialTask {
  id: string
  title: string
  description: string | null
  instructions: string | null
  safety_checklist: string[]
  module_id: string | null
  is_published: boolean
  created_at: string
}

export interface DbFacilitatorMaterial {
  id: string
  title: string
  description: string | null
  content: string | null
  file_url: string | null
  category: string | null
  is_published: boolean
  created_at: string
}

// ============================================================
// BFL-specific tables (bfl_* schema — active database)
// ============================================================

export type BflSubscriptionStatus = 'trial' | 'active' | 'paused' | 'cancelled'

export interface BflMember {
  id: string
  user_id: string
  organization_id: string | null
  role: UserRole
  display_name: string | null
  full_name: string | null
  avatar_url: string | null
  points: number
  age_group: string | null
  access_trial_ends_at: string | null
  updated_at: string
  created_at: string
}

export interface BflOrganization {
  id: string
  name: string
  city: string | null
  contact_email: string | null
  contact_person: string | null
  notes: string | null
  subscription_status: BflSubscriptionStatus
  trial_ends_at: string | null
  created_at: string
  // Optional extended fields (added by future migrations)
  description?: string | null
  banner_url?: string | null
  plan?: 'future_lab' | 'future_lab_ultra' | null
  comments_enabled?: boolean
  likes_enabled?: boolean
}

export interface BflLiveSession {
  id: string
  title: string
  description: string | null
  session_date: string | null
  start_time: string | null
  end_time: string | null
  meeting_url: string | null
  replay_url: string | null
  theme: string | null
  homework: string | null
  is_published: boolean
  created_at: string
}

export interface BflLiveRegistration {
  id: string
  session_id: string
  user_id: string
  created_at: string
}

export type BflContactStatus = 'new' | 'contacted' | 'planned' | 'closed'

export interface BflContactRequest {
  id: string
  organization_name: string | null
  contact_name: string | null
  email: string
  phone: string | null
  city: string | null
  requested_format: string | null
  group_size: string | null
  age_group: string | null
  message: string | null
  status: BflContactStatus
  created_at: string
}

export interface BflAuthEvent {
  id: string
  user_id: string | null
  email: string | null
  event_type: 'signup' | 'login' | 'logout' | 'password_reset'
  user_agent: string | null
  created_at: string
}

export interface BflCourse {
  id: string
  title: string
  slug: string
  description: string | null
  level: string | null
  difficulty: 'beginner' | 'intermediate' | 'advanced' | null
  is_published: boolean
  sort_order: number
  module_number: number | null
  duration_minutes: number | null
  learning_objective: string | null
  exercise_description: string | null
  challenge_text: string | null
  reflection_question: string | null
  video_url: string | null
  created_at: string
}

export interface BflChallengeSubmission {
  id: string
  user_id: string
  challenge_id: string | null
  media_url: string
  caption: string | null
  status: 'submitted' | 'approved' | 'rejected'
  created_at: string
}

export interface BflChallenge {
  id: string
  title: string
  description: string | null
  instructions: string | null
  difficulty: string | null
  is_published: boolean
  created_at: string
}

// ============================================================

export interface DbContactRequest {
  id: string
  name: string
  organization_name: string | null
  email: string
  phone: string | null
  city: string | null
  message: string | null
  request_type: RequestType
  created_at: string
}

export interface DbAnnouncement {
  id: string
  title: string
  body: string | null
  target_plan: string | null
  is_published: boolean
  created_at: string
}

export interface DbFeatureFlag {
  id: string
  flag_key: string
  is_enabled: boolean
  description: string | null
  updated_at: string
}
