import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'

export default function Header() {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()
  const [showUserMenu, setShowUserMenu] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
    setShowUserMenu(false)
  }

  const getUserInitials = (fullName: string): string => {
    return fullName
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const getRoleDisplayName = (role: string): string => {
    const roleNames: Record<string, string> = {
      'admin': 'Administrador',
      'nutricionista': 'Nutricionista',
      'patient': 'Paciente',
      'institucion': 'Institución',
      'asistente': 'Asistente'
    }
    return roleNames[role] || role
  }

  return (
    <header className="gradient-primary text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo y Título */}
          <Link to="/" className="flex items-center space-x-4 hover:opacity-90 transition-opacity">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <span className="text-primary-600 font-bold text-xl">♥</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold font-montserrat">
                Ergo<span className="text-green-400">Sanitas</span>
              </h1>
              <p className="text-blue-100 text-sm hidden sm:block">
                Plataforma Nutricional Deportiva
              </p>
            </div>
          </Link>

          {/* Navegación Principal - Solo visible en desktop */}
          {isAuthenticated && (
            <nav className="hidden lg:flex space-x-6">
              <Link 
                to="/" 
                className="hover:text-blue-200 transition-colors font-medium px-3 py-2 rounded hover:bg-white hover:bg-opacity-15"
              >
                Inicio
              </Link>
              <Link 
                to="/pacientes" 
                className="hover:text-blue-200 transition-colors font-medium px-3 py-2 rounded hover:bg-white hover:bg-opacity-15"
              >
                Pacientes
              </Link>
              <Link 
                to="/evaluaciones/antropometria" 
                className="hover:text-blue-200 transition-colors font-medium px-3 py-2 rounded hover:bg-white hover:bg-opacity-15"
              >
                Evaluaciones
              </Link>
              <Link 
                to="/seguimiento-nutricional" 
                className="hover:text-blue-200 transition-colors font-medium px-3 py-2 rounded hover:bg-white hover:bg-opacity-15"
              >
                Seguimiento
              </Link>
              <Link 
                to="/planes-alimenticios" 
                className="hover:text-blue-200 transition-colors font-medium px-3 py-2 rounded hover:bg-white hover:bg-opacity-15"
              >
                Planes
              </Link>
            </nav>
          )}

          {/* Área de Usuario */}
          <div className="flex items-center space-x-4">
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-3 hover:bg-white hover:bg-opacity-15 rounded-lg px-3 py-2 transition-colors"
                >
                  {/* Avatar */}
                  <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-semibold">
                      {getUserInitials(user.fullName)}
                    </span>
                  </div>
                  
                  {/* Información del Usuario */}
                  <div className="text-left hidden sm:block">
                    <p className="text-sm font-medium">{user.fullName}</p>
                    <p className="text-xs text-blue-200">{getRoleDisplayName(user.role)}</p>
                  </div>
                  
                  {/* Flecha */}
                  <span className={`text-white transition-transform ${showUserMenu ? 'rotate-180' : ''}`}>
                    ▼
                  </span>
                </button>

                {/* Menú Desplegable */}
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50">
                    <div className="px-4 py-2 border-b border-gray-200">
                      <p className="text-sm font-medium text-gray-900">{user.fullName}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                    
                    <Link
                      to="/perfil"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                      onClick={() => setShowUserMenu(false)}
                    >
                      Mi Perfil
                    </Link>
                    
                    <Link
                      to="/configuracion"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                      onClick={() => setShowUserMenu(false)}
                    >
                      Configuración
                    </Link>
                    
                    <div className="border-t border-gray-200 mt-2 pt-2">
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        Cerrar Sesión
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="bg-white text-primary-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors"
              >
                Iniciar Sesión
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Navegación Móvil */}
      {isAuthenticated && (
        <div className="lg:hidden border-t border-blue-500 border-opacity-30">
          <div className="max-w-7xl mx-auto px-4 py-2">
            <div className="flex space-x-4 overflow-x-auto">
              <Link 
                to="/" 
                className="whitespace-nowrap text-sm hover:text-blue-200 transition-colors px-3 py-2"
              >
                Inicio
              </Link>
              <Link 
                to="/pacientes" 
                className="whitespace-nowrap text-sm hover:text-blue-200 transition-colors px-3 py-2"
              >
                Pacientes
              </Link>
              <Link 
                to="/evaluaciones/antropometria" 
                className="whitespace-nowrap text-sm hover:text-blue-200 transition-colors px-3 py-2"
              >
                Evaluaciones
              </Link>
              <Link 
                to="/seguimiento-nutricional" 
                className="whitespace-nowrap text-sm hover:text-blue-200 transition-colors px-3 py-2"
              >
                Seguimiento
              </Link>
              <Link 
                to="/planes-alimenticios" 
                className="whitespace-nowrap text-sm hover:text-blue-200 transition-colors px-3 py-2"
              >
                Planes
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
