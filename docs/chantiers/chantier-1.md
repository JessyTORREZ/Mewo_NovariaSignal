# Chantier 1 · Parcours, écrans et contrat d'interface

**Mercredi 2 décembre, matin · Mission CIT 01 · Référence : chapitre 1 du Guide d'architecture**

## Scénario

La mairie d'UrbanHub veut voir, avant toute ligne de code, comment un habitant passera de la découverte du service au suivi de son signalement, et comment un agent le traitera. Vos écrans vont consommer **l'API pédagogique** du kit : il faut écrire ce qu'ils lui demandent. Ce matin, vous ne codez pas : vous rendez le produit vérifiable et vous documentez le contrat d'interface.

## Les mots de cette fiche

| Mot | Ce que c'est | Où le trouver |
|---|---|---|
| API pédagogique | Le serveur Node.js du kit qui expose les routes de Novaria Signal avec des données fictives (SIG-001 à SIG-010), sur le port 3001. Les données sont en mémoire : la redémarrer remet tout à zéro. | `api-pedagogique/` du kit (mode d'emploi : `api-pedagogique/README.md`) |
| Public | Un groupe de personnes qui partagent un objectif et un contexte d'usage : habitant, agent municipal, élu en lecture. | Guide, chapitre 1 ; `docs/parcours.md`, section 1 |
| Parcours | La suite d'étapes qu'une personne réalise pour atteindre son objectif. Il révèle les écrans nécessaires et les passages de l'un à l'autre. | Guide, chapitre 1 ; `docs/parcours.md`, sections 2 et 3 |
| Matrice des 4 états | Le tableau qui dit, pour chaque écran qui charge des données, ce qui s'affiche en chargement, vide, erreur et succès. | `docs/parcours.md`, section 4 |
| Mobile first | Dessiner d'abord l'écran le plus contraint (360 px de large), puis enrichir pour les grands écrans. 48 rem correspond à 768 px : le seuil où la mise en page s'élargit. | Guide, chapitres 1 et 2 |
| Critère CA-xx | Une phrase Étant donné / Quand / Alors qui dit comment vérifier qu'une fonction marche. Son numéro sera repris par les essais de la recette (9 et 16 décembre). | `docs/parcours.md`, section 6 |
| Cas d'échec | Un critère qui décrit ce qui se passe quand cela tourne mal : données invalides, refus d'accès, conflit ou panne. | exemples CA-02 et CA-04 de la trame |
| Contrat d'interface | Le fichier YAML (OpenAPI simplifié) qui fige ce que vos écrans demandent à l'API et ce qu'elle leur répond. | `contrat/contrat-api-exemple.yaml` du kit, copié dans `docs/contrat-api.yaml` |
| Jeton de démonstration | La valeur à placer dans l'en-tête `Authorization: Bearer …` : `demo-agent` (lire, traiter), `demo-lecteur` (lire), `demo-citoyen` (déposer). | `api-pedagogique/README.md` |
| Statuts et transitions | Les statuts d'un signalement (`submitted`, `in_progress`, `resolved`, `rejected`) et les passages autorisés de l'un à l'autre. Tout autre passage est refusé (409). | rubriques `x-statuts` et `x-transitions` du contrat |
| Payload | Le corps JSON envoyé ou reçu : noms et formats des champs. | rubrique `components` du contrat |
| Codes 401, 403, 404, 409, 422 | 401 : pas de jeton valide. 403 : le jeton n'a pas ce droit. 404 : signalement introuvable. 409 : transition interdite, le corps donne l'état réel. 422 : données invalides, le corps liste les champs en erreur. | `api-pedagogique/README.md` ; réponses du contrat |
| x-etat | L'état de chaque route : **Réel** (servie par l'API pédagogique, testée depuis votre front), **Simulé** (donnée en dur dans le front), **À faire** (ni l'un ni l'autre). | en-tête et routes du contrat |

## Votre mission, dans votre dépôt

1. **Publics et parcours (9 h 45 – 10 h 35).** Avant de dessiner un écran, il faut savoir pour qui il existe et ce que cette personne cherche à accomplir : sinon chacun imagine une application différente.
   - Copiez `modeles/parcours.md` du kit dans `docs/parcours.md` de votre dépôt.
   - Section 1 : pour chaque public (habitant, agent municipal, élu en lecture), remplissez l'objectif principal, l'appareil dominant, l'interface et la mission.
   - Section 2 : écrivez le parcours citoyen étape par étape, de l'arrivée sur la landing jusqu'au suivi du signalement SIG-xxx dont l'agent a changé le statut. Exemple du Guide : Landing → « Signaler un problème » → Connexion (si nécessaire) → Formulaire → Confirmation → « Mes signalements » → Détail et état.
   - Section 3 : écrivez le parcours agent, qui trie, prend en charge et clôt les demandes de son secteur.
   - À chaque étape, indiquez l'interface utilisée : landing, application citoyenne Symfony ou dashboard React.
   - La landing s'arrête au bouton « Signaler un problème » : c'est un simple lien vers l'application citoyenne. Elle ne contient aucun formulaire.
   - **C'est terminé quand** les parcours citoyen et agent sont séparés, que chaque étape nomme son interface et qu'une action de la landing conduit à l'application citoyenne.
2. **Matrice des 4 états (9 h 45 – 10 h 35).** Un écran qui dépend du serveur n'affiche pas toujours des données : si la maquette ne prévoit pas les autres cas, chaque développeur improvisera.
   - Dans la section 4 de `docs/parcours.md`, faites une ligne par écran qui dépend du serveur : liste agent, détail d'un signalement, suivi citoyen, FAQ de la landing.
   - Chargement : la demande est partie, la réponse n'est pas arrivée. Un indicateur « Chargement… », annoncé aux lecteurs d'écran.
   - Vide : la réponse est arrivée sans contenu. Un message explicite, par exemple « Aucun signalement ne correspond à ces filtres. »
   - Erreur : la demande a échoué (réseau, serveur, droits). Un message compréhensible et, si cela a un sens, un bouton « Réessayer » (pas pour un 401 ou un 403).
   - Succès : les données, avec leur date si elles peuvent vieillir.
   - Pour la FAQ, la trame prévoit un contenu de secours, avec le 112 en cas d'erreur.
   - **C'est terminé quand** chaque écran de la matrice a ses quatre cases remplies, y compris l'erreur.
3. **Maquettes annotées mobile first (10 h 55 – 11 h 40).** Commencer par l'écran le plus petit oblige à garder l'essentiel ; les annotations disent au développeur ce que l'image ne montre pas.
   - Dessinez au moins trois écrans à 360 px de large : le formulaire de dépôt, la page de suivi et la liste agent. Un croquis photographié suffit.
   - Sur chaque maquette, annotez l'ordre de lecture, le focus (où il va et comment il se voit), l'emplacement des messages d'erreur et ce qui change à partir de 48 rem (768 px).
   - La trame demande aussi d'annoter les cibles tactiles (au moins 44 px).
   - Enregistrez les fichiers dans `docs/maquettes/` et indiquez leur lien dans la section 5 de `docs/parcours.md`.
   - **C'est terminé quand** les trois maquettes sont dans `docs/maquettes/`, chacune avec ses annotations.
4. **Critères d'acceptation (10 h 55 – 11 h 40).** Une maquette dit à quoi ressemble un écran ; un critère dit comment savoir qu'il fonctionne. Chaque critère deviendra un essai de votre recette.
   - Dans la section 6 de `docs/parcours.md`, écrivez au moins huit critères, numérotés `CA-01`, `CA-02`…, chacun avec sa mission (CIT xx).
   - Chaque critère suit la forme Étant donné (la situation de départ) / Quand (l'action) / Alors (le résultat que l'on observe). Les exemples CA-01 à CA-04 de la trame montrent le niveau de détail attendu.
   - Au moins trois critères sont des cas d'échec : données invalides (422), refus d'accès (401 ou 403), conflit (409) ou panne. La trame conseille un cas d'échec pour chaque cas nominal.
   - Relisez chaque critère : « l'interface est intuitive » ne se teste pas ; « l'agent atteint le détail d'un signalement en deux clics depuis l'accueil » se teste.
   - **C'est terminé quand** vous avez au moins huit critères, dont trois cas d'échec, et que chacun dit quoi faire et quoi observer, pour quelqu'un qui ne connaît pas le projet.
5. **Contrat d'interface avec l'API pédagogique (11 h 40 – 12 h 05).** Le contrat fige ce que vos écrans attendent et ce que l'API promet : sans lui, un champ renommé côté API (`district` devenu `area`) casse votre écran sans que personne n'ait commis d'erreur.
   - Copiez `contrat/contrat-api-exemple.yaml` du kit dans `docs/contrat-api.yaml`.
   - Depuis le dossier du kit, lancez `node api-pedagogique/server.mjs`, puis ouvrez `http://127.0.0.1:3001/api/health` : la réponse doit être `{"status":"ok"}`.
   - Interrogez chaque route listée dans `api-pedagogique/README.md`, avec l'en-tête `Authorization: Bearer <jeton>` et l'un des trois jetons de démonstration (par exemple avec Bruno, Insomnia ou Postman).
   - Dans le contrat, remplacez chaque valeur d'exemple par ce que l'API renvoie réellement : routes et méthodes, rôles (`x-roles`), statuts et transitions, payloads.
   - Provoquez chaque code d'erreur pour recopier son corps : 401 sans jeton, 403 avec un jeton qui n'a pas le droit (par exemple `demo-lecteur` sur un PATCH), 404 avec un identifiant inconnu, 409 avec une transition interdite, 422 avec un POST incomplet envoyé avec `demo-citoyen`.
   - Sur chaque route, renseignez `x-etat` : Réel, Simulé ou À faire (voir « Les mots de cette fiche »).
   - Faites relire le contrat par un autre membre de l'équipe, et inscrivez son nom dans « Relu par » (en-tête du contrat et section 7 de `docs/parcours.md`).
   - **C'est terminé quand** le contrat est vérifié contre l'API pédagogique, contient au moins un exemple de corps pour 409 et pour 422, porte un `x-etat` sur chaque route et a été relu par un autre membre.

## Rythme conseillé

| Heure | Étape | Point de passage du formateur |
|---|---|---|
| 9 h 45 – 10 h 35 | Étapes 1 et 2 | Vers 10 h 15 : les parcours citoyen et agent sont-ils séparés ? La landing contient-elle un formulaire (elle ne doit pas) ? |
| 10 h 55 – 11 h 40 | Étapes 3 et 4 | Vers 11 h 30 : chaque critère est-il vérifiable par quelqu'un qui ne connaît pas le projet ? |
| 11 h 40 – 12 h 05 | Étape 5 | Le contrat est vérifié contre l'API pédagogique et relu par un autre membre de l'équipe. |

## Vérifications avant la revue

- Une action de la landing conduit à l'application citoyenne ; les parcours citoyen et agent ne sont pas confondus.
- Chaque écran dépendant du serveur a ses quatre états décrits, y compris l'erreur.
- Aucun critère du type « l'interface est intuitive » : chaque critère dit quoi faire et quoi observer.
- Le contrat contient au moins un exemple de corps pour 409 et pour 422.
- Chaque route du contrat porte un `x-etat`.

## Modalités de rendu

- **Où :** `docs/parcours.md`, `docs/maquettes/`, `docs/contrat-api.yaml` dans le dépôt de l'équipe.
- **Comment :** un commit par livrable, message explicite (`docs: parcours citoyen et agent`, `docs: contrat API pédagogique v0.1`).
- **Revue de 12 h 05 :** vous montrez le commit, un parcours, un critère et son cas d'échec, une route du contrat et son état.

## Si vous êtes bloqués

| Situation | Que faire |
|---|---|
| L'API pédagogique ne démarre pas | Vérifiez Node.js 22.13 ou plus récent et que le port 3001 est libre (sinon `--port 3005`). En attendant, gardez le contrat du kit comme version 0.1 avec toutes les routes en « À faire ». |
| Vous n'arrivez pas à écrire un cas d'échec | Partez de la matrice des 4 états : chaque case « erreur » est un critère. |
| Les maquettes prennent trop de temps | Un croquis photographié et annoté vaut mieux qu'une maquette Figma non annotée. |
