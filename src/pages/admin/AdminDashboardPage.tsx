import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Settings, Users, BookOpen, Mail, Trophy, Star } from 'lucide-react'
import { supabase } from '@/lib/supabase/client'
import { Card } from '@/components/ui/Card'
import { LoadingState } from '@/components/ui/LoadingState'

export function AdminDashboardPage() {
  const [stats, setStats] = useState({
    orgs: 0, members: 0, courses: 0, challenges: 0, signups7d: 0, contacts: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const since7d = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()

    Promise.all([
      supabase.from('bfl_organizations').select('id', { count: 'exact', head: true }),
      supabase.from('bfl_members').select('id', { count: 'exact', head: true }),
      supabase.from('bfl_courses').select('id', { count: 'exact', head: true }).eq('is_published', true),
      supabase.from('bfl_challenges').select('id', { count: 'exact', head: true }).eq('is_published', true),
      supabase.from('bfl_auth_events').select('id', { count: 'exact', head: true }).eq('event_type', 'signup').gte('created_at', since7d),
      supabase.from('bfl_contact_requests').select('id', { count: 'exact', head: true }).eq('status', 'new'),
    ]).then(([orgs, members, courses, challenges, signups, contacts]) => {
      setStats({
        orgs: orgs.count ?? 0,
        members: members.count ?? 0,
        courses: courses.count ?? 0,
        challenges: challenges.count ?? 0,
        signups7d: signups.count ?? 0,
        contacts: contacts.count ?? 0,
      })
      setLoading(false)
    })
  }, [])

  if (loading) return <LoadingState />

  const sections = [
    { icon: <Users className="w-5 h-5" />, value: stats.orgs, label: 'Jugendzentren', to: '/app/admin/organisationen', color: 'bfl-cyan' },
    { icon: <Star className="w-5 h-5" />, value: stats.members, label: 'Mitglieder', to: '/app/admin/organisationen', color: 'bfl-violet-2' },
    { icon: <BookOpen className="w-5 h-5" />, value: stats.courses, label: 'Lernpfade', to: '/app/admin/module', color: 'bfl-magenta' },
    { icon: <Trophy className="w-5 h-5" />, value: stats.challenges, label: 'Challenges', to: '/app/admin/challenges', color: 'bfl-orange' },
    { icon: <Users className="w-5 h-5" />, value: stats.signups7d, label: 'Neue Signups (7 Tage)', to: '/app/admin', color: 'bfl-green' },
    { icon: <Mail className="w-5 h-5" />, value: stats.contacts, label: 'Neue Anfragen', to: '/app/admin/kontakte', color: 'bfl-cyan' },
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Settings className="w-6 h-6 text-bfl-cyan" />
        <h1 className="font-display font-bold text-2xl text-bfl-white">Admin-Bereich</h1>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {sections.map((s) => (
          <Link key={s.label} to={s.to}>
            <Card hover className="p-4">
              <div className={`text-${s.color} mb-2`}>{s.icon}</div>
              <p className={`font-display font-bold text-2xl text-${s.color}`}>{s.value}</p>
              <p className="text-xs text-bfl-gray-2 mt-0.5">{s.label}</p>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {[
          { to: '/app/admin/organisationen', label: '🏠 Jugendzentren verwalten' },
          { to: '/app/admin/module', label: '📚 Module verwalten' },
          { to: '/app/admin/live-sessions', label: '🎙️ Live-Sessions verwalten' },
          { to: '/app/admin/challenges', label: '🏆 Challenges verwalten' },
          { to: '/app/admin/uploads', label: '📤 Uploads moderieren' },
          { to: '/app/admin/kontakte', label: '📧 Kontaktanfragen' },
        ].map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="p-3 rounded-xl bg-bfl-navy-2 border border-bfl-gray-3 text-sm text-bfl-white hover:border-bfl-cyan/30 hover:text-bfl-cyan transition-all"
          >
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  )
}
