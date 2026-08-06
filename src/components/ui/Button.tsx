import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  isLoading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  comingSoon?: boolean
}

const variantStyles: Record<Variant, string> = {
  primary:   'bg-gradient-to-r from-bfl-cyan to-bfl-violet text-white font-semibold shadow-bfl-cyan hover:opacity-90',
  secondary: 'bg-bfl-navy-3 border border-bfl-gray-3 text-bfl-white hover:border-bfl-cyan/50 hover:bg-bfl-navy-2',
  ghost:     'text-bfl-gray-1 hover:text-bfl-white hover:bg-bfl-navy-3',
  danger:    'bg-bfl-red/10 border border-bfl-red/30 text-bfl-red hover:bg-bfl-red/20',
  outline:   'border border-bfl-cyan/30 text-bfl-cyan bg-bfl-cyan/5 hover:bg-bfl-cyan/10',
}

const sizeStyles: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-xs rounded-md gap-1.5',
  md: 'px-4 py-2 text-sm rounded-lg gap-2',
  lg: 'px-6 py-3 text-base rounded-xl gap-2.5',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  comingSoon = false,
  children,
  className,
  disabled,
  title,
  ...props
}, ref) => {
  const isDisabled = disabled || isLoading || comingSoon

  return (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center font-body transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bfl-cyan/50 select-none active:scale-95',
        variantStyles[variant],
        sizeStyles[size],
        isDisabled && 'opacity-50 cursor-not-allowed',
        !isDisabled && 'hover:scale-[1.02]',
        className
      )}
      disabled={isDisabled}
      title={comingSoon ? 'Bald verfügbar' : title}
      {...props}
    >
      {isLoading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {comingSoon ? (
        <span className="text-xs opacity-60">(bald)</span>
      ) : (
        rightIcon
      )}
    </button>
  )
})

Button.displayName = 'Button'
