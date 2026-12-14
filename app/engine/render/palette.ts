export interface Palette {
  ink: string
  muted: string
  accent: string
  signal: string
  factionA: string
  factionB: string
  rare: string
  paper: string
}

export const FALLBACK_PALETTE: Palette = {
  ink: '#17150f',
  muted: '#8a8475',
  accent: '#1d6b57',
  signal: '#c9502a',
  factionA: '#1d6b57',
  factionB: '#c9502a',
  rare: '#b8860b',
  paper: '#f3efe6',
}

/** Lit la palette depuis les variables CSS du design system. */
export function readPalette(element: Element): Palette {
  const style = getComputedStyle(element)
  const read = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback
  return {
    ink: read('--ds-ink', FALLBACK_PALETTE.ink),
    muted: read('--ds-ink-3', FALLBACK_PALETTE.muted),
    accent: read('--ds-accent', FALLBACK_PALETTE.accent),
    signal: read('--ds-signal', FALLBACK_PALETTE.signal),
    factionA: read('--ds-faction-a', FALLBACK_PALETTE.factionA),
    factionB: read('--ds-faction-b', FALLBACK_PALETTE.factionB),
    rare: read('--ds-rare', FALLBACK_PALETTE.rare),
    paper: read('--ds-paper', FALLBACK_PALETTE.paper),
  }
}
