import { useState } from 'react'
import { useForm } from 'react-hook-form'
import type { Resolver } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CheckCircle, Send } from 'lucide-react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { submitContactRequest } from '@/lib/db/contactRequests'
import { Button } from '@/components/ui/Button'
import { Input, Textarea, Select } from '@/components/ui/Input'

const schema = z.object({
  name: z.string().min(2, 'Pflichtfeld'),
  organization_name: z.string().default(''),
  email: z.string().email('Gültige E-Mail eingeben'),
  phone: z.string().default(''),
  city: z.string().default(''),
  message: z.string().min(10, 'Bitte kurze Nachricht'),
  request_type: z.enum(['pilot', 'info', 'partnership', 'school', 'other']),
})
type FormValues = z.infer<typeof schema>

export function ContactPage() {
  const [sent, setSent] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema) as Resolver<FormValues>,
    defaultValues: { request_type: 'info' },
  })

  async function onSubmit(data: FormValues) {
    try {
      await submitContactRequest(data)
      setSent(true)
    } catch {
      toast.error('Fehler beim Senden. Bitte erneut versuchen.')
    }
  }

  if (sent) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 pt-16">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-sm">
          <div className="w-14 h-14 rounded-full bg-bfl-green/20 border border-bfl-green/30 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-7 h-7 text-bfl-green" />
          </div>
          <h2 className="font-display font-bold text-2xl text-bfl-white mb-2">Nachricht gesendet!</h2>
          <p className="text-bfl-gray-1 text-sm">Wir melden uns innerhalb von 24 Stunden.</p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-start">
        <div className="pt-2">
          <h1 className="font-display font-bold text-4xl text-bfl-white mb-4">Kontakt aufnehmen</h1>
          <p className="text-bfl-gray-1 leading-relaxed mb-8">
            Fragen zum Beatbox Future Lab? Interesse an einem Pilot?
            Wir antworten innerhalb von 24 Stunden.
          </p>
          <div className="space-y-4 text-sm text-bfl-gray-1">
            <p>📧 <a href="mailto:hallo@beatboxfuturelab.de" className="text-bfl-cyan hover:underline">hallo@beatboxfuturelab.de</a></p>
            <p>🌐 Antwortzeit: Montag – Freitag, innerhalb 24 h</p>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          className="bg-bfl-navy-2 border border-bfl-gray-3 rounded-2xl p-6 shadow-2xl">
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <Input label="Name" placeholder="Max Mustermann" error={errors.name?.message} {...register('name')} />
            <Input label="Organisation (optional)" placeholder="JZ Musterstadt" {...register('organization_name')} />
            <Input label="E-Mail" type="email" placeholder="max@jz.de" error={errors.email?.message} {...register('email')} />
            <Select
              label="Anfrageart"
              options={[
                { value: 'pilot', label: 'Kostenloser Pilot' },
                { value: 'info', label: 'Allgemeine Info' },
                { value: 'school', label: 'Schule / Ganztag' },
                { value: 'partnership', label: 'Kooperation' },
                { value: 'other', label: 'Sonstiges' },
              ]}
              {...register('request_type')}
            />
            <Textarea label="Nachricht" placeholder="Was möchtest du wissen?" rows={4} error={errors.message?.message} {...register('message')} />
            <Button type="submit" isLoading={isSubmitting} leftIcon={<Send className="w-4 h-4" />} className="mt-1">
              Absenden
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  )
}
