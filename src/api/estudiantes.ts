import { api } from './client'
import type { Estudiante, EstudiantePayload } from './types'

export async function fetchEstudiantes(): Promise<Estudiante[]> {
  const { data } = await api.get<Estudiante[]>('/estudiantes')
  return data
}

export async function createEstudiante(
  payload: EstudiantePayload,
): Promise<Estudiante> {
  const { data } = await api.post<Estudiante>('/estudiantes', payload)
  return data
}

export async function updateEstudiante(
  id: number,
  payload: EstudiantePayload,
): Promise<Estudiante> {
  const { data } = await api.put<Estudiante>(`/estudiantes/${id}`, payload)
  return data
}

export async function deleteEstudiante(id: number): Promise<void> {
  await api.delete(`/estudiantes/${id}`)
}
