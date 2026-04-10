export interface Carrera {
  id: number
  nombre: string
}

export interface Estudiante {
  id: number
  nombre: string
  apellido: string
  email: string
  fecha_nacimiento: string | null
  carrera_id: number
  carrera?: Carrera
}

export interface EstudiantePayload {
  nombre: string
  apellido: string
  email: string
  fecha_nacimiento: string | null
  carrera_id: number
}

export interface EstudianteFormFields {
  nombre: string
  apellido: string
  email: string
  fecha_nacimiento: string
  carrera_id: string | number
}
