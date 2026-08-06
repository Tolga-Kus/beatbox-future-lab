import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import type { ReactNode } from 'react'
import { supabase } from '@/lib/supabase/client'
import { getOrganizationById } from '@/lib/db/organizations'
import type { AuthUser, AuthState, Profile, Organization } from '@/types/domain'

// ============================================================
// Context
// ============================================================

interface AuthContextValue extends AuthState {
  refreshProfile: () => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

// ============================================================
// Provider
// ============================================================

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [organization, setOrganization] = useState<Organization | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const loadProfile = useCallback(async (userId: string) => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (error || !data) {
      setProfile(null)
      setOrganization(null)
      return
    }

    setProfile(data)

    if (data.organization_id) {
      const org = await getOrganizationById(data.organization_id)
      setOrganization(org)
    } else {
      setOrganization(null)
    }
  }, [])

  const refreshProfile = useCallback(async () => {
    if (!user) return
    await loadProfile(user.id)
  }, [user, loadProfile])

  const signOut = useCallback(async () => {
    await supabase.auth.signOut()
    setUser(null)
    setProfile(null)
    setOrganization(null)
  }, [])

  useEffect(() => {
    // Initial session check
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        const u: AuthUser = { id: session.user.id, email: session.user.email }
        setUser(u)
        loadProfile(session.user.id).finally(() => setIsLoading(false))
      } else {
        setIsLoading(false)
      }
    })

    // Auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        const u: AuthUser = { id: session.user.id, email: session.user.email }
        setUser(u)
        await loadProfile(session.user.id)
      } else if (event === 'SIGNED_OUT') {
        setUser(null)
        setProfile(null)
        setOrganization(null)
      } else if (event === 'TOKEN_REFRESHED' && session?.user) {
        const u: AuthUser = { id: session.user.id, email: session.user.email }
        setUser(u)
      }
      setIsLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [loadProfile])

  const isAdmin = profile?.role === 'admin'
  const isFacilitator = profile?.role === 'facilitator'
  const isParticipant = profile?.role === 'participant'

  return (
    <AuthContext.Provider value={{
      user,
      profile,
      organization,
      isLoading,
      isAdmin,
      isFacilitator,
      isParticipant,
      refreshProfile,
      signOut,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

// ============================================================
// Hook
// ============================================================

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
