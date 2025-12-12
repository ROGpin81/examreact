import React from 'react'
import type { Empleado } from '../types/empleado'

interface EmpleadoListProps {
  empleados: Empleado[];
  cargando: boolean;
}

const EmpleadoList: React.FC<EmpleadoListProps> = ({ empleados, cargando }) => {
  if (cargando && empleados.length === 0) {
    return (
      <p className="text-center text-gray-600">
        Cargando empleados...
      </p>
    )
  }

  if (!cargando && empleados.length === 0) {
    return (
      <p className="text-center text-gray-600">
        No hay empleados registrados.
      </p>
    )
  }

  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">
        Listado de empleados
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2 text-left font-medium text-gray-700">
                Nombre
              </th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">
                DNI
              </th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">
                Dirección
              </th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">
                Email
              </th>
            </tr>
          </thead>
          <tbody>
            {empleados.map((empleado) => (
              <tr key={empleado.id} className="border-t">
                <td className="px-4 py-2">{empleado.nombre}</td>
                <td className="px-4 py-2">{empleado.dni}</td>
                <td className="px-4 py-2">{empleado.direccion}</td>
                <td className="px-4 py-2">{empleado.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {cargando && empleados.length > 0 && (
        <p className="mt-2 text-xs text-gray-500">
          Actualizando información…
        </p>
      )}
    </div>
  )
}

export default EmpleadoList
