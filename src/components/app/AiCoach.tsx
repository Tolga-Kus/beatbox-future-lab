import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import { useAiCoach } from '@/contexts/AiCoachContext'

const WELCOME_TEXT =
  'Hey! Ich bin dein Beatbox Future Lab Coach. Klick auf mich, wenn du willst, ' +
  'dass ich dir ein Modul, eine Übung oder eine Challenge laut vorlese und erkläre. ' +
  'Bei den Lernmodulen findest du an jeder Karte ein kleines Lautsprecher-Symbol dafür.'

export function AiCoach() {
  const { isSpeaking, isSupported, speak, stop } = useAiCoach()
  const [showHint, setShowHint] = useState(false)

  useEffect(() => {
    if (!isSupported) return
    const alreadySeen = sessionStorage.getItem('bfl-coach-hint-seen')
    if (alreadySeen) return

    const showTimer = setTimeout(() => {
      setShowHint(true)
      sessionStorage.setItem('bfl-coach-hint-seen', '1')
    }, 1200)
    const hideTimer = setTimeout(() => setShowHint(false), 8000)
    return () => {
      clearTimeout(showTimer)
      clearTimeout(hideTimer)
    }
  }, [isSupported])

  if (!isSupported) return null

  function handleClick() {
    if (isSpeaking) {
      stop()
    } else {
      setShowHint(false)
      speak(WELCOME_TEXT)
    }
  }

  return (
    <div className="fixed bottom-24 right-4 z-40 lg:bottom-6 lg:right-6 flex flex-col items-end gap-2">
      <AnimatePresence>
        {showHint && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.9 }}
            className="max-w-[210px] rounded-2xl rounded-br-sm border border-bfl-cyan/30 bg-bfl-navy px-4 py-3 text-xs text-bfl-gray-1 shadow-bfl-cyan"
          >
            Ich erklär dir Module, Übungen &amp; Challenges laut auf Deutsch 🔊
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={handleClick}
        aria-label={isSpeaking ? 'Coach stoppen' : 'Coach fragen'}
        animate={isSpeaking ? { y: 0 } : { y: [0, -6, 0] }}
        transition={isSpeaking ? { duration: 0.2 } : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        className="relative flex h-16 w-16 items-center justify-center"
      >
        {/* Pulse rings while speaking */}
        {isSpeaking && (
          <>
            <motion.span
              className="absolute inset-0 rounded-full bg-bfl-cyan/30"
              animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'easeOut' }}
            />
            <motion.span
              className="absolute inset-0 rounded-full bg-bfl-violet/20"
              animate={{ scale: [1, 1.9], opacity: [0.4, 0] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'easeOut', delay: 0.3 }}
            />
          </>
        )}

        {/* Face */}
        <svg viewBox="0 0 64 64" className="relative h-16 w-16 drop-shadow-[0_0_18px_rgba(0,224,255,0.35)]">
          <defs>
            <linearGradient id="coach-face" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00e0ff" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="30" fill="url(#coach-face)" />
          <circle cx="22" cy="27" r="3.2" fill="#0a0f1e" />
          <circle cx="42" cy="27" r="3.2" fill="#0a0f1e" />
          {isSpeaking ? (
            <motion.ellipse
              cx="32"
              cy="42"
              rx="9"
              ry="5"
              fill="#0a0f1e"
              style={{ transformOrigin: '32px 42px' }}
              animate={{ scaleY: [0.3, 1.3, 0.5, 1.1, 0.3] }}
              transition={{ duration: 0.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          ) : (
            <path d="M22 40 Q32 48 42 40" stroke="#0a0f1e" strokeWidth="3" fill="none" strokeLinecap="round" />
          )}
        </svg>

        {/* Speaker badge */}
        <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-bfl-navy border border-bfl-gray-3">
          {isSpeaking ? (
            <VolumeX className="w-3.5 h-3.5 text-bfl-cyan" />
          ) : (
            <Volume2 className="w-3.5 h-3.5 text-bfl-gray-2" />
          )}
        </span>
      </motion.button>
    </div>
  )
}
