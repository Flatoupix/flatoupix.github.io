# Design system

## Intention

Tout le site est une prairie vue du dessus, dans l’esprit de la référence Slidelish (`garden-assets/reference-slidelish.png`) :
nuances de verts naturels, clairières plus claires, touffes d’herbe, buissons fleuris et rafales de vent.
Le contenu repose sur des cartels de papier posés sur l’herbe. Les titres autonomes sont découpés en fanions de papier opaque pour préserver le contraste sur l’herbe.
Le portrait occupe le premier plan de l’accueil, seul, dans son propre cadre.

## Tokens

Source unique : `app/assets/css/tokens.css`. Les utilitaires Tailwind (`bg-paper`, `text-ink-2`, `border-line`…) en dérivent
via `@theme inline`, ils suivent donc automatiquement le thème.

### Couleurs

#### Prairie (fond de page)

| Token | Clair | Nuit | Usage |
| --- | --- | --- | --- |
| `--meadow-1` | `#a8cf76` | `#22402a` | Herbe claire, haut de page |
| `--meadow-2` | `#8fbd5f` | `#1b3322` | Herbe de base (`background-color` de `html`) |
| `--meadow-3` | `#77a84c` | `#15291b` | Herbe plus dense, bas de page |
| `--meadow-4` | `#5e8f3d` | `#102015` | Creux, ombre des buissons dans le canvas |
| `--meadow-clearing` | `#c4df98` | `#2a4930` | Clairières, traits de vent |
| `--meadow-shadow` | `#2f5a2b` | `#030704` | Teinte de l’ombre portée des cartels |

La prairie est dessinée en CSS sur `html` (`main.css`) : dégradé linéaire de fond, clairières et creux en
dégradés radiaux, semis de petites fleurs en motif répété. Elle reste donc visible quand l’écosystème est arrêté
ou que le système demande moins d’animations. La nuit garde des verts profonds et désaturés, sans néon.

#### Cartels et texte

| Token | Clair | Nuit | Usage |
| --- | --- | --- | --- |
| `--ds-paper` | `#faf8f2` | `#131815` | Surface des cartels de lecture |
| `--ds-paper-2` | `#f0ebe0` | `#1c231e` | Surface secondaire, survol |
| `--ds-ink` | `#1d2720` | `#eef1e8` | Texte principal |
| `--ds-ink-2` | `#424e45` | `#c3ccc0` | Texte courant |
| `--ds-ink-3` | `#5c685d` | `#93a091` | Étiquettes, métadonnées |
| `--ds-line` | `#dbd5c5` | `#2d3830` | Filets, bordures |
| `--ds-accent` | `#256b41` | `#84c998` | Liens, statut, faction A |
| `--ds-signal` | `#b5472a` | `#ea9274` | IA, faction B |
| `--ds-rare` | `#8c6310` | `#e3bd66` | Spécimen rare |
| `--ds-cartel-shadow` | ombre verte | ombre sombre | Ombre portée des cartels |

Les couleurs de la flore et de la faune (`--garden-*`) reprennent la palette Slidelish, adoucie la nuit.

Le texte est toujours posé sur `--ds-paper` (ou `--ds-paper-2`), jamais sur la prairie : les contrastes texte/surface
restent ceux vérifiés par axe-core (WCAG 2.2 AA) dans les deux thèmes, y compris sur `/cv`.

### Typographie

| Rôle | Police | Classe |
| --- | --- | --- |
| Titres d'affiche | Bricolage Grotesque (variable, axe optique) | `.ds-display` |
| Titres | Bricolage Grotesque | `.ds-heading` |
| Texte | IBM Plex Sans | (par défaut) |
| Étiquettes de cartel, données | IBM Plex Mono, capitales espacées | `.ds-label` |

Polices auto-hébergées (Fontsource), sous-ensembles latin et latin étendu.

### Formes

- Les fanions `.ds-flag` portent les titres sans ombre. Sur l’accueil, Trajectoire partage le papier de ses étapes.
- Les cartes et ateliers alternent des rotations de −0,65° à +0,75° et des décalages de 0 à 4 px. Leurs images à 8 px du bord ont un rayon intérieur de 4 px.
- Sur mobile, une marge de 28 px laisse voir l’herbe. Le pied de page est un cartel centré limité à 68 rem.
- Les boutons de l’en-tête offrent au moins 44 × 44 px. Les titres utilisent `text-wrap: balance`, les textes courts `text-wrap: pretty`.
- Rayon des cartes `--ds-radius: 12px`.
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
| `SectionPage` | Gabarit éditorial des sections |

## Codes visuels de contribution

- **Vert (accent)** : travail de Pierre (code personnel, développement visuel, conception produit).
- **Terre cuite (signal)** : travail de l'IA (assisté, délégué à des agents).
- **Neutre** : contribution à préciser.

## Mouvement

- Les transitions d'interface restent courtes et fonctionnelles.
- Tout mouvement décoratif s'arrête avec `prefers-reduced-motion`.
- L'écosystème est la seule animation continue ; il est désactivable depuis l'en-tête.
- En mode vivant, le canvas `LivingLayer` peint la prairie plein écran derrière les cartels (moteur `app/engine/meadow.ts`,
  semis déterministe) : touffes, fleurs, buissons fleuris, rafales de vent qui couchent l’herbe puis font ployer les buissons.
  En thème sombre, les lucioles jaune-vert (`--garden-firefly`) remplacent les papillons et abeilles. Leur vol lent et leurs pulsations sont déphasés. Les vers luisants vert pâle (`--garden-glowworm`) pulsent plus lentement au sol. Les halos radiaux s’estompent près des obstacles.
  À l’arrêt, seule la prairie CSS reste visible. Sous `prefers-reduced-motion`, le vivant démarre arrêté et les lueurs restent figées en cas de réactivation.

## Contrôle de l'écosystème

Bouton de l'en-tête : `Vivant` → `Calme` (pas d'affrontements ni de reproduction, population réduite) → `Arrêté`.
Le Lab propose le même réglage sous forme de groupe de boutons radio.

## Illustration et médias

Le portrait fourni par Pierre est servi en WebP sans métadonnées, en 800 × 1000. Il est posé seul dans un cadre de papier par `PortraitHorizon.vue`, sans encart à côté ; sur mobile, le cadrage devient circulaire en CSS. Le fichier original reste hors du dépôt.

La station en pixel art générée avec ImageGen se charge à la demande dans la section du Lab. Deux tailles WebP de 560 et 960 pixels sont disponibles. La station donne accès au Lab au clavier comme au toucher.

Les images des jeux proviennent des démonstrations publiques. L’image d’Orchestrator est un schéma explicatif dessiné pour le site. Les cartes utilisent une alternative vide, la fiche détaillée présente la légende accessible.

L’aperçu Open Graph reprend le portrait en thème sombre à 1200 × 630, animations coupées. Pour le mettre à jour, lancer `npm run generate` puis `node scripts/build-share-image.mjs`, contrôler `public/og.png` et incrémenter la version de son URL dans `nuxt.config.ts` avant la vérification finale.
