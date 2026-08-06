// src/pages/public/PricingPage.tsx
import { Link } from 'react-router-dom'
import { CheckCircle, ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const plans = [
  {
    name: 'Vor-Ort Workshop',
    tagline: 'Mit Tolga live im Jugendzentrum',
    price: '90',
    unit: '/ Termin',
    note: '90 Minuten (≈ 2 Schulstunden) — Dauer nach Absprache verlängerbar',
    popular: false,
    features: [
      'Beatbox live lernen mit Tolga vor Ort',
      '90 Minuten Workshop, auf Wunsch länger',
      '1× wöchentlich oder mehrmals pro Woche buchbar',
      'Honorarbasis, Rhythmus individuell absprechbar',
      'Kein Vorlauf, keine Mindestlaufzeit',
    ],
  },
  {
    name: 'Vor-Ort + Online',
    tagline: 'Nach dem Einstieg vor Ort digital weiterführen',
    price: '200',
    unit: '/ Monat',
    note: 'statt 360 € bei wöchentlichem Vor-Ort-Rhythmus (4 × 90 €) — spart 160 € im Monat',
    popular: true,
    features: [
      'Alles aus dem Vor-Ort Workshop',
      'Lernvideos für Beatbox-Grundlagen & Performance',
      'Live Lab Sessions online (Friday Live)',
      'Challenges, Upload & sichtbarer Fortschritt',
      'Jugendliche üben auch zwischen den Terminen weiter',
    ],
  },
]

export function PricingPage() {
  return (
    <div className="pt-16 min-h-screen bg-bfl-ink text-bfl-cream">
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <span className="text-sm text-bfl-orange font-bold uppercase tracking-[0.3em]">Preise</span>
        <h1 className="font-poster text-4xl md:text-5xl uppercase mt-4 mb-4">
          Ehrliches Honorar, keine versteckten Kosten
        </h1>
        <p className="text-bfl-muted text-lg mb-16 max-w-2xl mx-auto">
          Tolga kommt persönlich vor Ort ins Jugendzentrum. Wer möchte, führt das
          Angebot danach günstig online weiter — mit Lernvideos und Live Sessions.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-lg border p-8 text-left ${
                plan.popular
                  ? 'border-bfl-orange/40 bg-gradient-to-b from-bfl-orange/10 to-bfl-ink-2 shadow-bfl-orange-detail'
                  : 'border-white/10 bg-bfl-ink-2'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-bfl-orange px-3 py-1 text-xs font-bold uppercase tracking-wide text-bfl-ink">
                  <Sparkles className="h-3 w-3" /> Spart 160 € / Monat
                </span>
              )}
              <p className="font-poster text-xl uppercase mb-1">{plan.name}</p>
              <p className="text-sm text-bfl-muted mb-6">{plan.tagline}</p>

              <div className="flex items-baseline gap-1">
                <span className={`font-poster text-5xl ${plan.popular ? 'text-bfl-orange' : 'text-bfl-cream'}`}>
                  {plan.price} €
                </span>
                <span className="text-bfl-muted text-sm">{plan.unit}</span>
              </div>
              <p className="mt-2 text-xs text-bfl-muted leading-relaxed">{plan.note}</p>

              <ul className="mt-6 mb-8 space-y-2.5 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-bfl-muted">
                    <CheckCircle className={`w-3.5 h-3.5 flex-shrink-0 mt-0.5 ${plan.popular ? 'text-bfl-orange' : 'text-bfl-teal'}`} />
                    {f}
                  </li>
                ))}
              </ul>

              <Link to="/kontakt">
                <Button
                  className={
                    plan.popular
                      ? 'w-full from-bfl-orange to-bfl-orange-dim shadow-bfl-orange-detail'
                      : 'w-full border-bfl-teal/30 bg-bfl-teal/5 text-bfl-teal hover:bg-bfl-teal/10'
                  }
                  variant={plan.popular ? 'primary' : 'outline'}
                >
                  Anfrage senden <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          ))}
        </div>

        <p className="text-sm text-bfl-muted">
          Häufigkeit, Dauer und Format werden individuell abgesprochen.
          <br />Zahlung per Rechnung — Stripe-Zahlung wird in einer späteren Version aktiviert.
        </p>
      </div>
    </div>
  )
}
