import { supabase } from '../supabase/client'
import type { BflOrganization } from '@/types/database'

export async function getOrganizationById(id: string): Promise<BflOrganization | null> {
  const { data, error } = await supabase
    .from('bfl_organizations')
    .select('*')
    .eq('id', id)
    .maybeSingle()
  if (error) {
    console.error('[BFL Org] Konnte nicht geladen werden:', error.message)
    return null
  }
  return data
}

export async function listOrganizations(): Promise<BflOrganization[]> {
  const { data, error } = await supabase
    .from('bfl_organizations')
    .select('*')
    .order('name')
  if (error) throw error
  return data ?? []
}

export async function createOrganization(
  values: Omit<BflOrganization, 'id' | 'created_at'>
): Promise<BflOrganization> {
  const { data, error } = await supabase
    .from('bfl_organizations')
    .insert(values)
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function updateOrganization(
  id: string,
  updates: Partial<Omit<BflOrganization, 'id' | 'created_at'>>
): Promise<BflOrganization> {
  const { data, error } = await supabase
    .from('bfl_organizations')
    .update(updates)
    .eq('id', id)
    .select('*')
    .single()
  if (error) throw error
  return data
}
