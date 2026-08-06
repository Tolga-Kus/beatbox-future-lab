// src/pages/public/SchoolsPage.tsx
import { Link } from 'react-router-dom'
import { CheckCircle, ArrowRight, GraduationCap } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const whyBeatbox = [
  { title: 'Sprachfrei & inklusiv', desc: 'Beatbox braucht keine Sprache. Kinder mit Sprachbarrieren oder DAZ-Förderbedarf machen genauso sofort mit.' },
  { title: 'Kein Budget für Instrumente', desc: 'Die Stimme ist das Instrument. Kein Ankauf, keine Wartung, kein Raum für Lagerung nötig.' },
  { title: 'Bewegung und Konzentration', desc: 'Atemkontrolle und Rhythmus schulen Konzentration — spürbar auch nach dem Workshop im Unterricht.' },
  { title: 'Sofortiges Erfolgserlebnis', desc: 'Kein jahrelanges Üben bis zum ersten Klang. Motivation entsteht in der ersten Session.' },
]

const fitsInto = [
  { title: 'Projekttag oder Projektwoche', desc: 'Als Highlight-Format für Projekttage, Schuljahresabschluss oder Ferienbetreuung.' },
  { title: 'AG oder Wahlpflichtbereich', desc: 'Wöchentlich als AG — planbar, wiederkehrend, ohne dass eine Lehrkraft Beatbox können muss.' },
  { title: 'Vertretungsstunden-Baustein', desc: 'Kurzformate lassen sich flexibel einsetzen, wenn spontan eine kreative Einheit gebraucht wird.' },
  { title: 'Pausenangebot', desc: 'Als offenes Angebot in der Mittagspause — niedrigschwellig, ohne Anmeldedruck.' },
]

const facts = [
  { title: 'Keine Lehrkraft muss Beatbox können', desc: 'Tolga leitet den Workshop komplett. Lehrkräfte begleiten, ohne selbst Vorwissen zu brauchen.' },
  { title: 'Medienkompetenz inklusive', desc: 'Über das Future Media Lab verbindet sich Beatbox mit Content- und KI-Kompetenz — praxisnah statt trocken.' },
  { title: 'Ehrliches Honorar', desc: '90 € pro Termin (90 Minuten ≈ 2 Schulstunden). Häufigkeit frei absprechbar.' },
  { title: 'Digitale Weiterführung möglich', desc: 'Nach dem Vor-Ort-Termin können Schüler:innen online mit Lernvideos und Live Sessions weitermachen.' },
  { title: 'Sicherheit eingebaut', desc: 'Safety-Hinweise bei KI- und Social-Media-Aufgaben, moderierte Uploads, DSGVO-konform.' },
  { title: 'Geringer Organisationsaufwand', desc: 'Kein technischer Vorlauf. Ein Raum mit etwas Platz reicht aus.' },
]

export function SchoolsPage() {
  return (
    <div className="pt-16 min-h-screen bg-bfl-ink text-bfl-cream">
      <div className="max-w-5xl mx-auto px-6 py-20">
        <span className="text-sm text-bfl-orange font-bold uppercase tracking-[0.3em]">Für Schulen</span>
        <h1 className="font-poster text-4xl md:text-5xl uppercase mt-4 mb-6">
          Ein Fach, das keine Vorkenntnisse verlangt
        </h1>
        <p className="text-bfl-muted text-lg max-w-2xl mb-16 leading-relaxed">
          Beatbox braucht keine Noten, kein Instrument und keine Sprache — nur Stimme
          und Rhythmusgefühl. Genau das macht es für den Schulalltag so praktisch.
        </p>

        <div className="mb-16">
          <div className="mb-8 flex items-center gap-3">
            <GraduationCap className="h-5 w-5 text-bfl-orange" />
            <h2 className="font-poster text-2xl uppercase">Warum Beatbox in der Schule?</h2>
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

        <div className="mb-16">
          <h2 className="font-poster text-2xl uppercase mb-8">Passt in jedes Format</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {fitsInto.map((item) => (
              <div key={item.title} className="rounded-lg border border-bfl-teal/20 bg-bfl-teal/5 p-5">
                <p className="font-bold text-bfl-cream mb-1.5">{item.title}</p>
                <p className="text-sm text-bfl-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-14">
          <h2 className="font-poster text-2xl uppercase mb-8">Für Lehrkräfte und Schulleitung</h2>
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
