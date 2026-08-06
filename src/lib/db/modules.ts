import { supabase } from '../supabase/client'
import type { DbWeeklyModule, DbModuleStep, DbUserStepProgress, DbUserNote } from '@/types/database'

export async function getPublishedModules(): Promise<DbWeeklyModule[]> {
  const today = new Date().toISOString().split('T')[0]
  const { data, error } = await supabase
    .from('weekly_modules')
    .select('*')
    .eq('is_published', true)
    .or(`release_date.is.null,release_date.lte.${today}`)
    .order('week_number')
  if (error) throw error
  return data ?? []
}

export async function getAllModules(): Promise<DbWeeklyModule[]> {
  const { data, error } = await supabase
    .from('weekly_modules')
    .select('*')
    .order('week_number')
  if (error) throw error
  return data ?? []
}

export async function getModuleById(id: string): Promise<DbWeeklyModule | null> {
  const { data, error } = await supabase
    .from('weekly_modules')
    .select('*')
    .eq('id', id)
    .single()
  if (error) return null
  return data
}

export async function getModuleSteps(moduleId: string): Promise<DbModuleStep[]> {
  const { data, error } = await supabase
    .from('module_steps')
    .select('*')
    .eq('module_id', moduleId)
    .order('order_index')
  if (error) throw error
  return data ?? []
}

export async function getUserProgressForModule(
  profileId: string,
  moduleId: string
): Promise<DbUserStepProgress[]> {
  const { data, error } = await supabase
    .from('user_step_progress')
    .select('*')
    .eq('profile_id', profileId)
    .eq('module_id', moduleId)
  if (error) throw error
  return data ?? []
}

export async function toggleStepComplete(
  profileId: string,
  moduleId: string,
  stepId: string,
  completed: boolean,
  notes?: string
) {
  const existing = await supabase
    .from('user_step_progress')
    .select('id')
    .eq('profile_id', profileId)
    .eq('step_id', stepId)
    .single()

  if (existing.data) {
    const { error } = await supabase
      .from('user_step_progress')
      .update({ completed, completed_at: completed ? new Date().toISOString() : null, notes })
      .eq('id', existing.data.id)
    if (error) throw error
  } else {
    const { error } = await supabase
      .from('user_step_progress')
      .insert({ profile_id: profileId, module_id: moduleId, step_id: stepId, completed, notes })
    if (error) throw error
  }
}

export async function getUserNotes(profileId: string, moduleId: string): Promise<DbUserNote[]> {
  const { data, error } = await supabase
    .from('user_notes')
    .select('*')
    .eq('profile_id', profileId)
    .eq('module_id', moduleId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function saveUserNote(profileId: string, moduleId: string, noteText: string) {
  const { data, error } = await supabase
    .from('user_notes')
    .insert({ profile_id: profileId, module_id: moduleId, note_text: noteText })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deleteUserNote(noteId: string) {
  const { error } = await supabase.from('user_notes').delete().eq('id', noteId)
  if (error) throw error
}

export async function createModule(values: Omit<DbWeeklyModule, 'id' | 'created_at'>) {
  const { data, error } = await supabase
    .from('weekly_modules')
    .insert(values)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateModule(id: string, updates: Partial<DbWeeklyModule>) {
  const { data, error } = await supabase
    .from('weekly_modules')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data
}
