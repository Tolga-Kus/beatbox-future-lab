import { Link } from 'react-router-dom'
import { Shield, ArrowRight, Heart } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SafetyNotice } from '@/components/ui/SafetyNotice'

const whyGood = [
  { title: 'Kostenloser Zugang zu Musik', desc: 'Kein Instrument, kein teurer Unterricht — nur die eigene Stimme. Jedes Kind kann sofort mitmachen.' },
  { title: 'Gesunder Ausgleich zum Bildschirm', desc: 'Beatbox ist körperlich und live — ein kreativer Gegenpol zu reinem Scrollen und Konsumieren.' },
  { title: 'Selbstbewusstsein statt Bühnenangst', desc: 'In kleinen Schritten lernt Ihr Kind, vor anderen etwas Eigenes zu zeigen — ohne Leistungsdruck.' },
  { title: 'Auch für zurückhaltende Kinder', desc: 'Kein Vorsprechen, keine Worte nötig. Gerade stille Kinder blühen hier oft überraschend auf.' },
]

export function ParentsPage() {
  return (
    <div className="pt-16 min-h-screen bg-bfl-ink text-bfl-cream">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <span className="text-sm text-bfl-teal font-bold uppercase tracking-[0.3em]">Für Eltern</span>
        <h1 className="font-poster text-4xl uppercase mt-4 mb-4">
          Ihr Kind ist sicher — wir erklären warum
        </h1>
        <p className="text-bfl-muted text-lg mb-10 leading-relaxed max-w-2xl">
          Beatbox Future Lab ist keine unkontrollierte Social-Media-Plattform.
          Es ist ein moderiertes Kreativ-Studio, das von erfahrenen Betreuern begleitet wird.
        </p>

        <SafetyNotice title="Eltern-Versprechen" className="mb-14">
          Kein echtes Profil ohne Freigabe. Kein Foto online ohne Einwilligung.
          Kein Kontakt mit Fremden. Alle Inhalte werden geprüft.
        </SafetyNotice>

        {/* Warum Beatbox gut fürs Kind ist */}
        <div className="mb-14">
          <div className="mb-6 flex items-center gap-3">
            <Heart className="h-5 w-5 text-bfl-orange" />
            <h2 className="font-poster text-2xl uppercase">Warum Beatbox gut für Ihr Kind ist</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {whyGood.map((item) => (
              <div key={item.title} className="rounded-lg border border-bfl-orange/15 bg-bfl-orange/5 p-5">
                <p className="font-bold text-bfl-cream mb-1.5">{item.title}</p>
                <p className="text-sm text-bfl-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4 mb-12">
          {[
            { title: 'Kein echter Nachname erforderlich', desc: 'Ihr Kind wählt einen Künstlernamen. Echter Name bleibt privat.' },
            { title: 'Keine privaten Nachrichten', desc: 'Es gibt keine Direktnachrichten zwischen Teilnehmern. Nur moderierte Gruppenräume.' },
            { title: 'Betreuer prüft alles', desc: 'Jedes hochgeladene Video oder Bild wird von einem Betreuer freigegeben, bevor es sichtbar ist.' },
            { title: 'Keine Standortdaten', desc: 'Schule, Adresse oder Wohnort werden nirgends angezeigt oder gespeichert.' },
            { title: 'Kommentare moderiert', desc: 'Kommentare können gemeldet und entfernt werden. Betreuer überwachen die Community.' },
            { title: 'Safety-Hinweise überall', desc: 'Bei jeder KI- und Social-Media-Aufgabe gibt es klare Sicherheitshinweise für Jugendliche.' },
            { title: 'DSGVO-konforme Infrastruktur', desc: 'Die Plattform läuft auf europäischen Servern. Datenschutz nach deutschem Standard.' },
          ].map((item) => (
            <div key={item.title} className="flex gap-3 p-4 rounded-lg bg-bfl-ink-2 border border-white/10">
              <Shield className="w-5 h-5 text-bfl-teal flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-bfl-cream text-sm mb-0.5">{item.title}</p>
                <p className="text-sm text-bfl-muted">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link to="/sicherheit">
            <Button variant="outline" className="border-bfl-teal/30 bg-bfl-teal/5 text-bfl-teal hover:bg-bfl-teal/10">
              Sicherheitsseite lesen
            </Button>
          </Link>
          <Link to="/kontakt">
            <Button variant="secondary" className="border-white/10 hover:border-bfl-orange/40">
              Frage stellen <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
