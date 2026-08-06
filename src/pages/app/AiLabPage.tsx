// src/pages/app/AiLabPage.tsx
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Bot, Copy, ChevronDown, ChevronUp } from 'lucide-react'
import { supabase } from '@/lib/supabase/client'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { SafetyNotice } from '@/components/ui/SafetyNotice'
import { LoadingState, EmptyState } from '@/components/ui/LoadingState'
import toast from 'react-hot-toast'
import type { DbAiTask } from '@/types/database'

export function AiLabPage() {
  const [tasks, setTasks] = useState<DbAiTask[]>([])
  const [expanded, setExpanded] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('ai_tasks').select('*').eq('is_published', true).then(({ data }) => {
      setTasks(data ?? [])
      setLoading(false)
    })
  }, [])

  if (loading) return <LoadingState />

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-bfl-white flex items-center gap-2">
          <Bot className="w-6 h-6 text-bfl-cyan" /> KI-Lab
        </h1>
        <p className="text-bfl-gray-1 text-sm mt-1">Kreative KI-Aufgaben mit sicheren Prompt-Vorlagen.</p>
      </div>

      <SafetyNotice variant="warning" title="Wichtig: Sicherheitshinweise beachten">
        Gib der KI niemals deinen echten Namen, deine Adresse, Telefonnummer oder Schule ein.
        Nutze nur allgemeine Beschreibungen. Zeige KI-Ergebnisse deinem Betreuer, bevor du sie verwendest.
      </SafetyNotice>

      {tasks.length === 0 ? (
        <EmptyState icon={<Bot className="w-6 h-6" />} title="Noch keine KI-Aufgaben" description="KI-Aufgaben folgen bald." />
      ) : (
        <div className="space-y-4">
          {tasks.map((task, i) => (
            <motion.div key={task.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Card>
                <button className="w-full text-left" onClick={() => setExpanded(expanded === task.id ? null : task.id)}>
                  <CardHeader className="flex items-center justify-between cursor-pointer hover:bg-bfl-navy-3 transition-colors rounded-t-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-bfl-cyan/10 flex items-center justify-center text-bfl-cyan flex-shrink-0">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-semibold text-bfl-white text-sm">{task.title}</p>
                        {task.description && <p className="text-xs text-bfl-gray-2 mt-0.5">{task.description}</p>}
                      </div>
                    </div>
                    {expanded === task.id ? <ChevronUp className="w-4 h-4 text-bfl-gray-2" /> : <ChevronDown className="w-4 h-4 text-bfl-gray-2" />}
                  </CardHeader>
                </button>
                {expanded === task.id && (
                  <CardBody className="space-y-4">
                    {task.safety_notes && (
                      <SafetyNotice variant="warning">{task.safety_notes}</SafetyNotice>
                    )}
                    {task.prompt_text && (
                      <div>
                        <p className="text-xs text-bfl-gray-2 uppercase tracking-wider mb-2">Prompt-Vorlage</p>
                        <div className="relative bg-bfl-navy rounded-xl p-4 font-mono text-sm text-bfl-gray-1 leading-relaxed whitespace-pre-wrap border border-bfl-gray-3">
                          {task.prompt_text}
                          <button
                            onClick={() => { navigator.clipboard.writeText(task.prompt_text ?? ''); toast.success('Prompt kopiert!') }}
                            className="absolute top-3 right-3 p-1.5 rounded-lg bg-bfl-navy-3 text-bfl-gray-2 hover:text-bfl-white transition-colors"
                            title="Kopieren"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-xs text-bfl-gray-2 mt-2">
                          📋 Kopiere diesen Prompt und füge ihn in ChatGPT, Gemini oder ein anderes KI-Tool ein.
                          Ersetze die Platzhalter in eckigen Klammern.
                        </p>
                      </div>
                    )}
                  </CardBody>
                )}
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
