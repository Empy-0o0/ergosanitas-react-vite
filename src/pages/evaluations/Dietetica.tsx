import React from 'react'

export default function Dietetica() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center">
            <span className="text-white text-2xl font-bold">D</span>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              D: Dietética
            </h1>
            <p className="text-gray-600">
              Análisis de consumo alimentario y hábitos nutricionales
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-purple-50 p-4 rounded-lg">
            <h3 className="font-semibold text-purple-800 mb-2">Ingesta Diaria</h3>
            <ul className="text-sm text-purple-600 space-y-1">
              <li>• Calorías totales</li>
              <li>• Proteínas</li>
              <li>• Carbohidratos</li>
              <li>• Grasas</li>
            </ul>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-lg">
            <h3 className="font-semibold text-purple-800 mb-2">Patrón Alimentario</h3>
            <ul className="text-sm text-purple-600 space-y-1">
              <li>• Número de comidas</li>
              <li>• Horarios de comida</li>
              <li>• Frecuencia de snacks</li>
            </ul>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-lg">
            <h3 className="font-semibold text-purple-800 mb-2">Hábitos</h3>
            <ul className="text-sm text-purple-600 space-y-1">
              <li>• Hidratación</li>
              <li>• Suplementación</li>
              <li>• Preferencias alimentarias</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
