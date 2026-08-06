import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase/client'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { LoadingState } from '@/components/ui/LoadingState'
import { formatDate } from '@/lib/utils'
import type { BflOrganization } from '@/types/database'

export function AdminOrganizationsPage() {
  const [orgs, setOrgs] = useState<BflOrganization[]>([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    supabase.from('bfl_organizations').select('*').order('created_at', { ascending: false })
      .then(({ data }) => { setOrgs(data ?? []); setLoading(false) })
  }, [])
  if (loading) return <LoadingState />
  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <h1 className="font-display font-bold text-2xl text-bfl-white">Jugendzentren</h1>
      <Card>
        <div className="divide-y divide-bfl-gray-3">
          {orgs.map(org => (
            <div key={org.id} className="flex items-center gap-4 px-5 py-4">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-bfl-white text-sm">{org.name}</p>
                <p className="text-xs text-bfl-gray-2">{org.city} · {org.contact_email}</p>
              </div>
              <Badge color={org.plan === 'future_lab_ultra' ? 'violet' : 'cyan'} size="sm">
                {org.plan === 'future_lab_ultra' ? 'Ultra' : 'Future Lab'}
              </Badge>
              <span className="text-xs text-bfl-gray-3">{formatDate(org.created_at)}</span>
            </div>
          ))}
          {orgs.length === 0 && <p className="px-5 py-8 text-sm text-bfl-gray-2 text-center">Keine Jugendzentren.</p>}
        </div>
      </Card>
    </div>
  )
}
