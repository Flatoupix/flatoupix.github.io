import type { Palette } from './palette'

/**
 * Formes vectorielles plates inspirées de Slidelish :
 * vue du dessus, silhouettes rondes et aplats francs sans dégradé.
 * Les éléments (buisson/fleurs, corps/ailes) sont dessinés séparément
 * pour permettre les animations de battement et de vent.
 */

export type BushKind = 'round' | 'spread' | 'star'
export type FlowerClusterKind = 'yellow' | 'coral' | 'mauve' | 'cream'

function circle(ctx: CanvasRenderingContext2D, x: number, y: number, r: number): void {
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
}

function ellipse(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, rot = 0): void {
  ctx.beginPath()
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2)
  ctx.fill()
}

/** Tache de sol plate avec petits galets ronds. */
export function drawSoilPatch(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  p: Palette,
): void {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)
  ctx.fillStyle = p.soil
  ellipse(ctx, 0, 0, 44, 24, -0.12)
  ctx.fillStyle = p.soil2
  ellipse(ctx, 12, -4, 24, 14, 0.14)
  ctx.fillStyle = p.muted
  ctx.globalAlpha = 0.28
  ellipse(ctx, -24, 10, 7, 4.5, -0.2)
  ellipse(ctx, 28, -10, 5.5, 3.8, 0.24)
  circle(ctx, 14, 12, 3.5)
  ctx.restore()
}

/** Fleur ronde façon Slidelish (5 ou 8 pétales + cœur contrasté). */
export function drawFlower(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  petals: number,
  petalColor: string,
  centerColor: string,
  phase = 0,
): void {
  const dist = petals >= 7 ? r * 0.62 : r * 0.66
  const pr = petals >= 7 ? r * 0.44 : r * 0.54
  ctx.fillStyle = petalColor
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * Math.PI * 2 - Math.PI / 2 + phase
    circle(ctx, x + Math.cos(a) * dist, y + Math.sin(a) * dist, pr)
  }
  ctx.fillStyle = centerColor
  circle(ctx, x, y, r * 0.48)
}

/** Buisson seul (sans fleurs) : trois silhouettes distinctes sans couleur. */
export function drawBush(
  ctx: CanvasRenderingContext2D,
  kind: BushKind,
  x: number,
  y: number,
  scale: number,
  swayX: number,
  swayY: number,
  p: Palette,
): void {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)

  // Ombre plate légèrement décalée
  ctx.fillStyle = p.soil2
  ctx.globalAlpha = 0.72
  if (kind === 'spread') {
    ellipse(ctx, 2 + swayX * 0.2, 22 + swayY * 0.2, 56, 12)
  }
  else {
    ellipse(ctx, 2 + swayX * 0.2, 28 + swayY * 0.2, 42, 13)
  }
  ctx.globalAlpha = 1

  ctx.translate(swayX, swayY)
  if (kind === 'round') {
    ctx.fillStyle = p.bush1
    circle(ctx, -24, -8, 21)
    circle(ctx, 0, -22, 23)
    circle(ctx, 26, -10, 20)
    circle(ctx, 29, 10, 18)
    circle(ctx, 10, 23, 19)
    circle(ctx, -18, 20, 19)
    circle(ctx, -31, 8, 17)
    circle(ctx, 0, 2, 26)
  }
  else if (kind === 'spread') {
    ctx.fillStyle = p.bush2
    circle(ctx, -40, 6, 18)
    circle(ctx, -20, -6, 20)
    circle(ctx, 4, -9, 21)
    circle(ctx, 28, -4, 19)
    circle(ctx, 44, 8, 16)
    circle(ctx, 22, 14, 17)
    circle(ctx, -4, 15, 18)
    circle(ctx, -28, 13, 16)
    ctx.beginPath()
    ctx.roundRect(-40, -6, 82, 28, 14)
    ctx.fill()
  }
  else {
    ctx.fillStyle = p.bush3
    ellipse(ctx, 0, -32, 15, 20, 0)
    ellipse(ctx, 31, -13, 19, 13, -0.32)
    ellipse(ctx, 26, 22, 18, 13, 0.56)
    ellipse(ctx, -14, 28, 16, 18, -0.24)
    ellipse(ctx, -33, -4, 19, 13, 0.24)
    circle(ctx, 0, 0, 23)
  }
  ctx.restore()
}

/** Grappe de fleurs séparée, à superposer sur un buisson (décalage de vent propre). */
export function drawFlowerCluster(
  ctx: CanvasRenderingContext2D,
  kind: FlowerClusterKind,
  x: number,
  y: number,
  scale: number,
  swayX: number,
  swayY: number,
  p: Palette,
): void {
  ctx.save()
  ctx.translate(x + swayX * scale, y + swayY * scale)
  ctx.scale(scale, scale)

  if (kind === 'yellow') {
    drawFlower(ctx, -18, -14, 10, 8, p.flowerYellow, p.flowerPinkSoft, 0.1)
    drawFlower(ctx, 15, -16, 7.8, 5, p.flowerYellow, p.flowerCoral, 0.4)
    drawFlower(ctx, 2, 7, 8.8, 8, p.flowerYellow, p.flowerPinkSoft, 0.2)
    drawFlower(ctx, 24, 10, 6.8, 5, p.flowerYellow, p.flowerCoral, 0.7)
    ctx.fillStyle = p.flowerYellow
    circle(ctx, -26, 9, 4)
  }
  else if (kind === 'coral') {
    drawFlower(ctx, -24, -2, 9.2, 5, p.flowerCoral, p.flowerCream, 0.2)
    drawFlower(ctx, 5, -9, 10.5, 8, p.flowerCoral, p.flowerYellow, 0.5)
    drawFlower(ctx, 30, 5, 8.2, 5, p.flowerCoral, p.flowerCream, 0.1)
    drawFlower(ctx, -7, 13, 7.2, 5, p.flowerYellow, p.flowerCoral, 0.8)
  }
  else if (kind === 'mauve') {
    drawFlower(ctx, -16, -10, 8.8, 5, p.flowerPink, p.flowerYellow, 0.3)
    drawFlower(ctx, 14, -17, 9.5, 8, p.flowerMauve, p.flowerYellow, 0.1)
    drawFlower(ctx, 19, 12, 8.4, 5, p.flowerPink, p.flowerYellow, 0.6)
    drawFlower(ctx, -10, 19, 7.5, 5, p.flowerMauve, p.flowerCream, 0.4)
  }
  else {
    drawFlower(ctx, -19, -11, 9.2, 5, p.flowerCream, p.flowerYellow, 0.2)
    drawFlower(ctx, 14, -12, 10, 8, p.flowerBlue, p.flowerPink, 0.5)
    drawFlower(ctx, 2, 13, 8.2, 5, p.flowerCream, p.flowerCoral, 0.3)
    drawFlower(ctx, 25, 8, 7.5, 5, p.flowerBlue, p.flowerYellow, 0.8)
  }
  ctx.restore()
}

/** Touffe d'herbe ronde style Slidelish, ancrée à la racine (x, y) et pliable au vent. */
export function drawGrassTuft(
  ctx: CanvasRenderingContext2D,
  variant: 0 | 1 | 2,
  x: number,
  y: number,
  scale: number,
  bend: number,
  p: Palette,
): void {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)
  const b = bend * 14
  ctx.fillStyle = variant === 2 ? p.grass2 : p.grass

  if (variant === 0) {
    // 3 brins ronds compacts
    ctx.beginPath()
    ctx.moveTo(-7, 0)
    ctx.bezierCurveTo(-11, -10, -14 + b * 0.7, -20, -10 + b * 0.9, -23)
    ctx.bezierCurveTo(-6, -25, -3 + b * 0.45, -16, -2, -8)
    ctx.bezierCurveTo(-1, -18, 0 + b * 0.8, -29, 3 + b * 1.1, -29)
    ctx.bezierCurveTo(7, -29, 6 + b * 0.55, -18, 5, -8)
    ctx.bezierCurveTo(7, -16, 11 + b * 0.6, -24, 15 + b * 0.9, -22)
    ctx.bezierCurveTo(18, -19, 12 + b * 0.45, -9, 7, 0)
    ctx.closePath()
    ctx.fill()
  }
  else if (variant === 1) {
    // Touffe un peu plus large
    ctx.beginPath()
    ctx.moveTo(-10, 0)
    ctx.bezierCurveTo(-16, -9, -20 + b * 0.65, -19, -15 + b * 0.85, -23)
    ctx.bezierCurveTo(-11, -26, -6 + b * 0.45, -17, -3, -9)
    ctx.bezierCurveTo(-3, -21, -2 + b * 0.85, -34, 2 + b * 1.15, -34)
    ctx.bezierCurveTo(7, -34, 8 + b * 0.6, -20, 6, -9)
    ctx.bezierCurveTo(10, -18, 15 + b * 0.65, -26, 20 + b * 0.95, -23)
    ctx.bezierCurveTo(23, -20, 17 + b * 0.5, -9, 10, 0)
    ctx.closePath()
    ctx.fill()
  }
  else {
    // Petite touffe + bouton jaune
    ctx.beginPath()
    ctx.moveTo(-6, 0)
    ctx.bezierCurveTo(-9, -8, -11 + b * 0.65, -15, -7 + b * 0.85, -18)
    ctx.bezierCurveTo(-4, -20, -1 + b * 0.4, -12, 0, -6)
    ctx.bezierCurveTo(2, -14, 4 + b * 0.75, -21, 8 + b * 0.95, -19)
    ctx.bezierCurveTo(11, -17, 9 + b * 0.45, -8, 5, 0)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = p.flowerYellow
    circle(ctx, 11 + b * 0.25, -5, 3.2)
  }
  ctx.restore()
}

/** Scarabée bleu rond (vue du dessus, orienté selon angle). */
export function drawBeetleBlue(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  scale: number,
  walkPhase: number,
  p: Palette,
  rare = false,
): void {
  const s = Math.sin(walkPhase) * 2.2
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)
  ctx.scale(scale, scale)

  // Pattes & antennes
  ctx.strokeStyle = p.ink
  ctx.lineWidth = 2.4
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(4, -7); ctx.lineTo(7 + s, -13)
  ctx.moveTo(-1, -8); ctx.lineTo(-1 - s, -14)
  ctx.moveTo(-6, -7); ctx.lineTo(-9 + s, -12)
  ctx.moveTo(4, 7); ctx.lineTo(7 - s, 13)
  ctx.moveTo(-1, 8); ctx.lineTo(-1 + s, 14)
  ctx.moveTo(-6, 7); ctx.lineTo(-9 - s, 12)
  ctx.moveTo(11, -3); ctx.lineTo(15, -6)
  ctx.moveTo(11, 3); ctx.lineTo(15, 6)
  ctx.stroke()

  // Carapace ronde
  ctx.fillStyle = rare ? p.rare : p.beetleBlue
  circle(ctx, -1, 0, 10)
  // Tête / pronotum foncé
  ctx.fillStyle = p.ink
  ctx.globalAlpha = 0.26
  ellipse(ctx, 8, 0, 4.5, 6)
  ctx.globalAlpha = 1
  ctx.fillStyle = rare ? p.rare : p.beetleBlue
  ellipse(ctx, 7.5, 0, 4.5, 5.5)
  ctx.fillStyle = p.ink
  ctx.globalAlpha = 0.35
  ctx.fillRect(-10, -0.8, 14, 1.6)
  ctx.globalAlpha = 1
  ctx.fillStyle = p.flowerCream
  circle(ctx, -4, -4.2, 1.8)
  circle(ctx, -4, 4.2, 1.8)
  circle(ctx, 10, -2, 1)
  circle(ctx, 10, 2, 1)
  ctx.restore()
}

/** Scarabée rouge allongé. */
export function drawBeetleRed(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  scale: number,
  walkPhase: number,
  p: Palette,
): void {
  const s = Math.sin(walkPhase) * 2
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)
  ctx.scale(scale, scale)

  ctx.strokeStyle = p.ink
  ctx.lineWidth = 2
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(5, -5); ctx.lineTo(9 + s, -11)
  ctx.moveTo(-1, -5.5); ctx.lineTo(-1 - s, -11.5)
  ctx.moveTo(-7, -5); ctx.lineTo(-10 + s, -10)
  ctx.moveTo(5, 5); ctx.lineTo(9 - s, 11)
  ctx.moveTo(-1, 5.5); ctx.lineTo(-1 + s, 11.5)
  ctx.moveTo(-7, 5); ctx.lineTo(-10 - s, 10)
  // Longues antennes recourbées
  ctx.moveTo(12, -2); ctx.quadraticCurveTo(18, -8, 14, -14)
  ctx.moveTo(12, 2); ctx.quadraticCurveTo(18, 8, 14, 14)
  ctx.stroke()

  ctx.fillStyle = p.beetleRed
  ctx.beginPath()
  ctx.roundRect(-14, -6, 22, 12, 6)
  ctx.fill()
  ctx.fillStyle = p.ink
  circle(ctx, 10, 0, 3.8)
  ctx.fillStyle = p.flowerYellow
  ctx.beginPath()
  ctx.roundRect(-9, -3.8, 6, 2, 1)
  ctx.roundRect(-9, 1.8, 6, 2, 1)
  ctx.fill()
  ctx.restore()
}

/** Scarabée biscornu (pinces asymétriques et bosses). */
export function drawBeetleGnarled(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  scale: number,
  walkPhase: number,
  p: Palette,
): void {
  const s = Math.sin(walkPhase) * 2
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)
  ctx.scale(scale, scale)

  ctx.strokeStyle = p.ink
  ctx.lineWidth = 2.2
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(4, -6); ctx.lineTo(8 + s, -12)
  ctx.moveTo(-2, -7); ctx.lineTo(-4 - s, -13)
  ctx.moveTo(-8, -5); ctx.lineTo(-13 + s, -9)
  ctx.moveTo(4, 6); ctx.lineTo(8 - s, 12)
  ctx.moveTo(-2, 7); ctx.lineTo(-4 + s, 13)
  ctx.moveTo(-8, 5); ctx.lineTo(-13 - s, 9)
  ctx.stroke()

  // Mandibules asymétriques
  ctx.fillStyle = p.ink
  ctx.beginPath()
  ctx.moveTo(8, -3); ctx.quadraticCurveTo(15, -9, 17, -4); ctx.quadraticCurveTo(12, -4, 9, -1); ctx.fill()
  ctx.beginPath()
  ctx.moveTo(8, 3); ctx.quadraticCurveTo(16, 10, 19, 4); ctx.quadraticCurveTo(13, 5, 9, 1); ctx.fill()

  ctx.fillStyle = p.beetleGnarled
  circle(ctx, -6, -4, 5.5)
  circle(ctx, -5, 4.5, 6)
  circle(ctx, 1, -4.5, 5)
  circle(ctx, 2, 4.5, 4.5)
  ellipse(ctx, 0, 0, 8.5, 7)
  ctx.fillStyle = p.flowerYellow
  circle(ctx, -4, -3.5, 1.7)
  circle(ctx, -3, 4, 1.9)
  ctx.restore()
}

/** Papillon Slidelish (ailes animées séparément du corps). */
export function drawButterfly(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  scale: number,
  flapPhase: number,
  variant: 'pink' | 'mauve',
  p: Palette,
): void {
  const wingScaleY = 0.24 + 0.76 * (0.5 + 0.5 * Math.cos(flapPhase))
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)
  ctx.scale(scale, scale)

  // Calque 1 : ailes (échelle Y indépendante du corps)
  ctx.save()
  ctx.scale(1, wingScaleY)
  ctx.fillStyle = variant === 'mauve' ? p.flowerMauve : p.butterflyWing
  // Paire supérieure
  ellipse(ctx, 4, -10, 8, 10, 0.24)
  ellipse(ctx, -6, -7, 6.5, 6, -0.24)
  // Paire inférieure
  ellipse(ctx, 4, 10, 8, 10, -0.24)
  ellipse(ctx, -6, 7, 6.5, 6, 0.24)
  if (variant === 'pink') {
    ctx.fillStyle = p.flowerYellow
    circle(ctx, 5.5, -13, 2.2)
    circle(ctx, 1, -8, 1.6)
    circle(ctx, -7, -7, 1.8)
    circle(ctx, 5.5, 13, 2.2)
    circle(ctx, 1, 8, 1.6)
    circle(ctx, -7, 7, 1.8)
  }
  ctx.restore()

  // Calque 2 : corps & antennes (stables)
  ctx.strokeStyle = p.butterflyBody
  ctx.lineWidth = 1.4
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(7, -1.5); ctx.quadraticCurveTo(11, -5, 13.5, -6)
  ctx.moveTo(7, 1.5); ctx.quadraticCurveTo(11, 5, 13.5, 6)
  ctx.stroke()
  ctx.fillStyle = p.butterflyBody
  ctx.beginPath()
  ctx.roundRect(-9, -2.5, 18, 5, 2.5)
  ctx.fill()
  ctx.restore()
}

/** Abeille ronde rayée (corps + ailes séparés). */
export function drawBee(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  scale: number,
  wingPhase: number,
  p: Palette,
): void {
  const flutter = 0.65 + 0.35 * Math.sin(wingPhase)
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)
  ctx.scale(scale, scale)

  // Corps rayé
  ctx.fillStyle = p.flowerYellow
  ellipse(ctx, 0, 0, 9, 6.5)
  ctx.fillStyle = p.ink
  ctx.fillRect(-5, -5.5, 3, 11)
  ctx.fillRect(0.5, -6, 3, 12)
  circle(ctx, 7.5, 0, 4.2)

  // Ailes légères
  ctx.save()
  ctx.scale(1, flutter)
  ctx.fillStyle = p.flowerCream
  ctx.globalAlpha = 0.85
  ellipse(ctx, -1, -8, 6, 3.8, -0.35)
  ellipse(ctx, -1, 8, 6, 3.8, 0.35)
  ctx.restore()
  ctx.restore()
}

/** Hérisson vu du dessus (museau pointu + éventail de piquants + petites pattes). */
export function drawHedgehog(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  scale: number,
  walkPhase: number,
  p: Palette,
): void {
  const step = Math.sin(walkPhase) * 2.2
  const bob = Math.cos(walkPhase * 2) * 0.7
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)
  ctx.scale(scale, scale)
  ctx.translate(0, bob)

  // Petites pattes qui trottinent
  ctx.fillStyle = p.ink
  ellipse(ctx, 5 + step, -9, 3.2, 2)
  ellipse(ctx, -6 - step, -8.5, 3.2, 2)
  ellipse(ctx, 5 - step, 9, 3.2, 2)
  ellipse(ctx, -6 + step, 8.5, 3.2, 2)

  // Museau & oreilles
  ctx.fillStyle = p.hedgehogSnout
  ctx.beginPath()
  ctx.moveTo(4, -8)
  ctx.bezierCurveTo(13, -6.5, 19, -2.5, 19, 0)
  ctx.bezierCurveTo(19, 2.5, 13, 6.5, 4, 8)
  ctx.closePath()
  ctx.fill()
  circle(ctx, 7.5, -7, 2.6)
  circle(ctx, 7.5, 7, 2.6)

  // Nez & yeux
  ctx.fillStyle = p.ink
  circle(ctx, 19, 0, 2.2)
  circle(ctx, 12.5, -3.2, 1.3)
  circle(ctx, 12.5, 3.2, 1.3)

  // Couronne de piquants (silhouette immédiatement reconnaissable)
  ctx.fillStyle = p.hedgehogQuill
  ctx.beginPath()
  const spikes = 13
  for (let i = 0; i <= spikes; i++) {
    const t = i / spikes
    const a = -Math.PI * 0.36 - t * Math.PI * 1.28
    const r = i % 2 === 0 ? 15.5 : 11.5
    const px = -2 + Math.cos(a) * r
    const py = Math.sin(a) * r * 0.92
    if (i === 0) ctx.moveTo(8, -7)
    ctx.lineTo(px, py)
  }
  ctx.lineTo(8, 7)
  ctx.quadraticCurveTo(5, 0, 8, -7)
  ctx.closePath()
  ctx.fill()

  // Touches de piquants clairs
  ctx.fillStyle = p.hedgehogSnout
  ctx.globalAlpha = 0.45
  circle(ctx, -5, 0, 1.5)
  circle(ctx, 0, -3.5, 1.3)
  circle(ctx, 0, 3.5, 1.3)
  ctx.restore()
}
