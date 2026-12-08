---
title: "GarageVerse"
tagline: "Un jeu mobile de cartes automobiles à collectionner, avec progression RPG, préparation des voitures et duels."
year: 2026
status: in-development
domains: [game, product, agentic]
tech: [Vue 3, TypeScript, Vite, Supabase, GitHub Actions]
contribution: [product-design, agent-delegated]
humanRole: "Vision produit, game design, direction UX, rédaction des tickets et pilotage des itérations."
aiRole: "Implémentation intégralement déléguée à l'IA, principalement Claude. Pierre n'a écrit aucune ligne de code de ce projet."
visibility: public
repo: https://github.com/Flatoupix/GarageVerse
demo: https://flatoupix.github.io/GarageVerse/
featured: true
order: 2
specimen: "Bible de conception"
---

## Concept

Une Clio III diesel peut devenir la voiture à laquelle on tient le plus, dans un garage qui contient aussi une hypercar. On collectionne une voiture pour ce qu'elle représente, on la prépare pour le rôle qu'on veut lui donner, et on la joue quand ses qualités font la différence.

## Expérience recherchée

La bible de conception décrit quatre piliers : **collection** (la curiosité de découvrir), **attachement** (garder et préparer ses voitures préférées), **stratégie** (préparer la bonne voiture pour la situation) et **spectacle** (le rituel d'ouverture des boosters).

Boucle cible : obtenir un booster, découvrir les cartes, les retrouver dans le garage, préparer une voiture, la jouer, réinvestir les gains.

## Choix de conception

- **Quatre dimensions indépendantes** : rareté de collection, puissance en jeu, aura culturelle et édition artistique. Une illustration alternative ne change pas les statistiques.
- **Donnée réelle et score de jeu séparés** : la fiche technique d'une voiture reste distincte de sa valeur ludique.
- **Catégories cumulables** (type, mécanique, origine, époque, compétition, culture) pour le classement et les synergies.

## Méthode

Le dépôt contient la bible de conception, un dossier de tickets, un changelog et un dossier `orchestrator/` : chaque évolution part d'un ticket rédigé par Pierre et passe par des pull requests. Les workflows GitHub Actions produisent un APK Android, un paquet HTML5 pour itch.io et déploient la démo.

## État

En développement actif : 25 releases publiées. Démo jouable dans le navigateur.
