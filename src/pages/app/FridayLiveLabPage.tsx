import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Radio, ExternalLink, Play, BookOpen, Clock, Calendar, UserCheck, UserPlus } from 'lucide-react'
import toast from 'react-hot-toast'
import {
  getUpcomingSessions,
  getPastSessions,
  getMyRegistrations,
  registerForSession,
  unregisterFromSession,
} from '@/lib/db/liveSessions'
import { useAuth } from '@/contexts/AuthContext'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { LoadingState } from '@/components/ui/LoadingState'
import { SafetyNotice } from '@/components/ui/SafetyNotice'
import { AccessLocked } from '@/components/ui/AccessLocked'
import { AnimatedSoundwave } from '@/components/public/AnimatedSoundwave'
import { formatDate, getNextFriday, getCountdown } from '@/lib/utils'
import type { LiveSession } from '@/types/domain'

function CountdownUnit({ v, label }: { v: number; label: string }) {
  return (
    <div className="flex flex-col items-center px-4 py-3 rounded-xl bg-bfl-navy border border-bfl-gray-3 min-w-[64px]">
      <motion.span key={v} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        className="font-mono font-bold text-3xl text-bfl-cyan">{String(v).padStart(2, '0')}</motion.span>
      <span className="text-xs text-bfl-gray-2 mt-1">{label}</span>
    </div>
  )
}

export function FridayLiveLabPage() {
  const { profile, hasAccess } = useAuth()
  const [upcoming, setUpcoming] = useState<LiveSession[]>([])
  const [past, setPast] = useState<LiveSession[]>([])
  const [registeredSessionIds, setRegisteredSessionIds] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)
  const [registering, setRegistering] = useState<string | null>(null)
  const [countdown, setCountdown] = useState(getCountdown(getNextFriday()))

  useEffect(() => {
    async function load() {
      if (!hasAccess) {
        setLoading(false)
        return
      }

      const [up, p, myRegistrations] = await Promise.all([
        getUpcomingSessions(3),
        getPastSessions(5),
        profile ? getMyRegistrations(profile.user_id) : Promise.resolve([]),
      ])
      setUpcoming(up)
      setPast(p)
      setRegisteredSessionIds(new Set(myRegistrations.map((r) => r.session_id)))
      setLoading(false)
    }
    load()
  }, [hasAccess, profile])

  async function handleToggleRegistration(sessionId: string) {
    if (!profile || registering) return
    const isRegistered = registeredSessionIds.has(sessionId)
    setRegistering(sessionId)

    try {
      if (isRegistered) {
        await unregisterFromSession(sessionId, profile.user_id)
        setRegisteredSessionIds((prev) => {
          const next = new Set(prev)
          next.delete(sessionId)
          return next
        })
        toast.success('Anmeldung storniert')
      } else {
        await registerForSession(sessionId, profile.user_id)
        setRegisteredSessionIds((prev) => new Set(prev).add(sessionId))
        toast.success('Für Friday Live angemeldet!')
      }
    } catch (err) {
      console.error('[BFL Live] Anmeldung fehlgeschlagen:', err)
      toast.error('Das hat nicht geklappt. Bitte erneut versuchen.')
    } finally {
      setRegistering(null)
    }
  }

  useEffect(() => {
    const target = upcoming[0]?.session_date
      ? new Date(`${upcoming[0].session_date}T${upcoming[0].start_time ?? '17:00'}`)
      : getNextFriday()
    const iv = setInterval(() => setCountdown(getCountdown(target)), 1000)
    return () => clearInterval(iv)
  }, [upcoming])

  if (loading) return <LoadingState />

  if (!hasAccess) {
    return (
      <div className="max-w-4xl mx-auto">
        <AccessLocked
          title="Friday Live ist Teil des Online-Zugangs"
          description="Wöchentliche Live-Sessions mit Tolga sind für Jugendzentren mit aktivem Online-Zugang freigeschaltet. Sprich dein Jugendzentrum an oder schalte den Zugang frei."
        />
      </div>
    )
  }

  const next = upcoming[0] ?? null
  const isNextRegistered = next ? registeredSessionIds.has(next.id) : false

  return (
    <div className="max-w-4xl mx-auto space-y-6">

      {/* Hero card */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl p-6 md:p-8 bg-gradient-to-br from-bfl-cyan/10 to-bfl-violet/10 border border-bfl-cyan/20 shadow-bfl-cyan">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-64 h-64 bg-bfl-violet/5 rounded-full blur-3xl" />
        </div>
        <div className="relative">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2.5 h-2.5 rounded-full bg-bfl-cyan animate-pulse" />
            <span className="text-sm font-medium text-bfl-cyan uppercase tracking-wider">Friday Live Lab</span>
          </div>
          <h1 className="font-display font-bold text-3xl text-bfl-white mb-2">
            {next?.title ?? 'Nächste Session'}
          </h1>
          {next?.theme && <Badge color="violet" className="mb-4">Thema: {next.theme}</Badge>}
          {next?.description && (
            <p className="text-bfl-gray-1 text-sm mb-6 max-w-xl leading-relaxed">{next.description}</p>
          )}
          <AnimatedSoundwave bars={20} className="h-8 mb-6" />

          {/* Countdown */}
          <div className="flex gap-3 flex-wrap mb-6">
            <CountdownUnit v={countdown.days} label="Tage" />
            <CountdownUnit v={countdown.hours} label="Stunden" />
            <CountdownUnit v={countdown.minutes} label="Minuten" />
            <CountdownUnit v={countdown.seconds} label="Sekunden" />
          </div>

          {/* Meta info */}
          <div className="flex flex-wrap gap-4 text-sm text-bfl-gray-1 mb-6">
            {next?.session_date && (
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{formatDate(next.session_date)}</span>
            )}
            {next?.start_time && (
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{next.start_time} – {next.end_time ?? '18:00'} Uhr</span>
            )}
          </div>

          {/* CTA */}
          <div className="flex flex-wrap gap-3">
            {next?.meeting_url ? (
              <a href={next.meeting_url} target="_blank" rel="noopener noreferrer">
                <Button size="lg" leftIcon={<Radio className="w-4 h-4" />}>
                  Jetzt beitreten <ExternalLink className="w-3.5 h-3.5" />
                </Button>
              </a>
            ) : (
              <Button size="lg" variant="secondary" disabled>
                Meeting-Link folgt bald
              </Button>
            )}

            {next && (
              <Button
                size="lg"
                variant={isNextRegistered ? 'outline' : 'secondary'}
                isLoading={registering === next.id}
                leftIcon={isNextRegistered ? <UserCheck className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                onClick={() => handleToggleRegistration(next.id)}
              >
                {isNextRegistered ? 'Angemeldet' : 'Live anmelden'}
              </Button>
            )}
          </div>
        </div>
      </motion.div>

      {/* Homework & material */}
      {next?.homework && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card>
            <CardHeader>
              <h2 className="font-display font-semibold text-bfl-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-bfl-violet-2" /> Wochenaufgabe
              </h2>
            </CardHeader>
            <CardBody>
              <p className="text-bfl-gray-1 text-sm leading-relaxed">{next.homework}</p>
            </CardBody>
          </Card>
        </motion.div>
      )}

      {/* Upcoming sessions */}
      {upcoming.length > 1 && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <h2 className="font-display font-semibold text-bfl-white mb-3">Kommende Sessions</h2>
          <div className="space-y-3">
            {upcoming.slice(1).map((s) => {
              const registered = registeredSessionIds.has(s.id)
              return (
                <Card key={s.id} className="p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-bfl-navy-3 flex items-center justify-center flex-shrink-0">
                    <Radio className="w-4 h-4 text-bfl-cyan" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-bfl-white text-sm truncate">{s.title}</p>
                    {s.session_date && (
                      <p className="text-xs text-bfl-gray-2">{formatDate(s.session_date)}, {s.start_time} Uhr</p>
                    )}
                  </div>
                  {s.theme && <Badge color="cyan" size="sm">{s.theme}</Badge>}
                  <Button
                    size="sm"
                    variant={registered ? 'outline' : 'secondary'}
                    isLoading={registering === s.id}
                    onClick={() => handleToggleRegistration(s.id)}
                  >
                    {registered ? 'Angemeldet' : 'Anmelden'}
                  </Button>
                </Card>
              )
            })}
          </div>
        </motion.div>
      )}

      {/* Replays */}
      {past.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h2 className="font-display font-semibold text-bfl-white mb-3 flex items-center gap-2">
            <Play className="w-4 h-4 text-bfl-magenta" /> Replays
          </h2>
          <div className="space-y-3">
            {past.map((s) => (
              <Card key={s.id} className="p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-bfl-magenta/10 flex items-center justify-center flex-shrink-0">
                  <Play className="w-4 h-4 text-bfl-magenta" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-bfl-white text-sm truncate">{s.title}</p>
                  {s.session_date && (
                    <p className="text-xs text-bfl-gray-2">{formatDate(s.session_date)}</p>
                  )}
                </div>
                {s.replay_url ? (
                  <a href={s.replay_url} target="_blank" rel="noopener noreferrer">
                    <Button size="sm" variant="outline" leftIcon={<Play className="w-3 h-3" />}>
                      Replay
                    </Button>
                  </a>
                ) : (
                  <Button size="sm" variant="ghost" disabled>Ultra</Button>
                )}
              </Card>
            ))}
          </div>
        </motion.div>
      )}

      <SafetyNotice>
        Alle Friday Live Sessions werden von Tolga moderiert. Teilnehmer aktivieren Mikrofon und Kamera nur auf eigenen Wunsch.
        Aufnahmen der Sessions werden nur mit ausdrücklicher Freigabe veröffentlicht.
      </SafetyNotice>
    </div>
  )
}
