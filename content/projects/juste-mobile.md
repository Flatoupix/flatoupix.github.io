---
title: "Juste Mobile · That’s My Phone"
tagline: "Un conseiller qui part des usages réels d'un smartphone pour dire si le remplacer a du sens, et par quoi."
year: 2026
status: in-development
domains: [product]
tech: [Vue 3, TypeScript, Vite, Playwright]
contribution: [unknown]
humanRole: "La contribution de Pierre à la conception et à l’implémentation reste à préciser."
aiRole: "Non documenté à ce jour."
contributionToConfirm: true
visibility: private
order: 17
image: /images/juste-mobile.webp
imageAlt: "L’accueil, le rapport d’usage et le conseil obtenu avec les données de démonstration"
---

## Intention

Aider à décider, plutôt que pousser à acheter. L'application compare les usages mesurés (temps d'écran, photos, stockage, batterie) à un catalogue d'appareils et d'offres contrôlées pour le marché français.

## Choix de conception

- **L'inconnu reste inconnu** : un champ absent n'est jamais deviné.
- **Rapport d'usage en JSON versionné**, lu localement, sans compte ni import d'images.
- **Catalogue séparé en trois couches** (matériel, mesures, offres) reliées par des identifiants internes.

## État

En développement, avec tests unitaires et tests d’interface. Dépôt privé.
