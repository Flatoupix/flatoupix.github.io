---
title: "Local Model Hub"
tagline: "Télécharger, lancer et brancher des modèles de langage locaux en une commande."
year: 2026
status: mvp
domains: [tooling, agentic]
tech: [Python, Shell, PowerShell, llama.cpp, Continue]
contribution: [unknown]
humanRole: "La contribution de Pierre à la conception et à l’implémentation reste à préciser."
aiRole: "Non documenté à ce jour."
contributionToConfirm: true
visibility: public
repo: https://github.com/Flatoupix/local-llm-hub
order: 15
image: /images/local-llm-hub.webp
imageAlt: "La liste des modèles et des profils affichée par la commande modelhub"
---

## Intention

Rendre l'IA locale accessible sans passer une soirée à assembler des commandes : installer `llama.cpp`, servir plusieurs modèles sur des ports distincts et générer une configuration prête pour l'extension Continue.

## Fonctionnement

- Un manifeste central des modèles (`models.json`).
- Une commande `modelhub` : `list`, `profiles`, `up`, `continue sync`.
- Installation de `llama.cpp` via Homebrew, Nix ou Winget selon le système.
- Scripts équivalents pour macOS, Linux et Windows.

## État

La version disponible est une interface en ligne de commande. Pour vérifier le manifeste sans télécharger les modèles, on peut lister les profils. La synchronisation de Continue écrit un fichier complet. Générer d’abord une copie dans un autre chemin permet de comparer les réglages avant de les remplacer.
