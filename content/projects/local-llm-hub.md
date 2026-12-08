---
title: "Local Model Hub"
tagline: "Télécharger, lancer et brancher des modèles de langage locaux en une commande."
year: 2026
status: mvp
domains: [tooling, agentic]
tech: [Python, Shell, PowerShell, llama.cpp, Continue]
contribution: [product-design, unknown]
humanRole: "Besoin et conception de l'outil. Le reste de la contribution est à préciser."
aiRole: "Non documenté à ce jour."
contributionToConfirm: true
visibility: public
repo: https://github.com/Flatoupix/local-llm-hub
order: 15
---

## Intention

Rendre l'IA locale accessible sans passer une soirée à assembler des commandes : installer `llama.cpp`, servir plusieurs modèles sur des ports distincts et générer une configuration prête pour l'extension Continue.

## Fonctionnement

- Un manifeste central des modèles (`models.json`).
- Une commande `modelhub` : `list`, `profiles`, `up`, `continue sync`.
- Installation de `llama.cpp` via Homebrew, Nix ou Winget selon le système.
- Scripts équivalents pour macOS, Linux et Windows.

## État

Utilisable. Une pull request ouverte ajoute la prise en charge d'un nouveau modèle.
