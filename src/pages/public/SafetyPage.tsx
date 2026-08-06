import { Shield } from 'lucide-react'
import { SafetyNotice } from '@/components/ui/SafetyNotice'

export function SafetyPage() {
  const rules = [
    { cat: 'Profile & Identität', items: [
      'Kein echter Nachname erforderlich — Alias-Namen willkommen',
      'Keine Adresse, Telefonnummer oder Schule auf der Plattform',
      'Keine öffentlichen Profile ohne ausdrückliche Betreuer-Freigabe',
    ]},
    { cat: 'Uploads & Inhalte', items: [
      'Alle Uploads (Video, Bild, Audio) starten mit Status „ausstehend"',
      'Betreuer oder Admin müssen jeden Upload prüfen und freigeben',
      'Keine Veröffentlichung von Fotos/Videos Minderjähriger ohne Einwilligung',
    ]},
    { cat: 'Community & Kommunikation', items: [
      'Keine privaten Direktnachrichten zwischen Teilnehmern',
      'Nur moderierte Gruppenräume und Foren',
      'Kommentare können gemeldet werden',
      'Externes Teilen nur nach Admin-/Betreuer-Freigabe',
    ]},
    { cat: 'Datenschutz', items: [
      'Keine öffentlichen Standortdaten',
      'Infrastruktur auf europäischen Servern',
      'DSGVO-konform',
      'Löschung auf Anfrage möglich',
    ]},
    { cat: 'KI & Social Media', items: [
      'Safety-Notices bei jeder KI-Aufgabe',
      'Keine persönlichen Daten in KI-Prompts',
      'Social-Media-Aufgaben enthalten Sicherheitscheckliste',
      'Betreuer-Freigabe vor Veröffentlichung',
    ]},
  ]

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-bfl-green/10 border border-bfl-green/20 flex items-center justify-center">
            <Shield className="w-6 h-6 text-bfl-green" />
          </div>
          <div>
            <h1 className="font-display font-bold text-3xl text-bfl-white">Sicherheit & Datenschutz</h1>
            <p className="text-bfl-gray-2 text-sm mt-0.5">Jugendschutz ist unser Standard, nicht unser Extra</p>
          </div>
        </div>

        <SafetyNotice title="Unsere Grundphilosophie" className="mb-10">
          Beatbox Future Lab ist keine unkontrollierte Social-Media-Plattform.
          Es ist eine moderierte Kreativ-Community für Jugendliche — mit Betreuern,
          die jeden Schritt begleiten.
        </SafetyNotice>

        <div className="space-y-8">
          {rules.map((section) => (
            <div key={section.cat}>
              <h2 className="font-display font-semibold text-bfl-white text-lg mb-3">{section.cat}</h2>
              <ul className="space-y-2">
                {section.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-bfl-gray-1">
                    <Shield className="w-4 h-4 text-bfl-green flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
