import React from 'react'
import { useEmpleados } from './hooks/useEmpleados'
import EmpleadoForm from './components/EmpleadoForm'
import EmpleadoList from './components/EmpleadoList'

function App() {
  const { empleados, cargando, agregarEmpleado } = useEmpleados()

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-blue-700 text-white py-4 mb-6">
        <div className="container mx-auto px-4">
          <h1 className="text-xl md:text-2xl font-semibold">
            ExamReact - Listado de Empleados
          </h1>
          <p className="text-sm text-blue-100">
            Consumo de API: registro y listado de empleados
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <EmpleadoForm onSubmit={agregarEmpleado} />
          </div>
          <div>
            <EmpleadoList empleados={empleados} cargando={cargando} />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
