# Design system

## Intention

Un **musée de sciences naturelles numérique** : des cartels sobres, une typographie éditoriale affirmée, des spécimens
numérotés, et un écosystème miniature qui vit dans les marges. Pas de néon, pas de dégradé violet, pas de faux terminal.

## Tokens

Source unique : `app/assets/css/tokens.css`. Les utilitaires Tailwind (`bg-paper`, `text-ink-2`, `border-line`…) en dérivent
via `@theme inline`, ils suivent donc automatiquement le thème.

### Couleurs

| Token | Clair | Sombre | Usage |
| --- | --- | --- | --- |
| `--ds-paper` | `#fafaf6` | `#111416` | Fond, surfaces opaques |
| `--ds-paper-2` | `#f0f1eb` | `#191d20` | Fond secondaire, survol |
| `--ds-ink` | `#151c1c` | `#ece6da` | Texte principal |
| `--ds-ink-2` | `#424c4d` | `#c3bdb0` | Texte courant |
| `--ds-ink-3` | `#606969` | `#959083` | Étiquettes, métadonnées |
| `--ds-line` | `#d6dbd5` | `#2d3337` | Filets, bordures |
| `--ds-accent` | `#1d6b57` | `#6cc3a3` | Vert de spécimen : liens, statut, faction A |
| `--ds-signal` | `#b9461f` | `#ee8a60` | Orange de signal : IA, faction B |
| `--ds-rare` | `#a9780a` | `#e3b341` | Spécimen rare (écosystème) |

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

- **Vert (accent)** : travail de Pierre (code personnel, développement visuel, conception produit).
- **Orange (signal)** : travail de l'IA (assisté, délégué à des agents).
- **Neutre** : contribution à préciser.

## Mouvement

- Les transitions d'interface restent courtes et fonctionnelles.
- Tout mouvement décoratif s'arrête avec `prefers-reduced-motion`.
- L'écosystème est la seule animation continue ; il est désactivable depuis l'en-tête.

## Contrôle de l'écosystème

Bouton de l'en-tête : `Vivant` → `Calme` (pas d'affrontements ni de reproduction, population réduite) → `Arrêté`.
Le Lab propose le même réglage sous forme de groupe de boutons radio.

## Illustration et médias

La station en pixel art est une illustration originale générée avec ImageGen. Deux tailles WebP de 560 et 960 pixels sont disponibles. La station donne accès au Lab au clavier comme au toucher. Le robot du favicon et les explorateurs en Canvas reprennent sa visière et son antenne. La couleur décorative `--ds-flare` (#f66b24) est réservée aux repères graphiques.

Les images des jeux proviennent des démonstrations publiques. L’image d’Orchestrator est un schéma explicatif dessiné pour le site. Les cartes utilisent une alternative vide, la fiche détaillée présente la légende accessible. L’aperçu Open Graph est une capture de l’accueil en thème clair, animations coupées, 1200 × 630.
