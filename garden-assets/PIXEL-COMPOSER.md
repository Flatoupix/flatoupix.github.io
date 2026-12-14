# Reprise des boucles dans Pixel Composer

> **État vérifié sur cette machine** : aucun fichier `.pxc` existant n’a été trouvé dans le dépôt ni dans le dossier parent, et Pixel Composer n’est pas installé dans `/Applications` ni accessible en CLI. Conformément à la consigne, aucun faux `.pxc` n’a été fabriqué. Ce document donne le graphe exact, les connexions et les réglages à reproduire dans l’application à partir des PNG transparents livrés.

## 1. Boucle « Battement d’ailes du papillon » (8 frames, 128×128, ancrage 64×64)

### Entrées
- `exports/butterfly/butterfly-body.png` (128×128, RGBA, statique)
- `exports/butterfly/butterfly-wings-01.png` (128×128, RGBA, ailes ouvertes — ou la séquence complète `01..08`)

### Graphe de nœuds (2 options)

#### Option A — Recréer le battement de manière procédurale (éditable en courbe)
1. **Image** (`body_in`) → charger `exports/butterfly/butterfly-body.png`.
2. **Image** (`wings_in`) → charger `exports/butterfly/butterfly-wings-01.png`.
3. **Transform** (`wings_flap`) :
   - **Surface** ← `wings_in.Surface`
   - **Anchor** : `0.5, 0.5` (pixel `64, 64`, axe du thorax)
   - **Scale X** : `1.0` (constant)
   - **Scale Y** : animé sur 8 frames (timeline **Length = 8**, **Framerate = 12 fps**, **Loop = On**) :
     - Frame 0 : `1.00`
     - Frame 1 : `0.80`
     - Frame 2 : `0.45`
     - Frame 3 : `0.20` (ailes repliées)
     - Frame 4 : `0.45`
     - Frame 5 : `0.80`
     - Frame 6 : `1.00`
     - Frame 7 : `0.94`
   - **Interpolation** : `Smooth` (ou `Linear` pour garder le rythme sec Flash).
   - **Oversample / Sample Mode** : `Clamp`, anti-aliasing `Off` ou `Bilinear` selon le rendu voulu.
4. **Blend** (`compose_butterfly`) — *uniquement pour la prévisualisation composite* :
   - **Background** ← `wings_flap.Surface`
   - **Foreground** ← `body_in.Surface`
   - **Blend Mode** : `Normal`, **Opacity** : `1.0`
5. **Export** (`export_wings_seq`) :
   - **Surface** ← `wings_flap.Surface` (ailes seules pour garder les calques séparés)
   - **Format** : `PNG Sequence` (`butterfly-wings-%02d.png`), **Background** : transparent (`alpha = 0`), **Size** : `128×128`.
6. **Export** (`export_preview_gif`) :
   - **Surface** ← `compose_butterfly.Surface`
   - **Format** : `GIF`, **Framerate** : `12`, **Loop** : infini.

#### Option B — Importer directement la séquence PNG pré-rendue
1. **Image Animated / Sequence** → sélectionner `exports/butterfly/butterfly-wings-01.png`..`08.png` (`128×128`).
2. Chaîner un nœud **Palette / Hue Shift** si tu veux décliner une variante mauve (façon second papillon Slidelish) sans retoucher les SVG.
3. Relier au nœud **Export** en `PNG Sequence` ou `Sprite Sheet` horizontal (`1024×128`, 8 colonnes × 1 ligne).

---

## 2. Boucle « Graines et pétales dans le vent » (particules bouclables, 160×160, 24 frames)

Utile pour enrichir les rafales sans surcharger les SVG de base :

1. **Draw Shape** (`seed_sprite`) :
   - **Size** : `16×16`
   - **Shape** : `Ellipse` (`8×4`, couleur `#FFF7DF` crème ou `#FFEB1C` pollen)
2. **Particle** (`wind_particles`) :
   - **Surface** ← `seed_sprite.Surface`
   - **Dimension** : `160×160`
   - **Spawn Type** : `Stream`, **Amount** : `1` toutes les 3 frames, **Loopable** : `True` (cocher **Loop Simulation** dans les propriétés du nœud Particle)
   - **Spawn Area** : rectangle sur le bord gauche (`x = -8..8`, `y = 20..140`)
   - **Direction** : `-8°` à `+12°` (vers la droite)
   - **Speed** : `2.2` à `3.6 px/frame`
   - **Gravity** : `0.02`
   - **Wiggle / Turbulence** : amplitude `0.6`, fréquence `0.25` (oscillation douce de brise)
   - **Rotation** : aléatoire `0..360°`, vitesse angulaire `-6°..+6°/frame`
   - **Scale over life** : `0.6 → 1.0 → 0.0` (fondu propre en sortie)
   - **Life** : `18..24` frames
   - **Seed** : `2026` (fixe pour un export reproductible)
3. **Export** (`export_wind_seeds`) :
   - **Surface** ← `wind_particles.Surface`
   - **Format** : `PNG Sequence` (`wind-seeds-%02d.png`), fond transparent, `160×160`, 24 frames à 12 fps.

---

## 3. Convention d’ancrage des autres boucles livrées

| Dossier | Dimensions | Frames | Ancrage | Calques séparés |
| --- | --- | --- | --- | --- |
| `exports/butterfly/` | `128×128` | 8 | Centre `(64, 64)` | `butterfly-body.png` + `butterfly-wings-01..08.png` |
| `exports/beetle-blue/` | `128×128` | 6 | Centre `(64, 64)` | `beetle-blue-01..06.png` |
| `exports/hedgehog/` | `128×128` | 6 | Centre `(64, 64)` | `hedgehog-01..06.png` |
| `exports/grass-gust/` | `160×160` | 8 | Racine `(80, 124)` | `grass-gust-01..08.png` |
| `exports/bush-sway/` | `160×160` | 8 | Base `(80, 108)` | `bush-round-01..08.png` + `flowers-yellow-01..08.png` |
