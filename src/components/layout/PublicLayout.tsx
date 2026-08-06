import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'

export function PublicLayout() {
  return (
    <div className="min-h-screen bg-bfl-black font-body text-bfl-white">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <footer className="border-t border-bfl-gray-3 py-12 mt-24">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-bfl-gray-2">
          <div>
            <p className="font-display font-bold text-bfl-white mb-2">Beatbox Future Lab</p>
            <p>Die kreative Online-Plattform für Beatbox, KI, Social Media & Future Skills in Jugendzentren.</p>
          </div>
          <div>
            <p className="font-semibold text-bfl-white mb-2">Plattform</p>
            <ul className="space-y-1">
              <li><a href="/friday-live" className="hover:text-bfl-cyan transition-colors">Friday Live Lab</a></li>
              <li><a href="/preise" className="hover:text-bfl-cyan transition-colors">Preise</a></li>
              <li><a href="/pilot" className="hover:text-bfl-cyan transition-colors">Kostenloser Pilot</a></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-bfl-white mb-2">Informationen</p>
            <ul className="space-y-1">
              <li><a href="/sicherheit" className="hover:text-bfl-cyan transition-colors">Sicherheit & Datenschutz</a></li>
              <li><a href="/fuer-eltern" className="hover:text-bfl-cyan transition-colors">Für Eltern</a></li>
              <li><a href="/kontakt" className="hover:text-bfl-cyan transition-colors">Kontakt</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6 mt-8 pt-8 border-t border-bfl-gray-3 text-xs text-bfl-gray-2">
          <p>© {new Date().getFullYear()} Beatbox Future Lab. Alle Rechte vorbehalten. | Jugendschutz & Datenschutz haben bei uns höchste Priorität.</p>
        </div>
      </footer>
    </div>
  )
}
