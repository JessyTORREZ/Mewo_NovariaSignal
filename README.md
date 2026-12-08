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
8. [Vérifications et performances](#Vérifications-et-performances)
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
| `docs/`            | Parcours, maquettes, contrat d'API, sujets des chantiers | –           | Markdown, YAML                               | –    |
| `verification/`    | Preuves de recette (vide pour l'instant)               | –             | –                                            | –    |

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

Testé sous : Windows 11 avec Firefox

---

## Démarrage rapide

Ouvrir **quatre terminaux** à la racine du dépôt.

### 1. API pédagogique (port 3001)

```bash
node api-pedagogique/server.mjs
# vérifier : http://127.0.0.1:3001/api/health → {"status":"ok"}
```

Options utiles :

```bash
node api-pedagogique/server.mjs --port 3005     # si le port 3001 est pris
node api-pedagogique/server.mjs --aleatoire     # latence aléatoire 0 à 1,5 s
```

Les données (SIG-001 à SIG-010) sont en mémoire : **redémarrer l'API remet tout à zéro**.

### 2. Landing (port 8080)

```bash
node api-pedagogique/server.mjs --static landing --port 8080
# ou : npx serve landing
```

Ouvrir http://127.0.0.1:8080. Ne pas ouvrir `index.html` en double-cliquant (`file://`) : la FAQ ne se chargerait pas.

### 3. Application citoyenne Symfony (port 8000)

```bash
cd citoyen
composer install
symfony server:start
```

Ouvrir http://127.0.0.1:8000/signalements/nouveau.

Aucun fichier `.env.local` n'est nécessaire : le `.env` versionné suffit en développement. Aucune base de données n'est utilisée (le `DATABASE_URL` PostgreSQL du `.env` est la valeur par défaut de Symfony et n'est jamais sollicité).

### 4. Dashboard React (port 5173)

```bash
cd dashboard
npm install
cp .env.example .env.local   # facultatif : sans fichier, le proxy vise http://127.0.0.1:3001
npm run dev
```

Ouvrir http://localhost:5173 (Vite n'écoute que sur `localhost` : l'adresse `127.0.0.1:5173` ne répond pas).

---

## Configuration

Aucun secret n'est versionné. Les fichiers `.env.example` donnent les valeurs de démonstration.

### `citoyen/.env.example`

Reprend les variables Symfony par défaut (`APP_ENV`, `APP_SECRET`, `DATABASE_URL`, `MESSENGER_TRANSPORT_DSN`, `MAILER_DSN`). L'application citoyenne **n'appelle pas encore l'API** : il n'existe ni variable d'adresse d'API ni jeton côté Symfony.

### `dashboard/.env.example`

À copier en `.env.local` (jamais versionné).

```dotenv
VITE_API_CIBLE=http://127.0.0.1:3001
VITE_API_MODE=Réel
```

- `VITE_API_CIBLE` : adresse vers laquelle le proxy Vite envoie `/api`. C'est la **seule** variable à changer pour brancher le dashboard sur une autre API.
- `VITE_API_MODE` : prévue pour basculer entre « Réel » et « Simulé », **pas encore utilisée** dans le code.

### Lien landing → application citoyenne

Le bouton « Signaler un problème » de la landing pointe vers `/signalements/nouveau` (chemin relatif au serveur). Servie sur le port 8080, la landing renvoie donc vers `http://127.0.0.1:8080/signalements/nouveau`, qui répond **404** (voir Limites connues).

---

## Jetons de démonstration

L'API pédagogique n'a pas de connexion : chaque rôle correspond à un jeton fixe, envoyé dans l'en-tête `Authorization: Bearer <jeton>`.

| Jeton          | Rôle            | Droits                | Utilisé par                                     |
| -------------- | --------------- | --------------------- | ----------------------------------------------- |
| `demo-citoyen` | Habitant        | déposer (POST)        | prévu pour `citoyen/`, pas encore branché       |
| `demo-agent`   | Agent municipal | lire, traiter (PATCH) | `dashboard/src/api/client.js` (profil `agent`)   |
| `demo-lecteur` | Élu             | lire                  | `dashboard/src/api/client.js` (profil `lecteur`) |

Ce sont des jetons de démonstration uniquement.

---

## Réel ou simulé ?

- **Réel** : servi par l'API et appelé par un écran.
- **Simulé** : donnée écrite en dur ou conservée côté front, en attendant la route.
- **À faire** : ni l'un ni l'autre.

> ⚠️ Tableau à vérifier écran par écran avant chaque démonstration.

| Écran                      | Route / source                                        | État    | Remarque                                                                                   |
| -------------------------- | ----------------------------------------------------- | ------- | ------------------------------------------------------------------------------------------ |
| Landing – FAQ              | `landing/data/faq.json`                               | Réel    | Contenu de secours dans le HTML si le JSON échoue                                          |
| Citoyen – dépôt            | session Symfony (`SignalementsSimules::deposer`)      | Simulé  | Le signalement est gardé en session, aucun `POST /api/signalements` n'est envoyé           |
| Citoyen – liste            | 4 signalements en dur + session Symfony               | Simulé  | Mélange SIG-001 à SIG-004 écrits en dur et les dépôts de la session ; filtres côté serveur |
| Citoyen – suivi            | même source que la liste                              | Simulé  | Le statut reste « Déposé » : il ne suit pas le traitement de l'agent                       |
| Dashboard – liste          | `GET /api/signalements`                               | À faire | Seul le client API (`client.js`) existe ; l'écran affiche « Bonjour »                      |
| Dashboard – détail         | `GET /api/signalements/{id}`                          | À faire |                                                                                            |
| Dashboard – traitement     | `PATCH /api/signalements/{id}`                        | À faire |                                                                                            |
| Dashboard – statistiques   | `GET /api/stats`                                      | À faire | Prévu : date de calcul affichée (`computed_at`)                                            |

---

## Limites connues

- **Suivi citoyen** : le jeton `demo-citoyen` reçoit un 403 sur toutes les lectures, et aucune route ne permet au citoyen de consulter ses signalements. Écart documenté dans `docs/contrat-api.yaml` (`x-ecarts`).
- **Référence et id** : la route de détail attend un id numérique (`11`), alors que le citoyen ne connaît que sa référence (`SIG-011`).
- **Données en mémoire** : tout redémarrage de l'API efface les signalements créés.
- **Application citoyenne non branchée à l'API** : dépôt, liste et suivi passent par le service `SignalementsSimules` (session Symfony). Les signalements déposés disparaissent avec la session et n'apparaissent pas côté API.
- **Lien landing → citoyen cassé** : le bouton « Signaler un problème » utilise un chemin relatif (`/signalements/nouveau`) et renvoie une 404 quand la landing est servie sur le port 8080 (critère CA-05 non rempli).
- **Dashboard non implémenté** : seul le client API (`src/api/client.js`) est écrit. `App.jsx` affiche un écran provisoire ; les composants (`ListeSignalements`, `FiltresSignalements`, `PanneauStatistiques`, `EtatRequete`), le hook `useRequete`, l'adaptateur `signalements.js` et `domain/statuts.js` ne contiennent qu'un commentaire.

---

## Vérifications et performances

### 1. Vérifications de la landing page
- **Validateur W3C (HTML / CSS) :** aucune erreur détectée.
- **JavaScript & Accessibilité :** menu mobile progressif testé avec et sans JS, navigation complète au clavier (lien d'évitement, `Tab`, `Entrée`, `Échap` avec retour du focus).
- **Audit Lighthouse :** Performances `100` | Accessibilité `100` | Bonnes pratiques `96` | SEO `90`.

---

## Documentation

| Document                                         | Contenu                                                                                       |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| [`docs/parcours.md`](docs/parcours.md)           | Publics, parcours citoyen et agent, matrice des 4 états, critères d'acceptation CA-01 à CA-10 |
| [`docs/maquettes/`](docs/maquettes/)             | Maquettes annotées mobile first (360 px)                                                      |
| [`docs/contrat-api.yaml`](docs/contrat-api.yaml) | Contrat d'interface avec l'API pédagogique (version 0.2.0), écarts constatés (`x-ecarts`)     |
| [`docs/chantiers/`](docs/chantiers/)             | Sujets des chantiers 1 à 4                                                                    |
| `docs/recette.md`                                | Essais réalisés, commit testé, statut et preuve : **à créer**                                 |

---

## Usage de l'IA

IA utilisée pour la relecture du code globale sur le projet.
Utilisée pour l'installation du projet Symfony (composer, php)
Utilisée pour la mise en page de ce readme.
