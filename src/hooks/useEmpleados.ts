import { useEffect, useState } from 'react'
import axios from 'axios'
import Swal from 'sweetalert2'
import type { Empleado, NuevoEmpleado } from '../types/empleado'

const API_URL = 'https://674c84c054e1fca9290cd05f.mockapi.io/api/examen/empleado'

interface UseEmpleadosResult {
  empleados: Empleado[];
  cargando: boolean;
  error: string | null;
  agregarEmpleado: (empleado: NuevoEmpleado) => Promise<void>;
}

export const useEmpleados = (): UseEmpleadosResult => {
  const [empleados, setEmpleados] = useState<Empleado[]>([])
  const [cargando, setCargando] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  // Cargar empleados al inicio
  useEffect(() => {
    const fetchEmpleados = async () => {
      try {
        setCargando(true)
        setError(null)

        const response = await axios.get<Empleado[]>(API_URL)
        setEmpleados(response.data)
      } catch (err) {
        console.error(err)
        setError('Hubo un error al cargar el listado de empleados.')
        Swal.fire('Error', 'No se pudo cargar la lista de empleados.', 'error')
      } finally {
        setCargando(false)
      }
    }

    fetchEmpleados()
  }, [])

  const agregarEmpleado = async (empleado: NuevoEmpleado) => {
    try {
      setCargando(true)
      setError(null)

      const response = await axios.post<Empleado>(API_URL, empleado)

      setEmpleados((prev) => [...prev, response.data])

      Swal.fire('Éxito', 'Empleado registrado correctamente.', 'success')
    } catch (err) {
      console.error(err)
      setError('No se pudo registrar el empleado.')
      Swal.fire('Error', 'No se pudo registrar el empleado.', 'error')
    } finally {
      setCargando(false)
    }
  }

  return {
    empleados,
    cargando,
    error,
    agregarEmpleado,
  }
}
