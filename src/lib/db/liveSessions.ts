import { supabase } from '../supabase/client'
import type { BflLiveSession, BflLiveRegistration } from '@/types/database'

export async function getUpcomingSessions(limit = 3): Promise<BflLiveSession[]> {
  const today = new Date().toISOString().split('T')[0]
  const { data, error } = await supabase
    .from('bfl_live_sessions')
    .select('*')
    .eq('is_published', true)
    .gte('session_date', today)
    .order('session_date')
    .limit(limit)
  if (error) throw error
  return data ?? []
}

export async function getNextSession(): Promise<BflLiveSession | null> {
  const sessions = await getUpcomingSessions(1)
  return sessions[0] ?? null
}

export async function getPastSessions(limit = 10): Promise<BflLiveSession[]> {
  const today = new Date().toISOString().split('T')[0]
  const { data, error } = await supabase
    .from('bfl_live_sessions')
    .select('*')
    .eq('is_published', true)
    .lt('session_date', today)
    .not('replay_url', 'is', null)
    .order('session_date', { ascending: false })
    .limit(limit)
  if (error) throw error
  return data ?? []
}

export async function getAllSessions(): Promise<BflLiveSession[]> {
  const { data, error } = await supabase
    .from('bfl_live_sessions')
    .select('*')
    .order('session_date', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function createSession(values: Omit<BflLiveSession, 'id' | 'created_at'>) {
  const { data, error } = await supabase
    .from('bfl_live_sessions')
    .insert(values)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateSession(id: string, updates: Partial<BflLiveSession>) {
  const { data, error } = await supabase
    .from('bfl_live_sessions')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function getMyRegistrations(userId: string): Promise<BflLiveRegistration[]> {
  const { data, error } = await supabase
    .from('bfl_live_registrations')
    .select('*')
    .eq('user_id', userId)
  if (error) throw error
  return data ?? []
}

export async function registerForSession(sessionId: string, userId: string): Promise<void> {
  const { error } = await supabase
    .from('bfl_live_registrations')
    .insert({ session_id: sessionId, user_id: userId })
  if (error) throw error
}

export async function unregisterFromSession(sessionId: string, userId: string): Promise<void> {
  const { error } = await supabase
    .from('bfl_live_registrations')
    .delete()
    .eq('session_id', sessionId)
    .eq('user_id', userId)
  if (error) throw error
}
