import React, { ReactNode } from 'react'
import Header from './Header'
import Sidebar from './Sidebar'
import Footer from './Footer'
import { useAuth } from '../auth/AuthProvider'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <Header />
      
      {/* Main Content Area */}
      <div className="flex-1 flex">
        {/* Sidebar - Solo mostrar si el usuario está autenticado */}
        {user && <Sidebar />}
        
        {/* Main Content */}
        <main className={`flex-1 ${user ? 'lg:ml-64' : ''} transition-all duration-300`}>
          <div className="p-4 lg:p-8">
            {children}
          </div>
        </main>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  )
}
