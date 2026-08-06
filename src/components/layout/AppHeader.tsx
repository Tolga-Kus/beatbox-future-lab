import { Menu, Bell, Star } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

interface AppHeaderProps {
  onMenuClick: () => void
  title?: string
}

export function AppHeader({ onMenuClick, title }: AppHeaderProps) {
  const { profile } = useAuth()

  return (
    <header className="h-14 border-b border-bfl-gray-3 bg-bfl-navy/80 backdrop-blur-sm flex items-center px-4 gap-4 sticky top-0 z-30">
      {/* Mobile menu toggle */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 text-bfl-gray-1 hover:text-bfl-white transition-colors"
        aria-label="Menü öffnen"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Page title */}
      {title && (
        <h1 className="font-display font-semibold text-bfl-white hidden md:block">{title}</h1>
      )}

      <div className="flex-1" />

      {/* Points display */}
      {profile && (
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-bfl-cyan/10 border border-bfl-cyan/20">
          <Star className="w-3.5 h-3.5 text-bfl-cyan" />
          <span className="text-sm font-mono font-medium text-bfl-cyan">{profile.points}</span>
          <span className="text-xs text-bfl-gray-2">Pkt</span>
        </div>
      )}

      {/* Notifications (Coming soon) */}
      <button
        className="relative p-2 text-bfl-gray-2 hover:text-bfl-white transition-colors"
        title="Benachrichtigungen (bald verfügbar)"
        disabled
      >
        <Bell className="w-5 h-5" />
      </button>

      {/* Avatar */}
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-bfl-violet to-bfl-magenta flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
        {profile?.display_name?.charAt(0).toUpperCase() ?? '?'}
      </div>
    </header>
  )
}
