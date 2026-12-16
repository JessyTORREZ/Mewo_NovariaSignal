# Novaria Signal – Citizen (PFR Front, Bloc 1)

Interfaces de Novaria Signal, service de signalement de problèmes dans l'espace public pour la mairie d'UrbanHub.

**Équipe AUDROIN - HOUOT - TORREZ** : Jessy, Guillaume, Kilian

| Rôle d'intersession                  | Responsable |
| ------------------------------------ | ----------- |
| Application citoyenne Symfony / Twig | Kilian      |
| Dashboard React                      | Jessy       |
| Contrat, README, recette             | Guillaume   |

> Les données, statistiques et personnes utilisées sont fictives.

---

## Sommaire

1. [Ce que contient le dépôt](#ce-que-contient-le-dépôt)
2. [Prérequis](#prérequis)
3. [Démarrage rapide](#démarrage-rapide)
4. [Configuration](#configuration)
5. [Jetons de démonstration](#jetons-de-démonstration)
6. [Réel ou simulé ?](#réel-ou-simulé-)
7. [Limites connues](#limites-connues)
8. [Vérifications et performances](#vérifications-et-performances)
9. [Documentation](#documentation)
10. [Usage de l'IA](#usage-de-lia)

---

## Ce que contient le dépôt

| Dossier            | Interface                                              | Public        | Techno                                       | Port |
| ------------------ | ------------------------------------------------------ | ------------- | -------------------------------------------- | ---- |
| `landing/`         | Page de présentation                                   | Tout le monde | HTML, CSS, JS natifs                         | 8080 |
| `citoyen/`         | Application citoyenne (dépôt, mes signalements, suivi) | Habitant      | Symfony 7.4 LTS, Twig, Symfony UX (Stimulus) | 8000 |
| `dashboard/`       | Dashboard de traitement et statistiques                | Agent, élu    | React + Vite                                 | 5173 |
| `api-pedagogique/` | API Node.js du kit, données fictives en mémoire        | –             | Node.js, sans dépendance                     | 3001 |
| `docs/`            | Parcours, maquettes, contrat d'API, recette, chantiers | –             | Markdown, YAML                               | –    |
| `verification/`    | Tests automatisés de la recette                        | –             | Playwright                                   | –    |

`api-pedagogique/` **n'est pas notre produit** : c'est l'API fournie par le kit, que consomment nos écrans pendant le PFR. Nos interfaces doivent pouvoir changer d'API en modifiant une seule variable.

---

## Prérequis

| Outil       | Version                                                                            | Vérifier                     |
| ----------- | ---------------------------------------------------------------------------------- | ---------------------------- |
| Node.js     | 22.13 ou plus                                                                      | `node -v`                    |
| npm         | fourni avec Node                                                                   | `npm -v`                     |
| PHP         | 8.2 ou plus, extensions `intl`, `mbstring`, `curl`, `openssl`, `pdo_sqlite`, `zip` | `php -v`                     |
| Composer    | 2.x                                                                                | `composer -V`                |
| Symfony CLI | facultatif mais recommandé                                                         | `symfony check:requirements` |

Testé sous : Windows 11 avec Firefox (manuellement) et Chromium (tests automatisés)

---

## Démarrage rapide

Ouvrir **quatre terminaux** à la racine du dépôt.

### 1. API pédagogique (port 3001)

```bash
node api-pedagogique/server.mjs
# vérifier : http://127.0.0.1:3001/api/health → {"status":"ok"}

# Options utiles
node api-pedagogique/server.mjs --port 3005     # si le port 3001 est pris
node api-pedagogique/server.mjs --aleatoire     # latence aléatoire 0 à 1,5 s
```

Les données (SIG-001 à SIG-010) sont en mémoire : **redémarrer l'API remet tout à zéro**.

### 2. Landing (port 8080)

```bash
npx serve landing
```

Ouvrir http://127.0.0.1:3000. Ne pas ouvrir `index.html` en double-cliquant (`file://`) : la FAQ ne se chargerait pas.

### 3. Application citoyenne Symfony (port 8000)

```bash
cd citoyen
composer install
symfony server:start
```

Ouvrir http://127.0.0.1:8000/signalements/nouveau.

L'API pédagogique (étape 1) doit être lancée pour déposer un signalement.

Aucun fichier `.env.local` n'est nécessaire : le `.env` versionné suffit en développement. Aucune base de données n'est utilisée (le `DATABASE_URL` PostgreSQL du `.env` est la valeur par défaut de Symfony et n'est jamais sollicité).

### 4. Dashboard React (port 5173)

```bash
cd dashboard
npm install
npm run dev
```

Ouvrir http://localhost:5173 (Vite n'écoute que sur `localhost` : l'adresse `127.0.0.1:5173` ne répond pas).

---

## Configuration

Aucun secret n'est versionné. Les fichiers `.env.example` donnent les valeurs de démonstration.

### `citoyen/.env.example`

Reprend les variables Symfony par défaut (`APP_ENV`, `APP_SECRET`, `DATABASE_URL`, `MESSENGER_TRANSPORT_DSN`, `MAILER_DSN`) et ajoute celles de l'API :

```dotenv
API_URL=http://127.0.0.1:3001/api/
API_JETON_CITOYEN=demo-citoyen
API_JETON_LECTURE=demo-lecteur
```

- `API_URL` : adresse de l'API (le `/` final est obligatoire). C'est la **seule** variable à changer pour brancher l'application citoyenne sur une autre API.
- `API_JETON_CITOYEN` : jeton de dépôt, envoyé par le client HTTP `api.client` (`config/packages/http_client.yaml`).
- `API_JETON_LECTURE` : jeton de lecture, envoyé par le client `api.lecture.client` pour relire le statut d'un signalement.

Ces deux jetons ne sont utilisés que côté serveur, jamais exposés au navigateur.

### `dashboard/.env.example`

À copier en `.env.local` (jamais versionné).

```dotenv
VITE_API_CIBLE=http://127.0.0.1:3001
VITE_API_MODE=Réel
```

- `VITE_API_CIBLE` : adresse vers laquelle le proxy Vite envoie `/api`. C'est la **seule** variable à changer pour brancher le dashboard sur une autre API.
- `VITE_API_MODE` : prévue pour basculer entre « Réel » et « Simulé », **pas encore utilisée** dans le code.

### Lien landing → application citoyenne

L'adresse de l'application citoyenne est définie dans `landing/config.js` :

```js
const APP_CITOYEN_URL = "http://127.0.0.1:8000";
```

C'est la **seule** ligne à changer selon l'environnement. Dans le HTML, les liens « Signaler un problème » gardent le chemin `/signalements/nouveau` et l'attribut `data-lien-citoyen` ; `landing/script.js` y ajoute cette adresse au chargement de la page.

---

## Jetons de démonstration

L'API pédagogique n'a pas de connexion : chaque rôle correspond à un jeton fixe, envoyé dans l'en-tête `Authorization: Bearer <jeton>`.

| Jeton          | Rôle            | Droits                | Utilisé par                                                                                              |
| -------------- | --------------- | --------------------- | -------------------------------------------------------------------------------------------------------- |
| `demo-citoyen` | Habitant        | déposer (POST)        | `citoyen/` (`.env`, client `api.client`)                                                                 |
| `demo-agent`   | Agent municipal | lire, traiter (PATCH) | `dashboard/src/api/client.js` (profil `agent`)                                                           |
| `demo-lecteur` | Élu             | lire                  | `citoyen/` (client `api.lecture.client`, suivi) ; dashboard : profil `lecteur` prévu, pas encore utilisé |

Ce sont des jetons de démonstration uniquement.

---

## Réel ou simulé ?

- **Réel** : servi par l'API et appelé par un écran.
- **Simulé** : donnée écrite en dur ou conservée côté front, en attendant la route.
- **À faire** : ni l'un ni l'autre.

| Écran                       | Route / source                      | État    | Remarque                                                                                            |
| --------------------------- | ----------------------------------- | ------- | --------------------------------------------------------------------------------------------------- |
| Landing – FAQ               | `landing/data/faq.json`             | Réel    | Contenu de secours dans le HTML si le JSON échoue                                                   |
| Citoyen – dépôt             | `POST /api/signalements`            | Réel    | Jeton `demo-citoyen`, en-tête `Idempotency-Key` ; erreurs 422 et panne affichées dans le formulaire |
| Citoyen – mes signalements  | session + `GET /signalements/{id}`  | Réel    | La session garde la liste des dépôts ; les statuts sont relus dans l'API à chaque affichage         |
| Citoyen – suivi             | `GET /api/signalements` (+ `/{id}`) | Réel    | Statut et historique relus à chaque affichage, avec le jeton `demo-lecteur` côté serveur            |
| Dashboard – liste           | `GET /api/signalements`             | Réel    | Recherche, filtres, annulation des requêtes ; états chargement, vide et erreur                      |
| Dashboard – détail          | `GET /api/signalements/{id}`        | À faire |                                                                                                     |
| Dashboard – prise en charge | `PATCH /api/signalements/{id}`      | Réel    | « Prendre en charge » : statut changé après la réponse du serveur, conflit 409 expliqué             |
| Dashboard – résolution      | `PATCH /api/signalements/{id}`      | Réel    | « Marquer comme résolu » : statut changé après la réponse du serveur, conflit 409 expliqué          |
| Dashboard – statistiques    | `GET /api/stats`                    | Réel    | Le total et la date de calcul (computed_at) sont affichés                                           |

---

## Limites connues

- **Suivi citoyen avec le jeton lecteur** : le jeton `demo-citoyen` reçoit un 403 sur toutes les lectures. Symfony relit donc les signalements avec `demo-lecteur`, côté serveur. Conséquence : toute personne qui saisit une référence peut consulter ce signalement. À remplacer quand l'API aura une route de suivi pour le citoyen. Écart documenté dans `docs/contrat-api.yaml` (`x-ecarts`).
- **Session Symfony** : « Mes signalements » ne liste que les dépôts de la session en cours ; la liste disparaît à la fermeture du navigateur. Le suivi par code, lui, fonctionne depuis n'importe quel navigateur.
- **Référence et id** : la route de détail attend un id numérique (`11`), alors que le citoyen ne connaît que sa référence (`SIG-011`). Le suivi cherche d'abord la référence (`?q=`), puis lit le détail : deux requêtes par consultation.
- **Données en mémoire** : tout redémarrage de l'API efface les signalements créés.
- **Lien landing → citoyen sans JavaScript** : l'adresse de l'application citoyenne est ajoutée par JavaScript. Sans lui, le lien reste relatif (`/signalements/nouveau`) et renvoie une 404 en local, où la landing et Symfony n'ont pas le même port. Il fonctionne si les deux partagent le même domaine.
- **Dashboard partiel** : restent à faire la vue détail avec l'historique et le mode élu (le dashboard utilise toujours le profil `agent`).

---

## Vérifications et performances

### 1. Vérifications de la landing page

- **Validateur W3C (HTML / CSS) :** aucune erreur détectée.
- **JavaScript & Accessibilité :** menu mobile progressif testé avec et sans JS, navigation complète au clavier (lien d'évitement, `Tab`, `Entrée`, `Échap` avec retour du focus).
- **Audit Lighthouse :** Performances `100` | Accessibilité `100` | Bonnes pratiques `96` | SEO `90`.

### 2. Tests automatisés (Playwright)

Les tests de bout en bout pilotent un vrai navigateur (Chromium) pour rejouer les essais de `docs/recette.md`.

**Installation** (une seule fois, depuis la racine du dépôt à la suite les unes des autres) :

```bash
cd citoyen
composer install
cd ../dashboard
npm install
cd ../verification
npm install
npx playwright install chromium
```

**Lancement** (depuis `verification/`) :

```bash
npm test            # lance tous les tests
npm run test:ui     # mode visuel, étape par étape
npm run rapport     # ouvre le dernier rapport HTML
```

**Aucun serveur n'est à démarrer, fermer landing, citoyen, dashboard et l'api pour éviter un conflit** : Playwright lance l'API pédagogique (port 3101), le dashboard (port 5273), la landing (port 8180) et l'application citoyenne (port 8100), puis les arrête. Ces ports sont réservés aux tests, et l'API repart de ses données d'origine à chaque lancement.

| Essai | Fichier                     | Critères            | Ce qui est vérifié                                                                                                                                                                                  |
| ----- | --------------------------- | ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| E-03  | `parcours-critique.spec.js` | CA-03               | « Prendre en charge » : le statut passe à « En cours » après réponse du serveur, et y reste après rechargement                                                                                      |
| E-SIG | `e-sig.spec.mjs`            | CA-01, CA-03, CA-06 | Un même signalement : landing, dépôt citoyen (envoi vide refusé en 422, puis envoi valide redirigé en 303), prise en charge et résolution par l'agent, statut relu côté citoyen après chaque action |

E-SIG contrôle aussi l'accessibilité (axe, WCAG 2.0 A et AA) du formulaire citoyen en erreur.

Le rapport et les captures de Playwright (`playwright-report/`, `test-results/`) ne sont pas versionnés et sont remplacés à chaque lancement. La dernière sortie est copiée dans `docs/recette.md` ; les captures des essais manuels sont dans `docs/recette/`.

---

## Documentation

### Missions du PFR

Missions définies dans le support du PFR.

| Mission | Objet                                   | Où le trouver                                                        | Critères            |
| ------- | --------------------------------------- | -------------------------------------------------------------------- | ------------------- |
| CIT 01  | Parcours, écrans et contrat d'interface | `docs/parcours.md`, `docs/maquettes/`, `docs/contrat-api.yaml`       | CA-05               |
| CIT 02  | Landing page native                     | `landing/`                                                           | CA-01, CA-10        |
| CIT 03  | Écrans citoyens Symfony                 | `citoyen/`                                                           | CA-02, CA-06, CA-07 |
| CIT 04  | Dashboard React                         | `dashboard/`                                                         | CA-03, CA-08        |
| CIT 05  | Fiabilité des échanges                  | `dashboard/src/api/`, `dashboard/src/hooks/`, `citoyen/src/Service/` | CA-04, CA-09        |
| CIT 06  | Recette et transmission                 | `docs/recette.md`, `docs/recette/`, `verification/`, ce README       | –                   |

### Documents

| Document                                         | Contenu                                                                                                  |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| [`docs/parcours.md`](docs/parcours.md)           | Publics, parcours citoyen et agent, matrice des 4 états, critères d'acceptation CA-01 à CA-10            |
| [`docs/maquettes/`](docs/maquettes/)             | Maquettes annotées mobile first (360 px)                                                                 |
| [`docs/contrat-api.yaml`](docs/contrat-api.yaml) | Contrat d'interface avec l'API pédagogique (version 0.2.0), écarts constatés (`x-ecarts`)                |
| [`docs/chantiers/`](docs/chantiers/)             | Sujets des chantiers 1 à 5                                                                               |
| [`docs/recette.md`](docs/recette.md)             | Essais réalisés, commit testé, statut et preuve : **en cours** (E-SIG, test croisé et bilan à compléter) |
| [`docs/recette/`](docs/recette/)                 | Captures servant de preuves aux essais                                                                   |

---

## Usage de l'IA

IA utilisée pour la relecture du code globale sur le projet.
Utilisée pour l'installation du projet Symfony (composer, php)
Utilisée pour la mise en page de ce readme.
