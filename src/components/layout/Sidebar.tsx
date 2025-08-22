import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth, RoleGuard } from '../auth/AuthProvider'

export default function Sidebar() {
  const location = useLocation()
  const { user } = useAuth()

  const isActive = (path: string): boolean => {
    return location.pathname === path || location.pathname.startsWith(path + '/')
  }

  const getLinkClasses = (path: string): string => {
    const baseClasses = "flex items-center space-x-3 p-3 rounded-lg transition-colors group"
    const activeClasses = "bg-primary-50 text-primary-600 border-r-4 border-primary-600"
    const inactiveClasses = "hover:bg-gray-50 hover:text-primary-600 text-gray-700"
    
    return `${baseClasses} ${isActive(path) ? activeClasses : inactiveClasses}`
  }

  const menuItems = [
    {
      path: '/',
      label: 'Panel Principal',
      icon: '🏠',
      roles: ['admin', 'nutricionista', 'patient', 'institucion']
    },
    {
      path: '/pacientes/nuevo',
      label: 'Nuevo Paciente',
      icon: '👤',
      roles: ['admin', 'nutricionista', 'institucion']
    },
    {
      path: '/pacientes',
      label: 'Gestión de Pacientes',
      icon: '👥',
      roles: ['admin', 'nutricionista', 'institucion']
    },
    {
      path: '/evaluaciones/antropometria',
      label: 'Evaluación ABCD',
      icon: '🩺',
      roles: ['admin', 'nutricionista']
    },
    {
      path: '/seguimiento-nutricional',
      label: 'Seguimiento Nutricional',
      icon: '📈',
      roles: ['admin', 'nutricionista', 'patient']
    },
    {
      path: '/planes-alimenticios',
      label: 'Planes Alimenticios',
      icon: '🍽️',
      roles: ['admin', 'nutricionista', 'patient']
    },
    {
      path: '/reportes',
      label: 'Reportes',
      icon: '📋',
      roles: ['admin', 'nutricionista', 'institucion']
    },
    {
      path: '/biblioteca',
      label: 'Biblioteca',
      icon: '📚',
      roles: ['admin', 'nutricionista', 'patient', 'institucion']
    },
    {
      path: '/configuracion',
      label: 'Configuración',
      icon: '⚙️',
      roles: ['admin', 'nutricionista', 'institucion']
    }
  ]

  const quickActions = [
    {
      path: '/seguimiento-nutricional',
      label: 'Seguimiento Nutricional',
      icon: '🍎',
      color: 'bg-green-600 hover:bg-green-700',
      roles: ['admin', 'nutricionista', 'patient']
    },
    {
      path: '/pacientes/nuevo',
      label: 'Nueva Evaluación',
      icon: '➕',
      color: 'bg-primary-600 hover:bg-primary-700',
      roles: ['admin', 'nutricionista']
    },
    {
      path: '/reportes',
      label: 'Generar Reporte',
      icon: '📄',
      color: 'bg-purple-600 hover:bg-purple-700',
      roles: ['admin', 'nutricionista', 'institucion']
    }
  ]

  if (!user) return null

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-white shadow-sm border-r border-gray-200 overflow-y-auto z-40 lg:block hidden">
      <div className="p-6">
        {/* Información del Usuario */}
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold text-sm">
                {user.fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {user.fullName}
              </p>
              <p className="text-xs text-gray-500 capitalize">
                {user.role === 'nutricionista' ? 'Nutricionista' : 
                 user.role === 'admin' ? 'Administrador' :
                 user.role === 'patient' ? 'Paciente' :
                 user.role === 'institucion' ? 'Institución' : user.role}
              </p>
            </div>
          </div>
        </div>

        {/* Menú de Navegación */}
        <nav className="space-y-2">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Menú de Navegación
          </h3>
          
          {menuItems.map((item) => (
            <RoleGuard key={item.path} allowedRoles={item.roles}>
              <Link to={item.path} className={getLinkClasses(item.path)}>
                <span className="text-lg">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </Link>
            </RoleGuard>
          ))}
        </nav>

        {/* Accesos Rápidos */}
        <div className="mt-8 space-y-3">
          <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Accesos Rápidos
          </h4>
          
          {quickActions.map((action) => (
            <RoleGuard key={action.path} allowedRoles={action.roles}>
              <Link
                to={action.path}
                className={`w-full ${action.color} text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 text-sm`}
              >
                <span>{action.icon}</span>
                <span>{action.label}</span>
              </Link>
            </RoleGuard>
          ))}
        </div>

        {/* Información del Sistema */}
        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-800 mb-2">
            Sistema ABCD
          </h4>
          <p className="text-xs text-blue-600 leading-relaxed">
            Evaluación integral del estado nutricional basada en:
          </p>
          <ul className="text-xs text-blue-600 mt-2 space-y-1">
            <li>• <strong>A:</strong> Antropometría</li>
            <li>• <strong>B:</strong> Bioquímica</li>
            <li>• <strong>C:</strong> Clínica</li>
            <li>• <strong>D:</strong> Dietética</li>
          </ul>
        </div>

        {/* Estadísticas Rápidas */}
        <RoleGuard allowedRoles={['admin', 'nutricionista', 'institucion']}>
          <div className="mt-6 p-4 bg-green-50 rounded-lg">
            <h4 className="text-sm font-semibold text-green-800 mb-2">
              Estadísticas Rápidas
            </h4>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-green-600">Pacientes Activos:</span>
                <span className="font-semibold text-green-800">--</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-green-600">Evaluaciones Hoy:</span>
                <span className="font-semibold text-green-800">--</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-green-600">Alertas Pendientes:</span>
                <span className="font-semibold text-green-800">--</span>
              </div>
            </div>
          </div>
        </RoleGuard>
      </div>
    </aside>
  )
}
