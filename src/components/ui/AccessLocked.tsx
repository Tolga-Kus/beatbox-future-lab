import { Link } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { Card } from './Card'
import { Button } from './Button'

interface AccessLockedProps {
  title: string
  description: string
}

export function AccessLocked({ title, description }: AccessLockedProps) {
  return (
    <Card className="p-8 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-bfl-cyan/10 border border-bfl-cyan/30">
        <Lock className="w-5 h-5 text-bfl-cyan" />
      </div>
      <h2 className="font-display font-bold text-xl text-bfl-white mb-2">{title}</h2>
      <p className="text-sm text-bfl-gray-2 leading-relaxed mb-6 max-w-md mx-auto">{description}</p>
      <Link to="/preise">
        <Button>Zugang freischalten</Button>
      </Link>
    </Card>
  )
}
