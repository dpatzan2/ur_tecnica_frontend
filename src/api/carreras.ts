import { api } from './client'
import type { Carrera } from './types'

export async function fetchCarreras(): Promise<Carrera[]> {
  const { data } = await api.get<Carrera[]>('/carreras')
  return data
}
