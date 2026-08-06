import { cn } from '@/lib/utils'

type BadgeColor = 'cyan' | 'violet' | 'magenta' | 'green' | 'orange' | 'red' | 'gray'

interface BadgeProps {
  children: React.ReactNode
  color?: BadgeColor
  className?: string
  size?: 'sm' | 'md'
}

const colorStyles: Record<BadgeColor, string> = {
  cyan:    'bg-bfl-cyan/10 text-bfl-cyan border-bfl-cyan/20',
  violet:  'bg-bfl-violet/15 text-bfl-violet-2 border-bfl-violet/20',
  magenta: 'bg-bfl-magenta/10 text-bfl-magenta border-bfl-magenta/20',
  green:   'bg-bfl-green/10 text-bfl-green border-bfl-green/20',
  orange:  'bg-bfl-orange/10 text-bfl-orange border-bfl-orange/20',
  red:     'bg-bfl-red/10 text-bfl-red border-bfl-red/20',
  gray:    'bg-bfl-gray-3/50 text-bfl-gray-1 border-bfl-gray-3',
}

export function Badge({ children, color = 'cyan', className, size = 'sm' }: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center border font-medium rounded-full',
      size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm',
      colorStyles[color],
      className
    )}>
      {children}
    </span>
  )
}
