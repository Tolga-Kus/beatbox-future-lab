// ─────────────────────────────────────────────
// src/pages/public/FridayLivePublicPage.tsx
// ─────────────────────────────────────────────
import { Link } from 'react-router-dom'
import { Radio, Clock, Play, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { AnimatedSoundwave } from '@/components/public/AnimatedSoundwave'

export function FridayLivePublicPage() {
  const sessions = [
    { week: 1, title: 'Kick, Hi-Hat, Snare — erster gemeinsamer Beat' },
    { week: 2, title: 'Künstlername, KI-Ideen & kreative Identität' },
    { week: 3, title: 'Beatbox + 15-Sekunden-Video' },
    { week: 4, title: 'Gruppenbeat und Team-Challenge' },
    { week: 5, title: 'Loopstation-Grundidee' },
    { week: 6, title: 'Social-Media-Safety' },
    { week: 7, title: 'Digitales Künstlerprofil' },
    { week: 8, title: 'Monatsabschluss-Show' },
  ]
  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-bfl-red/10 border border-bfl-red/20">
            <span className="w-2 h-2 rounded-full bg-bfl-red animate-pulse" />
            <span className="text-sm font-medium text-bfl-red">Jeden Freitag, 17:00 Uhr</span>
          </div>
          <h1 className="font-display font-bold text-4xl md:text-5xl text-bfl-white mb-4">
            Friday Live Lab
          </h1>
          <p className="text-bfl-gray-1 text-lg max-w-2xl mx-auto leading-relaxed mb-8">
            Das Herzstück der Plattform: Einmal pro Woche treffen sich alle teilnehmenden
            Jugendzentren live mit Tolga online. Beatboxen, KI, Kreativität — zusammen.
          </p>
          <AnimatedSoundwave bars={32} className="justify-center h-10 mb-8" />
          <Link to="/pilot">
            <Button size="lg" className="shadow-bfl-cyan">
              Dabei sein — Pilot anfragen <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {[
            { icon: <Clock className="w-5 h-5" />, title: '60 Minuten', desc: 'Jede Session dauert eine Stunde — kompakt und energetisch.' },
            { icon: <Radio className="w-5 h-5" />, title: 'Live mit Tolga', desc: 'Professioneller Beatboxer leitet jede Session persönlich.' },
            { icon: <Play className="w-5 h-5" />, title: 'Replay verfügbar', desc: 'Verpasst? Kein Problem — Ultra-Nutzer haben Zugang zu allen Replays.' },
          ].map((card) => (
            <div key={card.title} className="p-5 rounded-xl bg-bfl-navy-2 border border-bfl-gray-3 flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-bfl-cyan/10 flex items-center justify-center text-bfl-cyan flex-shrink-0">{card.icon}</div>
              <div>
                <p className="font-semibold text-bfl-white mb-1">{card.title}</p>
                <p className="text-sm text-bfl-gray-1">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <h2 className="font-display font-bold text-2xl text-bfl-white mb-6">Beispiel-Sessions</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {sessions.map((s) => (
            <div key={s.week} className="flex items-center gap-4 p-4 rounded-xl bg-bfl-navy border border-bfl-gray-3">
              <span className="w-8 h-8 rounded-lg bg-bfl-violet/10 border border-bfl-violet/20 flex items-center justify-center text-xs font-mono font-bold text-bfl-violet-2 flex-shrink-0">
                W{s.week}
              </span>
              <p className="text-sm text-bfl-white">{s.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
