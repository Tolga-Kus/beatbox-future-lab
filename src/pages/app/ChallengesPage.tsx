import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Trophy, Zap } from 'lucide-react'
import { supabase } from '@/lib/supabase/client'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { LoadingState, EmptyState } from '@/components/ui/LoadingState'
import type { BflChallenge } from '@/lib/db/bflLearning'

function difficultyColor(d: string | null | undefined) {
  if (d === 'medium' || d === 'intermediate') return 'cyan'
  if (d === 'hard' || d === 'advanced') return 'magenta'
  return 'green'
}

function difficultyLabel(d: string | null | undefined) {
  if (d === 'medium' || d === 'intermediate') return 'Mittel'
  if (d === 'hard' || d === 'advanced') return 'Fortgeschritten'
  return 'Einfach'
}

export function ChallengesPage() {
  const [challenges, setChallenges] = useState<BflChallenge[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('bfl_challenges')
      .select('*')
      .eq('is_published', true)
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (error) console.error('[BFL Challenges]', error.message)
        setChallenges(data ?? [])
        setLoading(false)
      })
  }, [])

  if (loading) return <LoadingState />

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-bfl-white flex items-center gap-2">
          <Trophy className="w-6 h-6 text-bfl-magenta" /> Challenges
        </h1>
        <p className="text-bfl-gray-1 text-sm mt-1">
          Kreative Aufgaben zum Ausprobieren, Aufnehmen und Hochladen.
        </p>
      </div>

      {challenges.length === 0 ? (
        <EmptyState
          icon={<Trophy className="w-6 h-6" />}
          title="Noch keine Challenges"
          description="Die nächste Challenge wird bald freigeschaltet."
        />
      ) : (
        <div className="space-y-4">
          {challenges.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <Card className="overflow-hidden">
                <div className="h-1.5 bg-gradient-to-r from-bfl-magenta to-bfl-violet" />
                <CardHeader>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge color={difficultyColor(c.difficulty)} size="sm">
                          {difficultyLabel(c.difficulty)}
                        </Badge>
                      </div>
                      <h2 className="font-display font-bold text-bfl-white text-lg">{c.title}</h2>
                    </div>
                    <Zap className="w-5 h-5 text-bfl-magenta flex-shrink-0 mt-1" />
                  </div>
                </CardHeader>
                <CardBody className="space-y-4">
                  {c.description && (
                    <p className="text-bfl-gray-1 text-sm leading-relaxed">{c.description}</p>
                  )}
                  {c.instructions && (
                    <div>
                      <p className="text-xs text-bfl-gray-2 uppercase tracking-wider mb-2">Anleitung</p>
                      <div className="bg-bfl-navy rounded-xl p-4 text-sm text-bfl-gray-1 leading-relaxed whitespace-pre-line border border-bfl-gray-3">
                        {c.instructions}
                      </div>
                    </div>
                  )}
                  <a href="/app/upload">
                    <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-bfl-magenta/20 to-bfl-violet/20 border border-bfl-magenta/30 text-bfl-white text-sm font-medium hover:from-bfl-magenta/30 hover:to-bfl-violet/30 transition-all">
                      Challenge einreichen →
                    </button>
                  </a>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
