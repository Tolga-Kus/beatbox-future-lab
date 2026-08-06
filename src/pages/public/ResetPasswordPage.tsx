import { FormEvent, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase/client'

export function ResetPasswordPage() {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [hasSession, setHasSession] = useState(false)

  // Supabase sets the session via URL hash on redirect
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setHasSession(!!session)
    })
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage('')
    setMessage('')

    if (password.length < 6) {
      setErrorMessage('Das Passwort muss mindestens 6 Zeichen lang sein.')
      return
    }

    if (password !== confirm) {
      setErrorMessage('Die Passwörter stimmen nicht überein.')
      return
    }

    setIsLoading(true)

    try {
      const { error } = await supabase.auth.updateUser({ password })

      if (error) {
        setErrorMessage('Fehler beim Zurücksetzen: ' + error.message)
        return
      }

      setMessage('Passwort erfolgreich geändert! Du wirst zum Login weitergeleitet.')
      setTimeout(() => navigate('/login', { replace: true }), 2500)
    } catch (err) {
      setErrorMessage('Unerwarteter Fehler. Bitte versuche es erneut.')
      console.error('[BFL Reset] Fehler:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050510] px-6 py-12 text-white flex items-center justify-center">
      <div className="cinematic-grid absolute inset-0 opacity-40" />
      <div className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-cyan-500/25 blur-3xl" />

      <div className="relative z-10 w-full max-w-md">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.07] p-8 shadow-2xl backdrop-blur-xl">
          <p className="mb-2 text-xs font-black uppercase tracking-[0.3em] text-cyan-300">
            Beatbox Future Lab
          </p>
          <h1 className="mb-2 text-2xl font-black">Neues Passwort</h1>
          <p className="mb-6 text-sm text-slate-400">
            Gib dein neues Passwort ein (mindestens 6 Zeichen).
          </p>

          {!hasSession && (
            <div className="mb-4 rounded-2xl border border-yellow-400/30 bg-yellow-500/10 p-4 text-sm text-yellow-100">
              Der Link ist ungültig oder abgelaufen. Bitte fordere einen neuen
              Passwort-Reset-Link an.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-300">Neues Passwort</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mindestens 6 Zeichen"
                autoComplete="new-password"
                required
                disabled={!hasSession}
                className="w-full rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60 disabled:opacity-50"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-300">Passwort wiederholen</span>
              <input
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Passwort bestätigen"
                autoComplete="new-password"
                required
                disabled={!hasSession}
                className="w-full rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60 disabled:opacity-50"
              />
            </label>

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
              disabled={isLoading || !hasSession}
              className="w-full rounded-full bg-white px-6 py-4 text-sm font-black text-slate-950 transition hover:bg-cyan-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? 'Wird gespeichert…' : 'Passwort speichern'}
            </button>
          </form>

          <div className="mt-5 text-center">
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              ← Zurück zum Login
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}

export default ResetPasswordPage
