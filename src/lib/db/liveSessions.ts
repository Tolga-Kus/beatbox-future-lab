import { supabase } from '../supabase/client'
import type { DbLiveSession } from '@/types/database'

export async function getUpcomingSessions(limit = 3): Promise<DbLiveSession[]> {
  const today = new Date().toISOString().split('T')[0]
  const { data, error } = await supabase
    .from('live_sessions')
    .select('*')
    .eq('is_published', true)
    .gte('session_date', today)
    .order('session_date')
    .limit(limit)
  if (error) throw error
  return data ?? []
}

export async function getNextSession(): Promise<DbLiveSession | null> {
  const sessions = await getUpcomingSessions(1)
  return sessions[0] ?? null
}

export async function getPastSessions(limit = 10): Promise<DbLiveSession[]> {
  const today = new Date().toISOString().split('T')[0]
  const { data, error } = await supabase
    .from('live_sessions')
    .select('*')
    .eq('is_published', true)
    .lt('session_date', today)
    .not('replay_url', 'is', null)
    .order('session_date', { ascending: false })
    .limit(limit)
  if (error) throw error
  return data ?? []
}

export async function getAllSessions(): Promise<DbLiveSession[]> {
  const { data, error } = await supabase
    .from('live_sessions')
    .select('*')
    .order('session_date', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function createSession(values: Omit<DbLiveSession, 'id' | 'created_at'>) {
  const { data, error } = await supabase
    .from('live_sessions')
    .insert(values)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateSession(id: string, updates: Partial<DbLiveSession>) {
  const { data, error } = await supabase
    .from('live_sessions')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data
}
