import { Shield, AlertTriangle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SafetyNoticeProps {
  variant?: 'info' | 'warning'
  title?: string
  children: React.ReactNode
  className?: string
}

export function SafetyNotice({ variant = 'info', title, children, className }: SafetyNoticeProps) {
  const isWarning = variant === 'warning'
  return (
    <div className={cn(
      'flex gap-3 p-4 rounded-xl border',
      isWarning
        ? 'bg-bfl-orange/5 border-bfl-orange/20 text-bfl-orange'
        : 'bg-bfl-cyan/5 border-bfl-cyan/20 text-bfl-cyan',
      className
    )}>
      <div className="flex-shrink-0 mt-0.5">
        {isWarning
          ? <AlertTriangle className="w-4 h-4" />
          : <Shield className="w-4 h-4" />
        }
      </div>
      <div className="text-sm">
        {title && (
          <p className="font-semibold mb-1">{title}</p>
        )}
        <div className={isWarning ? 'text-bfl-orange/80' : 'text-bfl-cyan/80'}>
          {children}
        </div>
      </div>
    </div>
  )
}
