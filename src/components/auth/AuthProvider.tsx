"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User, AuthState } from '@/lib/types'
import { DataStorage } from '@/lib/storage'

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  register: (userData: Omit<User, 'id' | 'createdAt' | 'lastLogin'>) => Promise<{ success: boolean; error?: string }>
  updateProfile: (updates: Partial<User>) => Promise<{ success: boolean; error?: string }>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true
  })

  // Verificar si hay un usuario logueado al cargar la aplicación
  useEffect(() => {
    const checkAuthStatus = () => {
      try {
        const currentUser = DataStorage.getCurrentUser()
        if (currentUser) {
          setAuthState({
            user: currentUser,
            isAuthenticated: true,
            isLoading: false
          })
        } else {
          setAuthState({
            user: null,
            isAuthenticated: false,
            isLoading: false
          })
        }
      } catch (error) {
        console.error('Error checking auth status:', error)
        setAuthState({
          user: null,
          isAuthenticated: false,
          isLoading: false
        })
      }
    }

    checkAuthStatus()
  }, [])

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true }))

      // Buscar usuario por email
      const user = DataStorage.getUserByEmail(email)
      
      if (!user) {
        setAuthState(prev => ({ ...prev, isLoading: false }))
        return { success: false, error: 'Usuario no encontrado' }
      }

      if (!user.isActive) {
        setAuthState(prev => ({ ...prev, isLoading: false }))
        return { success: false, error: 'Usuario inactivo. Contacte al administrador.' }
      }

      // Verificar contraseña (en producción debería usar hash)
      if (user.password !== password) {
        setAuthState(prev => ({ ...prev, isLoading: false }))
        return { success: false, error: 'Contraseña incorrecta' }
      }

      // Actualizar último login
      DataStorage.updateUserLastLogin(user.id)
      const updatedUser = DataStorage.getUserById(user.id)

      if (updatedUser) {
        // Guardar usuario actual
        DataStorage.setCurrentUser(updatedUser)
        
        setAuthState({
          user: updatedUser,
          isAuthenticated: true,
          isLoading: false
        })

        return { success: true }
      }

      return { success: false, error: 'Error al actualizar información del usuario' }
    } catch (error) {
      console.error('Login error:', error)
      setAuthState(prev => ({ ...prev, isLoading: false }))
      return { success: false, error: 'Error interno del sistema' }
    }
  }

  const logout = () => {
    try {
      DataStorage.setCurrentUser(null)
      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false
      })
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  const register = async (userData: Omit<User, 'id' | 'createdAt' | 'lastLogin'>): Promise<{ success: boolean; error?: string }> => {
    try {
      // Verificar si el email ya existe
      const existingUser = DataStorage.getUserByEmail(userData.email)
      if (existingUser) {
        return { success: false, error: 'El email ya está registrado' }
      }

      // Crear nuevo usuario
      const newUser: User = {
        ...userData,
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString(),
        isActive: true
      }

      // Guardar usuario
      DataStorage.saveUser(newUser)

      return { success: true }
    } catch (error) {
      console.error('Registration error:', error)
      return { success: false, error: 'Error al registrar usuario' }
    }
  }

  const updateProfile = async (updates: Partial<User>): Promise<{ success: boolean; error?: string }> => {
    try {
      if (!authState.user) {
        return { success: false, error: 'Usuario no autenticado' }
      }

      const updatedUser: User = {
        ...authState.user,
        ...updates,
        id: authState.user.id, // Asegurar que el ID no cambie
        createdAt: authState.user.createdAt // Asegurar que la fecha de creación no cambie
      }

      DataStorage.saveUser(updatedUser)
      DataStorage.setCurrentUser(updatedUser)

      setAuthState(prev => ({
        ...prev,
        user: updatedUser
      }))

      return { success: true }
    } catch (error) {
      console.error('Profile update error:', error)
      return { success: false, error: 'Error al actualizar perfil' }
    }
  }

  const contextValue: AuthContextType = {
    ...authState,
    login,
    logout,
    register,
    updateProfile
  }

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  )
}

// Hook personalizado para usar el contexto de autenticación
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider')
  }
  return context
}

// Hook para verificar roles
export function useRole(allowedRoles?: string[]): { hasAccess: boolean; userRole?: string } {
  const { user, isAuthenticated } = useAuth()
  
  if (!isAuthenticated || !user) {
    return { hasAccess: false }
  }

  if (!allowedRoles || allowedRoles.length === 0) {
    return { hasAccess: true, userRole: user.role }
  }

  const hasAccess = allowedRoles.includes(user.role)
  return { hasAccess, userRole: user.role }
}

// Componente para mostrar contenido basado en roles
interface RoleGuardProps {
  allowedRoles?: string[]
  children: ReactNode
  fallback?: ReactNode
}

export function RoleGuard({ allowedRoles, children, fallback = null }: RoleGuardProps) {
  const { hasAccess } = useRole(allowedRoles)
  
  return hasAccess ? <>{children}</> : <>{fallback}</>
}
