---
title: "Orchestrator"
tagline: "Un moteur local qui mène une tâche du backlog jusqu'à un commit relu, en répartissant le travail entre agents spécialisés."
image: /images/orchestrator.svg
imageAlt: "Schéma de principe du passage d’une tâche entre les agents et les étapes de validation"
year: 2026
status: in-development
domains: [agentic, tooling]
tech: [TypeScript, Node.js, Playwright, Git, Claude Code, Codex, Antigravity CLI]
contribution: [ai-assisted, unknown]
humanRole: "La contribution de Pierre à la conception et à l’implémentation reste à préciser."
aiRole: "Une partie des commits est cosignée par Claude. La répartition exacte reste à préciser."
contributionToConfirm: true
visibility: private
featured: true
order: 3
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

## Un exemple de contrôle

Imaginons une modification du filtre de projets de ce site. Le build peut réussir avec un bouton de réinitialisation inaccessible au clavier. Une capture peut montrer tous les boutons sans prouver que le filtre survit à un rechargement.

Pour ce cas, le scénario doit sélectionner un filtre au clavier, recharger la page, vérifier l’URL et la liste, puis réinitialiser. La revue visuelle porte sur la lisibilité des options et la place disponible sur mobile. La contre-revue vérifie qu’un mauvais résultat ferait réellement échouer le scénario.

## État

Moteur en développement. Le diagramme illustre la répartition des rôles et le scénario est un exemple de méthode.
