import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase/client'
import { approveUpload, rejectUpload } from '@/lib/db/uploads'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { LoadingState } from '@/components/ui/LoadingState'
import { timeAgo } from '@/lib/utils'
import { CheckCircle, XCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import type { BflChallengeSubmission } from '@/types/database'

export function AdminUploadsPage() {
  const [uploads, setUploads] = useState<BflChallengeSubmission[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('bfl_challenge_submissions')
      .select('*')
      .eq('status', 'submitted')
      .order('created_at', { ascending: false })
      .then(({ data }) => { setUploads(data ?? []); setLoading(false) })
  }, [])

  async function approve(id: string) {
    try { await approveUpload(id); setUploads(prev => prev.filter(u => u.id !== id)); toast.success('Freigegeben') }
    catch { toast.error('Fehler') }
  }
  async function reject(id: string) {
    try { await rejectUpload(id); setUploads(prev => prev.filter(u => u.id !== id)); toast.success('Abgelehnt') }
    catch { toast.error('Fehler') }
  }

  if (loading) return <LoadingState />
  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <h1 className="font-display font-bold text-2xl text-bfl-white">Uploads moderieren</h1>
      {uploads.length === 0 ? (
        <Card className="p-8 text-center text-bfl-gray-2 text-sm">Keine ausstehenden Uploads.</Card>
      ) : (
        <Card>
          <div className="divide-y divide-bfl-gray-3">
            {uploads.map(u => (
              <div key={u.id} className="flex items-center gap-4 px-5 py-4">
                <div className="flex-1 min-w-0">
                  {u.caption && <p className="font-medium text-bfl-white text-sm truncate">{u.caption}</p>}
                  <a href={u.media_url} target="_blank" rel="noopener noreferrer" className="text-xs text-bfl-cyan hover:underline truncate block">{u.media_url}</a>
                  <p className="text-xs text-bfl-gray-3 mt-0.5">{timeAgo(u.created_at)}</p>
                </div>
                <Badge color="orange" size="sm">Ausstehend</Badge>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" leftIcon={<CheckCircle className="w-3.5 h-3.5" />} onClick={() => approve(u.id)} className="border-bfl-green/30 text-bfl-green hover:bg-bfl-green/10">OK</Button>
                  <Button size="sm" variant="danger" leftIcon={<XCircle className="w-3.5 h-3.5" />} onClick={() => reject(u.id)}>Nein</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
