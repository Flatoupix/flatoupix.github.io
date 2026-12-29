---
title: "Agentic Engineering"
eyebrow: "Atelier 02 — Développement agentique"
lead: "J'expérimente des façons de faire produire du logiciel par des agents, avec une question constante — qui vérifie, et sur quelles preuves ?"
---

## D'où je pars

Je ne présente pas ces expériences comme une démonstration de productivité. Ce sont des terrains d'essai pour comprendre ce qui fonctionne, ce qui casse, et ce que devient le rôle d'un développeur quand l'écriture du code n'est plus le goulot d'étranglement.

Sur ce site, chaque projet indique **précisément** qui a fait quoi : code écrit à la main, code assisté par IA, implémentation entièrement déléguée à des agents, ou contribution encore à préciser.

## Les terrains

| Projet | Outils | Ce que j'y teste |
| --- | --- | --- |
| [Chromavore](/projets/chromavore) | Antigravity, Gemini Flash, Nano Banana | Première expérience importante : décrire, jouer, commenter, faire itérer — sans écrire de code |
| [Dogaan](/projets/dogaan) | Claude Code, ChatGPT | Itérer à partir de playtests tactiles, clarifier les retours et vérifier les corrections en conditions réelles |
| [GarageVerse](/projets/garageverse) | Claude | Piloter un produit complet par la conception, les tickets et la revue, l'implémentation étant entièrement déléguée |
| [Koniwa](/projets/koniwa) | Orchestrator, Claude, Codex | Tenir une direction artistique précise sur des dizaines de petites tâches |
| [Orchestrator](/projets/orchestrator) | Claude Code, Codex, Antigravity CLI | Séparer planification, implémentation et contrôle qualité entre agents distincts |
| [Local Model Hub](/projets/local-llm-hub) | llama.cpp, Continue | Rendre les modèles locaux simples à installer et à brancher |
| [Crazy Popping Catz](/projets/crazy-popping-catz) | Vibe coding | Terminer avec l'IA un jeu commencé à la main |

## Qui valide le travail des agents ?

Dans [Orchestrator](/projets/orchestrator), une tâche passe du backlog à un environnement Git isolé. Après le build et les tests, un parcours navigateur produit des captures. Un second agent examine le résultat, puis une revue finale reprend l’intention du ticket.

## Deux limites concrètes

**Une capture ne prouve pas une interaction.** Dans Chromavore, un écran peut afficher une jauge plausible tout en utilisant le mauvais seuil. La [version 5.12.1](https://github.com/Flatoupix/chromavore/blob/main/scripts/reports/verification-5.12.1.md) distingue les arènes compacte et large. Pour contrôler le comportement, il faut vérifier le passage en mode invincible de chaque côté du seuil dans les deux formats.

**Le dépôt et la démo peuvent diverger.** La documentation initiale de Word Fighter décrit une partie continue. Le [menu jouable](https://flatoupix.github.io/word-fighter/) propose des manches chronométrées. Une revue fondée uniquement sur le texte manquerait cette différence. Pour décrire l’expérience actuelle, je pars de ce qu’un joueur peut lancer.

## Modèles locaux et MCP

Local Model Hub sépare les modèles, les ports et les profils de lancement. Cette séparation permet d’inspecter un profil sans charger les modèles. Pour un serveur MCP, la question est similaire. Lire un ticket, modifier des fichiers et publier une branche sont trois capacités distinctes. Je veux pouvoir tester la première sans accorder les deux autres.
