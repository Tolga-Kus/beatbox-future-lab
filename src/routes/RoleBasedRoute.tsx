import { Navigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import type { UserRole } from '@/types/database'

interface RoleBasedRouteProps {
  children: React.ReactNode
  allowedRoles: UserRole[]
  redirectTo?: string
}

export function RoleBasedRoute({
  children,
  allowedRoles,
  redirectTo = '/app/dashboard',
}: RoleBasedRouteProps) {
  const { profile, isLoading } = useAuth()

  if (isLoading) return null

  if (!profile || !allowedRoles.includes(profile.role)) {
    return <Navigate to={redirectTo} replace />
  }

  return <>{children}</>
}
