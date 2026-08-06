import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase/client'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { LoadingState } from '@/components/ui/LoadingState'
import toast from 'react-hot-toast'
import type { BflChallenge } from '@/types/database'

export function AdminChallengesPage() {
  const [challenges, setChallenges] = useState<BflChallenge[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('bfl_challenges').select('*').order('created_at', { ascending: false })
      .then(({ data }) => { setChallenges(data ?? []); setLoading(false) })
  }, [])

  async function toggle(c: BflChallenge) {
    const { error } = await supabase.from('bfl_challenges').update({ is_published: !c.is_published }).eq('id', c.id)
    if (error) { toast.error('Fehler'); return }
    setChallenges(prev => prev.map(x => x.id === c.id ? { ...x, is_published: !x.is_published } : x))
    toast.success('Gespeichert')
  }

  if (loading) return <LoadingState />
  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <h1 className="font-display font-bold text-2xl text-bfl-white">Challenges</h1>
      <Card>
        <div className="divide-y divide-bfl-gray-3">
          {challenges.map(c => (
            <div key={c.id} className="flex items-center gap-4 px-5 py-4">
              <div className="flex-1">
                <p className="font-medium text-bfl-white text-sm">{c.title}</p>
                {c.description && <p className="text-xs text-bfl-gray-2 truncate">{c.description}</p>}
              </div>
              <Badge color={c.is_published ? 'green' : 'gray'} size="sm">{c.is_published ? 'Aktiv' : 'Inaktiv'}</Badge>
              <Button size="sm" variant="ghost" onClick={() => toggle(c)}>Toggle</Button>
            </div>
          ))}
          {challenges.length === 0 && <p className="px-5 py-8 text-sm text-bfl-gray-2 text-center">Keine Challenges.</p>}
        </div>
      </Card>
    </div>
  )
}
