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
| [GarageVerse](/projets/garageverse) | Claude | Piloter un produit complet par la conception, les tickets et la revue, l'implémentation étant entièrement déléguée |
| [Orchestrator](/projets/orchestrator) | Claude Code, Codex, Antigravity CLI | Séparer planification, implémentation et contrôle qualité entre agents distincts |
| [Local Model Hub](/projets/local-llm-hub) | llama.cpp, Continue | Rendre les modèles locaux simples à installer et à brancher |
| [Crazy Popping Catz](/projets/crazy-popping-catz) | Vibe coding | Terminer avec l'IA un jeu commencé à la main |

## Méthode : séparer concevoir, faire et contrôler

L'orchestrateur formalise une conviction : **l'agent qui écrit le code ne doit pas être celui qui le valide**. Un cycle enchaîne planification, implémentation dans une copie Git isolée, build, parcours navigateur avec captures, revue visuelle, contre-revue par un second modèle, puis revue finale.

Quelques garde-fous qui en découlent :

- un périmètre de fichiers modifiables déclaré à l'avance ;
- des chemins sensibles qui déclenchent une vérification renforcée ;
- aucun push automatique : un humain reprend les commits ;
- pas de clés d'API transmises aux agents.

## Valider par des preuves

Les projets agentiques gardent des traces vérifiables : rapports de vérification versionnés (Chromavore), tickets et pull requests (GarageVerse), captures et journaux de cycle (Orchestrator). Une affirmation du type « c'est corrigé » ne vaut rien sans le build, le test ou la capture qui la prouve.

## Limites

Je les documenterai ici au fil des expériences, avec les cas concrets qui les illustrent. Cette section est volontairement vide d'enseignements génériques : seuls ceux que je peux étayer par un projet y entreront.

## Modèles locaux et MCP

Les modèles locaux m'intéressent pour leur coût, leur confidentialité et ce qu'ils obligent à comprendre du fonctionnement réel des outils. Les serveurs MCP, pour la manière dont ils donnent aux agents un accès outillé et borné à un environnement.
