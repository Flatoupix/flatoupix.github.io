---
title: "Chromavore"
tagline: "Un jeu d'arcade rétro-néon nerveux, inspiré du genre labyrinthe, jouable dans le navigateur."
image: /images/chromavore.webp
imageAlt: "Labyrinthe et jauges au début d’une partie"
year: 2026
status: playable
domains: [game, agentic]
tech: [TypeScript, Vite, Firebase, GitHub Actions]
contribution: [product-design, agent-delegated]
humanRole: "Conception, idées de game design et itérations produit."
aiRole: "Code écrit par Antigravity avec Gemini Flash ; ressources visuelles générées avec Nano Banana. Pierre n'a écrit aucune ligne de code."
visibility: public
repo: https://github.com/Flatoupix/chromavore
demo: https://flatoupix.github.io/chromavore/
featured: true
order: 4
specimen: "Première expérience agentique"
play: /chromavore/
controls: "ZQSD ou flèches"
---

## Concept

Dévorer la lumière, distancer les ombres : un jeu de labyrinthe arcade avec deux modes (Chromavore et Chromamancer), des sorts lancés par des séquences directionnelles, une jauge de « God Mode » et une montée en puissance par séries d'éliminations.

## Pourquoi ce projet compte

C'est la **première expérimentation importante** de Pierre avec un environnement de développement agentique (Antigravity et Gemini Flash), accompagnée de génération d'images. Il a servi à éprouver une manière de travailler : décrire l'intention, jouer, commenter, faire itérer.

## Méthode

Chaque version notable est accompagnée d'un **rapport de vérification** versionné dans le dépôt, avec la couverture et les étapes de reproduction. Un mode « test » est exclu des records et du classement pour ne pas fausser les données.

## État

Jouable en ligne, version 5.12.1.

## Une difficulté de conception

Un même écran doit afficher deux sorts dans un mode et cinq avec leur coût en mana dans l’autre. Le [rapport de vérification de l’interface](https://github.com/Flatoupix/chromavore/blob/main/scripts/reports/verification-5.12.0.md) documente le contrôle des formats d’arène et des états de jeu.
