import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, Users, Upload, CheckCircle, XCircle } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { approveUpload, rejectUpload } from '@/lib/db/uploads'
import { supabase } from '@/lib/supabase/client'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { LoadingState } from '@/components/ui/LoadingState'
import { timeAgo } from '@/lib/utils'
import toast from 'react-hot-toast'
import type { BflChallengeSubmission, BflMember } from '@/types/database'

export function FacilitatorPage() {
  const { organization } = useAuth()
  const [pending, setPending] = useState<BflChallengeSubmission[]>([])
  const [participants, setParticipants] = useState<BflMember[]>([])
  const [loading, setLoading] = useState(true)

  async function load() {
    const [{ data: subs }, { data: parts }] = await Promise.all([
      supabase
        .from('bfl_challenge_submissions')
        .select('*')
        .eq('status', 'submitted')
        .order('created_at', { ascending: false }),
      organization
        ? supabase.from('bfl_members').select('*').eq('organization_id', organization.id).eq('role', 'participant').order('display_name')
        : Promise.resolve({ data: [] }),
    ])
    setPending(subs ?? [])
    setParticipants(parts ?? [])
    setLoading(false)
  }

  useEffect(() => { load() }, [organization])

  async function handleApprove(id: string) {
    try {
      await approveUpload(id)
      toast.success('Freigegeben!')
      setPending(prev => prev.filter(u => u.id !== id))
    } catch { toast.error('Fehler bei Freigabe') }
  }

  async function handleReject(id: string) {
    try {
      await rejectUpload(id)
      toast.success('Abgelehnt')
      setPending(prev => prev.filter(u => u.id !== id))
    } catch { toast.error('Fehler beim Ablehnen') }
  }

  if (loading) return <LoadingState />

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Shield className="w-6 h-6 text-bfl-cyan" />
        <h1 className="font-display font-bold text-2xl text-bfl-white">Betreuerbereich</h1>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[
          { icon: <Users className="w-5 h-5" />, value: participants.length, label: 'Teilnehmer' },
          { icon: <Upload className="w-5 h-5" />, value: pending.length, label: 'Ausstehende Uploads' },
        ].map(s => (
          <Card key={s.label} className="p-4">
            <div className="text-bfl-cyan mb-2">{s.icon}</div>
            <p className="font-display font-bold text-2xl text-bfl-white">{s.value}</p>
            <p className="text-xs text-bfl-gray-2 mt-0.5">{s.label}</p>
          </Card>
        ))}
      </div>

      <div>
        <h2 className="font-display font-semibold text-bfl-white mb-3 flex items-center gap-2">
          <Upload className="w-4 h-4 text-bfl-orange" /> Ausstehende Uploads
          {pending.length > 0 && <Badge color="orange">{pending.length}</Badge>}
        </h2>
        {pending.length === 0 ? (
          <Card className="p-6 text-center text-bfl-gray-2 text-sm">Keine ausstehenden Uploads.</Card>
        ) : (
          <div className="space-y-3">
            {pending.map((u, i) => (
              <motion.div key={u.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        {u.caption && <p className="font-semibold text-bfl-white">{u.caption}</p>}
                        <p className="text-xs text-bfl-gray-3 mt-1">{timeAgo(u.created_at)}</p>
                      </div>
                      <Badge color="gray">Ausstehend</Badge>
                    </div>
                  </CardHeader>
                  <CardBody>
                    <a href={u.media_url} target="_blank" rel="noopener noreferrer"
                      className="text-xs text-bfl-cyan hover:underline block mb-4 truncate">
                      {u.media_url}
                    </a>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" leftIcon={<CheckCircle className="w-3.5 h-3.5" />}
                        onClick={() => handleApprove(u.id)} className="border-bfl-green/30 text-bfl-green hover:bg-bfl-green/10">
                        Freigeben
                      </Button>
                      <Button size="sm" variant="danger" leftIcon={<XCircle className="w-3.5 h-3.5" />}
                        onClick={() => handleReject(u.id)}>
                        Ablehnen
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 className="font-display font-semibold text-bfl-white mb-3 flex items-center gap-2">
          <Users className="w-4 h-4 text-bfl-violet-2" /> Teilnehmer ({participants.length})
        </h2>
        <Card>
          <div className="divide-y divide-bfl-gray-3">
            {participants.length === 0 ? (
              <p className="px-5 py-6 text-sm text-bfl-gray-2 text-center">Noch keine Teilnehmer.</p>
            ) : participants.map(p => (
              <div key={p.id} className="flex items-center gap-3 px-5 py-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-bfl-violet to-bfl-magenta flex items-center justify-center text-xs font-bold text-white">
                  {(p.display_name ?? p.full_name ?? '?').charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-bfl-white">{p.display_name ?? p.full_name ?? 'Unbekannt'}</p>
                </div>
                <span className="font-mono text-xs text-bfl-cyan">{p.points} Pkt</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
