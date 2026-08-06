// ============================================================
// Beatbox Future Lab — Supabase auth helpers
// ============================================================

import { supabase } from './client'

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return data
}

export async function signUp(email: string, password: string, displayName: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { display_name: displayName, role: 'participant' },
    },
  })
  if (error) throw error
  return data
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export async function getSession() {
  const { data: { session }, error } = await supabase.auth.getSession()
  if (error) throw error
  return session
}

export async function resetPassword(email: string) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  })
  if (error) throw error
}

// ============================================================
// Auth event logging (best-effort — never throws)
// ============================================================

interface AuthEventPayload {
  userId: string
  email: string
  eventType: 'signup' | 'login' | 'logout' | 'password_reset'
  userAgent?: string
}

export async function logAuthEvent(payload: AuthEventPayload): Promise<void> {
  // DB insert is best-effort — never block the Edge Function call on it
  supabase.from('bfl_auth_events').insert({
    user_id: payload.userId,
    email: payload.email,
    event_type: payload.eventType,
    user_agent: payload.userAgent ?? navigator.userAgent,
  }).then(({ error }) => {
    if (error) console.error('[BFL Auth Event] DB insert:', error.message)
  })

  // Always call Edge Function regardless of DB insert result
  try {
    const { error: fnError } = await supabase.functions.invoke('notify-auth-event', {
      body: {
        type: 'INSERT',
        table: 'bfl_auth_events',
        record: {
          id: 'direct-call',
          user_id: payload.userId,
          email: payload.email,
          event_type: payload.eventType,
          user_agent: payload.userAgent ?? navigator.userAgent,
          created_at: new Date().toISOString(),
        },
      },
    })
    if (fnError) console.error('[BFL Notify] Edge Function:', fnError.message)
  } catch (err) {
    console.error('[BFL Notify] Netzwerkfehler:', err)
  }
}
