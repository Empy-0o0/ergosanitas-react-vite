import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-800 text-white py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Información de la Empresa */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">♥</span>
              </div>
              <h4 className="text-lg font-semibold">ErgoSanitas</h4>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Plataforma especializada en nutrición deportiva para atletas juveniles. 
              Basada en el modelo ABCD de evaluación nutricional.
            </p>
            <div className="mt-4">
              <p className="text-xs text-gray-400">
                Versión 1.0.0 - React + Vite
              </p>
            </div>
          </div>
          
          {/* Enlaces Rápidos */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/pacientes" className="hover:text-white transition-colors">
                  Pacientes
                </Link>
              </li>
              <li>
                <Link to="/evaluaciones/antropometria" className="hover:text-white transition-colors">
                  Evaluaciones ABCD
                </Link>
              </li>
              <li>
                <Link to="/seguimiento-nutricional" className="hover:text-white transition-colors">
                  Seguimiento Nutricional
                </Link>
              </li>
              <li>
                <Link to="/planes-alimenticios" className="hover:text-white transition-colors">
                  Planes Alimenticios
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Recursos */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Recursos</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link to="/biblioteca" className="hover:text-white transition-colors">
                  Biblioteca Nutricional
                </Link>
              </li>
              <li>
                <Link to="/calculadoras" className="hover:text-white transition-colors">
                  Calculadoras
                </Link>
              </li>
              <li>
                <Link to="/referencias" className="hover:text-white transition-colors">
                  Referencias Científicas
                </Link>
              </li>
              <li>
                <Link to="/ayuda" className="hover:text-white transition-colors">
                  Centro de Ayuda
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  Preguntas Frecuentes
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Información de Contacto */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contacto</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex items-center space-x-2">
                <span>📍</span>
                <span>www.ergosanitas.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>📞</span>
                <span>+57 (1) 234-5678</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>✉️</span>
                <span>info@ergosanitas.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>🕒</span>
                <span>Lunes-Viernes: 8:00 - 18:00</span>
              </li>
            </ul>
            
            {/* Redes Sociales */}
            <div className="mt-4">
              <h5 className="text-sm font-semibold mb-2">Síguenos</h5>
              <div className="flex space-x-3">
                <a 
                  href="#" 
                  className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors"
                  aria-label="Facebook"
                >
                  <span className="text-sm">f</span>
                </a>
                <a 
                  href="#" 
                  className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors"
                  aria-label="Twitter"
                >
                  <span className="text-sm">t</span>
                </a>
                <a 
                  href="#" 
                  className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors"
                  aria-label="Instagram"
                >
                  <span className="text-sm">i</span>
                </a>
                <a 
                  href="#" 
                  className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors"
                  aria-label="LinkedIn"
                >
                  <span className="text-sm">in</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Línea Divisoria y Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              &copy; {currentYear} ErgoSanitas. Todos los derechos reservados.
            </p>
            
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacidad" className="text-gray-400 hover:text-white text-sm transition-colors">
                Política de Privacidad
              </Link>
              <Link to="/terminos" className="text-gray-400 hover:text-white text-sm transition-colors">
                Términos de Uso
              </Link>
              <Link to="/cookies" className="text-gray-400 hover:text-white text-sm transition-colors">
                Política de Cookies
              </Link>
            </div>
          </div>
          
          {/* Información Adicional */}
          <div className="mt-4 text-center">
            <p className="text-xs text-gray-500">
              Basado en "El ABCD de la Evaluación del Estado Nutricional" | 
              Desarrollado con React + Vite + TypeScript + Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
