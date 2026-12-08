---
title: "Engineering"
eyebrow: "Atelier 01 — Frontend engineering"
lead: "Mon métier, c'est de rendre une interface juste, durable et agréable à faire évoluer, pour les personnes qui l'utilisent comme pour celles qui la maintiennent."
---

## Architecture front-end

Je pense une application Vue ou Nuxt par ses frontières : ce qui relève du contenu, de l'interface, de la logique métier et des effets de bord. Une bonne architecture se voit surtout dans la facilité à **retirer** quelque chose.

## Design systems

Venant du design graphique, je considère un design system comme un langage partagé entre design et développement, pas comme une bibliothèque de boutons :

- des **tokens** comme source unique (couleurs, typographie, espacements, thèmes) ;
- des composants qui encodent les décisions d'accessibilité et d'interaction ;
- une documentation qui explique le *pourquoi*, pas seulement l'API.

## Developer Experience

Une équipe va vite quand la bonne pratique est aussi le chemin le plus court : scripts de vérification uniques, conventions outillées par le lint et le typage, CI qui échoue tôt et explique pourquoi.

## Accessibilité et qualité

Navigation clavier, contrastes, préférences de mouvement, textes alternatifs : traités dès la conception, vérifiés par des tests automatisés quand c'est possible, et à la main quand ça ne l'est pas.

## En pratique

| Où | Ce que j'y ai fait |
| --- | --- |
| Maisons du Monde, depuis 2023 | Conception, évolution et adoption du Design System (composants, design tokens, documentation, gouvernance) ; standards front-end ; Developer Experience (outillage, CI/CD, documentation, automatisation) ; décisions d'architecture Vue.js, TypeScript, Tailwind. |
| Maisons du Monde, 2021 – 2023 | Composants Vue.js et Nuxt pour l'e-commerce, mise en conformité de la codebase, revues de code, prototypes Figma pour clarifier les tickets. |
| Eudonet CRM, 2018 – 2021 | Introduction de Vue.js et Webpack, framework interne sur Vuetify, Design System Figma en Atomic Design, formation des équipes au nouvel environnement front-end. |

Le détail est dans le [parcours](/parcours).

## Ce site comme pièce à conviction

Plutôt que de lister des pratiques, ce portfolio les applique et son code est public :

| Pratique | Où la voir |
| --- | --- |
| Design tokens clair / sombre | `app/assets/css/tokens.css` |
| Séparation contenu / interface / moteur | `content/`, `app/components/`, `app/engine/` |
| Moteur de simulation indépendant du framework | `app/engine/`, interdiction d'importer Vue vérifiée par ESLint |
| Tests unitaires déterministes | `tests/unit/` (graine aléatoire fixe) |
| Tests de bout en bout et d'accessibilité | `tests/e2e/` (Playwright, axe-core) |
| Contrôle de confidentialité du build | `scripts/check-privacy.mjs` |
| Intégration et déploiement continus | `.github/workflows/` |

## Collaboration

Mon parcours entre design, UX et développement me sert surtout de traducteur : reformuler un besoin produit en contraintes techniques, expliquer une contrainte technique en termes d'usage, et transmettre ce qui a été appris pour que l'équipe n'ait pas à le réapprendre.
