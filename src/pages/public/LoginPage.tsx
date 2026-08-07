import { FormEvent, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { supabase } from '../../lib/supabase/client'
import { logAuthEvent } from '../../lib/supabase/auth'

type AuthMode = 'login' | 'register' | 'reset'
type AccountType = 'participant' | 'facilitator'

function translateSupabaseError(msg: string): string {
  if (msg.includes('Invalid login credentials'))
    return 'E-Mail oder Passwort ist nicht korrekt.'
  if (msg.includes('Email not confirmed'))
    return 'Bitte bestätige zuerst deine E-Mail-Adresse.'
  if (msg.includes('User already registered'))
    return 'Diese E-Mail ist bereits registriert. Bitte einloggen.'
  if (msg.includes('Password should be at least'))
    return 'Das Passwort muss mindestens 6 Zeichen lang sein.'
  if (msg.includes('Unable to validate email address'))
    return 'Diese E-Mail-Adresse ist ungültig.'
  if (msg.includes('rate limit'))
    return 'Zu viele Versuche. Bitte warte einige Minuten.'
  if (msg.includes('network'))
    return 'Netzwerkfehler. Bitte prüfe deine Internetverbindung.'
  return msg
}

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: { pathname: string } })?.from?.pathname ?? '/app/dashboard'

  const [mode, setMode] = useState<AuthMode>('login')
  const [accountType, setAccountType] = useState<AccountType>('participant')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [orgName, setOrgName] = useState('')
  const [orgCity, setOrgCity] = useState('')
  const [orgContact, setOrgContact] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  function resetMessages() {
    setMessage('')
    setErrorMessage('')
  }

  function switchMode(next: AuthMode) {
    setMode(next)
    resetMessages()
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsLoading(true)
    resetMessages()

    try {
      if (mode === 'reset') {
        if (!email) throw new Error('Bitte E-Mail-Adresse eingeben.')

        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        })

        if (error) throw new Error(translateSupabaseError(error.message))

        setMessage('Passwort-Reset-Link wurde an deine E-Mail gesendet. Bitte prüfe auch den Spam-Ordner.')
        return
      }

      if (!email || !password) throw new Error('Bitte E-Mail und Passwort eingeben.')

      if (mode === 'register') {
        if (accountType === 'facilitator' && !orgName.trim()) {
          throw new Error('Bitte Name des Jugendzentrums eingeben.')
        }

        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              display_name: displayName || email.split('@')[0],
              account_type: accountType,
              ...(accountType === 'facilitator'
                ? {
                    organization_name: orgName.trim(),
                    organization_city: orgCity.trim() || null,
                    organization_contact: orgContact.trim() || displayName || null,
                  }
                : {}),
            },
          },
        })

        if (error) throw new Error(translateSupabaseError(error.message))

        // Log signup event (best-effort, non-blocking)
        if (data.user) {
          void logAuthEvent({
            userId: data.user.id,
            email: data.user.email ?? email,
            eventType: 'signup',
          })
        }

        if (!data.session) {
          setMessage(
            'Registrierung erfolgreich! Prüfe deine E-Mail und bestätige den Link – dann kannst du dich einloggen.'
          )
          return
        }

        navigate(from, { replace: true })
        return
      }

      // Login
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })

      if (error) throw new Error(translateSupabaseError(error.message))

      if (!data.session) {
        throw new Error('Anmeldung nicht möglich. Bitte erneut versuchen.')
      }

      navigate(from, { replace: true })
    } catch (err) {
      const text =
        err instanceof Error
          ? err.message
          : 'Anmeldung fehlgeschlagen. Bitte Eingaben prüfen.'
      console.error('[BFL Login] Fehler:', text)
      setErrorMessage(text)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050510] px-6 py-12 text-white">
      <div className="cinematic-grid absolute inset-0 opacity-40" />
      <div className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-cyan-500/25 blur-3xl" />
      <div className="absolute right-0 bottom-20 h-96 w-96 rounded-full bg-fuchsia-500/20 blur-3xl" />

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-6rem)] max-w-6xl items-center gap-10 lg:grid-cols-[1fr_0.9fr]">

        {/* Info column */}
        <section>
          <p className="mb-4 text-sm font-black uppercase tracking-[0.3em] text-cyan-300">
            Beatbox Future Lab
          </p>
          <h1 className="max-w-3xl text-5xl font-black leading-tight tracking-tight sm:text-7xl">
            Deine digitale Lernwelt.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Für Teilnehmer, Jugendzentren und Creator: Tutorials, Challenges,
            Uploads und dein persönlicher Lernfortschritt.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { title: 'Videos', sub: 'Tutorials & Übungen' },
              { title: 'Challenges', sub: 'Uploads & Aufgaben' },
              { title: 'Progress', sub: 'Fortschritt & Badges' },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.055] p-5 backdrop-blur"
              >
                <p className="text-2xl font-black">{item.title}</p>
                <p className="mt-2 text-sm text-slate-400">{item.sub}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Auth form column */}
        <section className="rounded-[2rem] border border-white/10 bg-white/[0.07] p-7 shadow-2xl backdrop-blur-xl">
          {/* Tab switcher (login / register) */}
          {mode !== 'reset' && (
            <div className="mb-6 flex rounded-full border border-white/10 bg-black/25 p-1">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`flex-1 rounded-full px-5 py-3 text-sm font-black transition ${
                  mode === 'login'
                    ? 'bg-white text-slate-950'
                    : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => switchMode('register')}
                className={`flex-1 rounded-full px-5 py-3 text-sm font-black transition ${
                  mode === 'register'
                    ? 'bg-white text-slate-950'
                    : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                Registrieren
              </button>
            </div>
          )}

          {/* Reset password header */}
          {mode === 'reset' && (
            <div className="mb-6">
              <h2 className="text-xl font-black">Passwort zurücksetzen</h2>
              <p className="mt-2 text-sm text-slate-400">
                Wir senden dir einen Link, um ein neues Passwort zu wählen.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {mode === 'register' && (
              <div className="flex rounded-full border border-white/10 bg-black/25 p-1">
                <button
                  type="button"
                  onClick={() => setAccountType('participant')}
                  className={`flex-1 rounded-full px-4 py-2.5 text-xs font-black transition ${
                    accountType === 'participant'
                      ? 'bg-cyan-300 text-slate-950'
                      : 'text-slate-300 hover:bg-white/10'
                  }`}
                >
                  Teilnehmer:in
                </button>
                <button
                  type="button"
                  onClick={() => setAccountType('facilitator')}
                  className={`flex-1 rounded-full px-4 py-2.5 text-xs font-black transition ${
                    accountType === 'facilitator'
                      ? 'bg-cyan-300 text-slate-950'
                      : 'text-slate-300 hover:bg-white/10'
                  }`}
                >
                  Jugendzentrum
                </button>
              </div>
            )}

            {mode === 'register' && (
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-slate-300">
                  Name (optional)
                </span>
                <input
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Dein Name oder Spitzname"
                  autoComplete="name"
                  className="w-full rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60"
                />
              </label>
            )}

            {mode === 'register' && accountType === 'facilitator' && (
              <div className="space-y-5 rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.04] p-5">
                <label className="block">
                  <span className="mb-2 block text-sm font-bold text-slate-300">
                    Name des Jugendzentrums
                  </span>
                  <input
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="z. B. Jugendzentrum Nordstadt"
                    autoComplete="organization"
                    required
                    className="w-full rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-bold text-slate-300">
                    Stadt (optional)
                  </span>
                  <input
                    value={orgCity}
                    onChange={(e) => setOrgCity(e.target.value)}
                    placeholder="z. B. Köln"
                    autoComplete="address-level2"
                    className="w-full rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-bold text-slate-300">
                    Ansprechperson (optional)
                  </span>
                  <input
                    value={orgContact}
                    onChange={(e) => setOrgContact(e.target.value)}
                    placeholder="Wer betreut die Gruppe?"
                    className="w-full rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60"
                  />
                </label>
              </div>
            )}

            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-300">E-Mail</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="deine@email.de"
                autoComplete="email"
                required
                className="w-full rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60"
              />
            </label>

            {mode !== 'reset' && (
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-slate-300">Passwort</span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === 'register' ? 'Mindestens 6 Zeichen' : ''}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  required
                  className="w-full rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60"
                />
              </label>
            )}

            {errorMessage && (
              <div className="rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-sm font-bold text-red-100">
                {errorMessage}
              </div>
            )}

            {message && (
              <div className="rounded-2xl border border-cyan-300/30 bg-cyan-300/10 p-4 text-sm font-bold text-cyan-100">
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-full bg-white px-6 py-4 text-sm font-black text-slate-950 transition hover:bg-cyan-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading
                ? 'Bitte warten…'
                : mode === 'login'
                  ? 'Einloggen'
                  : mode === 'register'
                    ? 'Account erstellen'
                    : 'Link anfordern'}
            </button>
          </form>

          {/* Footer links */}
          <div className="mt-5 flex flex-col items-center gap-2 text-xs text-slate-500">
            {mode === 'login' && (
              <button
                type="button"
                onClick={() => switchMode('reset')}
                className="hover:text-slate-300 transition-colors"
              >
                Passwort vergessen?
              </button>
            )}
            {mode === 'reset' && (
              <button
                type="button"
                onClick={() => switchMode('login')}
                className="hover:text-slate-300 transition-colors"
              >
                ← Zurück zum Login
              </button>
            )}
            {mode === 'register' && (
              <p>
                Bereits ein Account?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="text-cyan-400 hover:underline"
                >
                  Einloggen
                </button>
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}

export default LoginPage
