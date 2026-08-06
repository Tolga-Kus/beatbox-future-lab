import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, Upload, Star, MessageSquare, Radio, ArrowRight } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { getApprovedUploads } from '@/lib/db/uploads'
import { getNextSession } from '@/lib/db/liveSessions'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { LoadingState } from '@/components/ui/LoadingState'
import { formatDate } from '@/lib/utils'
import type { LiveSession } from '@/types/domain'
import type { BflChallengeSubmission } from '@/types/database'

export function OrganizationHomePage() {
  const { organization } = useAuth()
  const [uploads, setUploads] = useState<BflChallengeSubmission[]>([])
  const [nextSession, setNextSession] = useState<LiveSession | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!organization) return
    Promise.all([
      getApprovedUploads(),
      getNextSession(),
    ]).then(([u, s]) => { setUploads(u); setNextSession(s); setLoading(false) })
  }, [organization])

  if (loading) return <LoadingState />
  if (!organization) return <p className="text-bfl-gray-2 p-8">Kein Jugendzentrum zugewiesen.</p>

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Banner */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        className="relative rounded-2xl overflow-hidden border border-bfl-gray-3"
        style={{ minHeight: 160 }}>
        {organization.banner_url ? (
          <img src={organization.banner_url} alt="Banner" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-bfl-cyan/10 to-bfl-violet/10" />
        )}
        <div className="relative p-6">
          <div className="flex items-center gap-2 mb-2">
            <Home className="w-5 h-5 text-bfl-cyan" />
            <Badge color={organization.plan === 'future_lab_ultra' ? 'violet' : 'cyan'}>
              {organization.plan === 'future_lab_ultra' ? 'Ultra' : 'Future Lab'}
            </Badge>
          </div>
          <h1 className="font-display font-bold text-3xl text-bfl-white mb-1">{organization.name}</h1>
          {organization.city && <p className="text-bfl-gray-1 text-sm">{organization.city}</p>}
          {organization.description && (
            <p className="text-bfl-gray-1 text-sm mt-3 max-w-xl leading-relaxed">{organization.description}</p>
          )}
        </div>
      </motion.div>

      {/* Next session */}
      {nextSession && (
        <Card className="p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-bfl-cyan/10 flex items-center justify-center flex-shrink-0">
            <Radio className="w-5 h-5 text-bfl-cyan" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-bfl-gray-2 mb-0.5">Nächstes Friday Live Lab</p>
            <p className="font-semibold text-bfl-white text-sm">{nextSession.title}</p>
            {nextSession.session_date && (
              <p className="text-xs text-bfl-cyan">{formatDate(nextSession.session_date)}, {nextSession.start_time} Uhr</p>
            )}
          </div>
          <Link to="/app/friday-live" className="text-sm text-bfl-cyan hover:underline flex items-center gap-1">
            Öffnen <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </Card>
      )}

      {/* Quick links */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { to: '/app/galerie', icon: <span>🎥</span>, label: 'Galerie' },
          { to: '/app/upload', icon: <Upload className="w-4 h-4" />, label: 'Upload' },
          { to: '/app/ranking', icon: <Star className="w-4 h-4" />, label: 'Ranking' },
          { to: '/app/gruppenraum', icon: <MessageSquare className="w-4 h-4" />, label: 'Gruppenraum' },
        ].map(item => (
          <Link key={item.to} to={item.to}>
            <Card hover className="p-4 flex flex-col items-center gap-2 text-center">
              <div className="text-bfl-cyan">{item.icon}</div>
              <span className="text-xs text-bfl-gray-1">{item.label}</span>
            </Card>
          </Link>
        ))}
      </div>

      {/* Recent uploads */}
      {uploads.length > 0 && (
        <div>
          <h2 className="font-display font-semibold text-bfl-white text-sm mb-3">Freigegebene Projekte</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {uploads.slice(0, 4).map(u => (
              <Card key={u.id} className="p-4">
                {u.caption && <p className="font-medium text-bfl-white text-sm mb-1 truncate">{u.caption}</p>}
                <a href={u.media_url} target="_blank" rel="noopener noreferrer" className="text-xs text-bfl-cyan hover:underline block truncate">
                  {u.media_url}
                </a>
                <div className="flex items-center gap-2 mt-2">
                  <Badge color="green" size="sm">Freigegeben</Badge>
                </div>
              </Card>
            ))}
          </div>
          {uploads.length > 4 && (
            <Link to="/app/galerie" className="block mt-3 text-sm text-bfl-cyan hover:underline text-center">
              Alle {uploads.length} Projekte ansehen →
            </Link>
          )}
        </div>
      )}
    </div>
  )
}
