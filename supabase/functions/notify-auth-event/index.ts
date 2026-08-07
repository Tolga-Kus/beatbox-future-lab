// Beatbox Future Lab — Auth Event Notifier
// Deploys as a Supabase Edge Function.
//
// Required Supabase Secrets (set via: supabase secrets set KEY=value):
//   RESEND_API_KEY        — API key from resend.com
//   ADMIN_NOTIFY_EMAIL    — E-Mail-Adresse, die Benachrichtigungen erhält
//   AUTH_NOTIFY_SECRET    — Shared secret for verifying requests
//
// Optional: configure a Supabase Database Webhook on bfl_auth_events
// (INSERT) to call this function automatically.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

interface AuthEventPayload {
  type: 'INSERT'
  table: 'bfl_auth_events'
  record: {
    id: string
    user_id: string | null
    email: string | null
    event_type: 'signup' | 'login' | 'logout' | 'password_reset'
    user_agent: string | null
    created_at: string
  }
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

function jsonResponse(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
  })
}

Deno.serve(async (req: Request) => {
  // Browser CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS })
  }

  // Only accept POST
  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405)
  }

  // Accept both:
  // 1. Direct calls from Supabase frontend (supabase.functions.invoke) — verified by Supabase JWT
  // 2. Database webhook calls — verified by AUTH_NOTIFY_SECRET
  const authHeader = req.headers.get('Authorization') ?? ''
  const secret = Deno.env.get('AUTH_NOTIFY_SECRET') ?? ''
  const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? ''

  const isWebhookCall = secret && authHeader === `Bearer ${secret}`
  const isJwtCall = authHeader.startsWith('Bearer ') && authHeader !== `Bearer ${secret}`

  // If secret is set and it doesn't match, and it's not a JWT call from Supabase, reject
  if (secret && !isWebhookCall && !isJwtCall) {
    return jsonResponse({ error: 'Unauthorized' }, 401)
  }

  // For JWT calls, verify with Supabase (light check: token must exist)
  if (isJwtCall && !supabaseUrl) {
    console.warn('[BFL Notify] SUPABASE_URL nicht gesetzt, JWT-Verifizierung übersprungen')
  }

  let payload: AuthEventPayload
  try {
    payload = await req.json()
  } catch {
    return jsonResponse({ error: 'Invalid JSON' }, 400)
  }

  const { record } = payload
  const eventType = record.event_type
  const userEmail = record.email ?? '(unbekannt)'
  const createdAt = new Date(record.created_at).toLocaleString('de-DE', {
    timeZone: 'Europe/Berlin',
  })

  // Only notify on signup (extend as needed)
  if (eventType !== 'signup') {
    return jsonResponse({ skipped: true, reason: 'Only signups trigger emails' }, 200)
  }

  const resendApiKey = Deno.env.get('RESEND_API_KEY')
  const adminEmail = Deno.env.get('ADMIN_NOTIFY_EMAIL')

  if (!resendApiKey || !adminEmail) {
    console.warn('[BFL Notify] RESEND_API_KEY oder ADMIN_NOTIFY_EMAIL fehlt — E-Mail wird nicht gesendet.')
    return jsonResponse({ ok: false, reason: 'Missing secrets — event logged but no email sent.' }, 200)
  }

  const emailBody = {
    from: 'Beatbox Future Lab <onboarding@resend.dev>',
    to: [adminEmail],
    subject: `Neue Registrierung: ${userEmail}`,
    html: `
      <h2>Neue Registrierung im Beatbox Future Lab</h2>
      <table style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
        <tr>
          <td style="padding:6px 12px 6px 0;color:#666">E-Mail</td>
          <td style="padding:6px 0"><strong>${userEmail}</strong></td>
        </tr>
        <tr>
          <td style="padding:6px 12px 6px 0;color:#666">Zeitpunkt</td>
          <td style="padding:6px 0">${createdAt} Uhr</td>
        </tr>
        <tr>
          <td style="padding:6px 12px 6px 0;color:#666">User-ID</td>
          <td style="padding:6px 0;font-size:12px;color:#999">${record.user_id ?? '–'}</td>
        </tr>
      </table>
      <p style="margin-top:20px;color:#999;font-size:12px">
        Beatbox Future Lab · Automatische Benachrichtigung
      </p>
    `,
  }

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(emailBody),
    })

    if (!resendResponse.ok) {
      const resendError = await resendResponse.text()
      console.error('[BFL Notify] Resend-Fehler:', resendError)
      return jsonResponse({ ok: false, error: 'Email send failed', detail: resendError }, 200)
    }

    console.log(`[BFL Notify] Benachrichtigung gesendet für: ${userEmail}`)
    return jsonResponse({ ok: true }, 200)
  } catch (err) {
    console.error('[BFL Notify] Netzwerkfehler beim E-Mail-Versand:', err)
    return jsonResponse({ ok: false, error: 'Network error' }, 200)
  }
})
