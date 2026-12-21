# Design system

## Intention

Tout le site est une prairie vue du dessus, dans l’esprit de la référence Slidelish (`garden-assets/reference-slidelish.png`) et du style de mon jeu Koniwa (formes rondes, aplats francs sans contours, coins très arrondis, écriture manuscrite) :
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
| `--meadow-1` | `#c2e288` | `#22402a` | Herbe claire, haut de page |
| `--meadow-2` | `#aed676` | `#1b3322` | Herbe de base (`background-color` de `html`) |
| `--meadow-3` | `#9aca68` | `#15291b` | Herbe plus dense, bas de page |
| `--meadow-4` | `#8cc262` | `#102015` | Creux, ombre des buissons dans le canvas |
| `--meadow-clearing` | `#e3f4b8` | `#2a4930` | Clairières, traits de vent |
| `--meadow-shadow` | `#5d8a2c` | `#030704` | Teinte de l’ombre portée des cartels |

La prairie est dessinée en CSS sur `html` (`main.css`) : dégradé linéaire de fond, clairières et creux en
dégradés radiaux, semis de petites fleurs en motif répété. Elle reste donc visible quand l’écosystème est arrêté
ou que le système demande moins d’animations. La nuit garde des verts profonds et désaturés, sans néon.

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

Les couleurs de la flore et de la faune (`--garden-*`) reprennent la palette Slidelish, adoucie la nuit.

Le texte est toujours posé sur `--ds-paper` (ou `--ds-paper-2`), jamais sur la prairie : les contrastes texte/surface
restent ceux vérifiés par axe-core (WCAG 2.2 AA) dans les deux thèmes, y compris sur `/cv`.

### Typographie

| Rôle | Police | Classe |
| --- | --- | --- |
| Titres d'affiche | Caveat 700 (manuscrit) | `.ds-display` |
| Titres | Caveat 700 | `.ds-heading` |
| Texte | Patrick Hand 400 | (par défaut) |
| Étiquettes de cartel | Patrick Hand, sans capitales | `.ds-label` |
| Code | IBM Plex Mono | `font-mono` |

Polices auto-hébergées (Fontsource : `@fontsource/caveat`, `@fontsource/patrick-hand`, licence SIL OFL 1.1), sous-ensembles latin et latin étendu.
Patrick Hand n'a qu'une graisse : `font-synthesis-weight: none` évite le faux gras. La base typographique est relevée à 106,25 %
et `font-size-adjust: 0.5` agrandit Caveat, dont l'œil est petit.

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

## Illustration et médias

Le portrait fourni par Pierre est servi en WebP sans métadonnées, en 800 × 1000. Il est posé seul dans un cadre de papier par `PortraitHorizon.vue`, sans encart à côté ; sur mobile, le cadrage devient circulaire en CSS. Le fichier original reste hors du dépôt.

Les images des jeux proviennent des démonstrations publiques. L’image d’Orchestrator est un schéma explicatif dessiné pour le site. Les cartes utilisent une alternative vide, la fiche détaillée présente la légende accessible.

L’aperçu Open Graph reprend le portrait en thème sombre à 1200 × 630, animations coupées. Pour le mettre à jour, lancer `npm run generate` puis `node scripts/build-share-image.mjs`, contrôler `public/og.png` et incrémenter la version de son URL dans `nuxt.config.ts` avant la vérification finale.
