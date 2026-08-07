import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import type { Resolver } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Upload, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { supabase } from '@/lib/supabase/client'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'
import { SafetyNotice } from '@/components/ui/SafetyNotice'
import { AccessLocked } from '@/components/ui/AccessLocked'

const schema = z.object({
  challenge_id: z.string().optional(),
  media_url:    z.string().url('Bitte gültige URL eingeben'),
  caption:      z.string().default(''),
})
type FormValues = z.infer<typeof schema>

interface Challenge { id: string; title: string }

export function UploadProjectPage() {
  const { profile, hasAccess } = useAuth()
  const [submitted, setSubmitted] = useState(false)
  const [challenges, setChallenges] = useState<Challenge[]>([])

  useEffect(() => {
    supabase
      .from('bfl_challenges')
      .select('id, title')
      .eq('is_published', true)
      .then(({ data }) => setChallenges(data ?? []))
  }, [])

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema) as Resolver<FormValues>,
  })

  async function onSubmit(data: FormValues) {
    if (!profile) { toast.error('Nicht eingeloggt'); return }
    try {
      const { error } = await supabase.from('bfl_challenge_submissions').insert({
        user_id: profile.user_id,
        challenge_id: data.challenge_id || null,
        media_url: data.media_url,
        caption: data.caption || null,
        status: 'submitted',
      })
      if (error) throw error
      setSubmitted(true)
    } catch (err) {
      console.error('[BFL Upload]', err)
      toast.error('Upload fehlgeschlagen. Bitte erneut versuchen.')
    }
  }

  if (!hasAccess) {
    return (
      <div className="max-w-lg mx-auto">
        <AccessLocked
          title="Uploads sind Teil des Online-Zugangs"
          description="Projekte einreichen und in der Galerie erscheinen ist für Jugendzentren mit aktivem Online-Zugang freigeschaltet. Sprich dein Jugendzentrum an oder schalte den Zugang frei."
        />
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto text-center py-16">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}>
          <CheckCircle className="w-16 h-16 text-bfl-green mx-auto mb-4" />
        </motion.div>
        <h2 className="font-display font-bold text-2xl text-bfl-white mb-2">Eingereicht!</h2>
        <p className="text-bfl-gray-1 mb-6">
          Dein Projekt wurde eingereicht und wird von einem Betreuer geprüft.
          Nach der Freigabe erscheint es in der Galerie.
        </p>
        <Button onClick={() => setSubmitted(false)} variant="outline">
          Weiteres Projekt einreichen
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-bfl-white flex items-center gap-2">
          <Upload className="w-6 h-6 text-bfl-cyan" /> Projekt hochladen
        </h1>
        <p className="text-bfl-gray-1 text-sm mt-1">
          Reiche eine URL zu deinem Beatbox-Projekt ein. Nach Betreuer-Freigabe erscheint es in der Galerie.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {challenges.length > 0 && (
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-bfl-gray-1">Challenge (optional)</label>
            <select
              {...register('challenge_id')}
              className="w-full rounded-xl bg-bfl-navy-2 border border-bfl-gray-3 text-bfl-white px-3 py-2.5 text-sm focus:outline-none focus:border-bfl-cyan transition-colors"
            >
              <option value="">Keine Challenge ausgewählt</option>
              {challenges.map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
            {errors.challenge_id?.message && (
              <p className="text-xs text-red-400">{errors.challenge_id.message}</p>
            )}
          </div>
        )}

        <Input
          label="URL deines Projekts"
          type="url"
          placeholder="https://youtube.com/..."
          {...register('media_url')}
          error={errors.media_url?.message}
        />

        <Textarea
          label="Beschreibung (optional)"
          placeholder="Was zeigst du in deinem Projekt?"
          rows={3}
          {...register('caption')}
        />

        <SafetyNotice>
          Bitte lade nur Projekte hoch, bei denen du das Einverständnis aller
          abgebildeten Personen hast. Dein Betreuer prüft den Inhalt vor der Veröffentlichung.
        </SafetyNotice>

        <Button type="submit" isLoading={isSubmitting} className="w-full" leftIcon={<Upload className="w-4 h-4" />}>
          Einreichen
        </Button>
      </form>
    </div>
  )
}
