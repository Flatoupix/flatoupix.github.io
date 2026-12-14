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
  ink: '#17172f',
  muted: '#65637c',
  accent: '#08697b',
  signal: '#ae285e',
  factionA: '#08697b',
  factionB: '#ae285e',
  rare: '#a26705',
  paper: '#faf9fc',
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
