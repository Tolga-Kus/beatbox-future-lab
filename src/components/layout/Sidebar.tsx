import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Radio, BookOpen, Zap, Trophy, Upload,
  Star, Award, MessageSquare, Users, Shield, Settings,
  LogOut, ChevronRight, Rocket, Palette, Bot, Smartphone
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { cn } from '@/lib/utils'

interface NavItem {
  label: string
  to: string
  icon: React.ReactNode
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard',         to: '/app/dashboard',    icon: <LayoutDashboard className="w-4 h-4" /> },
  { label: 'Friday Live Lab',   to: '/app/friday-live',  icon: <Radio className="w-4 h-4" /> },
  { label: 'Module',            to: '/app/module',       icon: <BookOpen className="w-4 h-4" /> },
  { label: 'Kreativpfade',      to: '/app/kreativpfade', icon: <Rocket className="w-4 h-4" /> },
  { label: 'Challenges',        to: '/app/challenges',   icon: <Zap className="w-4 h-4" /> },
  { label: 'KI-Lab',            to: '/app/ki-lab',       icon: <Bot className="w-4 h-4" /> },
  { label: 'Social-Lab',        to: '/app/social-lab',   icon: <Smartphone className="w-4 h-4" /> },
  { label: 'Galerie',           to: '/app/galerie',      icon: <Palette className="w-4 h-4" /> },
  { label: 'Hochladen',         to: '/app/upload',       icon: <Upload className="w-4 h-4" /> },
  { label: 'Ranking',           to: '/app/ranking',      icon: <Trophy className="w-4 h-4" /> },
  { label: 'Badges',            to: '/app/badges',       icon: <Star className="w-4 h-4" /> },
  { label: 'Zertifikate',       to: '/app/zertifikate',  icon: <Award className="w-4 h-4" /> },
  { label: 'Gruppenraum',       to: '/app/gruppenraum',  icon: <MessageSquare className="w-4 h-4" /> },
  { label: 'Forum',             to: '/app/forum',        icon: <Users className="w-4 h-4" /> },
  { label: 'Jugendzentrum',     to: '/app/jugendzentrum',icon: <Shield className="w-4 h-4" /> },
]

interface SidebarProps {
  onClose?: () => void
}

export function Sidebar({ onClose }: SidebarProps) {
  const { profile, organization, signOut, isAdmin, isFacilitator } = useAuth()
  const navigate = useNavigate()
  const [isSigningOut, setIsSigningOut] = useState(false)

  const handleSignOut = async () => {
    if (isSigningOut) return

    try {
      setIsSigningOut(true)
      await signOut()
      onClose?.()
      navigate('/login', { replace: true })
    } catch (err) {
      console.error('Logout konnte nicht abgeschlossen werden:', err)
    } finally {
      setIsSigningOut(false)
    }
  }

  return (
    <div className="flex flex-col h-full bg-bfl-navy border-r border-bfl-gray-3">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-bfl-gray-3">
        <NavLink to="/app/dashboard" onClick={onClose} className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-bfl-cyan to-bfl-violet flex items-center justify-center">
            <Radio className="w-4 h-4 text-white" />
          </div>
          <div className="min-w-0">
            <p className="font-display font-bold text-sm text-bfl-white leading-tight">Beatbox Future Lab</p>
            {organization && (
              <p className="text-xs text-bfl-gray-2 truncate">{organization.name}</p>
            )}
          </div>
        </NavLink>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
        {NAV_ITEMS.map((item) => (
          <SidebarLink key={item.to} item={item} onClose={onClose} />
        ))}

        {(isFacilitator || isAdmin) && (
          <>
            <div className="pt-4 pb-1 px-2">
              <p className="text-xs font-semibold text-bfl-gray-2 uppercase tracking-wider">Verwaltung</p>
            </div>
            <SidebarLink item={{ label: 'Betreuerbereich', to: '/app/betreuer', icon: <Settings className="w-4 h-4" /> }} onClose={onClose} />
          </>
        )}

        {isAdmin && (
          <SidebarLink item={{ label: 'Admin', to: '/app/admin', icon: <Shield className="w-4 h-4" /> }} onClose={onClose} />
        )}
      </nav>

      {/* User footer */}
      <div className="border-t border-bfl-gray-3 p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-bfl-violet to-bfl-magenta flex items-center justify-center text-xs font-bold text-white shrink-0">
            {profile?.display_name?.charAt(0).toUpperCase() ?? '?'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-bfl-white truncate">{profile?.display_name}</p>
            <p className="text-xs text-bfl-gray-2 capitalize">{profile?.role}</p>
          </div>
          <span className="text-sm font-mono text-bfl-cyan shrink-0">{profile?.points ?? 0}P</span>
        </div>
        <button
          onClick={handleSignOut}
          disabled={isSigningOut}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-bfl-gray-2 hover:text-bfl-white hover:bg-bfl-navy-3 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <LogOut className="w-4 h-4" />
          {isSigningOut ? 'Wird ausgeloggt…' : 'Ausloggen'}
        </button>
      </div>
    </div>
  )
}

function SidebarLink({ item, onClose }: { item: NavItem; onClose?: () => void }) {
  return (
    <NavLink
      to={item.to}
      onClick={onClose}
      end
      className={({ isActive }) =>
        cn(
          'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all group',
          isActive
            ? 'bg-bfl-cyan/10 text-bfl-cyan border border-bfl-cyan/20'
            : 'text-bfl-gray-1 hover:bg-bfl-navy-3 hover:text-bfl-white'
        )
      }
    >
      {({ isActive }) => (
        <>
          <span className={isActive ? 'text-bfl-cyan' : 'text-bfl-gray-2 group-hover:text-bfl-white'}>
            {item.icon}
          </span>
          <span className="flex-1">{item.label}</span>
          {isActive && <ChevronRight className="w-3 h-3 text-bfl-cyan" />}
        </>
      )}
    </NavLink>
  )
}
