---
title: "Néon Carnage"
tagline: "Une arène de tir en vue de dessus pour jouer jusqu'à dix sur le même réseau, sans rien installer côté invités."
year: 2026
status: playable
domains: [game]
tech: [Node.js, Express, Socket.IO, Canvas]
contribution: [product-design, unknown]
humanRole: "Concept et direction du jeu, inspirés des premiers GTA en vue de dessus. Le reste de la contribution est à préciser."
aiRole: "Non documenté à ce jour."
contributionToConfirm: true
visibility: private
order: 10
---

## Concept

Une arène néon synthwave pour jouer **entre amis sur le même Wi-Fi**. Jusqu'à dix joueurs, complétés par des bots. L'hôte lance un serveur ; les invités ouvrent simplement une adresse dans leur navigateur.

## Choix de conception

- **Zéro installation pour les invités** : l'accessibilité immédiate prime sur tout le reste.
- **Une seule commande pour l'hôte**, qui affiche l'adresse à partager et choisit seul un port libre.
- Le README anticipe les blocages réels (autorisation réseau sur macOS, pare-feu Windows).

## État

Jouable en réseau local. Le dépôt est privé.
