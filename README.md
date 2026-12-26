# Flatoupix — Living Portfolio

Portfolio de **Pierre Nowak**, creative technologist et développeur front-end (Vue 3, Nuxt, TypeScript) venu du design graphique et de l'UX.
Le site est habité par un petit écosystème simulé qui vit dans ses marges sans jamais masquer le contenu.

[Voir le portfolio](https://flatoupix.github.io) · [Inventaire éditorial](docs/PROJECT_INVENTORY.md)

## Stack

| Rôle | Outil |
| --- | --- |
| Framework | Nuxt 4, Vue 3, TypeScript strict |
| Contenus | Nuxt Content 3 (Markdown + schéma validé) |
| Styles | Tailwind CSS 4, design tokens CSS (clair / sombre) |
| Simulation | Moteur maison, Canvas 2D, sans dépendance |
| Tests | Vitest (unitaires), Playwright + axe-core (e2e, accessibilité) |
| Qualité | ESLint (`@nuxt/eslint`), `vue-tsc` |
| Publication | Génération statique, GitHub Actions, GitHub Pages |

## Démarrer

Prérequis : Node.js `22.22.3+` (voir `.nvmrc`) et npm.

```sh
npm ci
npm run dev        # http://localhost:3000
```

## Commandes

| Commande | Effet |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run generate` | Build statique dans `.output/public` |
| `npm run preview` | Sert le build statique sur le port 4173 |
| `npm run lint` | ESLint |
| `npm run typecheck` | Vérification des types (`vue-tsc`) |
| `npm test` | Tests unitaires (moteur, utilitaires, invariants des contenus) |
| `npm run test:e2e` | Tests Playwright sur le build (bureau et mobile, accessibilité) |
| `npm run check:privacy` | Recherche de secrets, d'e-mails, de liens vers des dépôts privés et de termes confidentiels dans le build |
| `npm run cv:pdf` | Régénère `public/cv/pierre-nowak-cv.pdf` depuis `/cv` (après `npm run generate`) |
| `npm run check:links` | Liens internes, fichiers indispensables (`app-ads.txt`, `404.html`…) |
| `npm run verify` | Toute la chaîne ci-dessus, dans l'ordre de la CI |

Les tests e2e nécessitent Chromium : `npx playwright install chromium`.

## Organisation

```
content/            Contenus éditoriaux (Markdown)
  projects/         Une fiche par projet (frontmatter validé par content.config.ts)
  pages/            Textes des sections
app/
  engine/           Moteur de simulation — TypeScript pur, sans Vue
  components/       Interface (site, ui, project, living)
  composables/      État partagé (thème, écosystème, carnet d'observations)
  pages/            Routes
  utils/            Logique pure et testée (filtres, libellés)
  assets/css/       Design tokens et styles de base
scripts/            Contrôles du build et serveur statique de test
tests/unit/         Vitest
tests/e2e/          Playwright
docs/               Vision, architecture, design system, feuille de route
public/             Fichiers servis tels quels (dont app-ads.txt)
```

Détails : [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) · [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) · [docs/PROJECT_VISION.md](docs/PROJECT_VISION.md) · [docs/ROADMAP.md](docs/ROADMAP.md)

## Ajouter ou modifier un projet

1. Créer `content/projects/<slug>.md` ; la route sera `/projets/<slug>`.
2. Renseigner le frontmatter (schéma dans `content.config.ts`) :
   - `status` : `concept`, `prototype`, `mvp`, `in-development`, `playable`, `released`, `finished`, `archived` ;
   - `contribution` : `personal-code`, `visual-design`, `ai-assisted`, `agent-delegated`, `product-design`, `open-source`, `unknown` ;
   - `humanRole` et `aiRole` : ce que Pierre et l'IA ont fait, sans approximation ;
   - `repo` **uniquement** si le dépôt est public (et listé dans `scripts/public-repos.json`).
3. Ajouter une image dans `public/images/` (`image`, `imageAlt`) : elle est obligatoire.
4. Pour un jeu, renseigner `play` (chemin d'une version web servie par le domaine, ouverte dans `/jouer/<slug>`) et `demo` (la même en URL complète), ou bien `playNote`, qui dit comment y jouer ailleurs.
5. `npm test` vérifie les invariants : un dépôt privé n'a pas de lien, une contribution inconnue est signalée, une implémentation déléguée n'est jamais présentée comme du code personnel.

## Confidentialité

- Aucun lien vers un dépôt privé, aucune adresse e-mail, aucun secret dans le build : `npm run check:privacy` échoue sinon.
- La liste des termes confidentiels n'est **pas** versionnée : elle est lue depuis le secret de dépôt `PRIVACY_DENYLIST` en CI, ou depuis un fichier local hors du dépôt (`PRIVACY_DENYLIST_FILE`).
- Les rapports d'audit des dépôts restent hors de ce dépôt public.

## Publication

Chaque pull request passe par la vérification complète. Un push sur `main` vérifie puis déploie sur GitHub Pages
(source de Pages : **GitHub Actions**).

Les versions web de Koniwa (`public/koniwa/`) et de Super Potatoes Extractor (`public/jeux/super-potatoes-extractor/`) sont des builds copiés ici.
Le second vient d'un export Web de Godot 4.7.2, sans threads, du commit public `afbd85e`.

Le domaine racine sert aussi `app-ads.txt` (vérification AdMob de Crazy Popping Catz) et la page éditeur
`/games/crazy-popping-catz`. Les démos `/GarageVerse/`, `/chromavore/`, `/helios-bloom/`, `/word-fighter/` sont publiées
par leurs propres dépôts : le site ne doit jamais générer de route portant ces noms (`npm run check:links` le vérifie).

## Licence

Aucune licence n'est définie pour l'instant : le code est consultable, mais sa réutilisation n'est pas autorisée par défaut. Le choix d'une licence reste à faire.

## Actualiser et publier

- Pour une capture de démo publique, déposer le WebP dans `public/images/` et renseigner `image` et `imageAlt` dans la fiche. Actualiser [l’inventaire](docs/PROJECT_INVENTORY.md).
- Après une modification de `content/cv/cv.yml`, lancer `npm run generate`, puis `npm run cv:pdf`. Relire le PDF, y compris ses coordonnées et ses liens. Le script de confidentialité contrôle les textes et les exports SQL compressés de Nuxt Content. Les médias demandent une vérification séparée.
- Exécuter `npm run verify` avec la liste de confidentialité locale. Ouvrir une PR dédiée et attendre le résultat de la CI avant intégration.
- Après déploiement, vérifier le domaine, le CV, la page éditeur et le contenu de `/app-ads.txt`. En cas de régression, restaurer le dernier état validé dans une nouvelle PR, sans réécrire l’historique.

## Réalisation

Pierre Nowak a défini le positionnement, les objectifs et les règles éditoriales. Claude Code et Codex ont participé à la conception technique, à l’implémentation, à la rédaction et aux vérifications du portfolio. La répartition des contributions à chaque projet présenté est indiquée séparément.
