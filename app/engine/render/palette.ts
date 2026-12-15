export interface Palette {
  dark: boolean
  firefly: string
  glowworm: string
  ink: string
  muted: string
  accent: string
  signal: string
  factionA: string
  factionB: string
  rare: string
  paper: string
  /** Clairière de la prairie : traits de vent. */
  meadowLight: string
  /** Creux de la prairie : ombres des buissons. */
  meadowDeep: string
  soil: string
  soil2: string
  bush1: string
  bush2: string
  bush3: string
  grass: string
  grass2: string
  flowerYellow: string
  flowerPink: string
  flowerPinkSoft: string
  flowerCoral: string
  flowerBlue: string
  flowerMauve: string
  flowerCream: string
  beetleBlue: string
  beetleRed: string
  beetleGnarled: string
  butterflyWing: string
  butterflyBody: string
  hedgehogSnout: string
  hedgehogQuill: string
}

export const FALLBACK_PALETTE: Palette = {
  dark: false,
  firefly: '#e2f995',
  glowworm: '#b6efaf',
  ink: '#1d2720',
  muted: '#5c685d',
  accent: '#256b41',
  signal: '#b5472a',
  factionA: '#256b41',
  factionB: '#b5472a',
  rare: '#8c6310',
  paper: '#faf8f2',
  meadowLight: '#c4df98',
  meadowDeep: '#5e8f3d',
  soil: '#e8dfca',
  soil2: '#d8cbb0',
  bush1: '#2e8d46',
  bush2: '#3ca354',
  bush3: '#237238',
  grass: '#849e18',
  grass2: '#6c8613',
  flowerYellow: '#ffeb1c',
  flowerPink: '#f558cb',
  flowerPinkSoft: '#f691d1',
  flowerCoral: '#f05b42',
  flowerBlue: '#2a90f6',
  flowerMauve: '#b987f5',
  flowerCream: '#fff7df',
  beetleBlue: '#2a85eb',
  beetleRed: '#e9493c',
  beetleGnarled: '#8a5d36',
  butterflyWing: '#f358ba',
  butterflyBody: '#3c355c',
  hedgehogSnout: '#e6c9a2',
  hedgehogQuill: '#6e4f3d',
}

/** Lit la palette depuis les variables CSS du design system. */
export function readPalette(element: Element): Palette {
  const style = getComputedStyle(element)
  const read = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback
  return {
    dark: element.getAttribute('data-theme') === 'dark',
    firefly: read('--garden-firefly', FALLBACK_PALETTE.firefly),
    glowworm: read('--garden-glowworm', FALLBACK_PALETTE.glowworm),
    ink: read('--ds-ink', FALLBACK_PALETTE.ink),
    muted: read('--ds-ink-3', FALLBACK_PALETTE.muted),
    accent: read('--ds-accent', FALLBACK_PALETTE.accent),
    signal: read('--ds-signal', FALLBACK_PALETTE.signal),
    factionA: read('--ds-faction-a', FALLBACK_PALETTE.factionA),
    factionB: read('--ds-faction-b', FALLBACK_PALETTE.factionB),
    rare: read('--ds-rare', FALLBACK_PALETTE.rare),
    paper: read('--ds-paper', FALLBACK_PALETTE.paper),
    meadowLight: read('--meadow-clearing', FALLBACK_PALETTE.meadowLight),
    meadowDeep: read('--meadow-4', FALLBACK_PALETTE.meadowDeep),
    soil: read('--garden-soil', FALLBACK_PALETTE.soil),
    soil2: read('--garden-soil-2', FALLBACK_PALETTE.soil2),
    bush1: read('--garden-bush-1', FALLBACK_PALETTE.bush1),
    bush2: read('--garden-bush-2', FALLBACK_PALETTE.bush2),
    bush3: read('--garden-bush-3', FALLBACK_PALETTE.bush3),
    grass: read('--garden-grass', FALLBACK_PALETTE.grass),
    grass2: read('--garden-grass-2', FALLBACK_PALETTE.grass2),
    flowerYellow: read('--garden-flower-yellow', FALLBACK_PALETTE.flowerYellow),
    flowerPink: read('--garden-flower-pink', FALLBACK_PALETTE.flowerPink),
    flowerPinkSoft: read('--garden-flower-pink-soft', FALLBACK_PALETTE.flowerPinkSoft),
    flowerCoral: read('--garden-flower-coral', FALLBACK_PALETTE.flowerCoral),
    flowerBlue: read('--garden-flower-blue', FALLBACK_PALETTE.flowerBlue),
    flowerMauve: read('--garden-flower-mauve', FALLBACK_PALETTE.flowerMauve),
    flowerCream: read('--garden-flower-cream', FALLBACK_PALETTE.flowerCream),
    beetleBlue: read('--garden-beetle-blue', FALLBACK_PALETTE.beetleBlue),
    beetleRed: read('--garden-beetle-red', FALLBACK_PALETTE.beetleRed),
    beetleGnarled: read('--garden-beetle-gnarled', FALLBACK_PALETTE.beetleGnarled),
    butterflyWing: read('--garden-butterfly-wing', FALLBACK_PALETTE.butterflyWing),
    butterflyBody: read('--garden-butterfly-body', FALLBACK_PALETTE.butterflyBody),
    hedgehogSnout: read('--garden-hedgehog-snout', FALLBACK_PALETTE.hedgehogSnout),
    hedgehogQuill: read('--garden-hedgehog-quill', FALLBACK_PALETTE.hedgehogQuill),
  }
}
