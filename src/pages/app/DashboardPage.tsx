import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Radio, BookOpen, Trophy, Upload, Star, Award,
  ChevronRight, Zap, ArrowRight, Users, MessageSquare,
  TrendingUp, Building2
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase/client'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { LoadingState } from '@/components/ui/LoadingState'
import { getNextFriday, getCountdown } from '@/lib/utils'
import type { BflCourse } from '@/types/database'

// ── Countdown display ──────────────────────────────────────
function CountdownBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <motion.span
        key={value}
        initial={{ y: -8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="font-mono font-bold text-2xl text-bfl-cyan leading-none"
      >
        {String(value).padStart(2, '0')}
      </motion.span>
      <span className="text-xs text-bfl-gray-2 mt-1">{label}</span>
    </div>
  )
}

// ── Quick action button ────────────────────────────────────
function QuickAction({
  to, icon, label, color = 'cyan',
}: {
  to: string
  icon: React.ReactNode
  label: string
  color?: string
}) {
  return (
    <Link to={to}>
      <motion.div
        whileHover={{ y: -2, transition: { duration: 0.15 } }}
        className="flex flex-col items-center gap-2 p-4 rounded-xl bg-bfl-navy border border-bfl-gray-3 hover:border-bfl-cyan/30 transition-all cursor-pointer"
      >
        <div className={`w-9 h-9 rounded-lg bg-${color}/10 flex items-center justify-center text-${color}`}>
          {icon}
        </div>
        <span className="text-xs text-bfl-gray-1 text-center leading-tight">{label}</span>
      </motion.div>
    </Link>
  )
}

// ── Admin stat card ────────────────────────────────────────
function AdminStat({ label, value, icon, to }: { label: string; value: number | string; icon: React.ReactNode; to: string }) {
  return (
    <Link to={to}>
      <div className="flex items-center gap-3 p-4 rounded-xl bg-bfl-navy border border-bfl-gray-3 hover:border-bfl-cyan/30 transition-all">
        <div className="w-9 h-9 rounded-lg bg-bfl-cyan/10 flex items-center justify-center text-bfl-cyan flex-shrink-0">
          {icon}
        </div>
        <div className="min-w-0">
          <p className="text-lg font-bold text-bfl-white font-mono">{value}</p>
          <p className="text-xs text-bfl-gray-2 truncate">{label}</p>
        </div>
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
  const { profile, organization, isAdmin, isFacilitator } = useAuth()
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
        const { data: courseData } = await supabase
          .from('bfl_courses')
          .select('*')
          .eq('is_published', true)
          .order('sort_order', { ascending: true })
        setCourses((courseData ?? []) as BflCourse[])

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
  }, [profile, isAdmin])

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
    <div className="max-w-5xl mx-auto space-y-6 pb-8">

      {/* Welcome header */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="font-display font-bold text-2xl text-bfl-white">
          Hey {profile?.display_name ?? 'Willkommen'}! 👋
        </h1>
        <div className="flex flex-wrap items-center gap-2 mt-1">
          <Badge color="cyan" size="sm">{roleLabel(profile?.role)}</Badge>
          {organization && (
            <span className="text-bfl-gray-2 text-sm">{organization.name}</span>
          )}
          {organization?.city && (
            <span className="text-bfl-gray-3 text-xs">· {organization.city}</span>
          )}
        </div>
      </motion.div>

      {/* Admin panel (only for admins) */}
      {isAdmin && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.02 }}>
          <h2 className="font-display font-semibold text-bfl-white text-sm mb-3 flex items-center gap-2">
            <Star className="w-4 h-4 text-bfl-cyan" /> Admin-Überblick
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <AdminStat
              label="Neue Anfragen"
              value={newContactRequests || '–'}
              icon={<MessageSquare className="w-4 h-4" />}
              to="/app/admin/kontakte"
            />
            <AdminStat
              label="Jugendzentren"
              value={orgCount || '–'}
              icon={<Building2 className="w-4 h-4" />}
              to="/app/admin/organisationen"
            />
            <AdminStat
              label="Neue Signups (7d)"
              value={newSignups || '–'}
              icon={<Users className="w-4 h-4" />}
              to="/app/admin"
            />
          </div>
        </motion.div>
      )}

      {/* Facilitator note */}
      {isFacilitator && !isAdmin && (
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.02 }}
          className="p-4 rounded-xl bg-bfl-violet/10 border border-bfl-violet/20 flex items-center gap-3"
        >
          <Users className="w-5 h-5 text-bfl-violet-2 flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold text-bfl-white">Betreuer-Bereich</p>
            <p className="text-xs text-bfl-gray-2">
              Materialien, Gruppenübersicht und Session-Planung findest du im{' '}
              <Link to="/app/betreuer" className="text-bfl-violet-2 hover:underline">Betreuerbereich</Link>.
            </p>
          </div>
        </motion.div>
      )}

      {/* Top row: Countdown + Progress */}
      <div className="grid md:grid-cols-2 gap-4">

        {/* Friday Live countdown */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="p-5 rounded-2xl bg-gradient-to-br from-bfl-cyan/10 to-bfl-violet/5 border border-bfl-cyan/20 relative overflow-hidden"
        >
          <div className="relative">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-bfl-cyan animate-pulse" />
              <span className="text-xs font-medium text-bfl-cyan uppercase tracking-wider">Friday Live Lab</span>
            </div>
            <p className="font-display font-semibold text-bfl-white mb-4">Nächste Session</p>
            <div className="flex items-center gap-4 mb-4">
              <CountdownBox value={countdown.days} label="Tage" />
              <span className="text-bfl-gray-3 font-mono font-bold text-xl">:</span>
              <CountdownBox value={countdown.hours} label="Std." />
              <span className="text-bfl-gray-3 font-mono font-bold text-xl">:</span>
              <CountdownBox value={countdown.minutes} label="Min." />
              <span className="text-bfl-gray-3 font-mono font-bold text-xl">:</span>
              <CountdownBox value={countdown.seconds} label="Sek." />
            </div>
            <Link
              to="/app/friday-live"
              className="inline-flex items-center gap-1.5 text-sm text-bfl-cyan hover:underline font-medium"
            >
              Zum Live Lab <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </motion.div>

        {/* Progress card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="p-5 rounded-2xl bg-bfl-navy-2 border border-bfl-gray-3"
        >
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-bfl-violet-2" />
            <span className="text-xs font-medium text-bfl-violet-2 uppercase tracking-wider">Mein Fortschritt</span>
          </div>
          {courses.length > 0 ? (
            <>
              <p className="font-display font-semibold text-bfl-white mb-1">
                {completedLessons} von {courses.length * 3} Lektionen abgeschlossen
              </p>
              <div className="flex items-center gap-3 mb-4">
                <ProgressBar value={Math.min(progressPercent, 100)} color="violet" size="sm" className="flex-1" />
                <span className="text-xs text-bfl-gray-2 font-mono">{Math.min(progressPercent, 100)}%</span>
              </div>
              <p className="text-xs text-bfl-gray-2">
                {courses.length} Lernpfade verfügbar
              </p>
              <Link
                to="/app/module"
                className="inline-flex items-center gap-1.5 text-sm text-bfl-violet-2 hover:underline font-medium mt-3"
              >
                Zum Lernbereich <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <BookOpen className="w-8 h-8 text-bfl-gray-3 mb-3" />
              <p className="text-bfl-gray-2 text-sm mb-2">Noch keine Module verfügbar</p>
              {isAdmin && (
                <Link to="/app/admin/module" className="text-xs text-bfl-cyan hover:underline">
                  Module verwalten →
                </Link>
              )}
            </div>
          )}
        </motion.div>
      </div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {[
          { icon: <Star className="w-5 h-5" />, value: profile?.points ?? 0, label: 'Punkte', color: 'bfl-cyan' },
          { icon: <BookOpen className="w-5 h-5" />, value: completedLessons, label: 'Lektionen', color: 'bfl-violet-2' },
          { icon: <Trophy className="w-5 h-5" />, value: courses.length, label: 'Lernpfade', color: 'bfl-magenta' },
          { icon: <Award className="w-5 h-5" />, value: 0, label: 'Badges', color: 'bfl-green' },
        ].map((stat) => (
          <Card key={stat.label} className="p-4">
            <div className={`text-${stat.color} mb-2`}>{stat.icon}</div>
            <p className={`font-display font-bold text-2xl text-${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-bfl-gray-2 mt-0.5">{stat.label}</p>
          </Card>
        ))}
      </motion.div>

      {/* Quick actions */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <h2 className="font-display font-semibold text-bfl-white text-sm mb-3 flex items-center gap-2">
          <Zap className="w-4 h-4 text-bfl-cyan" /> Schnellzugriff
        </h2>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
          <QuickAction to="/app/friday-live" icon={<Radio className="w-4 h-4" />} label="Live Lab" />
          <QuickAction to="/app/module" icon={<BookOpen className="w-4 h-4" />} label="Module" />
          <QuickAction to="/app/challenges" icon={<Trophy className="w-4 h-4" />} label="Challenge" />
          <QuickAction to="/app/upload" icon={<Upload className="w-4 h-4" />} label="Upload" />
          <QuickAction to="/app/ki-lab" icon={<span className="text-sm">🤖</span>} label="KI-Lab" />
          <QuickAction to="/app/galerie" icon={<span className="text-sm">🎥</span>} label="Galerie" />
          <QuickAction to="/app/ranking" icon={<Star className="w-4 h-4" />} label="Ranking" />
          <QuickAction to="/app/zertifikate" icon={<Award className="w-4 h-4" />} label="Zertifikate" />
        </div>
      </motion.div>

      {/* Learning paths */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
        <Card>
          <div className="px-5 py-4 border-b border-bfl-gray-3 flex items-center justify-between">
            <h2 className="font-display font-semibold text-bfl-white text-sm">Lernpfade</h2>
            <Link to="/app/module" className="text-xs text-bfl-cyan hover:underline flex items-center gap-1">
              Alle <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="divide-y divide-bfl-gray-3">
            {courses.slice(0, 5).map((course) => (
              <Link
                key={course.id}
                to="/app/module"
                className="flex items-center gap-3 px-5 py-3 hover:bg-bfl-navy-3 transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-bfl-violet/10 flex items-center justify-center text-xs font-mono font-bold text-bfl-violet-2 flex-shrink-0">
                  {course.module_number ?? course.sort_order}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-bfl-white truncate group-hover:text-bfl-cyan transition-colors">
                    {course.title}
                  </p>
                  <p className="text-xs text-bfl-gray-2">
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
              <div className="px-5 py-8 text-center">
                <BookOpen className="w-8 h-8 text-bfl-gray-3 mx-auto mb-3" />
                <p className="text-sm text-bfl-gray-2 mb-2">Noch keine Lernpfade verfügbar</p>
                <p className="text-xs text-bfl-gray-3">
                  Lernpfade werden von deinem Betreuer freigeschaltet.
                </p>
              </div>
            )}
          </div>
        </Card>
      </motion.div>

      {/* Upload empty state */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card>
          <div className="px-5 py-4 border-b border-bfl-gray-3 flex items-center justify-between">
            <h2 className="font-display font-semibold text-bfl-white text-sm">Meine Uploads</h2>
            <Link to="/app/galerie" className="text-xs text-bfl-cyan hover:underline flex items-center gap-1">
              Galerie <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="px-5 py-8 text-center">
            <Upload className="w-8 h-8 text-bfl-gray-3 mx-auto mb-3" />
            <p className="text-sm text-bfl-gray-2 mb-2">Noch keine Uploads</p>
            <p className="text-xs text-bfl-gray-3 mb-4">
              Lade deinen ersten Beat hoch — er erscheint hier nach Freigabe durch deinen Betreuer.
            </p>
            <Link
              to="/app/upload"
              className="inline-flex items-center gap-1.5 text-sm text-bfl-cyan hover:underline"
            >
              Jetzt hochladen <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}
