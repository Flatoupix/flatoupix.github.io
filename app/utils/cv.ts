/** Mise en forme des périodes du CV (« oct. 2023 – aujourd'hui · 3 ans 2 mois »). */

const MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']

export function parseMonth(value: string): { year: number, month: number } {
  const [y, m] = value.split('-').map(Number)
  return { year: y!, month: m! }
}

export function formatMonth(value: string): string {
  const { year, month } = parseMonth(value)
  return `${MONTHS[month - 1]} ${year}`
}

/** Nombre de mois, bornes incluses (convention LinkedIn). */
export function monthsBetween(start: string, end: string): number {
  const a = parseMonth(start)
  const b = parseMonth(end)
  return (b.year - a.year) * 12 + (b.month - a.month) + 1
}

export function formatDuration(months: number): string {
  const years = Math.floor(months / 12)
  const rest = months % 12
  const parts: string[] = []
  if (years) parts.push(`${years} an${years > 1 ? 's' : ''}`)
  if (rest) parts.push(`${rest} mois`)
  return parts.join(' ') || '1 mois'
}

export function currentMonth(now = new Date()): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
}

export function formatPeriod(start: string, end?: string, now = new Date()): string {
  const to = end ?? currentMonth(now)
  const label = `${formatMonth(start)} – ${end ? formatMonth(end) : 'aujourd\'hui'}`
  return `${label} · ${formatDuration(monthsBetween(start, to))}`
}
