import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Award, Download } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase/client'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { LoadingState, EmptyState } from '@/components/ui/LoadingState'
import { formatDate } from '@/lib/utils'
import type { DbCertificate } from '@/types/database'

export function CertificatesPage() {
  const { profile, organization } = useAuth()
  const [certs, setCerts] = useState<DbCertificate[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!profile) return
    supabase.from('certificates').select('*').eq('profile_id', profile.id).order('issued_at', { ascending: false })
      .then(({ data }) => { setCerts(data ?? []); setLoading(false) })
  }, [profile])

  if (loading) return <LoadingState />

  const typeLabel: Record<string, string> = { module: 'Modul', challenge: 'Challenge', friday_live: 'Friday Live', path: 'Kreativpfad', custom: 'Sonder' }
  const typeColor: Record<string, 'cyan' | 'violet' | 'magenta' | 'green'> = { module: 'violet', challenge: 'magenta', friday_live: 'cyan', path: 'green', custom: 'cyan' }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="font-display font-bold text-2xl text-bfl-white flex items-center gap-2">
        <Award className="w-6 h-6 text-bfl-green" /> Zertifikate
      </h1>
      {certs.length === 0 ? (
        <EmptyState icon={<Award className="w-7 h-7" />} title="Noch keine Zertifikate" description="Schließe Module und Challenges ab, um Zertifikate zu erhalten." />
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {certs.map((cert, i) => (
            <motion.div key={cert.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.06 }}>
              {/* HTML certificate card */}
              <Card className="overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-bfl-cyan via-bfl-violet to-bfl-magenta" />
                <div className="p-5 text-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-bfl-cyan to-bfl-violet flex items-center justify-center mx-auto mb-3">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <Badge color={typeColor[cert.certificate_type] ?? 'cyan'} className="mb-2">
                    {typeLabel[cert.certificate_type] ?? cert.certificate_type}
                  </Badge>
                  <h3 className="font-display font-bold text-bfl-white text-sm mb-1">{cert.title}</h3>
                  <p className="text-xs text-bfl-gray-2 mb-1">für {cert.student_name}</p>
                  {organization && <p className="text-xs text-bfl-gray-2 mb-3">{organization.name}</p>}
                  <p className="text-xs text-bfl-gray-3">Ausgestellt am {formatDate(cert.issued_at)}</p>
                  {cert.description && <p className="text-xs text-bfl-gray-2 mt-2">{cert.description}</p>}
                </div>
                <div className="border-t border-bfl-gray-3 px-4 py-3 flex justify-center">
                  <button
                    disabled
                    title="PDF-Export kommt bald"
                    className="flex items-center gap-1.5 text-xs text-bfl-gray-3 cursor-not-allowed"
                  >
                    <Download className="w-3.5 h-3.5" /> PDF (bald)
                  </button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
