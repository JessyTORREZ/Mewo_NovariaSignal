# Intersession · Six jours en autonomie pour arriver prêts à intégrer

**Du jeudi 3 au mardi 8 décembre, sans formateur · Missions CIT 02, CIT 03, CIT 04 · Référence : chapitres 1 à 5 du Guide d'architecture**

## Scénario

Le mercredi 9 décembre à 9 h, le formateur ouvre vos dépôts et part de ce qu'il y trouve. Ce qui n'est pas poussé sur la branche principale n'existe pas. Six jours sans séance, c'est le moment où un projet avance ou décroche : une équipe qui repart avec « continuer le dashboard » arrive le 9 avec le même dépôt que le 2. Cette fiche transforme la semaine en **tâches nommées, attribuées et prouvables**, pour que la journée du 9 serve à relier et à fiabiliser, pas à rattraper.

## Les mots de cette fiche

| Mot | Ce que c'est | Où le trouver |
|---|---|---|
| Branche principale | La branche du dépôt que le formateur ouvre le 9 à 9 h (souvent `main`). Ce qui n'y est pas poussé n'existe pas. | `git branch`, `git push` |
| CIT 02, CIT 03, CIT 04 | Les missions du PFR : la landing page native, les écrans citoyens dans Symfony, le dashboard React. | tableau « Ce que couvrent ces trois journées » du Guide Étudiant |
| Chapitre N | Un chapitre du Guide d'architecture : il explique le problème et donne le patron de code à adapter. | Guide Étudiant – Architecture et Chantiers |
| API pédagogique | Le serveur Node.js du kit qui fournit les signalements fictifs à vos interfaces (port 3001). | `api-pedagogique/` du kit et son `README.md` |
| Plan d'intersession | Les lignes de la section « Limites connues et prochaines actions » du README : un livrable, qui, pour quand, la preuve de fin. | README, section 9 (modèle : `modeles/README-modele.md`) |
| Essais E-01 à E-0x | Les lignes de la fiche d'essais. Chacune donne le geste, le résultat attendu, le résultat observé, un statut et une preuve. | `docs/recette.md` (trame : `modeles/recette.md`) |
| Commit testé | Le code réellement essayé, identifié par son hash court : `git log --oneline -1`. | en-tête « Version testée » de `docs/recette.md` |
| Validateur W3C | Le W3C Nu HTML Checker : il signale les erreurs de HTML d'une page. | Guide, chapitre 2, « Vérifier avant de livrer » |
| FAQ en échec | La landing quand le fichier JSON de la FAQ ne se charge pas : le contenu de secours doit rester lisible. | Guide, chapitre 2 |
| Thème de formulaire accessible | Un gabarit Twig qui ajoute à tous les champs les erreurs sous le champ, `aria-invalid` (champ en erreur) et `aria-describedby` (lien vers l'aide et l'erreur). | Guide, chapitre 4, partie B |
| Contrôleur Stimulus | Un petit fichier JavaScript relié au HTML par `data-controller` ; ici, il désactive le bouton d'envoi après le premier clic. | Guide, chapitre 4, partie B |
| Client API et adaptateur | Le client est le seul code qui appelle `fetch`. L'adaptateur traduit les champs de l'API en champs de l'interface. | `dashboard/src/api/` (Guide, chapitre 3) |
| Contrat, `x-etat`, `x-ecarts` | Le fichier qui décrit les routes utilisées. `x-etat` dit si une route est Réel, Simulé ou À faire ; `x-ecarts` liste les différences avec l'API. | `docs/contrat-api.yaml` (modèle : `contrat/contrat-api-exemple.yaml`) |
| Réel ou simulé ? | Le tableau du README qui dit, route par route, si l'interface lit l'API ou une donnée en dur. | README, section 6 |
| Clone neuf | Une copie du dépôt faite avec `git clone` dans un dossier vide, sans vos fichiers locaux non versionnés (par exemple `.env.local`). | étape 5 de la partie B |
| Point d'étape | Un message écrit et facultatif du formateur pendant la semaine : vous répondez en trois lignes. | canal de la promotion |

## Votre mission, dans votre dépôt

### Partie A · Organiser la semaine (le 2 décembre, avant de partir)

1. **Répartir les trois rôles (2 décembre, avant de partir).** Pendant six jours, personne ne vous dira quoi faire : chacun doit savoir ce qu'il pousse.
   - Désignez un binôme Symfony / Twig : il porte les vues citoyennes (CIT 03).
   - Désignez un binôme React : il porte le dashboard des agents (CIT 04).
   - Désignez une personne garante du contrat, du README et de la recette.
   - Le 9, chacun doit pouvoir expliquer le travail des autres, pas seulement le sien.
   - **C'est terminé quand** chaque membre connaît son rôle et les livrables de la partie B qu'il porte.
2. **Écrire le plan d'intersession dans le README (2 décembre, avant la revue de 16 h 30).** Un plan écrit et poussé permet de savoir, le 9, ce qui était prévu et ce qui a été fait.
   - Ouvrez `README.md`, section « Limites connues et prochaines actions » (si elle n'existe pas, reprenez-la de `modeles/README-modele.md`, section 9).
   - Écrivez une ligne par livrable de la partie B, soit six lignes. Pour chacune : qui, pour quand, et la preuve qui dira que c'est fini.
   - Exemple : « Landing terminée · Qui : <prénom> · Pour quand : jeudi 3 · Preuve : essais E-01 à E-0x remplis dans `docs/recette.md` avec le commit testé ».
   - Faites un commit et poussez-le sur la branche principale.
   - **C'est terminé quand** le formateur a validé ce plan à la revue de 16 h 30.

### Partie B · Les livrables à pousser avant le 9 décembre à 9 h

1. **Terminer la landing (CIT 02, jeudi 3).** C'est la porte d'entrée du produit, et le 9 on vous la fera démontrer : au clavier, à 360 px, FAQ en panne, lien vers l'application citoyenne.
   - Passez chaque page de `landing/` au validateur W3C : aucune erreur.
   - Parcourez la page au clavier seul (Tab, Entrée, Échap) : ordre logique, focus visible, menu utilisable, lien d'évitement.
   - Dans le mode responsive des DevTools, vérifiez 360, 768 et 1280 px, sans défilement horizontal.
   - Mettez la FAQ en échec : onglet Réseau, clic droit sur la requête, « Bloquer l'URL de la requête » (ou renommez le fichier JSON). Le contenu de secours reste affiché, avec un message.
   - Cliquez sur « Signaler un problème » : le lien ouvre l'application citoyenne Symfony (en développement, `http://127.0.0.1:8000/signalements/nouveau`).
   - Remplissez les essais de la landing dans `docs/recette.md` (copiez `modeles/recette.md` s'il n'existe pas) : résultat observé, statut, preuve, et le commit testé dans l'en-tête. Patron : chapitre 2.
   - **C'est terminé quand** chaque essai de la landing a un statut et une preuve, et que l'en-tête de `docs/recette.md` donne le commit testé.
2. **Intégrer les vues Twig dans Symfony (CIT 03, du jeudi 3 au lundi 7).** C'est là que le citoyen dépose et suit son signalement ; le 9, vos vues doivent être prêtes pour le 422 et le Post/Redirect/Get.
   - Jeudi 3 : créez le projet Symfony, ou la branche des vues.
   - Vendredi 4 : vue de création et thème de formulaire accessible (erreurs sous les champs, `aria-invalid`, `aria-describedby`).
   - Lundi 7 : liste « Mes signalements », suivi d'un signalement, et un contrôleur Stimulus anti double envoi.
   - Vous écrivez les vues seulement : les contrôleurs et la persistance restent côté serveur, branchés sur l'API pédagogique. Patron : chapitre 4, partie B.
   - **C'est terminé quand** un envoi invalide affiche les erreurs sous les champs et conserve la saisie, et qu'un signalement déposé se retrouve par sa référence (ou l'écart est noté dans le contrat).
3. **Poser le squelette du dashboard React (CIT 04, du jeudi 3 au lundi 7).** Si seul le client parle à l'API, vous pourrez changer d'API en modifiant une variable, sans toucher aux composants.
   - Jeudi 3 : créez les dossiers `api/`, `domain/`, `hooks/` et `components/` dans `dashboard/src/`.
   - Vendredi 4 : écrivez le client API isolé (`api/client.js`) et l'adaptateur (`api/signalements.js`).
   - Lundi 7 : affichez la liste des signalements depuis l'API pédagogique (adresse dans `VITE_API_CIBLE`, fichier `dashboard/.env.local`).
   - Aucun `fetch` dans les composants, dès le premier commit : les composants passent par le client et l'adaptateur. Patron : chapitre 3.
   - **C'est terminé quand** le dashboard affiche la liste venue de l'API pédagogique et qu'aucun fichier de `components/` n'appelle `fetch`.
4. **Passer le contrat en v0.2 (vendredi 4, puis lundi 7).** Le contrat dit ce que vos écrans attendent, et ce qui est réel ou simulé.
   - Vendredi 4 : relisez `docs/contrat-api.yaml` route par route contre l'API pédagogique (routes listées dans `api-pedagogique/README.md`).
   - Pour chaque route utilisée, écrivez son `x-etat` : Réel, Simulé ou À faire.
   - Notez dans `x-ecarts` chaque écart entre l'API et le contrat (par exemple un champ `area` au lieu de `district`).
   - Lundi 7 : passez la version à 0.2 au moins. Chaque changement est un commit qui explique ce qui change. Patron : chapitre 1.
   - **C'est terminé quand** le contrat est en version 0.2 au moins et que chaque route utilisée a son `x-etat`.
5. **Écrire le README de démarrage (mardi 8).** Le 9, une autre personne doit pouvoir lancer votre projet sans vous poser de question.
   - Partez de `modeles/README-modele.md`. Renseignez les versions de Node et de PHP, les ports, les commandes de lancement, dont celle de l'API pédagogique.
   - Versionnez un `.env.example` sans aucun secret ; le vrai `.env.local` reste hors du dépôt.
   - Mettez à jour le tableau « Réel ou simulé ? ».
   - Test de reprise : un membre qui n'a pas écrit le code clone le dépôt dans un dossier neuf et relance tout avec le seul README. Chaque question qu'il pose est un manque à corriger. Patron : chapitre 5.
   - **C'est terminé quand** ce membre a tout relancé depuis le clone neuf et que ses questions sont corrigées dans un commit.
6. **Tenir le suivi du projet (toute la semaine).** Un blocage écrit peut être levé ; un blocage tu fait perdre le 9.
   - Notez chaque blocage et chaque arbitrage de périmètre dans « Limites connues et prochaines actions », avec ce qui le débloquera.
   - Si le formateur envoie un point d'étape écrit (vendredi 4), répondez : lien du dernier commit, ligne en retard, blocage.
   - Lundi 7 : mettez à jour le plan d'intersession. Chaque ligne est faite, en cours ou reportée.
   - **C'est terminé quand** chaque ligne du plan a son état, chaque blocage a son déblocage, et que tout est poussé mardi soir.

## Rythme conseillé

| Quand | Ce que l'équipe fait | Point de contrôle |
|---|---|---|
| Jeudi 3 | Landing terminée et essais E-01 à E-0x ; création du projet Symfony ou de la branche des vues ; squelette des dossiers React | Un commit par rôle, poussé le soir |
| Vendredi 4 | Vue de création et thème de formulaire ; client API et adaptateur ; contrat relu contre l'API pédagogique | Réponse au point d'étape écrit du formateur, s'il est envoyé (lien du dernier commit, ligne en retard, blocage) |
| Lundi 7 | Vues de liste et de suivi, contrôleur Stimulus ; liste React branchée ; contrat passé en v0.2 | Plan d'intersession mis à jour : chaque ligne est faite, en cours ou reportée |
| Mardi 8 | README de démarrage ; test de reprise sur un clone neuf par un autre membre ; tableau « Réel ou simulé ? » | **Tout est sur la branche principale mardi soir** |

Les jours indiqués sont des repères : répartissez le travail selon votre emploi du temps, mais gardez la règle d'**un commit par jour de travail, poussé le soir**.

## Vérifications avant le 9 décembre à 9 h

- `git log --since="2026-12-02"` montre des commits de chaque membre, sur les missions de son rôle.
- La landing passe au clavier à 360 px et reste compréhensible quand la FAQ est en panne.
- Un envoi invalide du formulaire citoyen affiche les erreurs sous les champs et conserve la saisie.
- Le dashboard affiche la liste depuis l'API pédagogique ; aucun composant n'appelle `fetch` directement.
- Le contrat est en v0.2 et chaque route utilisée a son `x-etat`.
- Un membre qui n'a pas écrit le code a relancé le projet avec le seul README ; ses questions ont été corrigées dans un commit.
- Aucun fichier `.env` réel, mot de passe ou jeton réel n'est versionné.

## Modalités de rendu

- **Où :** la branche principale du dépôt de l'équipe : `landing/`, `citoyen/`, `dashboard/`, `docs/contrat-api.yaml`, `docs/recette.md`, `README.md`.
- **Quand :** poussé avant le mercredi 9 décembre à 9 h ; au mieux, mardi 8 au soir.
- **Tour des dépôts du 9 (9 h 00) :** 2 minutes par équipe. Vous montrez ce qui a été poussé, ce qui est réel et ce qui est simulé ; le formateur reprend votre plan d'intersession et la Fiche de revue.

## Si vous êtes bloqués

| Situation | Que faire |
|---|---|
| Une route manque dans l'API pédagogique | Affichez une donnée en dur, notez « Simulé » dans le contrat et le README, et signalez la route manquante dans la réponse au point d'étape. L'adaptateur permettra de la brancher sans toucher aux composants. |
| L'API pédagogique ne démarre pas | Vérifiez Node.js 22.13 ou plus récent (`node --version`) et que le port 3001 est libre, sinon lancez-la avec `--port 3005` et mettez à jour `VITE_API_CIBLE`. |
| Le serveur répond 200 au lieu de 422 au formulaire | C'est un écart au contrat côté serveur : notez-le dans le contrat. En attendant, désactivez Turbo sur ce formulaire (`data-turbo="false"`) et notez-le dans le README. |
| Un membre ne pousse rien | Reprenez le plan d'intersession en équipe dès le vendredi : réattribuez sa ligne ou réduisez-la, et notez l'arbitrage dans le README. Le 9, chacun explique ce qu'il a réellement fait. |
| Vous manquez de temps | Réduisez les options (carte, temps réel, statistiques) avant les contrôles essentiels : parcours citoyen complet, erreurs accessibles, liste du dashboard, README. Notez l'arbitrage. |
| Une question technique | Cherchez d'abord le patron dans le chapitre indiqué à chaque livrable. Si vous restez bloqués, posez la question par écrit sur le canal de la promotion, avec le lien du commit concerné. |
