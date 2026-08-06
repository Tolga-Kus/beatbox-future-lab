import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  glow?: 'cyan' | 'violet' | 'none'
  onClick?: () => void
  as?: 'div' | 'article' | 'section'
}

export function Card({ children, className, hover = false, glow = 'none', onClick, as: Tag = 'div' }: CardProps) {
  const glowClass = {
    cyan:   'hover:shadow-bfl-cyan',
    violet: 'hover:shadow-bfl-violet',
    none:   '',
  }[glow]

  if (hover || onClick) {
    return (
      <motion.div
        whileHover={{ y: -2, transition: { duration: 0.2 } }}
        onClick={onClick}
        className={cn(
          'rounded-xl bg-bfl-card border border-bfl-gray-3 shadow-bfl-card transition-all duration-200',
          (hover || onClick) && 'cursor-pointer hover:border-bfl-gray-2',
          glowClass,
          className
        )}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <Tag className={cn(
      'rounded-xl bg-bfl-card border border-bfl-gray-3 shadow-bfl-card',
      className
    )}>
      {children}
    </Tag>
  )
}

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('px-5 py-4 border-b border-bfl-gray-3', className)}>{children}</div>
}

export function CardBody({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('px-5 py-4', className)}>{children}</div>
}

export function CardFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('px-5 py-4 border-t border-bfl-gray-3', className)}>{children}</div>
}
