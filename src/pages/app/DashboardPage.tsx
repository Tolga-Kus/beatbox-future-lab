import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Radio, BookOpen, Trophy, Upload, Star, Award,
  ChevronRight, ArrowRight, Users, MessageSquare,
  TrendingUp, Building2
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase/client'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { LoadingState } from '@/components/ui/LoadingState'
import { AccessLocked } from '@/components/ui/AccessLocked'
import { getNextFriday, getCountdown } from '@/lib/utils'
import type { BflCourse } from '@/types/database'

// ── Countdown display ──────────────────────────────────────
function CountdownBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <motion.span
        key={value}
        initial={{ y: -6, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="font-mono font-medium text-3xl text-bfl-white leading-none tabular-nums"
      >
        {String(value).padStart(2, '0')}
      </motion.span>
      <span className="text-[11px] text-bfl-gray-2 mt-2 uppercase tracking-wider">{label}</span>
    </div>
  )
}

// ── Quick action row ────────────────────────────────────────
function QuickAction({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 px-4 py-3.5 hover:bg-bfl-navy-3/60 transition-colors group"
    >
      <span className="text-bfl-gray-2 group-hover:text-bfl-cyan transition-colors">{icon}</span>
      <span className="text-sm text-bfl-gray-1 group-hover:text-bfl-white transition-colors">{label}</span>
    </Link>
  )
}

// ── Admin stat ─────────────────────────────────────────────
function AdminStat({ label, value, icon, to }: { label: string; value: number | string; icon: React.ReactNode; to: string }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 px-5 py-4 border-l border-bfl-gray-3 first:border-l-0 hover:bg-bfl-navy-3/40 transition-colors"
    >
      <span className="text-bfl-gray-3">{icon}</span>
      <div className="min-w-0">
        <p className="text-2xl font-display font-medium text-bfl-white tabular-nums leading-none">{value}</p>
        <p className="text-[11px] text-bfl-gray-2 mt-1.5 uppercase tracking-wide truncate">{label}</p>
      </div>
    </Link>
  )
}

// ── Role label ─────────────────────────────────────────────
function roleLabel(role: string | undefined): string {
  if (role === 'admin') return 'Administrator'
  if (role === 'facilitator') return 'Betreuer:in'
  return 'Teilnehmer:in'
}

// ── Main component ─────────────────────────────────────────
export function DashboardPage() {
  const { profile, organization, isAdmin, isFacilitator, hasAccess } = useAuth()
  const [courses, setCourses] = useState<BflCourse[]>([])
  const [completedLessons, setCompletedLessons] = useState(0)
  const [newContactRequests, setNewContactRequests] = useState(0)
  const [orgCount, setOrgCount] = useState(0)
  const [newSignups, setNewSignups] = useState(0)
  const [countdown, setCountdown] = useState(getCountdown(getNextFriday()))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        if (hasAccess) {
          const { data: courseData } = await supabase
            .from('bfl_courses')
            .select('*')
            .eq('is_published', true)
            .order('sort_order', { ascending: true })
          setCourses((courseData ?? []) as BflCourse[])
        }

        if (profile) {
          const { count } = await supabase
            .from('bfl_lesson_progress')
            .select('*', { count: 'exact', head: true })
            .eq('user_id', profile.user_id)
            .eq('completed', true)
          setCompletedLessons(count ?? 0)
        }

        if (isAdmin) {
          const [contacts, orgs, signups] = await Promise.all([
            supabase
              .from('bfl_contact_requests')
              .select('*', { count: 'exact', head: true })
              .eq('status', 'new'),
            supabase
              .from('bfl_organizations')
              .select('*', { count: 'exact', head: true }),
            supabase
              .from('bfl_auth_events')
              .select('*', { count: 'exact', head: true })
              .eq('event_type', 'signup')
              .gte('created_at', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()),
          ])
          setNewContactRequests(contacts.count ?? 0)
          setOrgCount(orgs.count ?? 0)
          setNewSignups(signups.count ?? 0)
        }
      } catch (err) {
        console.error('[BFL Dashboard] Ladefehler:', err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [profile, isAdmin, hasAccess])

  // Live countdown ticker
  useEffect(() => {
    const target = getNextFriday()
    const interval = setInterval(() => setCountdown(getCountdown(target)), 1000)
    return () => clearInterval(interval)
  }, [])

  if (loading) return <LoadingState />

  const totalLessons = courses.length
  const progressPercent = totalLessons > 0
    ? Math.round((completedLessons / (totalLessons * 3)) * 100)
    : 0

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-8">

      {/* Welcome header */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-bfl-gray-2 mb-3">
          {roleLabel(profile?.role)}
          {organization && <span className="text-bfl-gray-3"> · {organization.name}</span>}
        </p>
        <h1 className="font-display font-medium tracking-display text-4xl sm:text-5xl text-bfl-white">
          Hey {profile?.display_name ?? 'Willkommen'}.
        </h1>
      </motion.div>

      {/* Admin panel */}
      {isAdmin && (
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.02 }}>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-bfl-gray-2 mb-3">Admin-Überblick</p>
          <Card className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 divide-bfl-gray-3">
            <AdminStat label="Neue Anfragen" value={newContactRequests || '–'} icon={<MessageSquare className="w-4 h-4" />} to="/app/admin/kontakte" />
            <AdminStat label="Jugendzentren" value={orgCount || '–'} icon={<Building2 className="w-4 h-4" />} to="/app/admin/organisationen" />
            <AdminStat label="Neue Signups (7 Tage)" value={newSignups || '–'} icon={<Users className="w-4 h-4" />} to="/app/admin" />
          </Card>
        </motion.div>
      )}

      {/* Facilitator note */}
      {isFacilitator && !isAdmin && (
        <motion.div
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.02 }}
          className="flex items-start gap-3 pl-4 border-l-2 border-bfl-violet-2/40"
        >
          <Users className="w-4 h-4 text-bfl-violet-2 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-bfl-gray-1 leading-relaxed">
            Materialien, Gruppenübersicht und Session-Planung findest du im{' '}
            <Link to="/app/betreuer" className="text-bfl-violet-2 hover:underline">Betreuerbereich</Link>.
          </p>
        </motion.div>
      )}

      {/* Top row: Countdown + Progress */}
      <div className="grid md:grid-cols-2 gap-px bg-bfl-gray-3 rounded-2xl overflow-hidden border border-bfl-gray-3">

        {/* Friday Live countdown */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.05 }}
          className="p-6 bg-bfl-navy-2"
        >
          <div className="flex items-center gap-2 mb-5">
            <div className="w-1.5 h-1.5 rounded-full bg-bfl-cyan animate-pulse" />
            <span className="text-xs font-medium text-bfl-gray-2 uppercase tracking-wider">Friday Live Lab · Nächste Session</span>
          </div>
          <div className="flex items-center gap-5 mb-6">
            <CountdownBox value={countdown.days} label="Tage" />
            <span className="text-bfl-gray-3 font-mono text-xl -mt-4">/</span>
            <CountdownBox value={countdown.hours} label="Std." />
            <span className="text-bfl-gray-3 font-mono text-xl -mt-4">/</span>
            <CountdownBox value={countdown.minutes} label="Min." />
            <span className="text-bfl-gray-3 font-mono text-xl -mt-4">/</span>
            <CountdownBox value={countdown.seconds} label="Sek." />
          </div>
          <Link
            to="/app/friday-live"
            className="inline-flex items-center gap-1.5 text-sm text-bfl-white hover:text-bfl-cyan transition-colors font-medium"
          >
            Zum Live Lab <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>

        {/* Progress card */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
          className="p-6 bg-bfl-navy-2"
        >
          <div className="flex items-center gap-2 mb-5">
            <TrendingUp className="w-3.5 h-3.5 text-bfl-gray-2" />
            <span className="text-xs font-medium text-bfl-gray-2 uppercase tracking-wider">Mein Fortschritt</span>
          </div>
          {!hasAccess ? (
            <p className="text-sm text-bfl-gray-2 leading-relaxed">
              Fortschritt wird sichtbar, sobald der Online-Zugang aktiv ist.{' '}
              <Link to="/preise" className="text-bfl-cyan hover:underline">Zugang freischalten</Link>
            </p>
          ) : courses.length > 0 ? (
            <>
              <p className="font-display text-2xl text-bfl-white mb-4 tabular-nums">
                {completedLessons} <span className="text-bfl-gray-2 text-base font-body">von {courses.length * 3} Lektionen</span>
              </p>
              <ProgressBar value={Math.min(progressPercent, 100)} color="violet" size="sm" className="mb-4" />
              <Link
                to="/app/module"
                className="inline-flex items-center gap-1.5 text-sm text-bfl-white hover:text-bfl-cyan transition-colors font-medium"
              >
                Zum Lernbereich <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </>
          ) : (
            <p className="text-sm text-bfl-gray-2">
              Noch keine Module verfügbar.
              {isAdmin && (
                <Link to="/app/admin/module" className="text-bfl-cyan hover:underline ml-1">Module verwalten →</Link>
              )}
            </p>
          )}
        </motion.div>
      </div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="grid grid-cols-2 md:grid-cols-4 divide-x divide-bfl-gray-3 border-y border-bfl-gray-3"
      >
        {[
          { value: profile?.points ?? 0, label: 'Punkte' },
          { value: completedLessons, label: 'Lektionen' },
          { value: courses.length, label: 'Lernpfade' },
          { value: 0, label: 'Badges' },
        ].map((stat) => (
          <div key={stat.label} className="px-5 py-5 first:pl-0">
            <p className="font-display font-medium text-3xl text-bfl-white tabular-nums">{stat.value}</p>
            <p className="text-xs text-bfl-gray-2 mt-1.5 uppercase tracking-wide">{stat.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Quick actions */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-bfl-gray-2 mb-3">Schnellzugriff</p>
        <Card className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-bfl-gray-3">
          <QuickAction to="/app/friday-live" icon={<Radio className="w-4 h-4" />} label="Live Lab" />
          <QuickAction to="/app/module" icon={<BookOpen className="w-4 h-4" />} label="Module" />
          <QuickAction to="/app/challenges" icon={<Trophy className="w-4 h-4" />} label="Challenge" />
          <QuickAction to="/app/upload" icon={<Upload className="w-4 h-4" />} label="Upload" />
          <QuickAction to="/app/ki-lab" icon={<span className="text-sm leading-none">🤖</span>} label="KI-Lab" />
          <QuickAction to="/app/galerie" icon={<span className="text-sm leading-none">🎥</span>} label="Galerie" />
          <QuickAction to="/app/ranking" icon={<Star className="w-4 h-4" />} label="Ranking" />
          <QuickAction to="/app/zertifikate" icon={<Award className="w-4 h-4" />} label="Zertifikate" />
        </Card>
      </motion.div>

      {/* Learning paths */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-bfl-gray-2">Lernpfade</p>
          {hasAccess && courses.length > 0 && (
            <Link to="/app/module" className="text-xs text-bfl-gray-2 hover:text-bfl-cyan transition-colors flex items-center gap-1">
              Alle <ChevronRight className="w-3 h-3" />
            </Link>
          )}
        </div>
        {!hasAccess ? (
          <AccessLocked
            title="Lernpfade sind Teil des Online-Zugangs"
            description="Module, Videos und Challenges sind für Jugendzentren mit aktivem Online-Zugang freigeschaltet."
          />
        ) : (
          <Card>
            <div className="divide-y divide-bfl-gray-3">
              {courses.slice(0, 5).map((course) => (
                <Link
                  key={course.id}
                  to="/app/module"
                  className="flex items-center gap-4 px-5 py-4 hover:bg-bfl-navy-3/40 transition-colors group"
                >
                  <span className="text-xs font-mono text-bfl-gray-3 w-5 flex-shrink-0 tabular-nums">
                    {String(course.module_number ?? course.sort_order).padStart(2, '0')}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-bfl-white truncate group-hover:text-bfl-cyan transition-colors">
                      {course.title}
                    </p>
                    <p className="text-xs text-bfl-gray-2 mt-0.5">
                      {course.duration_minutes ? `${course.duration_minutes} Min.` : '–'} ·{' '}
                      {course.level ?? course.difficulty ?? 'beginner'}
                    </p>
                  </div>
                  <Badge
                    color={
                      course.difficulty === 'beginner' || course.level === 'beginner'
                        ? 'green'
                        : course.difficulty === 'intermediate' || course.level === 'intermediate'
                          ? 'cyan'
                          : 'orange'
                    }
                    size="sm"
                  >
                    {course.difficulty === 'beginner' || course.level === 'beginner'
                      ? 'Einst.'
                      : course.difficulty === 'intermediate' || course.level === 'intermediate'
                        ? 'Mittel'
                        : 'Fortg.'}
                  </Badge>
                </Link>
              ))}
              {courses.length === 0 && (
                <div className="px-5 py-10 text-center">
                  <BookOpen className="w-6 h-6 text-bfl-gray-3 mx-auto mb-3" />
                  <p className="text-sm text-bfl-gray-2">Noch keine Lernpfade verfügbar</p>
                </div>
              )}
            </div>
          </Card>
        )}
      </motion.div>

      {/* Upload empty state */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-bfl-gray-2">Meine Uploads</p>
          <Link to="/app/galerie" className="text-xs text-bfl-gray-2 hover:text-bfl-cyan transition-colors flex items-center gap-1">
            Galerie <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
        <Card className="px-5 py-10 text-center">
          <Upload className="w-6 h-6 text-bfl-gray-3 mx-auto mb-3" />
          <p className="text-sm text-bfl-gray-2 mb-1">Noch keine Uploads</p>
          <p className="text-xs text-bfl-gray-3 mb-4 max-w-sm mx-auto">
            Lade deinen ersten Beat hoch — er erscheint hier nach Freigabe durch deinen Betreuer.
          </p>
          <Link
            to="/app/upload"
            className="inline-flex items-center gap-1.5 text-sm text-bfl-white hover:text-bfl-cyan transition-colors font-medium"
          >
            Jetzt hochladen <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </Card>
      </motion.div>
    </div>
  )
}
