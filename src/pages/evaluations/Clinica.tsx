import React from 'react'

export default function Clinica() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center">
            <span className="text-white text-2xl font-bold">C</span>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              C: Clínica
            </h1>
            <p className="text-gray-600">
              Evaluación de signos, síntomas y estado funcional
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-orange-50 p-4 rounded-lg">
            <h3 className="font-semibold text-orange-800 mb-2">Signos Vitales</h3>
            <ul className="text-sm text-orange-600 space-y-1">
              <li>• Presión arterial</li>
              <li>• Frecuencia cardíaca</li>
              <li>• Temperatura</li>
            </ul>
          </div>
          
          <div className="bg-orange-50 p-4 rounded-lg">
            <h3 className="font-semibold text-orange-800 mb-2">Examen Físico</h3>
            <ul className="text-sm text-orange-600 space-y-1">
              <li>• Estado general</li>
              <li>• Condición de piel</li>
              <li>• Salud oral</li>
            </ul>
          </div>
          
          <div className="bg-orange-50 p-4 rounded-lg">
            <h3 className="font-semibold text-orange-800 mb-2">Evaluación Funcional</h3>
            <ul className="text-sm text-orange-600 space-y-1">
              <li>• Nivel de energía</li>
              <li>• Calidad del sueño</li>
              <li>• Síntomas digestivos</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
