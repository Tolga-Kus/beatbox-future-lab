import { supabase } from '../supabase/client'
import type { ContactFormValues } from '@/types/domain'

export async function submitContactRequest(values: ContactFormValues) {
  const { error } = await supabase.from('bfl_contact_requests').insert({
    contact_name: values.name,
    organization_name: values.organization_name,
    email: values.email,
    phone: values.phone ?? null,
    city: values.city ?? null,
    message: values.message,
  })
  if (error) throw error
}

export async function listContactRequests() {
  const { data, error } = await supabase
    .from('bfl_contact_requests')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function updateContactStatus(id: string, status: string) {
  const { error } = await supabase
    .from('bfl_contact_requests')
    .update({ status })
    .eq('id', id)
  if (error) throw error
}
