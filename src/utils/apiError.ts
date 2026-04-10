import axios from 'axios'

export function errMessage(e: unknown): string {
  if (axios.isAxiosError(e)) {
    const msg = e.response?.data as { message?: string } | undefined
    return msg?.message ?? e.message
  }
  return e instanceof Error ? e.message : 'Error desconocido'
}
