---
title: "Néon Carnage"
tagline: "Une arène de tir en vue de dessus pour jouer jusqu'à dix sur le même réseau, sans rien installer côté invités."
year: 2026
status: playable
domains: [game]
tech: [Node.js, Express, Socket.IO, Canvas]
contribution: [agent-delegated, unknown]
humanRole: "La contribution de Pierre à la conception et à l’implémentation reste à préciser."
aiRole: "L’historique du dépôt montre une implémentation menée avec Claude, puis avec Orchestrator."
contributionToConfirm: true
visibility: private
order: 10
image: /images/neon-carnage.webp
imageAlt: "Une partie contre des bots, vue du dessus"
playNote: "Il faut lancer un serveur sur le réseau local. Pas de version en ligne."
---

## Concept

Une arène néon synthwave pour jouer **entre amis sur le même Wi-Fi**. Jusqu'à dix joueurs, complétés par des bots. L'hôte lance un serveur ; les invités ouvrent simplement une adresse dans leur navigateur.

## Choix de conception

- **Zéro installation pour les invités** : l'accessibilité immédiate prime sur tout le reste.
- **Une seule commande pour l'hôte**, qui affiche l'adresse à partager et choisit seul un port libre.
- Le README anticipe les blocages réels (autorisation réseau sur macOS, pare-feu Windows).

## État

Jouable en réseau local. Le dépôt est privé.
