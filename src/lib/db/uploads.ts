import { supabase } from '../supabase/client'
import type { BflChallengeSubmission } from '@/types/database'

export async function getPendingUploadsForOrg(_orgId: string): Promise<BflChallengeSubmission[]> {
  const { data, error } = await supabase
    .from('bfl_challenge_submissions')
    .select('*')
    .eq('status', 'submitted')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function getApprovedUploads(): Promise<BflChallengeSubmission[]> {
  const { data, error } = await supabase
    .from('bfl_challenge_submissions')
    .select('*')
    .eq('status', 'approved')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function approveUpload(id: string) {
  const { error } = await supabase
    .from('bfl_challenge_submissions')
    .update({ status: 'approved' })
    .eq('id', id)
  if (error) throw error
}

export async function rejectUpload(id: string) {
  const { error } = await supabase
    .from('bfl_challenge_submissions')
    .update({ status: 'rejected' })
    .eq('id', id)
  if (error) throw error
}
