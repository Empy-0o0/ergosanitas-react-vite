import React from 'react'

export default function Bioquimica() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
            <span className="text-white text-2xl font-bold">B</span>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              B: Bioquímica
            </h1>
            <p className="text-gray-600">
              Análisis de laboratorio y marcadores nutricionales
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-semibold text-green-800 mb-2">Hematología</h3>
            <ul className="text-sm text-green-600 space-y-1">
              <li>• Hemoglobina</li>
              <li>• Hematocrito</li>
              <li>• Hierro sérico</li>
            </ul>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-semibold text-green-800 mb-2">Vitaminas</h3>
            <ul className="text-sm text-green-600 space-y-1">
              <li>• Vitamina D</li>
              <li>• Vitamina B12</li>
              <li>• Ácido fólico</li>
            </ul>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-semibold text-green-800 mb-2">Perfil Lipídico</h3>
            <ul className="text-sm text-green-600 space-y-1">
              <li>• Colesterol total</li>
              <li>• HDL y LDL</li>
              <li>• Triglicéridos</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
