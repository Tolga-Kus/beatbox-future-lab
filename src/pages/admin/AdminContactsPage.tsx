import { useEffect, useState } from 'react'
import { listContactRequests } from '@/lib/db/contactRequests'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { LoadingState } from '@/components/ui/LoadingState'
import { formatDateTime } from '@/lib/utils'
import type { DbContactRequest } from '@/types/database'

const typeColor: Record<string, 'cyan' | 'violet' | 'green' | 'orange'> = {
  pilot: 'green', info: 'cyan', school: 'violet', partnership: 'orange', other: 'cyan'
}
const typeLabel: Record<string, string> = {
  pilot: 'Pilot', info: 'Info', school: 'Schule', partnership: 'Kooperation', other: 'Sonstiges'
}

export function AdminContactsPage() {
  const [requests, setRequests] = useState<DbContactRequest[]>([])
  const [loading, setLoading] = useState(true)
  useEffect(() => { listContactRequests().then(setRequests).finally(() => setLoading(false)) }, [])
  if (loading) return <LoadingState />
  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <h1 className="font-display font-bold text-2xl text-bfl-white">Kontaktanfragen ({requests.length})</h1>
      {requests.length === 0 ? (
        <Card className="p-8 text-center text-bfl-gray-2 text-sm">Keine Anfragen.</Card>
      ) : (
        <div className="space-y-3">
          {requests.map(r => (
            <Card key={r.id} className="p-5">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <p className="font-semibold text-bfl-white">{r.name}</p>
                  {r.organization_name && <p className="text-sm text-bfl-gray-1">{r.organization_name}</p>}
                  <a href={`mailto:${r.email}`} className="text-sm text-bfl-cyan hover:underline">{r.email}</a>
                  {r.phone && <p className="text-xs text-bfl-gray-2 mt-0.5">{r.phone}</p>}
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Badge color={typeColor[r.request_type] ?? 'cyan'} size="sm">{typeLabel[r.request_type] ?? r.request_type}</Badge>
                  <span className="text-xs text-bfl-gray-3">{formatDateTime(r.created_at)}</span>
                </div>
              </div>
              {r.message && (
                <p className="text-sm text-bfl-gray-1 bg-bfl-navy rounded-lg p-3 border border-bfl-gray-3 leading-relaxed">
                  {r.message}
                </p>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
