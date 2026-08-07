import { supabase } from '../supabase/client'
import type { ContactFormValues } from '@/types/domain'
import type { BflContactRequest, BflContactStatus } from '@/types/database'

export async function submitContactRequest(values: ContactFormValues): Promise<void> {
  const { error } = await supabase.from('bfl_contact_requests').insert({
    contact_name: values.name,
    organization_name: values.organization_name,
    email: values.email,
    phone: values.phone ?? null,
    city: values.city ?? null,
    message: values.message,
  })
  if (error) throw error

  // Best-effort admin notification — never blocks or fails the form.
  try {
    const { error: fnError } = await supabase.functions.invoke('notify-contact-request', {
      body: {
        contactName: values.name,
        organizationName: values.organization_name,
        email: values.email,
        phone: values.phone ?? null,
        city: values.city ?? null,
        message: values.message,
        requestType: values.request_type,
      },
    })
    if (fnError) console.error('[BFL Contact Notify]', fnError.message)
  } catch (err) {
    console.error('[BFL Contact Notify] Netzwerkfehler:', err)
  }
}

export async function listContactRequests(): Promise<BflContactRequest[]> {
  const { data, error } = await supabase
    .from('bfl_contact_requests')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function updateContactStatus(id: string, status: BflContactStatus): Promise<void> {
  const { error } = await supabase
    .from('bfl_contact_requests')
    .update({ status })
    .eq('id', id)
  if (error) throw error
}
