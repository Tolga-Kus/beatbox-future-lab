import { cn } from '@/lib/utils'

interface LoadingStateProps {
  text?: string
  className?: string
}

export function LoadingState({ text = 'Wird geladen…', className }: LoadingStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-4 py-20', className)}>
      <div className="w-10 h-10 rounded-full border-2 border-bfl-cyan border-t-transparent animate-spin" />
      <p className="text-sm text-bfl-gray-2">{text}</p>
    </div>
  )
}

interface EmptyStateProps {
  icon?: React.ReactNode
  title: string
  description?: string
  action?: React.ReactNode
  className?: string
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-4 py-16 text-center', className)}>
      {icon && (
        <div className="w-14 h-14 rounded-2xl bg-bfl-navy-3 border border-bfl-gray-3 flex items-center justify-center text-bfl-gray-2">
          {icon}
        </div>
      )}
      <div>
        <p className="font-display font-semibold text-bfl-white mb-1">{title}</p>
        {description && <p className="text-sm text-bfl-gray-2 max-w-xs mx-auto">{description}</p>}
      </div>
      {action}
    </div>
  )
}

interface ErrorStateProps {
  message?: string
  onRetry?: () => void
}

export function ErrorState({ message = 'Etwas ist schiefgelaufen.', onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
      <div className="w-14 h-14 rounded-2xl bg-bfl-red/10 border border-bfl-red/20 flex items-center justify-center text-bfl-red text-xl">
        ⚠
      </div>
      <p className="text-sm text-bfl-gray-2">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="text-sm text-bfl-cyan hover:underline">
          Erneut versuchen
        </button>
      )}
    </div>
  )
}
