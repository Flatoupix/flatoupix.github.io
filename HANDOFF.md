# HANDOFF — Refonte « Jardin vivant » (`flatoupix.github.io`)

> Document de passation versionné sur la branche `feat/garden-v2` (hors `main`, aucun déploiement Pages déclenché) pour reprise multi-agents (Claude + Orchestrator, Codex, Antigravity).
> À supprimer ou archiver dans `docs/` avant le merge final sur `main`.

---

## 1. Prompt de reprise (prêt à coller dans Claude / Orchestrator)

```text
Lis d'abord HANDOFF.md, AGENTS.md et CLAUDE.md à la racine du dépôt flatoupix.github.io
(branche feat/garden-v2), et regarde l'image de référence garden-assets/reference-slidelish.png
ainsi que garden-assets/exports/planche-assets.png.

Tu reprends le portfolio Nuxt 4 / Vue 3 / TypeScript / Canvas 2D de Pierre Nowak
à partir du travail déjà commité sur cette branche (v1.3-draft).

Objectif : passer de la v1.3-draft à la v2.0 validée par Pierre :
1. Supprimer l'encart jardin séparé à côté du portrait (GardenStage.client.vue) :
   TOUT le fond du site devient une vraie prairie verte (nuances de verts, légers dégradés
   organiques / clairières, buissons, fleurs, rafales de vent), tout en gardant les blocs
   de lecture, cartes et CV parfaitement lisibles (contraste WCAG 2.2 AA en jour et nuit sobre).
2. Créer une expérience interactive façon Bruno Simon (vue du dessus 2D avec des insectes
   au lieu de la voiture) : insecte pilotable (clavier flèches/WASD, clic, doigt), buissons
   qui frémissent au passage, clairières reliées aux projets, sans jamais cacher ni bloquer
   l'accès en 1 clic au CV et aux projets.
3. Ajouter un bouton discret (« un peu caché pour ceux qui fouillent ») qui bascule dans un
   mode Prairie plein écran dédié au jeu : explorer, débusquer dans les buissons, attraper et
   collectionner des insectes/créatures avec niveaux de rareté (carnet persistant localStorage).
4. Animer toute la faune de la planche Slidelish (3 scarabées, papillon, abeille, mille-pattes,
   serpent, hérisson) en réutilisant garden-assets/svg/ et app/engine/ (sans importer Vue/Nuxt
   dans app/engine/).
5. Remplacer public/images/chromavore.webp par une capture en pleine action synthwave
   (plus représentative que l'écran de début actuel).

Contraintes strictes :
- Node >= 22.22.3 (voir .nvmrc) et NUXT_TELEMETRY_DISABLED=1.
- Respecter AGENTS.md (confidentialité, app-ads.txt, routes réservées, zéro son auto,
  prefers-reduced-motion, séparation app/engine).
- Valider systématiquement avec `npm run verify` (lint, typecheck, vitest, nuxt generate,
  check:privacy, check:links, playwright e2e + axe-core).
- Ne jamais merger sur `main` ni déployer sans validation visuelle explicite de Pierre
  (captures bureau + mobile).
- Tutoyer Pierre dans toutes les réponses.
```

---

## 2. Historique versionné

### `v0.1` — Base historique (`1f94370`, `main`)
- Page statique initiale, `.nojekyll` et `app-ads.txt` AdMob (à conserver impérativement à la racine).

### `v1.0` — Living Portfolio initial (`281bdf4` / PR #1, `main`, Claude Code + Codex)
- Site **Nuxt 4.7 + Vue 3.5 + Tailwind CSS 4 + `@nuxt/content` + TypeScript**.
- 14 fiches projets (`content/projects/*.md`), sections éditoriales, `/cv` imprimable + PDF (`public/cv/pierre-nowak-cv.pdf`), `/games/crazy-popping-catz`.
- Moteur générique **Canvas 2D** dans `app/engine/` (`FixedLoop`, `World`, `SpatialHash`, `Director`, `behaviors`, `species`, `presets`), découpé en marges (`LivingLayer.client.vue`) et terrarium `/lab` (`LabEcosystem.client.vue`), initialement peuplé de robots, bactéries, bâtisseurs et drones.
- Chaîne `npm run verify` : ESLint, `nuxt typecheck`, Vitest, `nuxt generate`, `check:privacy`, `check:links`, Playwright E2E + Axe-core WCAG 2.2 AA (Desktop Chrome + Mobile Pixel 7).
- Règles projet définies dans `AGENTS.md`, `CLAUDE.md` et `docs/`.

### `v1.1` — Harmonisation éditoriale (`9f39d69` / PR #2, `main`, Codex)
- Actualisation du profil front-end, du parcours, du CV PDF et des métadonnées Open Graph.

### `v1.2` — Portrait & palette crépusculaire (`d35225a` / PR #3, `main`, Codex)
- Intégration du portrait `public/images/pierre-nowak.webp` (800×1000) dans `PortraitHorizon.vue`.
- Décor synthwave (soleil strié, montagnes violettes, grille perspective, dégradé `--ds-sunset`), palettes Aube / Crépuscule, station Lab pixel art (`FieldStation.vue`).

### `v1.3-draft` — Première proposition « Jardin vivant » (présente sur `feat/garden-v2`, Antigravity)
- **Référence artistique fournie par Pierre** : `garden-assets/reference-slidelish.png` (Slidelish — vue du dessus, silhouettes rondes, aplats francs sans contours, couleurs vives, éléments séparés).
- **Kit d'assets livré dans `garden-assets/`** :
  - `palette.json` : palette commune Slidelish (jour + nuit sobre).
  - `svg/` (24 SVG éditables à plat, échelle et angle communs) : 3 buissons (`bush-round`, `bush-spread`, `bush-star`), 4 grappes de fleurs superposables (`flowers-yellow`, `flowers-coral`, `flowers-mauve`, `flowers-cream`), 3 touffes (`grass-tuft-1..3`), `soil-patches`, `fruit-tree`, 3 scarabées (`beetle-blue`, `beetle-red`, `beetle-gnarled`), `butterfly-body`/`butterfly-wings`/`butterfly`, `bee-body`/`bee-wings`/`bee`, `centipede`, `snake`, `hedgehog`.
  - `planche-assets.svg` et `exports/planche-assets.png` (avec bande de test de silhouettes sans couleur).
  - `exports/` : PNG transparents numérotés à cadrage/ancrage stables + GIF d'aperçu pour 5 boucles (`butterfly/`, `beetle-blue/`, `hedgehog/`, `grass-gust/`, `bush-sway/`).
  - `PIXEL-COMPOSER.md` : aucun `.pxc` existant ni appli Pixel Composer sur la machine source ; aucun faux `.pxc` fabriqué, schéma exact des nœuds/connexions/exports documenté.
- **Refonte web livrée sur la branche** :
  - Retrait complet du synthwave et des robots (`tokens.css`, `main.css`, `PortraitHorizon.vue`, `FieldStation.vue`, `ProfileLinks.vue`, `SiteHeader.vue`, `public/favicon.svg`).
  - Moteur Canvas 2D jardin : `app/engine/render/garden-shapes.ts`, `app/engine/garden-scene.ts`, `app/engine/render/canvas2d.ts`, `app/engine/species/index.ts`, `app/engine/presets.ts`.
  - Marges strictement clippées hors texte, captures de jeux non recolorées (Chromavore conservé néon), Lab passé à la faune du jardin.
  - `npm run verify` validé à 100 % : 112 tests unitaires (dont `tests/unit/garden-scene.test.ts`), 56 routes générées, 595 liens valides, 91 tests Playwright E2E + Axe-core WCAG 2.2 AA (clair + nuit + `prefers-reduced-motion`).

---

## 3. Retours de Pierre sur `v1.3-draft` → Cible `v2.0`

### À garder
- Direction **Slidelish** (`garden-assets/reference-slidelish.png`) : aplats francs, formes rondes, fleurs colorées, créatures animables.
- Zéro synthwave sur l'habillage du site ; captures des jeux non recolorées.
- Accessibilité, `prefers-reduced-motion`, zéro son auto, liens CV/projets toujours accessibles sans jouer.

### À transformer pour la `v2.0`
1. **Retirer l'encart jardin à côté du portrait** (`app/components/living/GardenStage.client.vue`) : cet encart isolé ne se justifie pas à côté de la photo ; **tout le site devient le jardin**.
2. **Passer du fond blanc/papier à une vraie prairie verte plein site** :
   - Nuances de verts naturels, légers dégradés/clairières, zones de buissons, fleurs, fraîcheur, rafales de vent visibles sur toute la page.
   - Les blocs de contenu (hero, portrait, cartes projets, `.ds-prose`, CV) restent très lisibles sur des surfaces contrastées posées sur la prairie (WCAG 2.2 AA en jour + nuit sobre).
3. **Expérience interactive façon Bruno Simon (version insectes 2D)** :
   - Insecte pilotable directement dans la prairie (flèches/WASD, clic ou doigt) avec inertie douce.
   - Buissons qui frémissent au passage et libèrent des créatures ou révèlent des raccourcis/clairières vers les projets, **sans jamais masquer ni bloquer les liens classiques vers les projets et le CV**.
4. **Bouton discret « Prairie » + jeu de capture & collection** :
   - Un petit bouton discret (un peu caché pour ceux qui fouillent) bascule vers un **mode prairie plein écran** consacré uniquement au jeu.
   - Attraper et collectionner les créatures par **rareté** dans un carnet persistant (`localStorage`, évolution de `app/composables/useObservationLog.ts`) :
     - *Communs* : Scarabée bleu rond, Abeille, Papillon rose à pois jaunes.
     - *Peu communs* : Scarabée rouge allongé, Mille-pattes, Serpent vert.
     - *Rares* : Scarabée biscornu, Papillon mauve, Hérisson.
     - *Secret* : Spécimen doré (ou nocturne).
   - Animer les 8 créatures dans le Canvas (ondulation du serpent, pattes/segments du mille-pattes, ailes rapides de l'abeille, etc.).
5. **Nouvelle capture Chromavore (`public/images/chromavore.webp`)** :
   - Remplacer la capture actuelle (début de partie trop sobre) par une image en pleine action synthwave qui montre l'ampleur du jeu.
6. **Docs & Open Graph (après validation visuelle)** :
   - Mettre à jour `docs/DESIGN_SYSTEM.md`, `docs/PROJECT_VISION.md`, `docs/ARCHITECTURE.md` et régénérer `public/og.png` (`scripts/build-share-image.mjs`).

---

## 4. Découpage conseillé pour l'orchestrateur multi-modèles

| Lot | Périmètre | Profil modèle conseillé | Validation |
| --- | --- | --- | --- |
| **Lot 1 — DA Prairie & Lisibilité** | Retirer `GardenStage` en encart, passer tout le fond en prairie verte nuancée (+ nuit sobre), surfaces de lecture contrastées. | Raisonnement élevé (Claude Opus/Sonnet ou Pro) | Captures bureau/mobile/nuit + Axe-core 0 erreur. |
| **Lot 2 — Moteur Prairie & Pilotage** | Étendre `app/engine/` (pur TS) : prairie plein écran, insecte pilotable (clavier/clic/doigt), buissons réactifs, rafales, animations des 8 créatures. | Pro / Codex raisonnement élevé | Vitest déterministe + `prefers-reduced-motion` OK. |
| **Lot 3 — Mode Prairie & Collection** | Bouton discret plein écran, débusquage/capture, raretés et carnet persistant (`localStorage`). | Claude Sonnet / Opus | Playwright E2E (clavier + mobile + persistance). |
| **Lot 4 — Médias & Finitions** | Capture Chromavore en pleine action, mise à jour `docs/` + `public/og.png`, nettoyage de `HANDOFF.md` avant PR sur `main`. | Modèle rapide / Flash ou Codex | `npm run verify` 100 % vert + accord visuel de Pierre. |
