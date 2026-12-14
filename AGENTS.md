# Consignes pour les agents

Ce dépôt est le portfolio public de Pierre Nowak, publié sur https://flatoupix.github.io.

## Règles absolues

1. **Ne rien inventer** : aucune responsabilité, aucun chiffre, aucun intitulé de poste, aucun résultat qui ne soit pas sourcé.
2. **Honnêteté sur l'IA** : ne jamais présenter du code généré par l'IA comme écrit par Pierre. Une contribution inconnue
   reste `unknown` avec `contributionToConfirm: true`.
3. **Confidentialité** : aucun lien vers un dépôt privé, aucune donnée personnelle (e-mail, téléphone, adresse), aucun
   contenu des projets artistiques privés. Ne jamais versionner de rapport d'audit, d'inventaire de dépôts privés ou de
   liste de termes confidentiels.
4. **Ne pas casser le domaine** : `public/app-ads.txt` doit rester servi à la racine. Aucune route ne doit porter le nom d'un
   site de projet (`GarageVerse`, `chromavore`, `helios-bloom`, `word-fighter`, `crazy-popping-catz-privacy`).
5. **Séparation des couches** : `app/engine` n'importe ni Vue ni Nuxt.

## Avant de proposer une modification

```sh
npm run verify
```

Cette commande enchaîne lint, types, tests unitaires, build, contrôle de confidentialité, liens et tests e2e.

## Où intervenir

| Besoin | Fichier |
| --- | --- |
| Ajouter ou corriger un projet | `content/projects/<slug>.md` |
| Modifier un texte de section | `content/pages/<section>.md` |
| Couleurs, typographie | `app/assets/css/tokens.css`, `docs/DESIGN_SYSTEM.md` |
| Nouvelle espèce ou comportement | `app/engine/species`, `app/engine/behaviors`, `docs/ARCHITECTURE.md` |
| Liens publics autorisés | `scripts/public-repos.json` |

## Style

- Français pour les contenus et la documentation ; identifiants de code en anglais.
- Commits au format Conventional Commits.
- Pas de dépendance nouvelle sans justification (poids, maintenance).
