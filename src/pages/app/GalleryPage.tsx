import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Upload, ArrowRight } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase/client'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { LoadingState } from '@/components/ui/LoadingState'
import { SafetyNotice } from '@/components/ui/SafetyNotice'
import { timeAgo } from '@/lib/utils'

interface Submission {
  id: string
  challenge_id: string
  user_id: string
  media_url: string | null
  caption: string | null
  status: string
  created_at: string
  member: { display_name: string | null } | null
  challenge: { title: string } | null
}

function statusColor(s: string) {
  if (s === 'approved') return 'green'
  if (s === 'needs_work') return 'orange'
  if (s === 'reviewed') return 'cyan'
  return 'gray'
}

function statusLabel(s: string) {
  if (s === 'approved') return 'Freigegeben'
  if (s === 'needs_work') return 'Überarbeiten'
  if (s === 'reviewed') return 'Geprüft'
  return 'Eingereicht'
}

export function GalleryPage() {
  const { profile } = useAuth()
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('bfl_challenge_submissions')
      .select('*, member:bfl_members(display_name), challenge:bfl_challenges(title)')
      .eq('status', 'approved')
      .order('created_at', { ascending: false })
      .limit(40)
      .then(({ data, error }) => {
        if (error) console.error('[BFL Gallery]', error.message)
        setSubmissions((data ?? []) as Submission[])
        setLoading(false)
      })
  }, [])

  if (loading) return <LoadingState />

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-bfl-white">Projektgalerie</h1>
          <p className="text-bfl-gray-1 text-sm mt-1">
            Freigegebene Challenge-Einreichungen aus dem Beatbox Future Lab.
          </p>
        </div>
        <Link
          to="/app/upload"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-bfl-cyan/10 border border-bfl-cyan/20 text-sm text-bfl-cyan hover:bg-bfl-cyan/20 transition-all"
        >
          <Upload className="w-4 h-4" /> Hochladen
        </Link>
      </div>

      {submissions.length === 0 ? (
        <div className="rounded-2xl border border-bfl-gray-3 bg-bfl-navy p-12 text-center">
          <span className="text-4xl block mb-4">🎤</span>
          <p className="font-semibold text-bfl-white mb-2">Noch keine freigegebenen Projekte</p>
          <p className="text-sm text-bfl-gray-2 mb-6">
            Reiche eine Challenge ein — nach Betreuer-Freigabe erscheint sie hier.
          </p>
          <Link
            to="/app/challenges"
            className="inline-flex items-center gap-1.5 text-sm text-bfl-cyan hover:underline"
          >
            Challenges ansehen <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {submissions.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Card className="overflow-hidden">
                {/* Media preview */}
                <div className="aspect-video bg-bfl-navy-3 flex items-center justify-center relative">
                  {s.media_url ? (
                    <video
                      src={s.media_url}
                      className="w-full h-full object-cover"
                      controls
                      preload="metadata"
                    />
                  ) : (
                    <span className="text-4xl">🎤</span>
                  )}
                  <div className="absolute top-2 right-2">
                    <Badge color={statusColor(s.status)} size="sm">
                      {statusLabel(s.status)}
                    </Badge>
                  </div>
                </div>

                <div className="p-4">
                  {s.challenge && (
                    <p className="text-xs text-bfl-cyan mb-1">{s.challenge.title}</p>
                  )}
                  {s.caption && (
                    <p className="text-sm text-bfl-white mb-2 line-clamp-2">{s.caption}</p>
                  )}
                  <div className="flex items-center justify-between text-xs text-bfl-gray-2">
                    <span>{s.member?.display_name ?? 'Anonym'}</span>
                    <span>{timeAgo(s.created_at)}</span>
                  </div>
                  {profile?.user_id === s.user_id && (
                    <div className="mt-2 pt-2 border-t border-bfl-gray-3">
                      <span className="text-xs text-bfl-gray-3">Dein Projekt</span>
                    </div>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      <SafetyNotice>
        Alle Projekte wurden von einem Betreuer geprüft und freigegeben.
      </SafetyNotice>
    </div>
  )
}
