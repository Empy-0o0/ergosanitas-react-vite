import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './components/auth/AuthProvider'
import ProtectedRoute from './components/auth/ProtectedRoute'
import Layout from './components/layout/Layout'

// Páginas principales
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'

// Páginas de pacientes
import Pacientes from './pages/Pacientes'
import NuevoPaciente from './pages/NuevoPaciente'
import PacienteDetalle from './pages/PacienteDetalle'
import PacienteEditar from './pages/PacienteEditar'

// Páginas de seguimiento
import SeguimientoNutricional from './pages/SeguimientoNutricional'

// Páginas de planes alimenticios
import PlanesAlimenticios from './pages/PlanesAlimenticios'
import NuevoPlanAlimenticio from './pages/NuevoPlanAlimenticio'

// Páginas de evaluaciones ABCD
import Antropometria from './pages/evaluations/Antropometria'
import Bioquimica from './pages/evaluations/Bioquimica'
import Clinica from './pages/evaluations/Clinica'
import Dietetica from './pages/evaluations/Dietetica'

// Dashboards por rol
import AdminDashboard from './pages/dashboards/AdminDashboard'
import NutricionistaDashboard from './pages/dashboards/NutricionistaDashboard'
import PatientDashboard from './pages/dashboards/PatientDashboard'
import InstitucionDashboard from './pages/dashboards/InstitucionDashboard'

// Estilos globales
import './globals.css'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Ruta pública - Login */}
          <Route path="/login" element={<Login />} />
          
          {/* Rutas protegidas con Layout */}
          <Route path="/" element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          } />

          {/* Dashboards por rol */}
          <Route path="/dashboard/admin" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Layout>
                <AdminDashboard />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/dashboard/nutricionista" element={
            <ProtectedRoute allowedRoles={['nutricionista']}>
              <Layout>
                <NutricionistaDashboard />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/dashboard/patient" element={
            <ProtectedRoute allowedRoles={['patient']}>
              <Layout>
                <PatientDashboard />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/dashboard/institucion" element={
            <ProtectedRoute allowedRoles={['institucion']}>
              <Layout>
                <InstitucionDashboard />
              </Layout>
            </ProtectedRoute>
          } />

          {/* Gestión de Pacientes */}
          <Route path="/pacientes" element={
            <ProtectedRoute allowedRoles={['admin', 'nutricionista', 'institucion']}>
              <Layout>
                <Pacientes />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/pacientes/nuevo" element={
            <ProtectedRoute allowedRoles={['admin', 'nutricionista', 'institucion']}>
              <Layout>
                <NuevoPaciente />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/pacientes/:id" element={
            <ProtectedRoute allowedRoles={['admin', 'nutricionista', 'institucion']}>
              <Layout>
                <PacienteDetalle />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/pacientes/:id/editar" element={
            <ProtectedRoute allowedRoles={['admin', 'nutricionista', 'institucion']}>
              <Layout>
                <PacienteEditar />
              </Layout>
            </ProtectedRoute>
          } />

          {/* Seguimiento Nutricional */}
          <Route path="/seguimiento-nutricional" element={
            <ProtectedRoute>
              <Layout>
                <SeguimientoNutricional />
              </Layout>
            </ProtectedRoute>
          } />

          {/* Planes Alimenticios */}
          <Route path="/planes-alimenticios" element={
            <ProtectedRoute>
              <Layout>
                <PlanesAlimenticios />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/planes-alimenticios/nuevo" element={
            <ProtectedRoute allowedRoles={['admin', 'nutricionista']}>
              <Layout>
                <NuevoPlanAlimenticio />
              </Layout>
            </ProtectedRoute>
          } />

          {/* Evaluaciones ABCD */}
          <Route path="/evaluaciones/antropometria" element={
            <ProtectedRoute allowedRoles={['admin', 'nutricionista']}>
              <Layout>
                <Antropometria />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/evaluaciones/bioquimica" element={
            <ProtectedRoute allowedRoles={['admin', 'nutricionista']}>
              <Layout>
                <Bioquimica />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/evaluaciones/clinica" element={
            <ProtectedRoute allowedRoles={['admin', 'nutricionista']}>
              <Layout>
                <Clinica />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/evaluaciones/dietetica" element={
            <ProtectedRoute allowedRoles={['admin', 'nutricionista']}>
              <Layout>
                <Dietetica />
              </Layout>
            </ProtectedRoute>
          } />

          {/* Ruta por defecto - redirigir al dashboard */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
