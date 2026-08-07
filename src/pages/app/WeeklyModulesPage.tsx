import { useEffect, useMemo, useState } from 'react'
import { BookOpen, Clock, Target, Zap, HelpCircle, ChevronDown, ChevronUp, Play, Volume2, VolumeX } from 'lucide-react'
import { supabase } from '@/lib/supabase/client'
import { useAuth } from '@/contexts/AuthContext'
import { useAiCoach } from '@/contexts/AiCoachContext'
import { getPublishedChallenges, type BflChallenge } from '@/lib/db/bflLearning'
import { AccessLocked } from '@/components/ui/AccessLocked'
import type { BflCourse } from '@/types/database'

type LoadState = 'loading' | 'ready' | 'error'

function difficultyLabel(d: string | null | undefined): string {
  if (d === 'intermediate') return 'Mittel'
  if (d === 'advanced') return 'Fortgeschritten'
  return 'Einsteiger'
}

function difficultyColor(d: string | null | undefined): string {
  if (d === 'intermediate') return 'text-bfl-cyan border-bfl-cyan/30 bg-bfl-cyan/10'
  if (d === 'advanced') return 'text-bfl-magenta border-bfl-magenta/30 bg-bfl-magenta/10'
  return 'text-bfl-green border-bfl-green/30 bg-bfl-green/10'
}

function buildModuleExplainerText(course: BflCourse): string {
  const parts = [
    `Modul ${course.module_number ?? ''}: ${course.title}.`,
    course.learning_objective ? `Lernziel: ${course.learning_objective}` : null,
    course.exercise_description ? `Übungen: ${course.exercise_description}` : null,
    course.challenge_text ? `Challenge: ${course.challenge_text}` : null,
  ]
  return parts.filter(Boolean).join(' ')
}

// ── Expandable module card ────────────────────────────────
function ModuleCard({ course, index }: { course: BflCourse; index: number }) {
  const [open, setOpen] = useState(false)
  const { isSpeaking, speak, stop } = useAiCoach()
  const [speakingThis, setSpeakingThis] = useState(false)

  function handleExplain(e: React.MouseEvent) {
    e.stopPropagation()
    if (speakingThis) {
      stop()
      setSpeakingThis(false)
      return
    }
    setSpeakingThis(true)
    speak(buildModuleExplainerText(course))
  }

  // If speech ends (naturally or via the coach widget), drop the local highlight.
  if (speakingThis && !isSpeaking) {
    setSpeakingThis(false)
  }

  return (
    <article className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.055] shadow-xl backdrop-blur transition-all">
      {/* Header (always visible) */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setOpen((v) => !v)
          }
        }}
        aria-expanded={open}
        className="w-full text-left cursor-pointer"
      >
        <div className="flex items-start gap-4 p-6">
          {/* Module number */}
          <div className="w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-bfl-cyan/20 to-bfl-violet/20 border border-white/10 flex items-center justify-center text-lg font-black text-white">
            {index + 1}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span
                className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-bold ${difficultyColor(course.difficulty ?? course.level)}`}
              >
                {difficultyLabel(course.difficulty ?? course.level)}
              </span>
              {course.duration_minutes && (
                <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" />
                  {course.duration_minutes} Min.
                </span>
              )}
            </div>
            <h2 className="text-xl font-black text-white">{course.title}</h2>
            {course.description && (
              <p className="mt-1.5 text-sm leading-6 text-slate-400 line-clamp-2">{course.description}</p>
            )}
          </div>

          <div className="flex-shrink-0 flex items-center gap-1 mt-1">
            <button
              type="button"
              onClick={handleExplain}
              aria-label={speakingThis ? 'Vorlesen stoppen' : 'Modul vorlesen lassen'}
              className={`p-2 rounded-lg transition-colors ${
                speakingThis
                  ? 'text-bfl-cyan bg-bfl-cyan/10'
                  : 'text-bfl-gray-3 hover:text-bfl-cyan hover:bg-bfl-cyan/5'
              }`}
            >
              {speakingThis ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <div className="text-bfl-gray-2">
              {open ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </div>
          </div>
        </div>
      </div>

      {/* Expanded content */}
      {open && (
        <div className="border-t border-white/10 divide-y divide-white/[0.06]">
          {course.learning_objective && (
            <div className="flex gap-3 p-5">
              <Target className="w-4 h-4 text-bfl-cyan flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-bfl-cyan uppercase tracking-wider mb-1">Lernziel</p>
                <p className="text-sm text-slate-300 leading-6">{course.learning_objective}</p>
              </div>
            </div>
          )}

          {course.video_url && (
            <div className="flex gap-3 p-5">
              <Play className="w-4 h-4 text-bfl-cyan flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-bfl-cyan uppercase tracking-wider mb-2">Video</p>
                <div className="aspect-video rounded-lg overflow-hidden bg-black/40">
                  {course.video_url.includes('youtube') || course.video_url.includes('youtu.be') ? (
                    <iframe
                      src={course.video_url}
                      className="w-full h-full"
                      allowFullScreen
                      title={course.title}
                    />
                  ) : (
                    <a
                      href={course.video_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center justify-center h-full gap-2 text-slate-400 hover:text-bfl-cyan transition-colors"
                    >
                      <Play className="w-8 h-8" />
                      <span className="text-sm">Video öffnen</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}

          {course.exercise_description && (
            <div className="flex gap-3 p-5">
              <BookOpen className="w-4 h-4 text-bfl-violet-2 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-bfl-violet-2 uppercase tracking-wider mb-2">Übungen</p>
                <ol className="space-y-1.5">
                  {course.exercise_description.split(/\d+\.\s+/).filter(Boolean).map((line, i) => (
                    <li key={i} className="flex gap-2 text-sm text-slate-300 leading-6">
                      <span className="shrink-0 w-5 h-5 rounded-full bg-bfl-violet/20 text-bfl-violet-2 text-xs font-bold flex items-center justify-center mt-0.5">
                        {i + 1}
                      </span>
                      {line.trim()}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}

          {course.challenge_text && (
            <div className="flex gap-3 p-5">
              <Zap className="w-4 h-4 text-bfl-magenta flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-bfl-magenta uppercase tracking-wider mb-1">Challenge</p>
                <p className="text-sm text-slate-300 leading-6">{course.challenge_text}</p>
              </div>
            </div>
          )}

          {course.reflection_question && (
            <div className="flex gap-3 p-5">
              <HelpCircle className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-yellow-400 uppercase tracking-wider mb-1">Reflexion</p>
                <p className="text-sm text-slate-300 leading-6 italic">"{course.reflection_question}"</p>
              </div>
            </div>
          )}
        </div>
      )}
    </article>
  )
}

// ── Main page ─────────────────────────────────────────────
export function WeeklyModulesPage() {
  const { hasAccess } = useAuth()
  const [courses, setCourses] = useState<BflCourse[]>([])
  const [challenges, setChallenges] = useState<BflChallenge[]>([])
  const [state, setState] = useState<LoadState>('loading')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    let mounted = true

    async function load() {
      try {
        setState('loading')

        const [{ data: courseData, error: courseError }, challengeData] = await Promise.all([
          supabase
            .from('bfl_courses')
            .select('*')
            .eq('is_published', true)
            .order('sort_order', { ascending: true }),
          getPublishedChallenges(),
        ])

        if (!mounted) return

        if (courseError) throw courseError

        setCourses((courseData ?? []) as BflCourse[])
        setChallenges(challengeData)
        setState('ready')
      } catch (err) {
        console.error('[BFL Modules] Ladefehler:', err)
        if (!mounted) return
        setErrorMessage(
          err instanceof Error ? err.message : 'Die Lernmodule konnten nicht geladen werden.'
        )
        setState('error')
      }
    }

    load()
    return () => { mounted = false }
  }, [])

  const beatboxModules = useMemo(
    () => courses.filter((c) => c.module_number != null).sort((a, b) => (a.module_number ?? 0) - (b.module_number ?? 0)),
    [courses]
  )
  const otherCourses = useMemo(
    () => courses.filter((c) => c.module_number == null),
    [courses]
  )

  if (state === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 rounded-full border-2 border-bfl-cyan border-t-transparent animate-spin" />
          <p className="text-bfl-gray-2 text-sm">Lernmodule werden geladen…</p>
        </div>
      </div>
    )
  }

  if (state === 'error') {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="rounded-2xl border border-red-400/30 bg-red-500/10 p-8">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-red-300 mb-3">Fehler</p>
          <h1 className="text-2xl font-black text-white mb-2">Verbindung fehlgeschlagen</h1>
          <p className="text-red-200 text-sm">{errorMessage}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-8">

      {/* Header */}
      <div>
        <p className="text-xs font-black uppercase tracking-[0.3em] text-bfl-cyan mb-2">
          Beatbox Future Lab
        </p>
        <h1 className="text-4xl font-black text-white leading-tight">
          Workshop-Lernpfade
        </h1>
        <p className="mt-3 text-slate-400 leading-7">
          10 strukturierte Module von den Grundlagen bis zur Abschluss-Performance.
          Klicke auf ein Modul, um Lernziel, Übungen und Challenge zu sehen.
        </p>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          {[
            { value: beatboxModules.length, label: 'Module' },
            { value: challenges.length, label: 'Challenges' },
            { value: otherCourses.length > 0 ? otherCourses.length : 4, label: 'Lernpfade' },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-white/10 bg-black/25 p-4">
              <p className="text-3xl font-black text-white">{s.value}</p>
              <p className="mt-1 text-xs text-slate-400">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Workshop modules */}
      {!hasAccess ? (
        <section>
          <AccessLocked
            title="Lernmodule sind Teil des Online-Zugangs"
            description="Videos, Übungen und Challenges der 10 Workshop-Module sind für Jugendzentren mit aktivem Online-Zugang freigeschaltet. Sprich dein Jugendzentrum an oder schalte den Zugang frei."
          />
        </section>
      ) : beatboxModules.length > 0 ? (
        <section>
          <h2 className="text-lg font-black text-white mb-4">
            Beatbox-Workshop Curriculum
          </h2>
          <div className="space-y-3">
            {beatboxModules.map((course, i) => (
              <ModuleCard key={course.id} course={course} index={i} />
            ))}
          </div>
        </section>
      ) : (
        <section>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-center">
            <BookOpen className="w-10 h-10 text-bfl-gray-3 mx-auto mb-3" />
            <p className="text-bfl-gray-2 font-semibold mb-1">Noch keine Module verfügbar</p>
            <p className="text-xs text-bfl-gray-3">
              Die Lernmodule werden von deinem Betreuer freigeschaltet.
            </p>
          </div>
        </section>
      )}

      {/* Other courses */}
      {otherCourses.length > 0 && (
        <section>
          <h2 className="text-lg font-black text-white mb-4">Weitere Lernpfade</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {otherCourses.map((course) => (
              <article
                key={course.id}
                className="rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-6 backdrop-blur"
              >
                <div className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-bold mb-3 ${difficultyColor(course.level)}`}>
                  {course.level ?? 'beginner'}
                </div>
                <h3 className="text-xl font-black text-white">{course.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-6">
                  {course.description ?? 'Kein Beschreibungstext vorhanden.'}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Challenges */}
      {challenges.length > 0 && (
        <section>
          <h2 className="text-lg font-black text-white mb-4">Aktive Challenges</h2>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {challenges.map((challenge) => (
              <article
                key={challenge.id}
                className="rounded-2xl border border-white/10 bg-black/25 p-5"
              >
                <div className="mb-3 inline-flex rounded-full border border-bfl-magenta/30 bg-bfl-magenta/10 px-2.5 py-0.5 text-xs font-bold text-bfl-magenta">
                  {challenge.difficulty ?? 'easy'}
                </div>
                <h3 className="text-base font-black text-white">{challenge.title}</h3>
                {challenge.description && (
                  <p className="mt-2 text-sm text-slate-400 leading-6">{challenge.description}</p>
                )}
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default WeeklyModulesPage
