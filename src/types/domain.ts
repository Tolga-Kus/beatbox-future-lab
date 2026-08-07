// ============================================================
// Beatbox Future Lab — Domain types (enriched / UI-ready)
// ============================================================

import type {
  BflMember,
  BflOrganization,
  BflLiveSession,
  BflLiveRegistration,
  DbBadge,
  DbWeeklyModule,
  DbModuleStep,
  DbUserStepProgress,
  DbChallenge,
  DbCreativePath,
  DbCreativePathStep,
  DbProjectUpload,
  DbComment,
  DbGroupMessage,
  DbForumThread,
  DbForumReply,
  DbCertificate,
  DbUserBadge,
  DbAiTask,
  DbSocialTask,
} from './database'

// Active types: mapped from bfl_* schema
export type Organization = BflOrganization
export type Profile = BflMember
export type Badge = DbBadge
export type WeeklyModule = DbWeeklyModule
export type ModuleStep = DbModuleStep
export type UserStepProgress = DbUserStepProgress
export type LiveSession = BflLiveSession
export type LiveRegistration = BflLiveRegistration
export type Challenge = DbChallenge
export type CreativePath = DbCreativePath
export type CreativePathStep = DbCreativePathStep
export type ProjectUpload = DbProjectUpload
export type Comment = DbComment
export type GroupMessage = DbGroupMessage
export type ForumThread = DbForumThread
export type ForumReply = DbForumReply
export type Certificate = DbCertificate
export type AiTask = DbAiTask
export type SocialTask = DbSocialTask

// ============================================================
// Enriched types (joined data)
// ============================================================

export interface ProfileWithBadges extends Profile {
  badges: (DbUserBadge & { badge: Badge })[]
  organization?: Organization | null
}

export interface ModuleWithProgress extends WeeklyModule {
  steps: ModuleStep[]
  progress: UserStepProgress[]
  completedSteps: number
  totalSteps: number
  percentComplete: number
  isLocked: boolean
}

export interface ProjectWithProfile extends ProjectUpload {
  profile: Pick<Profile, 'id' | 'display_name' | 'avatar_url'>
  hasLiked?: boolean
}

export interface CommentWithProfile extends Comment {
  profile: Pick<Profile, 'id' | 'display_name' | 'avatar_url'>
}

export interface GroupMessageWithProfile extends GroupMessage {
  profile: Pick<Profile, 'id' | 'display_name' | 'avatar_url'>
}

export interface ForumThreadWithProfile extends ForumThread {
  profile: Pick<Profile, 'id' | 'display_name' | 'avatar_url'>
  reply_count?: number
}

export interface ForumReplyWithProfile extends ForumReply {
  profile: Pick<Profile, 'id' | 'display_name' | 'avatar_url'>
}

export interface CreativePathWithSteps extends CreativePath {
  steps: CreativePathStep[]
  completedSteps?: number
}

// ============================================================
// Auth context types
// ============================================================

export interface AuthUser {
  id: string
  email: string | undefined
}

export interface AuthState {
  user: AuthUser | null
  profile: Profile | null
  organization: Organization | null
  isLoading: boolean
  isAdmin: boolean
  isFacilitator: boolean
  isParticipant: boolean
}

// ============================================================
// Form types
// ============================================================

export interface ContactFormValues {
  name: string
  organization_name: string
  email: string
  phone?: string
  city?: string
  message: string
  request_type: 'pilot' | 'info' | 'partnership' | 'school' | 'other'
}

export interface UploadProjectFormValues {
  title: string
  description: string
  media_url: string
  media_type: 'video' | 'image' | 'audio' | 'link'
  module_id?: string
  challenge_id?: string
  visibility: 'private' | 'organization' | 'all'
}

export interface NoteFormValues {
  note_text: string
}

// ============================================================
// Dashboard data bundle
// ============================================================

export interface DashboardData {
  profile: Profile
  organization: Organization
  nextSession: LiveSession | null
  activeChallenge: Challenge | null
  currentModule: ModuleWithProgress | null
  recentUploads: ProjectWithProfile[]
  totalPoints: number
  badges: (DbUserBadge & { badge: Badge })[]
  rankingPosition: number | null
  certificates: Certificate[]
}

// ============================================================
// Ranking entry
// ============================================================

export interface RankingEntry {
  profile: Profile
  points: number
  position: number
  badge_count: number
  upload_count: number
}

// ============================================================
// Navigation
// ============================================================

export interface NavItem {
  label: string
  to: string
  icon?: string
  badge?: string | number
  comingSoon?: boolean
  roles?: Array<'admin' | 'facilitator' | 'participant'>
}
