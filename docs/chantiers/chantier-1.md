# Chantier 1 · Parcours, écrans et contrat d'interface

**Mercredi 2 décembre, matin · Mission CIT 01 · Référence : chapitre 1 du Guide d'architecture**

## Scénario

La mairie d'UrbanHub veut voir, avant toute ligne de code, comment un habitant passera de la découverte du service au suivi de son signalement, et comment un agent le traitera. Vos écrans vont consommer **l'API pédagogique** du kit : il faut écrire ce qu'ils lui demandent. Ce matin, vous ne codez pas : vous rendez le produit vérifiable et vous documentez le contrat d'interface.

## Votre mission, dans votre dépôt

1. **Publics et parcours.** Copiez `modeles/parcours.md` du kit dans `docs/parcours.md`. Décrivez les publics, puis le parcours citoyen de la landing jusqu'au suivi, et le parcours agent. Indiquez l'interface utilisée à chaque étape.
2. **Matrice des 4 états.** Pour chaque écran qui dépend du serveur (liste agent, détail, suivi citoyen, FAQ de la landing), décrivez ce qui s'affiche en chargement, vide, erreur et succès.
3. **Maquettes annotées mobile first.** Au moins le formulaire de dépôt, la page de suivi et la liste agent, à 360 px. Annotez l'ordre de lecture, le focus, l'emplacement des erreurs et ce qui change à 48 rem.
4. **Critères d'acceptation.** Au moins huit critères *Étant donné / Quand / Alors*, numérotés `CA-01`, `CA-02`… dont au moins trois cas d'échec (données invalides, refus d'accès, conflit ou panne).
5. **Contrat d'interface avec l'API pédagogique.** Copiez `contrat/contrat-api-exemple.yaml` dans `docs/contrat-api.yaml`. Lancez l'API pédagogique (`node api-pedagogique/server.mjs`), interrogez ses routes et remplacez chaque valeur d'exemple par ce qu'elle renvoie réellement : routes, rôles, statuts et transitions, payloads, codes 401, 403, 404, 409, 422. Renseignez `x-etat` route par route (Simulé, Réel, À faire).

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
