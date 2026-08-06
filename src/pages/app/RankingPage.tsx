import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Star, Medal } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase/client'
import { Card } from '@/components/ui/Card'
import { LoadingState, EmptyState } from '@/components/ui/LoadingState'

interface RankRow { id: string; display_name: string | null; points: number; avatar_url: string | null }

export function RankingPage() {
  const { organization, profile } = useAuth()
  const [rows, setRows] = useState<RankRow[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const query = supabase
      .from('bfl_members')
      .select('id, display_name, points, avatar_url')
      .order('points', { ascending: false })
      .limit(20)

    // Filter by org if the user belongs to one
    if (organization?.id) {
      query.eq('organization_id', organization.id)
    }

    query.then(({ data, error }) => {
      if (error) console.error('[BFL Ranking]', error.message)
      setRows(data ?? [])
      setLoading(false)
    })
  }, [organization])

  const medalColor = (i: number) =>
    i === 0 ? 'text-yellow-400' : i === 1 ? 'text-slate-300' : i === 2 ? 'text-amber-600' : 'text-bfl-gray-2'

  if (loading) return <LoadingState />

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-bfl-white flex items-center gap-2">
          <Star className="w-6 h-6 text-bfl-cyan" /> Ranking
        </h1>
        <p className="text-bfl-gray-1 text-sm mt-1">
          {organization?.name ? `${organization.name} — Punktestand` : 'Globaler Punktestand'}
        </p>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          icon={<Star className="w-6 h-6" />}
          title="Noch kein Ranking"
          description="Schließe Module ab und sammle Punkte, um hier zu erscheinen."
        />
      ) : (
        <Card>
          <div className="divide-y divide-bfl-gray-3">
            {rows.map((row, i) => (
              <motion.div
                key={row.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className={`flex items-center gap-4 px-5 py-3 ${row.id === profile?.id ? 'bg-bfl-cyan/5' : ''}`}
              >
                <span className={`w-6 text-center font-mono font-bold text-sm ${medalColor(i)}`}>
                  {i < 3 ? <Medal className="w-4 h-4 inline" /> : i + 1}
                </span>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-bfl-violet to-bfl-magenta flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                  {(row.display_name ?? '?').charAt(0).toUpperCase()}
                </div>
                <span className={`flex-1 text-sm font-medium ${row.id === profile?.id ? 'text-bfl-cyan' : 'text-bfl-white'}`}>
                  {row.display_name ?? 'Anonym'} {row.id === profile?.id && '(Du)'}
                </span>
                <span className="font-mono font-bold text-bfl-cyan">{row.points} Pkt</span>
              </motion.div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
