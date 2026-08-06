import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Map, CheckCircle, Circle, ChevronDown, ChevronUp } from 'lucide-react'
import { supabase } from '@/lib/supabase/client'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { LoadingState, EmptyState } from '@/components/ui/LoadingState'
import type { DbCreativePath, DbCreativePathStep } from '@/types/database'

export function CreativePathsPage() {
  const [paths, setPaths] = useState<(DbCreativePath & { steps: DbCreativePathStep[] })[]>([])
  const [expanded, setExpanded] = useState<string | null>(null)
  const [done, setDone] = useState<Record<string, Set<string>>>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const { data: pathData } = await supabase.from('creative_paths').select('*').eq('is_published', true).order('order_index')
      if (!pathData) { setLoading(false); return }
      const pathsWithSteps = await Promise.all(
        pathData.map(async (p) => {
          const { data: steps } = await supabase.from('creative_path_steps').select('*').eq('path_id', p.id).order('order_index')
          return { ...p, steps: steps ?? [] }
        })
      )
      setPaths(pathsWithSteps)
      const doneInit: Record<string, Set<string>> = {}
      pathsWithSteps.forEach(p => { doneInit[p.id] = new Set() })
      setDone(doneInit)
      setLoading(false)
    }
    load()
  }, [])

  function toggleStep(pathId: string, stepId: string) {
    setDone(prev => {
      const set = new Set(prev[pathId] ?? [])
      set.has(stepId) ? set.delete(stepId) : set.add(stepId)
      return { ...prev, [pathId]: set }
    })
  }

  if (loading) return <LoadingState />

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-bfl-white flex items-center gap-2">
          <Map className="w-6 h-6 text-bfl-cyan" /> Kreativpfade
        </h1>
        <p className="text-bfl-gray-1 text-sm mt-1">Geführte Lernpfade von Sound zu Zertifikat.</p>
      </div>
      {paths.length === 0 ? (
        <EmptyState icon={<Map className="w-6 h-6" />} title="Keine Kreativpfade" description="Pfade folgen bald." />
      ) : (
        <div className="space-y-4">
          {paths.map((path, i) => {
            const doneCount = done[path.id]?.size ?? 0
            const percent = path.steps.length > 0 ? Math.round((doneCount / path.steps.length) * 100) : 0
            const isOpen = expanded === path.id
            return (
              <motion.div key={path.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                <Card>
                  <button className="w-full text-left" onClick={() => setExpanded(isOpen ? null : path.id)}>
                    <CardHeader className="hover:bg-bfl-navy-3 transition-colors rounded-t-xl">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-bfl-cyan/20 to-bfl-violet/20 flex items-center justify-center text-lg flex-shrink-0">
                          {i + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-display font-semibold text-bfl-white">{path.title}</p>
                          {path.description && <p className="text-xs text-bfl-gray-2 mt-0.5 truncate">{path.description}</p>}
                          <ProgressBar value={percent} color="cyan" size="sm" className="mt-2" />
                        </div>
                        <div className="flex items-center gap-3 flex-shrink-0">
                          <span className="text-xs font-mono text-bfl-cyan">{doneCount}/{path.steps.length}</span>
                          {isOpen ? <ChevronUp className="w-4 h-4 text-bfl-gray-2" /> : <ChevronDown className="w-4 h-4 text-bfl-gray-2" />}
                        </div>
                      </div>
                    </CardHeader>
                  </button>
                  {isOpen && (
                    <CardBody>
                      <div className="space-y-1">
                        {path.steps.map((step, si) => {
                          const isDone = done[path.id]?.has(step.id)
                          return (
                            <button
                              key={step.id}
                              onClick={() => toggleStep(path.id, step.id)}
                              className="w-full flex items-start gap-3 px-2 py-2.5 rounded-lg hover:bg-bfl-navy-3 transition-colors text-left"
                            >
                              <span className="flex-shrink-0 mt-0.5">
                                {isDone
                                  ? <CheckCircle className="w-5 h-5 text-bfl-green" />
                                  : <Circle className="w-5 h-5 text-bfl-gray-3" />
                                }
                              </span>
                              <div className="flex-1">
                                <span className={`text-sm font-medium ${isDone ? 'line-through text-bfl-gray-2' : 'text-bfl-white'}`}>
                                  {si + 1}. {step.title}
                                </span>
                                {step.description && <p className="text-xs text-bfl-gray-2 mt-0.5">{step.description}</p>}
                              </div>
                              <span className="text-xs text-bfl-cyan font-mono flex-shrink-0">+{step.points}</span>
                            </button>
                          )
                        })}
                      </div>
                    </CardBody>
                  )}
                </Card>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}
