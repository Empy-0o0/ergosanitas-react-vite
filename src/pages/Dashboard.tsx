"use client"

import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../components/auth/AuthProvider'
import { DataStorage } from '../lib/storage'
import { Athlete, NutritionalAlert } from '../lib/types'
import { formatDate, getStatusColor, getStatusText, getCategoryText } from '../lib/utils'

export default function Dashboard() {
  const [athletes, setAthletes] = useState<Athlete[]>([])
  const [alerts, setAlerts] = useState<NutritionalAlert[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  const { user } = useAuth()

  useEffect(() => {
    // Inicializar datos de ejemplo si no existen
    DataStorage.initializeSampleData()
    
    // Cargar datos
    setAthletes(DataStorage.getAthletes())
    setAlerts(DataStorage.getActiveAlerts())
    setLoading(false)
  }, [])

  // Redirección según el rol del usuario
  useEffect(() => {
    if (user?.role === "patient") {
      navigate("/dashboard/patient")
    } else if (user?.role === "nutricionista") {
      navigate("/dashboard/nutricionista")
    } else if (user?.role === "admin") {
      navigate("/dashboard/admin")
    } else if (user?.role === "asistente") {
      navigate("/dashboard/asistente")
    }
  }, [user, navigate])

  const filteredAthletes = athletes.filter(athlete =>
    athlete.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    athlete.club.toLowerCase().includes(searchTerm.toLowerCase()) ||
    athlete.category.includes(searchTerm)
  )

  const stats = {
    total: athletes.length,
    normal: athletes.filter(a => a.nutritionalStatus === 'normal').length,
    warning: athletes.filter(a => a.nutritionalStatus === 'warning').length,
    danger: athletes.filter(a => a.nutritionalStatus === 'danger').length,
    activeAlerts: alerts.length
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="spinner w-12 h-12 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando ErgoSanitas...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header del Dashboard */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 font-montserrat">
              Panel Principal
            </h1>
            <p className="mt-2 text-gray-600">
              Bienvenido a ErgoSanitas - Sistema de Evaluación Nutricional ABCD
            </p>
          </div>
          
          <div className="mt-4 lg:mt-0 flex flex-col sm:flex-row gap-3">
            <Link
              to="/pacientes/nuevo"
              className="btn-primary text-center"
            >
              ➕ Nuevo Paciente
            </Link>
            <Link
              to="/seguimiento-nutricional"
              className="btn-success text-center"
            >
              🍎 Seguimiento Nutricional
            </Link>
          </div>
        </div>
      </div>

      {/* Estadísticas Rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-semibold">👥</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Pacientes</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 font-semibold">✅</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Estado Normal</p>
              <p className="text-2xl font-bold text-green-600">{stats.normal}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                <span className="text-yellow-600 font-semibold">⚠️</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">En Riesgo</p>
              <p className="text-2xl font-bold text-yellow-600">{stats.warning}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-red-600 font-semibold">🚨</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Alerta</p>
              <p className="text-2xl font-bold text-red-600">{stats.danger}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-purple-600 font-semibold">🔔</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Alertas Activas</p>
              <p className="text-2xl font-bold text-purple-600">{stats.activeAlerts}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Seguimiento Nutricional Card */}
      <div className="gradient-success rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">🍎 Seguimiento Nutricional</h2>
            <p className="text-green-100 mb-4">
              Registra y monitorea la ingesta diaria de alimentos de tus atletas con nuestra base de datos nutricional completa.
            </p>
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-white rounded-full"></span>
                <span>Base de datos con +50 alimentos</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-white rounded-full"></span>
                <span>Análisis nutricional completo</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-white rounded-full"></span>
                <span>Seguimiento por comidas</span>
              </div>
            </div>
          </div>
          <Link 
            to="/seguimiento-nutricional"
            className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors flex items-center space-x-2"
          >
            <span>Acceder</span>
            <span>→</span>
          </Link>
        </div>
      </div>

      {/* Evaluación ABCD */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 font-montserrat">
            Evaluación ABCD del Estado Nutricional
          </h2>
          <Link
            to="/evaluaciones/antropometria"
            className="btn-primary"
          >
            ➕ Nueva Evaluación
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link to="/evaluaciones/antropometria">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border-t-4 border-blue-500 hover:shadow-lg hover:scale-105 transition-all cursor-pointer">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">A</span>
                </div>
                <h3 className="text-xl font-bold text-blue-800 mb-2">A: Antropometría</h3>
                <p className="text-blue-600 text-sm mb-4">
                  Medición de composición corporal y dimensiones físicas
                </p>
                <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                  Acceder
                </div>
              </div>
            </div>
          </Link>

          <Link to="/evaluaciones/bioquimica">
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border-t-4 border-green-500 hover:shadow-lg hover:scale-105 transition-all cursor-pointer">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">B</span>
                </div>
                <h3 className="text-xl font-bold text-green-800 mb-2">B: Bioquímica</h3>
                <p className="text-green-600 text-sm mb-4">
                  Indicadores de laboratorio y marcadores nutricionales
                </p>
                <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                  Acceder
                </div>
              </div>
            </div>
          </Link>

          <Link to="/evaluaciones/clinica">
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-6 border-t-4 border-orange-500 hover:shadow-lg hover:scale-105 transition-all cursor-pointer">
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">C</span>
                </div>
                <h3 className="text-xl font-bold text-orange-800 mb-2">C: Clínica</h3>
                <p className="text-orange-600 text-sm mb-4">
                  Evaluación de signos, síntomas y estado funcional
                </p>
                <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800">
                  Acceder
                </div>
              </div>
            </div>
          </Link>

          <Link to="/evaluaciones/dietetica">
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border-t-4 border-purple-500 hover:shadow-lg hover:scale-105 transition-all cursor-pointer">
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">D</span>
                </div>
                <h3 className="text-xl font-bold text-purple-800 mb-2">D: Dietética</h3>
                <p className="text-purple-600 text-sm mb-4">
                  Análisis de consumo alimentario y hábitos nutricionales
                </p>
                <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                  Acceder
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* Lista de Pacientes Recientes */}
      {athletes.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Pacientes Recientes</h2>
            <Link to="/pacientes" className="text-primary-600 hover:text-primary-700 font-medium">
              Ver todos →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Paciente
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Categoría
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Estado Nutricional
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Última Evaluación
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {athletes.slice(0, 5).map((athlete) => (
                  <tr key={athlete.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                          <span className="text-primary-600 font-semibold text-sm">
                            {athlete.fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                          </span>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {athlete.fullName}
                          </div>
                          <div className="text-sm text-gray-500">
                            {athlete.age} años • {athlete.club}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {getCategoryText(athlete.category)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(athlete.nutritionalStatus)}`}>
                        {getStatusText(athlete.nutritionalStatus)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(athlete.lastEvaluation)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <Link
                        to={`/pacientes/${athlete.id}`}
                        className="text-primary-600 hover:text-primary-900 mr-4"
                      >
                        Ver
                      </Link>
                      <Link
                        to={`/evaluaciones/antropometria?athleteId=${athlete.id}`}
                        className="text-green-600 hover:text-green-900"
                      >
                        Evaluar
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Alertas Activas */}
      {alerts.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Alertas Nutricionales Activas</h2>
          <div className="space-y-4">
            {alerts.slice(0, 3).map((alert) => (
              <div key={alert.id} className="border-l-4 border-red-400 bg-red-50 p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <span className="text-red-400">⚠️</span>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700">
                      <strong>Paciente:</strong> {athletes.find(a => a.id === alert.athleteId)?.fullName || 'Desconocido'}
                    </p>
                    <p className="text-sm text-red-700 mt-1">
                      {alert.message}
                    </p>
                    <p className="text-xs text-red-500 mt-2">
                      {formatDate(alert.createdDate)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
