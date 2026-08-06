// src/pages/public/YouthCentersPage.tsx
import { Link } from 'react-router-dom'
import { CheckCircle, ArrowRight, Mic2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const whyBeatbox = [
  { title: 'Kein Instrument nötig', desc: 'Die eigene Stimme ist das Instrument — immer dabei, nichts zu kaufen, nichts zu transportieren.' },
  { title: 'Sofortiger Erfolgsmoment', desc: 'Schon nach wenigen Minuten kommt ein echter Sound raus. Kein jahrelanges Üben bis zum ersten Erfolgserlebnis.' },
  { title: 'Keine Vorkenntnisse nötig', desc: 'Keine Noten, kein Vorspielen, kein "richtig" oder "falsch" am Anfang. Jeder fängt bei null an.' },
  { title: 'Körper und Kopf zusammen', desc: 'Atemkontrolle, Rhythmusgefühl und Kreativität in einer Bewegung — das spüren Jugendliche sofort.' },
]

const benefits = [
  { title: 'Selbstvertrauen', desc: 'Wer vor der Gruppe einen eigenen Sound macht, hat gerade etwas Mutiges getan — und merkt es.' },
  { title: 'Kreativität aktivieren', desc: 'Aus Stimme und Rhythmus entstehen eigene Patterns, eigene Ideen, eigene kleine Kunstwerke.' },
  { title: 'Zugang für stille Jugendliche', desc: 'Beatbox braucht keine Worte. Auch zurückhaltende oder sprachlich unsichere Jugendliche können sofort mitmachen.' },
  { title: 'Gruppengefühl statt Einzelkampf', desc: 'Call-and-Response und gemeinsamer Groove verbinden eine Gruppe schneller als fast jede andere Übung.' },
  { title: 'Medienkompetenz nebenbei', desc: 'Über das Future Media Lab lernen Jugendliche, wie aus Sounds Content, Videos und KI-Ideen werden.' },
  { title: 'Sichtbarer Fortschritt', desc: 'Vom ersten unsicheren Sound bis zur kleinen Bühnen-Performance — der Weg ist greifbar und motivierend.' },
]

const facts = [
  { title: 'Schlüsselfertig', desc: 'Tolga bringt alles mit. Betreuer müssen weder vorbereiten noch selbst beatboxen können.' },
  { title: 'Niedrigschwellig planbar', desc: 'Einzeltermin, wöchentlicher Rhythmus oder Projektwoche — Format und Häufigkeit sind frei absprechbar.' },
  { title: 'Betreuer begleiten, nicht moderieren', desc: 'Tolga übernimmt den Workshop. Betreuer sind einfach dabei — ohne Fachwissen nötig.' },
  { title: 'Dokumentierter Fortschritt', desc: 'Bei der Online-Weiterführung sehen Betreuer, was Jugendliche gelernt haben — ideal für Berichte und Träger.' },
  { title: 'Ehrliches Honorar', desc: '90 € pro Termin (90 Minuten). Keine versteckten Kosten, keine Mindestlaufzeit.' },
  { title: 'Sicherheit eingebaut', desc: 'Safety-Hinweise bei allen KI- und Social-Media-Aufgaben, moderierte Uploads, DSGVO-konform.' },
]

export function YouthCentersPage() {
  return (
    <div className="pt-16 min-h-screen bg-bfl-ink text-bfl-cream">
      <div className="max-w-5xl mx-auto px-6 py-20">
        <span className="text-sm text-bfl-orange font-bold uppercase tracking-[0.3em]">Für Jugendzentren</span>
        <h1 className="font-poster text-4xl md:text-5xl uppercase mt-4 mb-6">
          Niedrigschwellig, weil es niedrigschwellig sein muss
        </h1>
        <p className="text-bfl-muted text-lg max-w-2xl mb-16 leading-relaxed">
          Kein Vorsprechen, keine Ausrüstung, keine Vorkenntnisse. Jugendliche steigen
          direkt ein — genau das macht Beatbox für die offene Jugendarbeit so stark.
        </p>

        {/* Warum Beatbox */}
        <div className="mb-16">
          <div className="mb-8 flex items-center gap-3">
            <Mic2 className="h-5 w-5 text-bfl-orange" />
            <h2 className="font-poster text-2xl uppercase">Warum ausgerechnet Beatbox?</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {whyBeatbox.map((item) => (
              <div key={item.title} className="rounded-lg border border-white/10 bg-bfl-ink-2 p-5">
                <p className="font-bold text-bfl-cream mb-1.5">{item.title}</p>
                <p className="text-sm text-bfl-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Was Jugendliche davon haben */}
        <div className="mb-16">
          <h2 className="font-poster text-2xl uppercase mb-2">Was Kinder und Jugendliche davon haben</h2>
          <p className="text-bfl-muted mb-8 max-w-2xl">
            Nicht nur ein Freitagnachmittag mit Sound — sondern spürbare Wirkung, die
            über den Workshop hinausgeht.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((item) => (
              <div key={item.title} className="rounded-lg border border-bfl-teal/20 bg-bfl-teal/5 p-5">
                <p className="font-bold text-bfl-cream mb-1.5">{item.title}</p>
                <p className="text-sm text-bfl-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Praktisches für Betreuer/Träger */}
        <div className="mb-14">
          <h2 className="font-poster text-2xl uppercase mb-8">Für Betreuer und Träger</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {facts.map((c) => (
              <div key={c.title} className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-bfl-lime flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-bfl-cream mb-1">{c.title}</p>
                  <p className="text-sm text-bfl-muted">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link to="/pilot">
            <Button size="lg" className="from-bfl-orange to-bfl-orange-dim shadow-bfl-orange-detail">
              Kostenlosen Pilot anfragen <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link to="/preise">
            <Button size="lg" variant="outline" className="border-bfl-teal/30 bg-bfl-teal/5 text-bfl-teal hover:bg-bfl-teal/10">
              Preise ansehen
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
