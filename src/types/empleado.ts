export interface Empleado {
  id?: string;        
  nombre: string;
  dni: string;
  direccion: string;
  email: string;
}

export type NuevoEmpleado = Omit<Empleado, 'id'>;
