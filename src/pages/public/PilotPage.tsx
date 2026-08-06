import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { CheckCircle, Send } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { submitContactRequest } from '@/lib/db/contactRequests'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'
import type { ContactFormValues } from '@/types/domain'

const schema = z.object({
  name:              z.string().min(2, 'Bitte Namen eingeben'),
  organization_name: z.string().min(2, 'Bitte Jugendzentrums-Name eingeben'),
  email:             z.string().email('Bitte gültige E-Mail eingeben'),
  phone:             z.string().optional(),
  city:              z.string().optional(),
  message:           z.string().min(10, 'Bitte kurze Nachricht eingeben'),
  request_type:      z.enum(['pilot', 'info', 'partnership', 'school', 'other']),
})

export function PilotPage() {
  const [sent, setSent] = useState(false)

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { request_type: 'pilot' },
  })

  async function onSubmit(data: ContactFormValues) {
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
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-16 h-16 rounded-full bg-bfl-green/20 border border-bfl-green/30 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-bfl-green" />
          </div>
          <h2 className="font-display font-bold text-2xl text-bfl-white mb-3">Anfrage gesendet!</h2>
          <p className="text-bfl-gray-1 leading-relaxed">
            Danke! Wir melden uns innerhalb von 24 Stunden per E-Mail zurück
            und besprechen mit dir, wie der 2-Tage-Pilot aussehen kann.
          </p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="pt-16">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left: pitch */}
          <div className="pt-4">
            <span className="text-sm text-bfl-cyan font-medium uppercase tracking-wider">Kostenloser Pilot</span>
            <h1 className="font-display font-bold text-4xl text-bfl-white mt-3 mb-6 leading-tight">
              2 Tage kostenlos ausprobieren
            </h1>
            <p className="text-bfl-gray-1 text-lg leading-relaxed mb-8">
              Kein Vertrag. Keine Kreditkarte. Einfach anfragen und wir richten euch den Zugang ein.
            </p>

            <ul className="space-y-4">
              {[
                { emoji: '🎙️', text: 'Ihr erhaltet Zugang zur kompletten Plattform' },
                { emoji: '📅', text: 'Ihr nehmt an einer Friday Live Session teil' },
                { emoji: '🔓', text: 'Alle Wochenmodule freigeschaltet' },
                { emoji: '🛡️', text: 'Betreuer-Zugang inklusive' },
                { emoji: '✅', text: 'Danach entscheidet ihr — ohne Druck' },
              ].map((item) => (
                <li key={item.text} className="flex items-start gap-3 text-bfl-gray-1">
                  <span className="text-lg leading-none">{item.emoji}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-bfl-navy-2 border border-bfl-gray-3 rounded-2xl p-6 shadow-2xl"
          >
            <h2 className="font-display font-semibold text-bfl-white text-lg mb-5">Pilotanfrage senden</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
              <Input label="Dein Name" placeholder="Max Mustermann" error={errors.name?.message} {...register('name')} />
              <Input label="Jugendzentrums-Name" placeholder="JZ Musterstadt" error={errors.organization_name?.message} {...register('organization_name')} />
              <Input label="E-Mail-Adresse" type="email" placeholder="max@jz.de" error={errors.email?.message} {...register('email')} />
              <Input label="Telefon (optional)" type="tel" placeholder="+49 123 456789" {...register('phone')} />
              <Input label="Stadt" placeholder="Musterstadt" {...register('city')} />
              <Textarea
                label="Kurze Nachricht"
                placeholder="Erzählt uns kurz von eurem Jugendzentrum und was euch am Beatbox Future Lab interessiert…"
                rows={4}
                error={errors.message?.message}
                {...register('message')}
              />
              <Button type="submit" isLoading={isSubmitting} leftIcon={<Send className="w-4 h-4" />} className="mt-2">
                Pilotanfrage senden
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
