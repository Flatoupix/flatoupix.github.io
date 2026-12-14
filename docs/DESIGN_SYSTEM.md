# Design system

## Intention

Le portrait occupe le premier plan sur l’accueil. Les reliefs, la grille en perspective et le soleil strié donnent une tonalité synthwave à la composition. Les pages de lecture reprennent la palette et les repères obliques. Les couleurs vives restent réservées aux détails et aux actions.

## Tokens

Source unique : `app/assets/css/tokens.css`. Les utilitaires Tailwind (`bg-paper`, `text-ink-2`, `border-line`…) en dérivent
via `@theme inline`, ils suivent donc automatiquement le thème.

### Couleurs

| Token | Clair | Sombre | Usage |
| --- | --- | --- | --- |
| `--ds-paper` | `#faf9fc` | `#101123` | Fond |
| `--ds-paper-2` | `#efedf6` | `#1b1c33` | Fond secondaire, survol |
| `--ds-ink` | `#17172f` | `#f8f5ff` | Texte principal |
| `--ds-ink-2` | `#45445e` | `#cbc9df` | Texte courant |
| `--ds-ink-3` | `#65637c` | `#a5a3c2` | Étiquettes, métadonnées |
| `--ds-line` | `#dbd9e7` | `#363750` | Filets, bordures |
| `--ds-accent` | `#08697b` | `#66e4ea` | Liens, statut, faction A |
| `--ds-signal` | `#ae285e` | `#ff91bb` | IA, faction B |
| `--ds-rare` | `#a26705` | `#ffc265` | Spécimen rare |
| `--ds-flare` | `#ed487c` | `#ff6599` | Ponctuation décorative |
| `--ds-horizon` | `#7353c6` | `#b49bff` | Grille et contours |

Le dégradé `--ds-sunset` est utilisé pour les trois bandes obliques et le bouton du CV. Ce bouton conserve un texte foncé dans les deux thèmes.

Contrastes vérifiés par axe-core (WCAG 2.2 AA) dans les deux thèmes.

### Typographie

| Rôle | Police | Classe |
| --- | --- | --- |
| Titres d'affiche | Bricolage Grotesque (variable, axe optique) | `.ds-display` |
| Titres | Bricolage Grotesque | `.ds-heading` |
| Texte | IBM Plex Sans | (par défaut) |
| Étiquettes de cartel, données | IBM Plex Mono, capitales espacées | `.ds-label` |

Polices auto-hébergées (Fontsource), sous-ensembles latin et latin étendu.

### Formes

- Rayon des cartes `--ds-radius: 12px`.
- Surfaces : `.ds-surface` (fond opaque + filet). Elles garantissent la lisibilité devant l'écosystème.
- Mesure de lecture : `.ds-prose`, 68 caractères.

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

- **Turquoise (accent)** : travail de Pierre (code personnel, développement visuel, conception produit).
- **Rose (signal)** : travail de l'IA (assisté, délégué à des agents).
- **Neutre** : contribution à préciser.

## Mouvement

- Les transitions d'interface restent courtes et fonctionnelles.
- Tout mouvement décoratif s'arrête avec `prefers-reduced-motion`.
- L'écosystème est la seule animation continue ; il est désactivable depuis l'en-tête.

## Contrôle de l'écosystème

Bouton de l'en-tête : `Vivant` → `Calme` (pas d'affrontements ni de reproduction, population réduite) → `Arrêté`.
Le Lab propose le même réglage sous forme de groupe de boutons radio.

## Illustration et médias

Le portrait fourni par Pierre est servi en WebP sans métadonnées, en 800 × 1000. Le cadrage circulaire est réalisé en CSS dans `PortraitHorizon.vue`. Le décor SVG reste statique et masqué aux lecteurs d’écran. Le fichier original reste hors du dépôt.

La station en pixel art générée avec ImageGen se charge à la demande dans la section du Lab. Deux tailles WebP de 560 et 960 pixels sont disponibles. La station donne accès au Lab au clavier comme au toucher.

Les images des jeux proviennent des démonstrations publiques. L’image d’Orchestrator est un schéma explicatif dessiné pour le site. Les cartes utilisent une alternative vide, la fiche détaillée présente la légende accessible.

L’aperçu Open Graph reprend le portrait en thème sombre à 1200 × 630, animations coupées. Pour le mettre à jour, lancer `npm run generate` puis `node scripts/build-share-image.mjs`, contrôler `public/og.png` et incrémenter la version de son URL dans `nuxt.config.ts` avant la vérification finale.
