import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ProgressBarProps {
  value: number        // 0–100
  label?: string
  showPercent?: boolean
  color?: 'cyan' | 'violet' | 'green'
  size?: 'sm' | 'md'
  className?: string
}

const colorMap = {
  cyan:   'from-bfl-cyan to-bfl-cyan-dim',
  violet: 'from-bfl-violet to-bfl-violet-2',
  green:  'from-bfl-green to-bfl-green',
}

export function ProgressBar({ value, label, showPercent = false, color = 'cyan', size = 'md', className }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value))
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {(label || showPercent) && (
        <div className="flex justify-between items-center">
          {label && <span className="text-xs text-bfl-gray-1">{label}</span>}
          {showPercent && <span className="text-xs font-mono text-bfl-gray-2">{clamped}%</span>}
        </div>
      )}
      <div className={cn(
        'w-full bg-bfl-gray-3 rounded-full overflow-hidden',
        size === 'sm' ? 'h-1.5' : 'h-2.5'
      )}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${clamped}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className={cn('h-full rounded-full bg-gradient-to-r', colorMap[color])}
        />
      </div>
    </div>
  )
}
