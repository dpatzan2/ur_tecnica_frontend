export function formatFecha(v: string | null): string {
  if (!v) return '—'
  return v.length >= 10 ? v.slice(0, 10) : v
}
