import React, { useState, useEffect } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../components/auth/AuthProvider'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const { login, user } = useAuth()
  const location = useLocation()

  const getDefaultRoute = (): string => {
    if (!user) return '/'
    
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

  // Redirigir si ya está autenticado
  useEffect(() => {
    if (user) {
      // Redirigir a la página que intentaba acceder o al dashboard por defecto
      const from = (location.state as any)?.from?.pathname || getDefaultRoute()
      window.location.href = from
    }
  }, [user, location.state])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // Validaciones básicas
    if (!email.trim()) {
      setError('Por favor ingresa tu email')
      setLoading(false)
      return
    }

    if (!password.trim()) {
      setError('Por favor ingresa tu contraseña')
      setLoading(false)
      return
    }

    try {
      const result = await login(email.trim(), password)
      
      if (!result.success) {
        setError(result.error || 'Error al iniciar sesión')
      }
      // Si es exitoso, el useEffect se encargará de la redirección
    } catch (err) {
      setError('Error interno del sistema')
      console.error('Login error:', err)
    } finally {
      setLoading(false)
    }
  }

  // Redirigir si ya está autenticado
  if (user) {
    const from = (location.state as any)?.from?.pathname || getDefaultRoute()
    return <Navigate to={from} replace />
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-green-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mb-4">
              <span className="text-white text-2xl font-bold">♥</span>
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 font-montserrat">
            Ergo<span className="text-green-600">Sanitas</span>
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Plataforma Nutricional Deportiva
          </p>
          <p className="mt-4 text-lg font-medium text-gray-900">
            Iniciar Sesión
          </p>
          <p className="text-sm text-gray-600">
            Accede a tu cuenta para continuar
          </p>
        </div>

        {/* Formulario */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center">
                  <span className="text-red-600 mr-2">⚠️</span>
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              </div>
            )}

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Correo Electrónico
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="tu@email.com"
                disabled={loading}
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Contraseña
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pr-10"
                  placeholder="••••••••"
                  disabled={loading}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={loading}
                >
                  <span className="text-gray-400 hover:text-gray-600">
                    {showPassword ? '🙈' : '👁️'}
                  </span>
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  disabled={loading}
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                  Recordarme
                </label>
              </div>

              <div className="text-sm">
                <a href="#" className="font-medium text-primary-600 hover:text-primary-500">
                  ¿Olvidaste tu contraseña?
                </a>
              </div>
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                disabled={loading}
                className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white transition-colors ${
                  loading
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500'
                }`}
              >
                {loading ? (
                  <div className="flex items-center">
                    <div className="spinner w-4 h-4 mr-2"></div>
                    Iniciando sesión...
                  </div>
                ) : (
                  'Iniciar Sesión'
                )}
              </button>
            </div>
          </form>

          {/* Demo Credentials */}
          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <h4 className="text-sm font-semibold text-blue-800 mb-2">
              Credenciales de Demostración
            </h4>
            <div className="space-y-2 text-xs text-blue-700">
              <div>
                <strong>Administrador:</strong> admin@ergosanitas.com / admin123
              </div>
              <div>
                <strong>Nutricionista:</strong> nutricionista@ergosanitas.com / nutri123
              </div>
              <div>
                <strong>Paciente:</strong> paciente@ergosanitas.com / paciente123
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center">
          <p className="text-xs text-gray-500">
            Al iniciar sesión, aceptas nuestros{' '}
            <a href="#" className="text-primary-600 hover:text-primary-500">
              Términos de Servicio
            </a>{' '}
            y{' '}
            <a href="#" className="text-primary-600 hover:text-primary-500">
              Política de Privacidad
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
