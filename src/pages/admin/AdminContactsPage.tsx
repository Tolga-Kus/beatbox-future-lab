import { useEffect, useState } from 'react'
import { listContactRequests, updateContactStatus } from '@/lib/db/contactRequests'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { LoadingState } from '@/components/ui/LoadingState'
import { formatDateTime } from '@/lib/utils'
import toast from 'react-hot-toast'
import type { BflContactRequest, BflContactStatus } from '@/types/database'

const statusColor: Record<BflContactStatus, 'orange' | 'cyan' | 'violet' | 'green'> = {
  new: 'orange', contacted: 'cyan', planned: 'violet', closed: 'green',
}
const statusLabel: Record<BflContactStatus, string> = {
  new: 'Neu', contacted: 'Kontaktiert', planned: 'Geplant', closed: 'Abgeschlossen',
}

export function AdminContactsPage() {
  const [requests, setRequests] = useState<BflContactRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [savingId, setSavingId] = useState<string | null>(null)

  useEffect(() => {
    listContactRequests()
      .then(setRequests)
      .catch(() => toast.error('Anfragen konnten nicht geladen werden'))
      .finally(() => setLoading(false))
  }, [])

  async function handleStatusChange(request: BflContactRequest, status: BflContactStatus) {
    setSavingId(request.id)
    try {
      await updateContactStatus(request.id, status)
      setRequests((prev) => prev.map((r) => (r.id === request.id ? { ...r, status } : r)))
    } catch {
      toast.error('Status konnte nicht geändert werden')
    } finally {
      setSavingId(null)
    }
  }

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
                  <p className="font-semibold text-bfl-white">{r.contact_name ?? 'Unbekannt'}</p>
                  {r.organization_name && <p className="text-sm text-bfl-gray-1">{r.organization_name}</p>}
                  <a href={`mailto:${r.email}`} className="text-sm text-bfl-cyan hover:underline">{r.email}</a>
                  {r.phone && <p className="text-xs text-bfl-gray-2 mt-0.5">{r.phone}</p>}
                  {r.city && <p className="text-xs text-bfl-gray-2 mt-0.5">{r.city}</p>}
                </div>
                <div className="flex flex-col items-end gap-2">
                  <select
                    value={r.status}
                    disabled={savingId === r.id}
                    onChange={(e) => handleStatusChange(r, e.target.value as BflContactStatus)}
                    className="rounded-lg bg-bfl-navy-2 border border-bfl-gray-3 text-bfl-white text-xs px-2 py-1 focus:outline-none focus:border-bfl-cyan transition-colors"
                  >
                    {(Object.keys(statusLabel) as BflContactStatus[]).map((s) => (
                      <option key={s} value={s}>{statusLabel[s]}</option>
                    ))}
                  </select>
                  <Badge color={statusColor[r.status]} size="sm">{statusLabel[r.status]}</Badge>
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
