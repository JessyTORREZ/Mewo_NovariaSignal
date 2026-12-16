# Chantier 4 · Fiabiliser les échanges

**Mercredi 9 décembre, après-midi · Mission CIT 05 · Référence : chapitre 4 (partie A) du Guide d'architecture**

## Scénario

Karim clique deux fois par réflexe, sa collègue traite parfois le même signalement au même moment, et le réseau de la mairie est lent. Si votre dashboard affiche « Pris en charge » alors que le serveur a refusé, Karim part sur le terrain pour rien. Cet après-midi, vous rendez **les échanges de votre dashboard fiables** : une seule requête par action, aucun faux succès, un conflit expliqué. Le trajet de bout en bout et la recette viendront le 16 décembre (Chantier 5).

## Les mots de cette fiche

| Mot | Ce que c'est | Où le trouver |
|---|---|---|
| API pédagogique | Le serveur Node.js du kit qui fournit les signalements à votre dashboard (port 3001). `--aleatoire` fait durer chaque réponse de 0 à 1,5 s ; `?panne=1` la fait échouer (503). | `api-pedagogique/README.md` du kit |
| Onglet Réseau | L'onglet des DevTools du navigateur (F12) qui liste chaque requête, sa méthode (GET, PATCH) et sa réponse. Filtre conseillé : Fetch/XHR. | DevTools du navigateur |
| Client API (`requeteApi`) | La seule fonction du dashboard qui appelle `fetch`. Elle ajoute le jeton et transforme les erreurs en `ErreurApi` (message lisible, statut HTTP, corps de la réponse). | Guide, chapitre 3 (client API) ; votre `dashboard/` |
| Hook de lecture | La fonction React (`useRequete` dans le Guide) qui charge une liste, un détail ou des statistiques. Elle renvoie aussi `relancer`, qui refait la même lecture. | Guide, chapitre 3 (« Un hook pour chaque lecture ») |
| `AbortController` | L'objet du navigateur qui annule une requête en cours. Son `signal` se passe à `fetch` ; une requête annulée lève une erreur nommée `AbortError`. | Guide, chapitre 4, partie A |
| Temporisation (debounce) | Attendre que la saisie s'arrête (ici 300 ms) avant d'envoyer la requête de recherche. | Guide, chapitre 4, partie A |
| Faux succès | Afficher le nouveau statut avant que le serveur l'ait accepté. Interdit ici : on attend la réponse du serveur. | Guide, chapitre 4 (« pas de faux succès ») |
| Conflit 409 | La réponse du serveur quand le statut a déjà changé (un collègue a agi avant vous). L'API pédagogique renvoie aussi l'état réel du signalement. | Guide, chapitre 4 (« Le conflit et le refus ») |
| Essai E-xx | Une ligne de la fiche d'essais : l'action, le résultat attendu, le résultat observé, un statut et une preuve. | `docs/recette.md` (trame : `modeles/recette.md`) |
| Critère CA-xx | Une phrase écrite au Chantier 1 qui dit quand une fonction est acceptée. | `docs/parcours.md`, section 6 |
| Statut d'un essai | **Réussi** (conforme, avec l'API), **Échec** (le résultat diffère), **Simulé** (conforme, mais avec une donnée en dur), **Bloqué** (impossible à jouer). | tableau « Statuts possibles » de la trame |
| Commit testé | Le code réellement essayé, identifié par son hash court : `git log --oneline -1`. | en-tête « Version testée » de la trame |
| Playwright | L'outil qui rejoue un parcours dans un navigateur, à la place d'un humain. Il servira au Chantier 5. | dossier `verification/` du kit et son `README.md` |

## Votre mission, dans votre dépôt

### Partie A · Fiabiliser (CIT 05)

1. **Annuler les lectures devenues inutiles (13 h 45 – 15 h 05).** Sans annulation, une réponse lente peut écraser une réponse plus récente : le filtre affiche « Centre », la liste montre le Nord, sans aucune erreur visible.
   - Pour voir le problème, lancez l'API pédagogique avec `node api-pedagogique/server.mjs --aleatoire`, puis changez rapidement de filtre.
   - Dans le hook de lecture, créez un `new AbortController()` à chaque exécution de l'effet et passez son `signal` à la fonction de chargement.
   - Transmettez ce signal jusqu'à `fetch` : service, puis `requeteApi(chemin, { signal })`. Faites-le pour la liste et pour le détail.
   - Dans la fonction de nettoyage de l'effet, appelez `controleur.abort()`.
   - Ignorez l'erreur dont le nom est `AbortError`, dans le hook comme dans le client : c'est une annulation voulue, pas une panne.
   - **C'est terminé quand**, après des changements rapides de filtre, les anciennes requêtes apparaissent « (canceled) » dans l'onglet Réseau et la liste correspond toujours au filtre affiché.
2. **Temporiser la recherche (13 h 45 – 15 h 05).** Sans temporisation, taper « lampadaire » envoie dix requêtes, dont neuf inutiles.
   - Créez un hook `useValeurDifferee(valeur, delai = 300)` : un `setTimeout` met à jour la valeur différée, la fonction de nettoyage appelle `clearTimeout` (code complet au chapitre 4, partie A, du Guide).
   - Le champ de recherche change à chaque frappe, mais la requête n'utilise que la valeur différée.
   - **C'est terminé quand**, en tapant un mot d'un trait, l'onglet Réseau ne montre qu'une requête de recherche, partie 300 ms après la dernière frappe.
3. **Bloquer le double clic (13 h 45 – 15 h 05).** Un double clic envoie deux requêtes PATCH ; la seconde peut échouer et afficher une erreur incompréhensible juste après un succès.
   - Dans le composant d'actions, gardez un état local `envoiEnCours`, passé à `true` au début de l'envoi et à `false` à la fin.
   - Désactivez chaque bouton d'action pendant l'envoi : `disabled={envoiEnCours}`.
   - En première ligne de la fonction d'envoi, écrivez `if (envoiEnCours) return;` : entre deux clics très rapprochés, l'état React n'est pas encore à jour, le bouton désactivé ne suffit donc pas.
   - **C'est terminé quand** un double clic sur une action ne produit qu'une seule ligne PATCH dans l'onglet Réseau (point de passage du formateur vers 14 h 20).
4. **Zéro faux succès (13 h 45 – 15 h 05).** Si l'écran affiche « Pris en charge » alors que le serveur a refusé, Karim part sur le terrain pour rien.
   - Pendant l'envoi, affichez « Enregistrement… » et laissez le statut affiché inchangé.
   - Après le succès, affichez le statut renvoyé par le serveur : sa réponse fait foi.
   - Relisez ensuite la liste filtrée et les statistiques en appelant `relancer()` de leurs hooks, au lieu de modifier la liste à la main.
   - En cas d'erreur, affichez le message de l'`ErreurApi` et ne touchez pas au statut.
   - Pour tester l'échec, ajoutez `?panne=1` : l'API répond 503. Avec le proxy Vite, ajoutez-le à l'URL de votre page si votre client relaie ce paramètre.
   - **C'est terminé quand**, avec `?panne=1`, l'action échoue visiblement et le statut affiché ne change pas ; sans panne, le signalement pris en charge disparaît du filtre « Nouveau ».
5. **Expliquer le conflit 409 (commencé avant 15 h 05, fini avant 16 h 30).** Si un collègue a déjà pris en charge le signalement, l'écran ne doit pas garder un statut périmé.
   - Quand l'`ErreurApi` a le statut 409, affichez un message qui explique le conflit : le signalement a déjà changé d'état.
   - Affichez l'état réel renvoyé par le serveur. L'API pédagogique le place dans le champ `current` du corps de la réponse, que `requeteApi` range dans `erreur.details`.
   - Notez dans votre contrat d'interface que le 409 renvoie l'état réel.
   - Pour provoquer le conflit : ouvrez deux onglets sur un même signalement « Nouveau », prenez-le en charge dans le premier, puis cliquez dans le second sans le recharger.
   - **C'est terminé quand** le second onglet affiche un message de conflit 409 et l'état réel du signalement.

### Partie B · Prouver ce qui est fiabilisé

6. **Consigner les essais E-03 et E-04 (15 h 25 – 16 h 30).** Un essai écrit permet à quelqu'un d'autre de le rejouer et de savoir sur quel code il a été fait.
   - Si `docs/recette.md` n'existe pas, copiez-y `modeles/recette.md` du kit.
   - Remplissez l'en-tête « Version testée » avec le résultat de `git log --oneline -1`, et le testeur : un membre qui n'est pas l'auteur du code.
   - E-03 : « Prendre en charge » dans le dashboard ; attendu : statut changé après la réponse du serveur.
   - E-04 : deux onglets, même signalement ; attendu : 409 expliqué et état réel.
   - Pour chacun, indiquez dans « Critère » le CA-xx de `docs/parcours.md` qu'il prouve (dans la trame : CA-03 et CA-04).
   - Notez le résultat observé, un statut honnête (Réussi, Échec, Simulé ou Bloqué) et une preuve : une capture de l'onglet Réseau. Un Échec reçoit une action corrective.
   - **C'est terminé quand** E-03 et E-04 ont chacun leur critère, le commit testé, un statut et une preuve dans `docs/recette.md`.
7. **Écrire le plan jusqu'au 16 décembre (à partir de 15 h 25, poussé avant 17 h).** Le 16 au matin, l'équipe doit savoir ce qui reste à faire et qui le fait.
   - Dans `README.md`, ouvrez la section « Limites connues et prochaines actions » (section 9 de `modeles/README-modele.md`).
   - Une ligne par chose à pousser avant le 16 décembre à 9 h : ce qui sera poussé, qui s'en charge et la preuve de fin.
   - Pensez au Chantier 5 : Symfony et le dashboard devront lire la même API pédagogique. Si ce n'est pas encore le cas, inscrivez-le.
   - **C'est terminé quand** le plan est poussé dans le README entre 16 h 55 et 17 h.
8. **Installer Playwright (avant le 16 décembre à 9 h ; 10 minutes, facultatif mais conseillé).** Le navigateur de test met plusieurs minutes à se télécharger : fait à l'avance, le 16 au matin vous n'aurez rien à télécharger.
   - Un membre copie le dossier `verification/` du kit à la racine du dépôt et suit son `README.md`.
   - Depuis la racine : `node -v` (v20 ou plus), `npm init -y` (seulement s'il n'y a pas de `package.json`), `npm i -D @playwright/test`, puis `npx playwright install chromium`.
   - Si le navigateur ne se télécharge pas (réseau filtré), utilisez celui du poste, comme l'explique `verification/README.md`.
   - Ajoutez `node_modules/`, `test-results/` et `playwright-report/` au `.gitignore` (voir `modeles/gitignore-exemple`).
   - Lancez votre landing, puis `npx playwright test -c verification installation`.
   - Versionnez `package.json`, `package-lock.json` et `verification/`, puis poussez.
   - **C'est terminé quand** la commande affiche « 1 passed » et que `package.json` et `verification/` sont poussés : c'est vérifié au tour des dépôts du 16.

## Rythme conseillé

| Heure | Étape | Point de passage du formateur |
|---|---|---|
| 13 h 45 – 15 h 05 | Étapes 1 à 5 | Vers 14 h 20 : changements rapides de filtre, puis double clic : une seule ligne PATCH dans l'onglet Réseau. |
| 15 h 25 – 16 h 30 | Étapes 5 et 6, puis 7 | Deux onglets sur un même signalement « Nouveau » : le second reçoit un 409 expliqué. Seconde revue Symfony pour l'équipe la plus en retard. |
| 16 h 30 – 16 h 55 | Revue d'étape | 8 minutes par équipe. |
| 16 h 55 – 17 h 00 | Étape 7 | Le plan jusqu'au 16 est poussé. |
| Avant le 16 déc. à 9 h | Étape 8 | Vérifié au tour des dépôts du 16 : `package.json`, `verification/` et « 1 passed ». |

## Vérifications avant la revue d'étape

- Une réponse ancienne ne remplace jamais le résultat courant (requêtes « (canceled) » dans l'onglet Réseau).
- Aucun faux succès : avec `?panne=1`, l'action échoue visiblement et le statut affiché ne change pas.
- Un double clic sur une action ne produit qu'une seule requête PATCH.
- Deux onglets, même signalement : le second reçoit un 409 expliqué et voit l'état réel.
- Les essais E-03 et E-04 sont dans `docs/recette.md`, avec le commit testé et un statut honnête.

## Modalités de rendu

- **Où :** `dashboard/`, `docs/recette.md`, `README.md`.
- **Revue d'étape (16 h 30) :** 8 minutes par équipe. Un membre qui n'a pas écrit le code fait le double clic et le conflit 409 sur deux onglets, puis suit une donnée de `requeteApi` jusqu'au composant.
- **Avant de partir (17 h) :** le plan jusqu'au 16 décembre est poussé dans le README.
- **Avant le 16 décembre à 9 h :** Playwright installé et premier lancement réussi (étape 8).

## Si vous êtes bloqués

| Situation | Que faire |
|---|---|
| « Le serveur est injoignable » à chaque changement de filtre | `AbortError` n'est pas ignorée, dans le hook ou dans le client. |
| Le détail affiche l'ancien signalement après un changement rapide | Le signal n'atteint pas `fetch` dans la lecture du détail, ou le composant n'affiche pas seulement les données dont l'identifiant correspond. |
| Après la prise en charge, le signalement reste dans le filtre « Nouveau » | La liste est modifiée à la main au lieu d'être relue : appelez la relance du hook. |
| Les statistiques ne bougent pas après l'action | Comportement attendu si l'API met les statistiques en cache : c'est pour cela que la date de calcul est affichée. |
| Le 409 n'arrive jamais | Le second onglet a été rechargé après le premier clic. Ouvrez les deux onglets sur un signalement « Nouveau », puis agissez dans le premier sans recharger le second. |
