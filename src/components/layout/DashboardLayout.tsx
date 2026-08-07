import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { BookOpen, LayoutDashboard, Menu, Radio, Shield, Upload } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sidebar } from './Sidebar'
import { AiCoach } from '@/components/app/AiCoach'
import { cn } from '@/lib/utils'

const MOBILE_NAV = [
  { label: 'Home', to: '/app/dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
  { label: 'Live', to: '/app/friday-live', icon: <Radio className="w-5 h-5" /> },
  { label: 'Module', to: '/app/module', icon: <BookOpen className="w-5 h-5" /> },
  { label: 'Upload', to: '/app/upload', icon: <Upload className="w-5 h-5" /> },
  { label: 'JZ', to: '/app/jugendzentrum', icon: <Shield className="w-5 h-5" /> },
]

export function DashboardLayout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-bfl-black font-body text-bfl-white flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 lg:z-40">
        <Sidebar />
      </aside>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="fixed inset-y-0 left-0 z-50 w-[86vw] max-w-80 lg:hidden"
            >
              <Sidebar onClose={() => setMobileSidebarOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        {/* Mobile top bar */}
        <header className="lg:hidden sticky top-0 z-30 backdrop-blur-md bg-bfl-navy/95 border-b border-bfl-gray-3 px-4 h-14 flex items-center gap-4">
          <button
            onClick={() => setMobileSidebarOpen(true)}
            className="p-2 -ml-2 rounded-lg text-bfl-gray-1 hover:text-bfl-white hover:bg-bfl-navy-3"
            aria-label="Menü öffnen"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="min-w-0">
            <p className="font-display font-bold text-sm text-bfl-white leading-tight">
              Beatbox Future Lab
            </p>
            <p className="text-[11px] text-bfl-gray-2 leading-tight">
              Jugendzentrum-App
            </p>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-3 py-4 pb-28 sm:px-5 lg:px-8 lg:py-8 lg:pb-8">
          <Outlet />
        </main>

        {/* Mobile bottom navigation */}
        <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-bfl-gray-3 bg-bfl-navy/95 backdrop-blur-md px-3 pt-2 pb-[calc(0.65rem+env(safe-area-inset-bottom))]">
          <div className="grid grid-cols-5 gap-1">
            {MOBILE_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-[11px] transition-all',
                    isActive
                      ? 'bg-bfl-cyan/10 text-bfl-cyan'
                      : 'text-bfl-gray-2 hover:text-bfl-white hover:bg-bfl-navy-3'
                  )
                }
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            ))}
          </div>
        </nav>
      </div>

      <AiCoach />
    </div>
  )
}
