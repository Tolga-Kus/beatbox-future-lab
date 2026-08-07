import { useEffect, useState } from 'react'
import { listOrganizations, updateOrganization } from '@/lib/db/organizations'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { LoadingState } from '@/components/ui/LoadingState'
import { formatDate } from '@/lib/utils'
import { Plus } from 'lucide-react'
import toast from 'react-hot-toast'
import type { BflOrganization, BflSubscriptionStatus } from '@/types/database'

const STATUS_LABEL: Record<BflSubscriptionStatus, string> = {
  trial: 'Testphase',
  active: 'Aktiv',
  paused: 'Pausiert',
  cancelled: 'Gekündigt',
}

const STATUS_COLOR: Record<BflSubscriptionStatus, 'cyan' | 'green' | 'orange' | 'red'> = {
  trial: 'cyan',
  active: 'green',
  paused: 'orange',
  cancelled: 'red',
}

function trialDaysLeft(trialEndsAt: string | null): number | null {
  if (!trialEndsAt) return null
  const diffMs = new Date(trialEndsAt).getTime() - Date.now()
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24))
}

export function AdminOrganizationsPage() {
  const [orgs, setOrgs] = useState<BflOrganization[]>([])
  const [loading, setLoading] = useState(true)
  const [savingId, setSavingId] = useState<string | null>(null)

  useEffect(() => {
    listOrganizations()
      .then(setOrgs)
      .catch(() => toast.error('Jugendzentren konnten nicht geladen werden'))
      .finally(() => setLoading(false))
  }, [])

  async function handleStatusChange(org: BflOrganization, status: BflSubscriptionStatus) {
    setSavingId(org.id)
    try {
      await updateOrganization(org.id, { subscription_status: status })
      setOrgs((prev) => prev.map((o) => (o.id === org.id ? { ...o, subscription_status: status } : o)))
      toast.success(`${org.name}: ${STATUS_LABEL[status]}`)
    } catch {
      toast.error('Konnte Status nicht ändern')
    } finally {
      setSavingId(null)
    }
  }

  async function handleExtendTrial(org: BflOrganization) {
    setSavingId(org.id)
    try {
      const newTrialEnd = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString()
      await updateOrganization(org.id, { trial_ends_at: newTrialEnd })
      setOrgs((prev) => prev.map((o) => (o.id === org.id ? { ...o, trial_ends_at: newTrialEnd } : o)))
      toast.success(`${org.name}: Testphase +14 Tage`)
    } catch {
      toast.error('Konnte Testphase nicht verlängern')
    } finally {
      setSavingId(null)
    }
  }

  if (loading) return <LoadingState />

  const activeCount = orgs.filter((o) => o.subscription_status === 'active').length
  const trialCount = orgs.filter((o) => o.subscription_status === 'trial').length

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display font-bold text-2xl text-bfl-white">Jugendzentren</h1>
        <div className="flex gap-2">
          <Badge color="green">{activeCount} aktiv</Badge>
          <Badge color="cyan">{trialCount} Testphase</Badge>
        </div>
      </div>

      <Card>
        <div className="divide-y divide-bfl-gray-3">
          {orgs.map((org) => {
            const daysLeft = trialDaysLeft(org.trial_ends_at)
            const status = org.subscription_status
            const saving = savingId === org.id

            return (
              <div key={org.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:gap-4">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-bfl-white text-sm">{org.name}</p>
                  <p className="text-xs text-bfl-gray-2">
                    {org.city ?? '–'} · {org.contact_email ?? 'keine E-Mail'}
                  </p>
                  <p className="text-xs text-bfl-gray-3 mt-0.5">Seit {formatDate(org.created_at)}</p>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <Badge color={STATUS_COLOR[status]}>{STATUS_LABEL[status]}</Badge>
                  {status === 'trial' && (
                    <span className={`text-xs ${daysLeft !== null && daysLeft <= 3 ? 'text-bfl-orange' : 'text-bfl-gray-3'}`}>
                      {daysLeft !== null
                        ? daysLeft >= 0
                          ? `noch ${daysLeft} Tag${daysLeft === 1 ? '' : 'e'}`
                          : 'abgelaufen'
                        : 'kein Enddatum'}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <select
                    value={status}
                    disabled={saving}
                    onChange={(e) => handleStatusChange(org, e.target.value as BflSubscriptionStatus)}
                    className="rounded-lg bg-bfl-navy-2 border border-bfl-gray-3 text-bfl-white text-xs px-2.5 py-1.5 focus:outline-none focus:border-bfl-cyan transition-colors"
                  >
                    {(Object.keys(STATUS_LABEL) as BflSubscriptionStatus[]).map((s) => (
                      <option key={s} value={s}>{STATUS_LABEL[s]}</option>
                    ))}
                  </select>
                  {status === 'trial' && (
                    <Button size="sm" variant="outline" leftIcon={<Plus className="w-3 h-3" />}
                      disabled={saving} onClick={() => handleExtendTrial(org)}>
                      14 Tage
                    </Button>
                  )}
                </div>
              </div>
            )
          })}
          {orgs.length === 0 && <p className="px-5 py-8 text-sm text-bfl-gray-2 text-center">Keine Jugendzentren.</p>}
        </div>
      </Card>
    </div>
  )
}
