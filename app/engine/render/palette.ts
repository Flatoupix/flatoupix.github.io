/** Couleurs du décor Koniwa (tokens `--scene-*`). */
export interface ScenePalette {
  /** Dégradé du fond, de haut en bas. */
  sky: readonly string[]
  /** Sable du sentier : lointain, premier plan. */
  path: readonly [string, string]
  bush: string
  bushDeep: string
  foliage1: string
  foliage2: string
  foliage3: string
  fleck: string
  /** Ombre portée des buissons. */
  shade: string
  groundLight: string
  groundDark: string
  tuft: string
  petalCream: string
  petalGold: string
  petalCoral: string
  ray: string
  pollen: string
  eye: string
  pupil: string
}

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
  /** Traits de vent. */
  meadowLight: string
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
  scene: ScenePalette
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
  meadowLight: '#fffbd6',
  soil: '#e8dfca',
  soil2: '#d8cbb0',
  bush1: '#198349',
  bush2: '#55b957',
  bush3: '#0b4935',
  grass: '#849e18',
  grass2: '#6c8613',
  flowerYellow: '#ffe451',
  flowerPink: '#f558cb',
  flowerPinkSoft: '#f691d1',
  flowerCoral: '#f65340',
  flowerBlue: '#2a90f6',
  flowerMauve: '#b987f5',
  flowerCream: '#fff9e4',
  beetleBlue: '#2a85eb',
  beetleRed: '#e9493c',
  beetleGnarled: '#8a5d36',
  butterflyWing: '#f358ba',
  butterflyBody: '#3c355c',
  hedgehogSnout: '#e6c9a2',
  hedgehogQuill: '#6e4f3d',
  scene: {
    sky: ['#d4ec88', '#fff9da', '#f5f6b6', '#b6e678', '#83d365', '#51b85c'],
    path: ['#ffecaa', '#edc486'],
    bush: '#198349',
    bushDeep: '#0b4935',
    foliage1: '#83c73c',
    foliage2: '#70c74f',
    foliage3: '#55b957',
    fleck: '#afe264',
    shade: '#378f4430',
    groundLight: '#fffec875',
    groundDark: '#499e4026',
    tuft: '#419b4180',
    petalCream: '#fff9e4',
    petalGold: '#ffe451',
    petalCoral: '#f65340',
    ray: '#fffde930',
    pollen: '#fffef199',
    eye: '#fff9e4',
    pupil: '#103d30',
  },
}

/** Lit la palette depuis les variables CSS du design system. */
export function readPalette(element: Element): Palette {
  const style = getComputedStyle(element)
  const read = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback
  const scene = FALLBACK_PALETTE.scene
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
    meadowLight: read('--meadow-wind', FALLBACK_PALETTE.meadowLight),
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
    scene: {
      sky: scene.sky.map((color, i) => read(`--scene-sky-${i + 1}`, color)),
      path: [read('--scene-path-1', scene.path[0]), read('--scene-path-2', scene.path[1])],
      bush: read('--scene-bush', scene.bush),
      bushDeep: read('--scene-bush-deep', scene.bushDeep),
      foliage1: read('--scene-foliage-1', scene.foliage1),
      foliage2: read('--scene-foliage-2', scene.foliage2),
      foliage3: read('--scene-foliage-3', scene.foliage3),
      fleck: read('--scene-fleck', scene.fleck),
      shade: read('--scene-shade', scene.shade),
      groundLight: read('--scene-ground-light', scene.groundLight),
      groundDark: read('--scene-ground-dark', scene.groundDark),
      tuft: read('--scene-tuft', scene.tuft),
      petalCream: read('--scene-petal-cream', scene.petalCream),
      petalGold: read('--scene-petal-gold', scene.petalGold),
      petalCoral: read('--scene-petal-coral', scene.petalCoral),
      ray: read('--scene-ray', scene.ray),
      pollen: read('--scene-pollen', scene.pollen),
      eye: read('--scene-eye', scene.eye),
      pupil: read('--scene-pupil', scene.pupil),
    },
  }
}
