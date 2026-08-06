// src/pages/app/SocialLabPage.tsx
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, Circle } from 'lucide-react'
import { supabase } from '@/lib/supabase/client'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { SafetyNotice } from '@/components/ui/SafetyNotice'
import { LoadingState, EmptyState } from '@/components/ui/LoadingState'
import type { DbSocialTask } from '@/types/database'

export function SocialLabPage() {
  const [tasks, setTasks] = useState<DbSocialTask[]>([])
  const [checked, setChecked] = useState<Record<string, boolean[]>>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('social_tasks').select('*').eq('is_published', true).then(({ data }) => {
      setTasks(data ?? [])
      if (data) {
        const init: Record<string, boolean[]> = {}
        data.forEach(t => { init[t.id] = (t.safety_checklist ?? []).map(() => false) })
        setChecked(init)
      }
      setLoading(false)
    })
  }, [])

  function toggle(taskId: string, i: number) {
    setChecked(prev => {
      const arr = [...(prev[taskId] ?? [])]
      arr[i] = !arr[i]
      return { ...prev, [taskId]: arr }
    })
  }

  if (loading) return <LoadingState />

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-bfl-white flex items-center gap-2">
          <span className="text-2xl">📱</span> Social-Media-Lab
        </h1>
        <p className="text-bfl-gray-1 text-sm mt-1">Lerne Social Media sicher und kreativ zu nutzen.</p>
      </div>
      <SafetyNotice title="Sicherheit zuerst">
        Bevor du etwas postest: Checkliste durchgehen und Betreuer-Freigabe holen.
        Keine persönlichen Daten in Posts. Kein Gesicht ohne Einwilligung.
      </SafetyNotice>
      {tasks.length === 0 ? (
        <EmptyState icon={<span className="text-2xl">📱</span>} title="Keine Aufgaben" description="Social-Media-Aufgaben folgen bald." />
      ) : (
        <div className="space-y-4">
          {tasks.map((task, i) => (
            <motion.div key={task.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Card>
                <CardHeader>
                  <p className="font-semibold text-bfl-white">{task.title}</p>
                  {task.description && <p className="text-sm text-bfl-gray-1 mt-1">{task.description}</p>}
                </CardHeader>
                <CardBody className="space-y-4">
                  {task.instructions && (
                    <div className="text-sm text-bfl-gray-1 leading-relaxed whitespace-pre-line">{task.instructions}</div>
                  )}
                  {task.safety_checklist && task.safety_checklist.length > 0 && (
                    <div>
                      <p className="text-xs text-bfl-gray-2 uppercase tracking-wider mb-3">Sicherheits-Checkliste</p>
                      <div className="space-y-2">
                        {task.safety_checklist.map((item, idx) => (
                          <button
                            key={idx}
                            onClick={() => toggle(task.id, idx)}
                            className="w-full flex items-start gap-3 text-left hover:bg-bfl-navy-3 px-2 py-1.5 rounded-lg transition-colors"
                          >
                            {checked[task.id]?.[idx]
                              ? <CheckCircle className="w-5 h-5 text-bfl-green flex-shrink-0 mt-0.5" />
                              : <Circle className="w-5 h-5 text-bfl-gray-3 flex-shrink-0 mt-0.5" />
                            }
                            <span className={`text-sm ${checked[task.id]?.[idx] ? 'line-through text-bfl-gray-2' : 'text-bfl-white'}`}>{item}</span>
                          </button>
                        ))}
                      </div>
                      {checked[task.id]?.every(Boolean) && (
                        <p className="mt-3 text-sm text-bfl-green flex items-center gap-2">
                          <CheckCircle className="w-4 h-4" /> Checkliste vollständig — jetzt Betreuer-Freigabe holen!
                        </p>
                      )}
                    </div>
                  )}
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
