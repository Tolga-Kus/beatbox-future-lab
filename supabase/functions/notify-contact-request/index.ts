// Beatbox Future Lab — Contact/Pilot Request Notifier
// Deploys as a Supabase Edge Function. Called client-side (best-effort,
// never blocks the form) right after a bfl_contact_requests row is
// inserted, so Tolga gets an email the moment someone submits the
// contact or pilot-request form.
//
// Reuses the same secrets as notify-auth-event:
//   RESEND_API_KEY, ADMIN_NOTIFY_EMAIL

interface ContactRequestPayload {
  contactName: string | null
  organizationName: string | null
  email: string
  phone: string | null
  city: string | null
  message: string | null
  requestType: string | null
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

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS })
  }

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405)
  }

  let payload: ContactRequestPayload
  try {
    payload = await req.json()
  } catch {
    return jsonResponse({ error: 'Invalid JSON' }, 400)
  }

  if (!payload.email) {
    return jsonResponse({ error: 'email is required' }, 400)
  }

  const resendApiKey = Deno.env.get('RESEND_API_KEY')
  const adminEmail = Deno.env.get('ADMIN_NOTIFY_EMAIL')

  if (!resendApiKey || !adminEmail) {
    console.warn('[BFL Contact Notify] RESEND_API_KEY oder ADMIN_NOTIFY_EMAIL fehlt.')
    return jsonResponse({ ok: false, reason: 'Missing secrets — request logged but no email sent.' }, 200)
  }

  const rows = [
    ['Name', payload.contactName ?? '–'],
    ['Jugendzentrum', payload.organizationName ?? '–'],
    ['E-Mail', payload.email],
    ['Telefon', payload.phone ?? '–'],
    ['Stadt', payload.city ?? '–'],
    ['Anfrageart', payload.requestType ?? '–'],
  ]

  const emailBody = {
    from: 'Beatbox Future Lab <onboarding@resend.dev>',
    to: [adminEmail],
    subject: `Neue Anfrage: ${payload.organizationName ?? payload.contactName ?? payload.email}`,
    html: `
      <h2>Neue Kontakt-/Pilotanfrage im Beatbox Future Lab</h2>
      <table style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
        ${rows.map(([label, value]) => `
          <tr>
            <td style="padding:6px 12px 6px 0;color:#666">${escapeHtml(label)}</td>
            <td style="padding:6px 0"><strong>${escapeHtml(value)}</strong></td>
          </tr>
        `).join('')}
      </table>
      ${payload.message ? `<p style="margin-top:16px;white-space:pre-wrap">${escapeHtml(payload.message)}</p>` : ''}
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
      console.error('[BFL Contact Notify] Resend-Fehler:', resendError)
      return jsonResponse({ ok: false, error: 'Email send failed', detail: resendError }, 200)
    }

    console.log(`[BFL Contact Notify] Benachrichtigung gesendet für: ${payload.email}`)
    return jsonResponse({ ok: true }, 200)
  } catch (err) {
    console.error('[BFL Contact Notify] Netzwerkfehler:', err)
    return jsonResponse({ ok: false, error: 'Network error' }, 200)
  }
})
