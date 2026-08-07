// src/pages/admin/AdminLiveSessionsPage.tsx
import { useEffect, useState } from 'react'
import { getAllSessions, updateSession } from '@/lib/db/liveSessions'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { LoadingState } from '@/components/ui/LoadingState'
import { formatDate } from '@/lib/utils'
import { Eye, EyeOff } from 'lucide-react'
import toast from 'react-hot-toast'
import type { BflLiveSession } from '@/types/database'

export function AdminLiveSessionsPage() {
  const [sessions, setSessions] = useState<BflLiveSession[]>([])
  const [loading, setLoading] = useState(true)
  useEffect(() => { getAllSessions().then(setSessions).finally(() => setLoading(false)) }, [])

  async function toggle(s: BflLiveSession) {
    try {
      await updateSession(s.id, { is_published: !s.is_published })
      setSessions(prev => prev.map(x => x.id === s.id ? { ...x, is_published: !x.is_published } : x))
      toast.success('Gespeichert')
    } catch { toast.error('Fehler') }
  }

  if (loading) return <LoadingState />
  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <h1 className="font-display font-bold text-2xl text-bfl-white">Live-Sessions</h1>
      <Card>
        <div className="divide-y divide-bfl-gray-3">
          {sessions.map(s => (
            <div key={s.id} className="flex items-center gap-4 px-5 py-4">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-bfl-white text-sm truncate">{s.title}</p>
                <p className="text-xs text-bfl-gray-2">
                  {s.session_date ? formatDate(s.session_date) : 'Kein Datum'} · {s.start_time ?? '–'} Uhr
                </p>
              </div>
              {s.theme && <Badge color="cyan" size="sm">{s.theme}</Badge>}
              <Badge color={s.replay_url ? 'green' : 'gray'} size="sm">
                {s.replay_url ? 'Replay' : 'Kein Replay'}
              </Badge>
              <Button size="sm" variant={s.is_published ? 'ghost' : 'outline'}
                leftIcon={s.is_published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                onClick={() => toggle(s)}>
                {s.is_published ? 'Aktiv' : 'Inaktiv'}
              </Button>
            </div>
          ))}
          {sessions.length === 0 && <p className="px-5 py-8 text-sm text-bfl-gray-2 text-center">Keine Sessions.</p>}
        </div>
      </Card>
    </div>
  )
}
