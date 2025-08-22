import React from 'react'

export default function Antropometria() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-white text-2xl font-bold">A</span>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              A: Antropometría
            </h1>
            <p className="text-gray-600">
              Evaluación de mediciones corporales y composición física
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-800 mb-2">Mediciones Básicas</h3>
            <ul className="text-sm text-blue-600 space-y-1">
              <li>• Peso corporal</li>
              <li>• Estatura</li>
              <li>• IMC</li>
            </ul>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-800 mb-2">Composición Corporal</h3>
            <ul className="text-sm text-blue-600 space-y-1">
              <li>• Porcentaje de grasa</li>
              <li>• Masa muscular</li>
              <li>• Densidad ósea</li>
            </ul>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-800 mb-2">Circunferencias</h3>
            <ul className="text-sm text-blue-600 space-y-1">
              <li>• Cintura</li>
              <li>• Cadera</li>
              <li>• Brazo</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
