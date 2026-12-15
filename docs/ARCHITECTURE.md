# Architecture

## Principes

1. **Trois couches strictement séparées** : contenus (`content/`), interface (`app/components`, `app/pages`), moteur de simulation (`app/engine`).
2. **Statique d'abord** : toutes les routes sont prérendues (`nuxt generate`). Les données de Nuxt Content sont embarquées dans les payloads ; la base SQLite côté navigateur n'est chargée que si une requête n'a pas été prérendue.
3. **Le site fonctionne sans l'écosystème** : il est chargé après l'affichage, désactivable et arrêté par défaut quand le système demande moins d'animations.
4. **Ce qui peut être pur l'est** : filtres, libellés et moteur n'importent ni Vue ni Nuxt, et sont testés unitairement.

## Contenus

`content.config.ts` déclare trois collections validées par schéma :

| Collection | Source | Rôle |
| --- | --- | --- |
| `projects` | `content/projects/*.md` | Fiches projets : statut, domaines, technologies, modes de contribution, rôles humain et IA, visibilité du dépôt |
| `cv` | `content/cv/cv.yml` | Expériences, formations et compétences pour le CV et le parcours |
| `pages` | `content/pages/*.md` | Textes des sections (Engineering, Agentic, Labs, Parcours, Contact) |

Les routes françaises (`/projets/<slug>`) sont dérivées des chemins de contenu (`/projects/<slug>`) par `projectRoute()`.

Les invariants éditoriaux (pas de lien vers un dépôt privé, contribution inconnue signalée, code délégué jamais présenté comme personnel) sont vérifiés par `tests/unit/content-integrity.test.ts`.

## Interface

| Dossier | Contenu |
| --- | --- |
| `components/site` | En-tête, pied de page, réglages (thème, écosystème), trajectoire, notifications |
| `components/ui` | Primitives du design system : statut, étiquette, titres de section, liens, page de section |
| `components/project` | Cartels et grilles de projets |
| `components/living` | Intégration du moteur : calque ambiant et terrarium du Lab |

Les composants sont nommés d'après leur fichier, sans préfixe de dossier (`components: [{ pathPrefix: false }]`).

### État partagé

| Composable | Rôle |
| --- | --- |
| `useTheme` | Thème clair / sombre, appliqué avant le premier rendu par un script inline |
| `useLivingSettings` | Mode de l'écosystème (`alive`, `calm`, `off`), préférence de mouvement réduit, persistance |
| `useObservationLog` | Carnet des easter eggs découverts (localStorage) |
| `useProjects`, `useSectionPage` | Accès aux contenus |

## Moteur de simulation (`app/engine`)

```
engine/
  core/
    types.ts         Entités, ressources, structures, particules, événements
    world.ts         État du monde, intégration physique, limites, événements
    director.ts      Maintien des populations et des ressources
    loop.ts          Boucle à pas fixe, plafond d'images par seconde
    spatial-hash.ts  Recherche de voisins
    math.ts          Vecteurs, générateur pseudo-aléatoire déterministe
  behaviors/         Comportements composables (wander, flock, forage, skirmish…)
  species/           Catalogue d'espèces = forme + paramètres + comportements
  render/            Rendu Canvas 2D et lecture de la palette CSS
  presets.ts         Densités et règles par mode (alive, calm, lab)
  ecosystem.ts       Adaptateur navigateur : canvas, boucle, monde, contrôleur
```

### Modèle

- Une **espèce** est une liste ordonnée de **comportements**. Chaque comportement ajoute une force de pilotage à l'entité ou change son mode (`forage`, `fight`, `sleep`…).
- Le **monde** applique les comportements, intègre les vitesses, fait respecter les limites (`maxEntities`, `maxParticles`, `maxResources`, `maxStructures`) et émet des événements (`spawn`, `death`, `build`, `shot`, `poke`, `rare-sighting`…).
- Le **directeur** réintroduit les espèces disparues par les bords et sème des ressources, toujours dans les limites.
- Les **obstacles** sont les rectangles des éléments marqués `data-living-obstacle` : les entités les contournent.

### Étendre

Les lucioles et vers luisants sont un rendu de prairie dédié. `glowFrame` dans `meadow.ts` calcule le vol et les pulsations à partir d’une graine indépendante de la simulation, du temps du monde et des obstacles. `render/canvas2d.ts` dessine leurs halos quand `palette.dark` est actif. Le changement de palette conserve le monde. Le sommeil horaire (`features.night`) et le terrarium du Lab restent indépendants. En mouvement réduit, le calque réactivé manuellement redessine une scène fixe sans lancer la boucle.

Pour ajouter une espèce simulée, définir une `SpeciesDef` dans `app/engine/species/index.ts` et l’ajouter à un preset dans `presets.ts`. Un nouveau comportement implémente l'interface `Behavior` ; une nouvelle forme se dessine dans `render/canvas2d.ts`.

### Performance et sobriété

| Mesure | Mise en œuvre |
| --- | --- |
| Chargement différé | `import()` dynamique après `requestIdleCallback` |
| Plafond d'images | 30 i/s pour le calque ambiant (`FixedLoop.maxFps`) |
| Pas fixe | Simulation déterministe, rattrapage borné après une pause |
| Pause hors écran | `visibilitychange` (calque), `IntersectionObserver` (Lab) ; calque détruit sur la page Lab |
| Densité | Réduite sur petits écrans (`densityFor`) |
| GPU | `devicePixelRatio` plafonné à 1,5 |
| Voisinage | Hachage spatial, pas de recherche quadratique |
| Nettoyage | Tous les écouteurs, observateurs et boucles sont libérés au démontage ou à l'arrêt |

### Accessibilité

- Canvas ambiant `aria-hidden`, `pointer-events: none`, derrière le contenu (`z-index`).
- Les clics sur un lien, un bouton ou un bloc de contenu ne sont jamais interprétés par l'écosystème.
- `prefers-reduced-motion: reduce` → écosystème arrêté par défaut ; Lab lancé uniquement sur demande.
- Le terrarium du Lab est pilotable au clavier (Espace / Entrée) et par des boutons ; ses relevés sont lisibles.
- Aucun son.

## Qualité

| Contrôle | Outil |
| --- | --- |
| Style et erreurs | ESLint, règle interdisant d'importer Vue ou Nuxt dans `app/engine` |
| Types | `nuxt typecheck` (strict) |
| Unitaires | Vitest : moteur (déterminisme, limites, comportements), utilitaires, invariants des contenus |
| Bout en bout | Playwright, bureau et mobile : navigation, filtres, écosystème, thème, `app-ads.txt`, débordements |
| Accessibilité | axe-core, WCAG 2.2 AA, thèmes clair et sombre |
| Confidentialité | `scripts/check-privacy.mjs` sur le build |
| Liens | `scripts/check-links.mjs` sur le build |

## Déploiement

`.github/workflows/pages.yml` : vérification complète sur chaque pull request ; sur `main`, la même vérification puis
publication de `.output/public` via `actions/deploy-pages`.
