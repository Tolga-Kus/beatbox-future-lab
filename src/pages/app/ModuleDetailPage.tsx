import { useEffect, useState, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, CheckCircle2, Circle, Play, Clock, Target, Zap, HelpCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { supabase } from '@/lib/supabase/client'
import { useAuth } from '@/contexts/AuthContext'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { LoadingState } from '@/components/ui/LoadingState'
import { SafetyNotice } from '@/components/ui/SafetyNotice'
import type { BflCourse } from '@/types/database'

interface Lesson {
  id: string
  course_id: string
  title: string
  description: string | null
  video_url: string | null
  lesson_type: string
  duration_minutes: number | null
  sort_order: number
  is_published: boolean
}

interface LessonProgress {
  lesson_id: string
  completed: boolean
  progress_percent: number
}

function difficultyLabel(d: string | null | undefined) {
  if (d === 'intermediate') return 'Mittel'
  if (d === 'advanced') return 'Fortgeschritten'
  return 'Einsteiger'
}

function difficultyColor(d: string | null | undefined): 'green' | 'cyan' | 'orange' {
  if (d === 'intermediate') return 'cyan'
  if (d === 'advanced') return 'orange'
  return 'green'
}

export function ModuleDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { profile } = useAuth()

  const [course, setCourse] = useState<BflCourse | null>(null)
  const [lessons, setLessons] = useState<Lesson[]>([])
  const [progress, setProgress] = useState<LessonProgress[]>([])
  const [loading, setLoading] = useState(true)
  const [togglingLesson, setTogglingLesson] = useState<string | null>(null)

  const load = useCallback(async () => {
    if (!id) return

    const [{ data: courseData }, { data: lessonData }] = await Promise.all([
      supabase.from('bfl_courses').select('*').eq('id', id).single(),
      supabase.from('bfl_lessons').select('*').eq('course_id', id).eq('is_published', true).order('sort_order'),
    ])

    setCourse(courseData as BflCourse | null)
    setLessons(lessonData ?? [])

    if (profile) {
      const lessonIds = (lessonData ?? []).map((l: Lesson) => l.id)
      if (lessonIds.length > 0) {
        const { data: prog } = await supabase
          .from('bfl_lesson_progress')
          .select('lesson_id, completed, progress_percent')
          .eq('user_id', profile.user_id)
          .in('lesson_id', lessonIds)
        setProgress(prog ?? [])
      }
    }

    setLoading(false)
  }, [id, profile])

  useEffect(() => { load() }, [load])

  const isLessonDone = (lessonId: string) =>
    progress.find((p) => p.lesson_id === lessonId)?.completed ?? false

  const completedCount = lessons.filter((l) => isLessonDone(l.id)).length
  const percent = lessons.length > 0 ? Math.round((completedCount / lessons.length) * 100) : 0

  async function handleToggle(lessonId: string) {
    if (!profile || togglingLesson) return
    const done = isLessonDone(lessonId)
    setTogglingLesson(lessonId)

    // Optimistic update
    setProgress((prev) => {
      const existing = prev.find((p) => p.lesson_id === lessonId)
      if (existing) return prev.map((p) => p.lesson_id === lessonId ? { ...p, completed: !done } : p)
      return [...prev, { lesson_id: lessonId, completed: true, progress_percent: 100 }]
    })

    try {
      const { error } = await supabase.from('bfl_lesson_progress').upsert({
        user_id: profile.user_id,
        lesson_id: lessonId,
        completed: !done,
        progress_percent: !done ? 100 : 0,
        completed_at: !done ? new Date().toISOString() : null,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'user_id,lesson_id' })

      if (error) throw error
      if (!done) toast.success('Lektion abgeschlossen!')
    } catch {
      toast.error('Fehler beim Speichern')
      await load()
    } finally {
      setTogglingLesson(null)
    }
  }

  if (loading) return <LoadingState />
  if (!course) return <p className="text-bfl-gray-2 p-8">Modul nicht gefunden.</p>

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-8">
      {/* Back */}
      <Link
        to="/app/module"
        className="inline-flex items-center gap-1.5 text-sm text-bfl-gray-2 hover:text-bfl-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Alle Module
      </Link>

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-2 flex-wrap">
          {course.module_number && (
            <Badge color="violet">Modul {course.module_number}</Badge>
          )}
          <Badge color={difficultyColor(course.difficulty ?? course.level)}>
            {difficultyLabel(course.difficulty ?? course.level)}
          </Badge>
          {course.duration_minutes && (
            <span className="text-xs text-bfl-gray-2 flex items-center gap-1">
              <Clock className="w-3 h-3" /> {course.duration_minutes} Min.
            </span>
          )}
        </div>
        <h1 className="font-display font-bold text-3xl text-bfl-white mb-2">{course.title}</h1>
        {course.description && (
          <p className="text-bfl-gray-1 leading-relaxed">{course.description}</p>
        )}
      </motion.div>

      {/* Progress */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-bfl-white">Fortschritt</span>
            <span className="text-sm font-mono text-bfl-cyan">{completedCount}/{lessons.length} Lektionen</span>
          </div>
          <ProgressBar value={percent} color="violet" showPercent />
          {percent === 100 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-3 flex items-center gap-2 text-sm text-bfl-green"
            >
              <CheckCircle2 className="w-4 h-4" /> Modul abgeschlossen! 🎉
            </motion.div>
          )}
        </Card>
      </motion.div>

      {/* Learning objective */}
      {course.learning_objective && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
          <Card>
            <CardHeader>
              <h2 className="font-display font-semibold text-bfl-white text-sm flex items-center gap-2">
                <Target className="w-4 h-4 text-bfl-cyan" /> Lernziel
              </h2>
            </CardHeader>
            <CardBody>
              <p className="text-sm text-bfl-gray-1 leading-relaxed">{course.learning_objective}</p>
            </CardBody>
          </Card>
        </motion.div>
      )}

      {/* Video */}
      {course.video_url && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card>
            <CardHeader>
              <h2 className="font-display font-semibold text-bfl-white text-sm flex items-center gap-2">
                <Play className="w-4 h-4 text-bfl-cyan" /> Video
              </h2>
            </CardHeader>
            <CardBody>
              <div className="aspect-video rounded-lg overflow-hidden bg-bfl-navy-3">
                {course.video_url.includes('youtube') || course.video_url.includes('youtu.be') ? (
                  <iframe src={course.video_url} className="w-full h-full" allowFullScreen title={course.title} />
                ) : (
                  <a
                    href={course.video_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center h-full gap-3 text-bfl-gray-2 hover:text-bfl-cyan transition-colors"
                  >
                    <Play className="w-10 h-10" />
                    <span className="text-sm">Video öffnen</span>
                  </a>
                )}
              </div>
            </CardBody>
          </Card>
        </motion.div>
      )}

      {/* Lessons checklist */}
      {lessons.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}>
          <Card>
            <CardHeader>
              <h2 className="font-display font-semibold text-bfl-white text-sm">Lektionen</h2>
            </CardHeader>
            <div className="divide-y divide-bfl-gray-3">
              {lessons.map((lesson) => {
                const done = isLessonDone(lesson.id)
                const toggling = togglingLesson === lesson.id
                return (
                  <div
                    key={lesson.id}
                    onClick={() => handleToggle(lesson.id)}
                    className={`flex items-start gap-4 px-5 py-4 cursor-pointer hover:bg-bfl-navy-3 transition-colors ${toggling ? 'opacity-60' : ''}`}
                  >
                    <button className="mt-0.5 flex-shrink-0" aria-label={done ? 'Als unerledigt markieren' : 'Als erledigt markieren'}>
                      {done
                        ? <CheckCircle2 className="w-5 h-5 text-bfl-green" />
                        : <Circle className="w-5 h-5 text-bfl-gray-3" />}
                    </button>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium ${done ? 'line-through text-bfl-gray-2' : 'text-bfl-white'}`}>
                        {lesson.title}
                      </p>
                      {lesson.description && (
                        <p className="text-xs text-bfl-gray-2 mt-0.5">{lesson.description}</p>
                      )}
                      {lesson.duration_minutes && (
                        <p className="text-xs text-bfl-gray-3 mt-0.5 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {lesson.duration_minutes} Min.
                        </p>
                      )}
                    </div>
                    {lesson.video_url && (
                      <a
                        href={lesson.video_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-xs text-bfl-cyan hover:underline flex-shrink-0"
                      >
                        Video →
                      </a>
                    )}
                  </div>
                )
              })}
            </div>
          </Card>
        </motion.div>
      )}

      {/* Exercises */}
      {course.exercise_description && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <Card>
            <CardHeader>
              <h2 className="font-display font-semibold text-bfl-white text-sm flex items-center gap-2">
                <Zap className="w-4 h-4 text-bfl-violet-2" /> Übungen
              </h2>
            </CardHeader>
            <CardBody>
              <ol className="space-y-2">
                {course.exercise_description.split(/\d+\.\s+/).filter(Boolean).map((line, i) => (
                  <li key={i} className="flex gap-2 text-sm text-bfl-gray-1 leading-6">
                    <span className="shrink-0 w-5 h-5 rounded-full bg-bfl-violet/20 text-bfl-violet-2 text-xs font-bold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    {line.trim()}
                  </li>
                ))}
              </ol>
            </CardBody>
          </Card>
        </motion.div>
      )}

      {/* Challenge */}
      {course.challenge_text && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}>
          <Card>
            <CardHeader>
              <h2 className="font-display font-semibold text-bfl-white text-sm flex items-center gap-2">
                <Zap className="w-4 h-4 text-bfl-magenta" /> Challenge
              </h2>
            </CardHeader>
            <CardBody>
              <p className="text-sm text-bfl-gray-1 leading-relaxed mb-4">{course.challenge_text}</p>
              <Link
                to="/app/upload"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-bfl-magenta/10 border border-bfl-magenta/20 text-sm text-bfl-magenta hover:bg-bfl-magenta/20 transition-all"
              >
                Challenge einreichen →
              </Link>
            </CardBody>
          </Card>
        </motion.div>
      )}

      {/* Reflection */}
      {course.reflection_question && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card>
            <CardHeader>
              <h2 className="font-display font-semibold text-bfl-white text-sm flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-yellow-400" /> Reflexion
              </h2>
            </CardHeader>
            <CardBody>
              <p className="text-sm text-bfl-gray-1 leading-relaxed italic">
                "{course.reflection_question}"
              </p>
            </CardBody>
          </Card>
        </motion.div>
      )}

      <SafetyNotice>
        Deine Lernfortschritte sind nur für dich sichtbar.
        Beim Hochladen von Aufnahmen gilt: erst Betreuer-Freigabe, dann sichtbar.
      </SafetyNotice>
    </div>
  )
}

export default ModuleDetailPage
