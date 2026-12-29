# Design system

## Intention

Tout le site est posé sur le décor de mon jeu Koniwa : un vallon vu du dessus, un sentier de sable, des lisières de buissons fleuris, un buisson curieux qui cligne des yeux et les insectes du jeu.
On reprend de Koniwa ses formes rondes, ses aplats francs sans contours et ses couleurs, mais pas sa police : le portfolio garde sa propre typographie.
Le contenu repose sur des cartels de papier posés sur l’herbe. Les titres autonomes sont découpés en fanions de papier opaque pour préserver le contraste sur l’herbe.
Le portrait occupe le premier plan de l’accueil, seul, dans son propre cadre.

## Tokens

Source unique : `app/assets/css/tokens.css`. Les utilitaires Tailwind (`bg-paper`, `text-ink-2`, `border-line`…) en dérivent
via `@theme inline`, ils suivent donc automatiquement le thème.

### Couleurs

#### Décor Koniwa (fond de page)

| Tokens | Usage |
| --- | --- |
| `--scene-sky-1` à `--scene-sky-6` | Dégradé vertical du vallon, mêmes arrêts en CSS et sur le canvas |
| `--scene-path-1`, `--scene-path-2` | Sable du sentier |
| `--scene-bush`, `--scene-bush-deep`, `--scene-foliage-1` à `-3`, `--scene-fleck`, `--scene-shade` | Buissons et feuillage des lisières |
| `--scene-petal-*`, `--scene-ground-*`, `--scene-tuft` | Fleurs, taches du sol, herbe |
| `--scene-ray`, `--scene-pollen`, `--scene-eye`, `--scene-pupil` | Rayons, pollen, regard du buisson curieux |
| `--scene-edge-left`, `--scene-edge-right` | Lisières SVG du fond CSS |
| `--meadow-wind`, `--meadow-shadow` | Traits de vent, teinte de l’ombre portée des cartels |

Chaque token a une valeur de jour (celles du jeu) et une valeur de nuit, en verts profonds et sans néon. Les couleurs `--scene-*` s’écrivent en `#rrggbb` ou `#rrggbbaa`, format attendu par le canvas et par le script d’export.

Le fond de `html` (`main.css`) superpose le dégradé et les deux lisières de `public/decor`. Il reste donc visible quand l’écosystème est arrêté
ou que le système demande moins d’animations. Après une modification de `app/engine/koniwa/scene.ts` ou des tokens `--scene-*`, relancer `node scripts/build-decor.mjs`.

#### Cartels et texte

| Token | Clair | Nuit | Usage |
| --- | --- | --- | --- |
| `--ds-paper` | `#faf8f2` | `#141916` | Surface des cartels de lecture |
| `--ds-paper-2` | `#f1ede2` | `#1d2520` | Surface secondaire, survol |
| `--ds-ink` | `#222b24` | `#eef1e8` | Texte principal |
| `--ds-ink-2` | `#424e45` | `#c3ccc0` | Texte courant |
| `--ds-ink-3` | `#5c685d` | `#93a091` | Étiquettes, métadonnées |
| `--ds-line` | `#dbd5c5` | `#2d3830` | Filets, bordures |
| `--ds-accent` | `#256b41` | `#7ec492` | Liens, statut, faction A |
| `--ds-signal` | `#b5472a` | `#e88b6d` | IA, faction B |
| `--ds-rare` | `#8c6310` | `#e3bd66` | Spécimen rare |
| `--ds-cartel-shadow` | ombre verte | ombre sombre | Ombre portée des cartels |

Les couleurs de la flore et de la faune (`--garden-*`) colorent les graines, les buissons qui poussent et la scène autonome `garden-scene`, adoucies la nuit.

Le texte est toujours posé sur `--ds-paper` (ou `--ds-paper-2`), jamais sur la prairie : les contrastes texte/surface
restent ceux vérifiés par axe-core (WCAG 2.2 AA) dans les deux thèmes, y compris sur `/cv`.

### Typographie

| Rôle | Police | Classe |
| --- | --- | --- |
| Titres d'affiche | Bricolage Grotesque 650 | `.ds-display` |
| Titres | Bricolage Grotesque 600 | `.ds-heading` |
| Texte | IBM Plex Sans 400 à 600 | (par défaut) |
| Étiquettes de cartel | IBM Plex Sans, sans capitales | `.ds-label` |
| Code | IBM Plex Mono | `font-mono` |

Polices auto-hébergées (Fontsource, licence SIL OFL 1.1).

### Formes

- Les galets `.ds-flag` (pilule de papier, ombre douce) portent les titres autonomes. Sur l’accueil, Trajectoire partage le papier de ses étapes.
- Plus de rotations ni d'outlines : cartes et ateliers sont posés droit, en aplats, avec une ombre douce. Leurs images à 12 px du bord ont un rayon intérieur de `--ds-radius` − 12 px.
- Sur mobile, une marge de 28 px laisse voir l’herbe. Le pied de page est un cartel centré limité à 68 rem.
- Les boutons et liens d’action sont ronds (pilule) et font au moins 48 px de haut (`--ds-tap`) ; les champs de filtre utilisent `.ds-field`. Les titres utilisent `text-wrap: balance`, les textes courts `text-wrap: pretty`.
- Rayons : cartels `--ds-radius: 28px`, éléments internes `--ds-radius-sm: 18px`, boutons et étiquettes `--ds-radius-pill`.
- Cartels : `.ds-cartel` et tout bloc `[data-living-obstacle]` reçoivent un papier opaque uni, le rayon `--ds-radius`,
  l’ombre `--ds-cartel-shadow` et une marge intérieure (un utilitaire `p-*` l’emporte au besoin). L’en-tête, le pied de page,
  `.ds-prose`, la feuille `.cv-sheet` et le fil d’Ariane des fiches projets sont aussi des cartels.
- Surfaces : `.ds-surface` (fond opaque + filet) pour les cartes et les panneaux. Elles garantissent la lisibilité devant l'écosystème.
- Mesure de lecture : `.ds-prose`, 68 caractères, sur son propre cartel.
- À l’impression, `/cv` revient sur fond blanc, sans prairie ni ombre.

## Composants

| Composant | Rôle |
| --- | --- |
| `UiStatus` | Statut d'avancement + jauge de maturité en sept crans |
| `UiTag` | Étiquette (`neutral`, `accent` pour le travail humain, `signal` pour l'IA) |
| `UiSectionHeading` | Surtitre + titre + chapeau |
| `UiArrowLink` | Lien d'action, interne (→) ou externe (↗) |
| `ProjectCard` | Cartel de projet : numéro de figure, statut, domaines, contribution |
| `PlayButton` | Lance un jeu dans `/jouer/<slug>`. Réservé aux projets qui ont une version web |
| `SectionPage` | Gabarit éditorial des sections |

## Codes visuels de contribution

- **Vert (accent)** : travail de Pierre (code personnel, développement visuel, conception produit).
- **Terre cuite (signal)** : travail de l'IA (assisté, délégué à des agents).
- **Neutre** : contribution à préciser.

## Mouvement

- Les transitions d'interface restent courtes et fonctionnelles.
- Tout mouvement décoratif s'arrête avec `prefers-reduced-motion`.
- L'écosystème est la seule animation continue ; il est désactivable depuis l'en-tête.
- En mode vivant, `LivingLayer` empile deux canvas derrière les cartels. Le premier reçoit le décor fixe, repeint seulement au redimensionnement ou au changement de thème.
  Le second anime l’herbe au vent, les rayons, le pollen, le regard du buisson (il suit la souris) et les insectes (`app/engine/koniwa`).
- Les insectes sont les dessins SVG de Koniwa : hoplie bleue, abeille, lucane, coccinelle, souci, paon-du-jour, machaon, argus bleu (rare) et hérisson (caché).
  En thème sombre, les lucioles (`--garden-firefly`) et les vers luisants (`--garden-glowworm`) apparaissent, les abeilles se cachent et le petit sphinx de la vigne remplace les papillons. Les halos s’estompent près des obstacles.
  À l’arrêt, seul le décor CSS reste visible. Sous `prefers-reduced-motion`, le vivant démarre arrêté et les lueurs restent figées en cas de réactivation.

## Contrôle de l'écosystème

Bouton de l'en-tête : `Vivant` → `Calme` (pas d'affrontements ni de reproduction, population réduite) → `Arrêté`.

## Illustration et médias

Le portrait fourni par Pierre est servi en WebP sans métadonnées, en 800 × 1000. Il est posé seul dans un cadre de papier par `PortraitHorizon.vue`, sans encart à côté ; sur mobile, le cadrage devient circulaire en CSS. Le fichier original reste hors du dépôt.

Chaque projet a une image. La plupart sont des captures du projet lancé pour l’occasion. Celles de Crazy Popping Catz et de Slidelish sont assemblées à partir des images du jeu, l’image d’Orchestrator est un schéma dessiné pour le site et celle de Local Model Hub reprend la sortie de la commande. Les cartes utilisent une alternative vide, la fiche détaillée présente la légende accessible.

L’aperçu Open Graph reprend le portrait en thème sombre à 1200 × 630, animations coupées. Pour le mettre à jour, lancer `npm run generate` puis `node scripts/build-share-image.mjs` (`CHROMIUM_PATH` désigne un autre Chromium au besoin), contrôler `public/og.png` et incrémenter la version de son URL dans `nuxt.config.ts` avant la vérification finale.
