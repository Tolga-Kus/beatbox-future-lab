import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import type { ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase/client'
import type { AuthUser, AuthState, Profile, Organization } from '@/types/domain'

// ============================================================
// Context
// ============================================================

interface AuthContextValue extends AuthState {
  hasAccess: boolean
  refreshProfile: () => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

function clearBrowserAuthStorage() {
  if (typeof window === 'undefined') return

  const clearStorage = (storage: Storage) => {
    for (let i = storage.length - 1; i >= 0; i -= 1) {
      const key = storage.key(i)
      if (!key) continue
      if (key.startsWith('sb-') || key === 'activeWorkspaceId' || key === 'workspace_id') {
        storage.removeItem(key)
      }
    }
  }

  clearStorage(window.localStorage)
  clearStorage(window.sessionStorage)
}

// ============================================================
// Provider
// ============================================================

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [organization, setOrganization] = useState<Organization | null>(null)
  const [hasAccess, setHasAccess] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const clearAuthState = useCallback(() => {
    setUser(null)
    setProfile(null)
    setOrganization(null)
    setHasAccess(false)
  }, [])

  const loadProfile = useCallback(async (userId: string, email?: string | null) => {
    // Query bfl_members (the active schema — populated by the auth trigger)
    const { data, error } = await supabase
      .from('bfl_members')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle()

    if (error) {
      console.error('[BFL Auth] Profil konnte nicht geladen werden:', error.message)
      setProfile(null)
      setOrganization(null)
      return
    }

    let activeMember = data as Profile | null

    // If the auth trigger didn't fire (race condition or missed signup),
    // create a fallback member row so the app never shows an empty dashboard.
    if (!activeMember) {
      const fallbackName =
        email?.split('@')[0]?.replace(/[._-]/g, ' ')?.trim() ?? 'Teilnehmer'

      const { data: created, error: createError } = await supabase
        .from('bfl_members')
        .insert({
          user_id: userId,
          display_name: fallbackName,
          role: 'participant',
          points: 0,
        })
        .select('*')
        .single()

      if (createError || !created) {
        console.error(
          '[BFL Auth] Profil fehlt und konnte nicht automatisch erstellt werden:',
          createError?.message
        )
        setProfile(null)
        setOrganization(null)
        return
      }

      activeMember = created as Profile
    }

    setProfile(activeMember)

    // Load the Jugendzentrum if the member belongs to one
    if (activeMember.organization_id) {
      const { data: org, error: orgError } = await supabase
        .from('bfl_organizations')
        .select('*')
        .eq('id', activeMember.organization_id)
        .maybeSingle()

      if (orgError) {
        console.error('[BFL Auth] Organisation konnte nicht geladen werden:', orgError.message)
      }

      setOrganization((org ?? null) as Organization | null)
    } else {
      setOrganization(null)
    }

    const { data: accessData, error: accessError } = await supabase.rpc(
      'bfl_has_active_access',
      { p_user_id: userId }
    )

    if (accessError) {
      console.error('[BFL Auth] Zugriffsstatus konnte nicht geprüft werden:', accessError.message)
      setHasAccess(false)
    } else {
      setHasAccess(Boolean(accessData))
    }
  }, [])

  const applySession = useCallback(async (session: Session | null) => {
    if (!session?.user) {
      clearAuthState()
      return
    }

    setUser({ id: session.user.id, email: session.user.email })
    await loadProfile(session.user.id, session.user.email)
  }, [clearAuthState, loadProfile])

  const refreshProfile = useCallback(async () => {
    if (!user) return
    await loadProfile(user.id, user.email)
  }, [user, loadProfile])

  const signOut = useCallback(async () => {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) console.error('[BFL Auth] Logout fehlgeschlagen:', error.message)
    } catch (err) {
      console.error('[BFL Auth] Unerwarteter Logout-Fehler:', err)
    } finally {
      clearBrowserAuthStorage()
      clearAuthState()
    }
  }, [clearAuthState])

  useEffect(() => {
    let mounted = true

    supabase.auth.getSession().then(async ({ data: { session }, error }) => {
      if (!mounted) return

      if (error) {
        console.error('[BFL Auth] Session konnte nicht geladen werden:', error.message)
        clearAuthState()
        setIsLoading(false)
        return
      }

      await applySession(session)
      if (mounted) setIsLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return

      if (event === 'SIGNED_OUT') {
        clearBrowserAuthStorage()
        clearAuthState()
        setIsLoading(false)
        return
      }

      void applySession(session).finally(() => {
        if (mounted) setIsLoading(false)
      })
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [applySession, clearAuthState])

  const isAdmin = profile?.role === 'admin'
  const isFacilitator = profile?.role === 'facilitator'
  const isParticipant = profile?.role === 'participant'

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        organization,
        isLoading,
        isAdmin,
        isFacilitator,
        isParticipant,
        hasAccess: hasAccess || isAdmin,
        refreshProfile,
        signOut,
      }}
    >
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
