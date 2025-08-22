import React, { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth, useRole } from './AuthProvider'

interface ProtectedRouteProps {
  children: ReactNode
  allowedRoles?: string[]
  redirectTo?: string
}

export default function ProtectedRoute({ 
  children, 
  allowedRoles, 
  redirectTo = '/login' 
}: ProtectedRouteProps) {
  const { isAuthenticated, isLoading } = useAuth()
  const { hasAccess } = useRole(allowedRoles)
  const location = useLocation()

  // Mostrar loading mientras se verifica la autenticación
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="spinner w-12 h-12 mx-auto mb-4"></div>
          <p className="text-gray-600">Verificando autenticación...</p>
        </div>
      </div>
    )
  }

  // Redirigir al login si no está autenticado
  if (!isAuthenticated) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />
  }

  // Mostrar error de acceso si no tiene permisos
  if (!hasAccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-red-600 text-2xl">⚠️</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Acceso Denegado</h2>
          <p className="text-gray-600 mb-6">
            No tienes permisos para acceder a esta sección. 
            Contacta al administrador si crees que esto es un error.
          </p>
          <button
            onClick={() => window.history.back()}
            className="btn-primary"
          >
            Volver
          </button>
        </div>
      </div>
    )
  }

  // Renderizar el contenido protegido
  return <>{children}</>
}

// Componente para mostrar diferentes contenidos según el rol
interface RoleBasedContentProps {
  roles: {
    [role: string]: ReactNode
  }
  fallback?: ReactNode
}

export function RoleBasedContent({ roles, fallback = null }: RoleBasedContentProps) {
  const { user } = useAuth()
  
  if (!user) {
    return <>{fallback}</>
  }
  
  const content = roles[user.role]
  return content ? <>{content}</> : <>{fallback}</>
}

// Hook para redirección basada en roles
export function useRoleRedirect() {
  const { user, isAuthenticated } = useAuth()
  
  const getDefaultRoute = (): string => {
    if (!isAuthenticated || !user) {
      return '/login'
    }
    
    switch (user.role) {
      case 'admin':
        return '/dashboard/admin'
      case 'nutricionista':
        return '/dashboard/nutricionista'
      case 'patient':
        return '/dashboard/patient'
      case 'institucion':
        return '/dashboard/institucion'
      default:
        return '/'
    }
  }
  
  return { getDefaultRoute }
}
