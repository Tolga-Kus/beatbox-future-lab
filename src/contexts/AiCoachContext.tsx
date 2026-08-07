import { createContext, useContext, useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

interface AiCoachContextValue {
  isSpeaking: boolean
  isSupported: boolean
  speak: (text: string) => void
  stop: () => void
}

const AiCoachContext = createContext<AiCoachContextValue | null>(null)

const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window

export function AiCoachProvider({ children }: { children: ReactNode }) {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const voicesRef = useRef<SpeechSynthesisVoice[]>([])

  useEffect(() => {
    if (!isSupported) return

    function loadVoices() {
      voicesRef.current = window.speechSynthesis.getVoices()
    }

    loadVoices()
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices)
    return () => window.speechSynthesis.removeEventListener('voiceschanged', loadVoices)
  }, [])

  const stop = useCallback(() => {
    if (!isSupported) return
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
  }, [])

  const speak = useCallback((text: string) => {
    if (!isSupported) return
    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'de-DE'
    utterance.rate = 0.98
    utterance.pitch = 1.05

    const germanVoice = voicesRef.current.find((v) => v.lang.startsWith('de'))
    if (germanVoice) utterance.voice = germanVoice

    utterance.onstart = () => setIsSpeaking(true)
    utterance.onend = () => setIsSpeaking(false)
    utterance.onerror = () => setIsSpeaking(false)

    window.speechSynthesis.speak(utterance)
  }, [])

  return (
    <AiCoachContext.Provider value={{ isSpeaking, isSupported, speak, stop }}>
      {children}
    </AiCoachContext.Provider>
  )
}

export function useAiCoach(): AiCoachContextValue {
  const ctx = useContext(AiCoachContext)
  if (!ctx) throw new Error('useAiCoach must be used inside <AiCoachProvider>')
  return ctx
}
