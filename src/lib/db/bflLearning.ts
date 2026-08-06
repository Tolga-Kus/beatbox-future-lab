import { supabase } from "../supabase/client";

export type BflCourse = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  level: string | null;
  is_published: boolean;
  sort_order: number;
  created_at: string;
};

export type BflLesson = {
  id: string;
  course_id: string;
  title: string;
  description: string | null;
  video_url: string | null;
  video_provider: string | null;
  duration_minutes: number | null;
  lesson_type: "video" | "text" | "challenge" | "live";
  is_published: boolean;
  sort_order: number;
  created_at: string;
};

export type BflChallenge = {
  id: string;
  title: string;
  description: string | null;
  instructions: string | null;
  difficulty: string | null;
  is_published: boolean;
  created_at: string;
};

export type BflVideo = {
  id: string;
  title: string;
  artist: string | null;
  source_url: string;
  provider: string | null;
  category: string | null;
  description: string | null;
  is_public: boolean;
  created_at: string;
};

export async function getPublishedCourses() {
  const { data, error } = await supabase
    .from("bfl_courses")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error) throw error;
  return (data ?? []) as BflCourse[];
}

export async function getPublishedLessons() {
  const { data, error } = await supabase
    .from("bfl_lessons")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error) throw error;
  return (data ?? []) as BflLesson[];
}

export async function getPublishedChallenges() {
  const { data, error } = await supabase
    .from("bfl_challenges")
    .select("*")
    .eq("is_published", true)
    .order("created_at", { ascending: true });

  if (error) throw error;
  return (data ?? []) as BflChallenge[];
}

export async function getPublicVideos() {
  const { data, error } = await supabase
    .from("bfl_video_library")
    .select("*")
    .eq("is_public", true)
    .order("created_at", { ascending: true });

  if (error) throw error;
  return (data ?? []) as BflVideo[];
}

export async function markLessonProgress(params: {
  userId: string;
  lessonId: string;
  completed?: boolean;
  progressPercent?: number;
}) {
  const completed = params.completed ?? true;
  const progressPercent = params.progressPercent ?? (completed ? 100 : 0);

  const { data, error } = await supabase
    .from("bfl_lesson_progress")
    .upsert(
      {
        user_id: params.userId,
        lesson_id: params.lessonId,
        completed,
        progress_percent: progressPercent,
        completed_at: completed ? new Date().toISOString() : null,
        updated_at: new Date().toISOString(),
      },
      {
        onConflict: "user_id,lesson_id",
      }
    )
    .select()
    .single();

  if (error) throw error;
  return data;
}
