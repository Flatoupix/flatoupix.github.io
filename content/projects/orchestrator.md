---
title: "Orchestrator"
tagline: "Un moteur local qui mène une tâche du backlog jusqu'à un commit relu, en répartissant le travail entre agents spécialisés."
year: 2026
status: in-development
domains: [agentic, tooling]
tech: [TypeScript, Node.js, Playwright, Git, Claude Code, Codex, Antigravity CLI]
contribution: [product-design, unknown]
humanRole: "Conception du workflow, découpage des rôles entre agents et des garde-fous. La part de code écrite à la main reste à préciser."
aiRole: "Non documenté à ce jour."
contributionToConfirm: true
visibility: private
featured: true
order: 1
specimen: "Cycle d'agents"
---

## Concept

Un **cycle** prend une tâche du backlog et la conduit jusqu'à un commit relu. Chaque étape est confiée à un rôle distinct :

1. analyse du backlog et planification ;
2. implémentation ;
3. build et vérifications ;
4. parcours navigateur automatisé avec captures d'écran ;
5. revue visuelle ;
6. contre-revue par un second modèle ;
7. revue finale.

Tout se déroule dans des **copies Git isolées**, sans push. Les sessions existantes de Claude Code, Codex et Antigravity CLI sont réutilisées en local.

## Intention

Explorer une séparation stricte des responsabilités : celui qui écrit le code n'est pas celui qui le valide, et la validation s'appuie sur des preuves (build, captures, parcours) plutôt que sur l'affirmation de l'agent qui a codé.

## Choix de conception

- **Moteur générique, configuration par projet.** Chaque projet décrit son dépôt, ses chemins autorisés, ses commandes de build et ses parcours navigateur dans un dossier `orchestrator/`. Le moteur est ajouté en sous-module figé sur une version.
- **Périmètre d'écriture explicite.** Une tâche ne peut modifier que les chemins déclarés ; les chemins cachés (`.github/`, `.env`) sont toujours refusés.
- **Chemins sensibles.** Une tâche qui touche un chemin déclaré « lourd » passe dans un profil de vérification renforcé.
- **Environnement minimal.** Les variables de clés d'API ne sont pas transmises aux CLI.
- **Distribution.** Le moteur est aussi publié sous forme de plugin Claude Code (commandes `queue`, `land`, `status`, `doctor`).

## Utilisation

Le moteur pilote déjà le développement d'autres projets présentés ici, dont GarageVerse et Néon Carnage, qui contiennent un dossier `orchestrator/`.

## État

En développement, versionné par tags. Le dépôt est privé.
