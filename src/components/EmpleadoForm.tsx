// src/components/EmpleadoForm.tsx
import React, { useState } from 'react'
import Input from './Input'
import type { NuevoEmpleado } from '../types/empleado'
import Swal from 'sweetalert2'

interface EmpleadoFormProps {
  onSubmit: (empleado: NuevoEmpleado) => Promise<void>;
}

type FormErrors = {
  [K in keyof NuevoEmpleado]?: string;
}

const EmpleadoForm: React.FC<EmpleadoFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<NuevoEmpleado>({
    nombre: '',
    dni: '',
    direccion: '',
    email: '',
  })

  const [errors, setErrors] = useState<FormErrors>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const validar = (): boolean => {
    const nuevosErrores: FormErrors = {}

    if (!formData.nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es obligatorio.'
    }

    if (!formData.dni.trim()) {
      nuevosErrores.dni = 'El DNI es obligatorio.'
    }

    if (!formData.direccion.trim()) {
      nuevosErrores.direccion = 'La dirección es obligatoria.'
    }

    if (!formData.email.trim()) {
      nuevosErrores.email = 'El email es obligatorio.'
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formData.email)) {
        nuevosErrores.email = 'El formato de email no es válido.'
      }
    }

    setErrors(nuevosErrores)

    if (Object.keys(nuevosErrores).length > 0) {
      // Alerta general con librería externa
      Swal.fire(
        'Validación',
        'Por favor corrige los campos marcados en el formulario.',
        'warning'
      )
      return false
    }

    return true
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!validar()) return

    await onSubmit(formData)

    // Limpiar formulario si todo fue bien
    setFormData({
      nombre: '',
      dni: '',
      direccion: '',
      email: '',
    })
    setErrors({})
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-lg p-6 mb-8"
    >
      <h2 className="text-lg font-semibold mb-4 text-gray-800">
        Registrar nuevo empleado
      </h2>

      <Input
        label="Nombre"
        name="nombre"
        value={formData.nombre}
        onChange={handleChange}
        placeholder="Ingresa el nombre completo"
        error={errors.nombre}
      />

      <Input
        label="DNI"
        name="dni"
        value={formData.dni}
        onChange={handleChange}
        placeholder="Ingresa el número de identificación"
        error={errors.dni}
      />

      <Input
        label="Dirección"
        name="direccion"
        value={formData.direccion}
        onChange={handleChange}
        placeholder="Ingresa la dirección"
        error={errors.direccion}
      />

      <Input
        label="Email"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="correo@ejemplo.com"
        error={errors.email}
      />

      <div className="mt-4">
        <button
          type="submit"
          className="w-full md:w-auto inline-flex justify-center items-center px-4 py-2 rounded-md bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          Guardar empleado
        </button>
      </div>
    </form>
  )
}

export default EmpleadoForm
