import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Radio } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

const NAV_LINKS = [
  { label: 'Friday Live', href: '/friday-live' },
  { label: 'Für Jugendzentren', href: '/fuer-jugendzentren' },
  { label: 'Für Schulen', href: '/fuer-schulen' },
  { label: 'Preise', href: '/preise' },
  { label: 'Sicherheit', href: '/sicherheit' },
  { label: 'Für Eltern', href: '/fuer-eltern' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { user } = useAuth()
  const location = useLocation()

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="backdrop-blur-md bg-bfl-ink/80 border-b border-bfl-gray-3">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-bfl-orange to-bfl-teal flex items-center justify-center shadow-bfl-orange">
              <Radio className="w-4 h-4 text-white" />
            </div>
            <span className="font-poster text-lg uppercase group-hover:text-bfl-orange transition-colors">
              BFL
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((l) => (
              <Link key={l.href} to={l.href}
                className={`text-sm font-body transition-colors hover:text-bfl-orange ${location.pathname === l.href ? 'text-bfl-orange' : 'text-bfl-gray-1'}`}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <Link to="/app/dashboard" className="px-4 py-2 rounded-lg bg-bfl-orange/10 border border-bfl-orange/30 text-bfl-orange text-sm font-medium hover:bg-bfl-orange/20 transition-all">
                Zum Dashboard →
              </Link>
            ) : (
              <>
                <Link to="/login" className="text-sm text-bfl-gray-1 hover:text-bfl-white transition-colors">Login</Link>
                <Link to="/pilot" className="px-4 py-2 rounded-lg bg-gradient-to-r from-bfl-orange to-bfl-teal text-white text-sm font-semibold hover:opacity-90 transition-all shadow-bfl-orange">
                  Pilot anfragen
                </Link>
              </>
            )}
          </div>

          <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-bfl-gray-1 hover:text-bfl-white" aria-label="Menü">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="md:hidden backdrop-blur-md bg-bfl-ink-2/95 border-b border-bfl-gray-3 px-6 py-4 flex flex-col gap-4">
            {NAV_LINKS.map((l) => (
              <Link key={l.href} to={l.href} onClick={() => setOpen(false)}
                className="text-bfl-gray-1 hover:text-bfl-orange py-2 border-b border-bfl-gray-3 transition-colors">
                {l.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-2">
              <Link to="/login" onClick={() => setOpen(false)} className="text-center py-2 text-bfl-gray-1 border border-bfl-gray-3 rounded-lg hover:text-bfl-white transition-colors">Login</Link>
              <Link to="/pilot" onClick={() => setOpen(false)} className="text-center py-2 rounded-lg bg-gradient-to-r from-bfl-orange to-bfl-teal text-white font-semibold">Pilot anfragen</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
