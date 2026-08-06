import { motion } from 'framer-motion'

interface AnimatedSoundwaveProps {
  bars?: number
  className?: string
  color?: string
}

export function AnimatedSoundwave({ bars = 24, className = '', color = 'bfl-cyan' }: AnimatedSoundwaveProps) {
  return (
    <div className={`flex items-center gap-[3px] ${className}`}>
      {Array.from({ length: bars }).map((_, i) => {
        const height = 20 + Math.sin((i / bars) * Math.PI * 2) * 14 + Math.random() * 10
        const delay = (i / bars) * 1.2

        return (
          <motion.div
            key={i}
            className={`rounded-full bg-${color}/60`}
            style={{ width: 3 }}
            animate={{
              height: [height * 0.4, height, height * 0.6, height * 0.9, height * 0.4],
            }}
            transition={{
              duration: 1.4 + Math.random() * 0.6,
              repeat: Infinity,
              delay,
              ease: 'easeInOut',
            }}
          />
        )
      })}
    </div>
  )
}
