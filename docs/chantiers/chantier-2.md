# Chantier 2 · La landing réelle et l'entrée vers l'application citoyenne

**Mercredi 2 décembre, après-midi · Mission CIT 02, amorce de CIT 03 · Référence : chapitre 2 du Guide d'architecture**

## Scénario

Le service communication va imprimer un flyer avec un QR code vers votre landing. Elle sera ouverte à l'arrêt de bus, sur un téléphone, parfois avec un lecteur d'écran, parfois avec un réseau qui coupe. Cet après-midi, vous construisez **la vraie landing de votre équipe, dans votre dépôt**, et le lien qui mène à votre application citoyenne Symfony.

## Les mots de cette fiche

| Mot | Ce que c'est | Où le trouver |
|---|---|---|
| Mission CIT 02, CIT 03… | Les missions du PFR, numérotées. CIT 02 : construire la landing page native. CIT 03 : intégrer les écrans citoyens dans Symfony. | Guide Étudiant, tableau « Ce que couvrent ces trois journées » |
| Landing | La page de présentation du service, en HTML, CSS et JavaScript natifs, sans framework. Elle ne dépose rien : elle oriente vers l'application citoyenne. | `landing/` de votre dépôt ; Guide, chapitre 2 |
| Application citoyenne | L'application Symfony (Twig, Symfony UX) où l'habitant dépose et suit ses signalements. | `citoyen/` de votre dépôt (README, section 1) |
| Lien d'évitement | Le premier lien de la page, « Aller au contenu ». Au clavier, il permet de sauter le menu. | étape 1 ; Guide, chapitre 2 |
| `aria-labelledby`, `aria-expanded`, `aria-controls` | Attributs lus par les lecteurs d'écran. Le premier relie une section à son titre ; les deux autres disent si le menu est ouvert et quel élément le bouton contrôle. | étapes 1 et 2 |
| Amélioration progressive | La page reste utilisable sans JavaScript. Le script ajoute la classe `js` sur `html`, et c'est seulement sous cette classe que le CSS replie le menu. | étape 2 |
| Mobile first, palier | Les styles de base visent le téléphone (360 px). Chaque palier `@media (min-width: …rem)` ajoute des règles pour les écrans plus larges. | étape 3 ; Guide, chapitre 2 |
| Contraste 4,5:1 | Écart minimal de luminosité entre un texte courant et son fond. | outil de contraste des DevTools |
| FAQ JSON | La foire aux questions, rangée dans un fichier JSON versionné et chargée par la page avec `fetch`, sans recharger la page. | étape 4 |
| `response.ok` | Dit si le serveur a répondu avec succès. `fetch` ne signale que les pannes réseau : un fichier introuvable (404) arrive comme une réponse normale. | étape 4 |
| `textContent` ou `innerHTML` | `textContent` affiche la donnée comme du texte. `innerHTML` l'interprète comme du HTML : une balise piégée dans le JSON s'exécuterait (faille XSS). | étape 4 ; Guide, chapitre 2 |
| Contenu de secours | Une information écrite directement dans le HTML (par exemple les numéros d'urgence). Elle reste affichée si la FAQ ne se charge pas. | étape 4 |
| Recette, essai, commit testé | La recette regroupe les essais qui prouvent les critères CA-xx. Chaque essai indique le code réellement testé : le hash court du commit. | `modeles/recette.md` du kit, copié dans `docs/recette.md` |
| API pédagogique | Le serveur Node.js du kit qui fournit les signalements fictifs à vos interfaces (port 3001). Utilisée dès l'intersession. | `api-pedagogique/` du kit |
| DevTools | Les outils de développement du navigateur : Inspecteur, onglet Réseau, mode responsive (tailles d'écran). | dans le navigateur |

## Votre mission, dans votre dépôt

1. **Structure sémantique (14 h 00 – 15 h 05).** Un lecteur d'écran ne voit pas la mise en page : il passe de repère en repère et de titre en titre. La structure lui sert de carte de la page.
   - Dans `landing/`, placez en tout premier dans le `body` le lien d'évitement : `<a class="lien-evitement" href="#contenu">Aller au contenu</a>`.
   - Organisez la page en repères : `header` (avec `nav aria-label="Navigation principale"`), `main id="contenu" tabindex="-1"`, puis `footer`.
   - Écrivez un seul `h1`, puis un `h2` par section et des `h3` pour leurs sous-parties, sans sauter de niveau.
   - Reliez chaque `section` à son titre : `aria-labelledby="titre-fonctionnement"` sur la section, `id="titre-fonctionnement"` sur son `h2`.
   - Mettez les étapes d'un signalement dans une liste ordonnée `ol` : l'ordre fait partie du sens.
   - Le lien d'évitement peut rester invisible tant qu'il n'a pas le focus : placez-le hors écran, jamais en `display: none`.
   - **C'est terminé quand**, page rechargée, la première pression sur Tab fait apparaître « Aller au contenu », et Entrée amène le focus dans `main` (critère CA-01).
2. **Menu mobile progressif (14 h 00 – 15 h 05).** Sur téléphone, le menu est replié derrière un bouton. Une personne aveugle doit savoir s'il est ouvert, et la navigation doit rester utilisable si le JavaScript échoue.
   - Utilisez un vrai `button type="button"`, jamais une `div` cliquable : il est focalisable et réagit à Entrée et Espace sans code en plus.
   - Donnez-lui `aria-expanded="false"` et `aria-controls="menu-principal"`, et vérifiez que la liste du menu porte bien `id="menu-principal"`.
   - Au clic, inversez `aria-expanded` et l'attribut `data-ouvert` du menu (fonction `basculerMenu` du chapitre 2).
   - Avec la touche Échap, refermez le menu et rendez le focus au bouton.
   - Chargez le script avec `defer`. Le script ajoute la classe `js` sur `html` ; le CSS ne replie le menu que sous cette classe : `.js .navigation__liste[data-ouvert="false"] { display: none; }` et `html:not(.js) .menu-bouton { display: none; }`.
   - **C'est terminé quand**, au clavier seul, Entrée ouvre le menu (`aria-expanded` passe à `"true"` dans l'Inspecteur), Échap le referme et le focus revient sur le bouton ; sans JavaScript, la navigation reste visible.
3. **CSS mobile first (début 14 h 00 – 15 h 05, fin 15 h 25 – 16 h 20).** La landing sera ouverte depuis un QR code, donc d'abord sur un téléphone : on part du petit écran et on ajoute des règles pour les grands.
   - Placez la charte dans des variables CSS, sous `:root` (par exemple `--couleur-primaire`, `--couleur-accent`, `--couleur-texte`) : un changement de couleur ne modifie qu'une ligne.
   - Écrivez les styles de base sans media query, pour une largeur de 360 px.
   - Ajoutez les paliers en `min-width` exprimés en `rem`, par exemple `@media (min-width: 48rem)` pour 768 px. Si l'utilisateur agrandit le texte, le palier se déclenche plus tôt.
   - Gardez un focus toujours visible : `:focus-visible { outline: 3px solid var(--couleur-accent); }`. Ne supprimez jamais le contour.
   - Vérifiez un contraste d'au moins 4,5:1 entre le texte et son fond, avec l'outil des DevTools ou un vérificateur en ligne. La couleur ne doit jamais porter seule une information : écrivez aussi le mot.
   - Vers 14 h 45, point de passage du formateur : un membre qui n'a pas écrit le code teste la landing au clavier seul, en mode responsive des DevTools à 360 px.
   - **C'est terminé quand** la page s'affiche à 360, 768 et 1280 px sans défilement horizontal, avec un focus visible sur chaque élément atteint au clavier.
4. **FAQ JSON résiliente (15 h 25 – 16 h 20).** Le service communication ajoute souvent des questions, et le réseau peut couper à l'arrêt de bus : la page doit rester utile même si le chargement échoue.
   - Rangez les questions dans un fichier JSON versionné de `landing/` (dans le patron du chapitre 2 : `data/faq.json`, chaque entrée avec `question` et `answer`).
   - Dans le HTML, écrivez un contenu de secours dans la zone de la FAQ (par exemple le rappel des numéros d'urgence), et prévoyez une zone d'état pour les messages.
   - Chargez le fichier avec `fetch` et un délai maximal : `signal: AbortSignal.timeout(5000)`. Testez `response.ok` et levez une erreur s'il est faux.
   - Construisez chaque question avec `details` et `summary`, remplis par `textContent`. N'utilisez jamais `innerHTML` pour une donnée du JSON.
   - En cas de succès, remplacez le contenu de secours (`replaceChildren`). En cas d'échec, gardez-le, affichez un message et un bouton « Réessayer » qui relance le chargement.
   - Servez la page avec un petit serveur, pas en `file://` (voir « Si vous êtes bloqués »).
   - Vers 16 h 00, point de passage du formateur : renommez le JSON ou bloquez la requête (onglet Réseau, clic droit sur la requête, « Bloquer l'URL de la requête »).
   - **C'est terminé quand** l'onglet Réseau (filtre Fetch/XHR) montre une seule requête vers la FAQ et que, requête bloquée, la page affiche le message, le bouton « Réessayer » et le contenu de secours.
5. **Point d'entrée vers l'application citoyenne (15 h 25 – 16 h 20).** La landing ne dépose pas de signalement : elle mène au formulaire de l'application Symfony. Le jury fait toujours démontrer ce passage, et le lien doit rester juste dans tous les environnements.
   - Faites de chaque bouton « Signaler un problème » un lien vers le formulaire de dépôt de votre application Symfony, même provisoire (route prévue au contrat : `/signalements/nouveau`).
   - Évitez l'adresse écrite en dur (`http://127.0.0.1:8000/…`) : elle change en recette et en production.
   - Choisissez l'une des deux solutions : servir la landing depuis le dossier `public/` de l'application Symfony (le lien devient relatif : `/signalements/nouveau`), ou générer l'adresse à partir d'une variable documentée (par exemple `APP_CITOYEN_URL`).
   - Notez ce choix dans le README : c'est une information de démarrage pour quiconque relance le projet.
   - Si l'application Symfony n'existe pas encore, gardez la route prévue au contrat et notez « À faire » dans le README.
   - **C'est terminé quand** un clic sur « Signaler un problème » ouvre l'application citoyenne (ou, à défaut, vise `/signalements/nouveau` avec « À faire » dans le README) et que le README dit quelle solution d'URL vous avez retenue.
6. **Premières lignes de recette (16 h 20 – 16 h 30).** Une vérification qui n'est pas écrite, avec le commit testé, n'existe pas en revue.
   - Copiez `modeles/recette.md` du kit dans `docs/recette.md`.
   - Remplissez l'en-tête « Version testée » avec le résultat de `git log --oneline -1`, la date et le testeur : un membre qui n'a pas écrit le code de la landing.
   - Remplissez la ligne E-01 (critère CA-01, landing au clavier seul), puis une ligne pour chaque contrôle de la landing : validateur W3C, trois largeurs, deux navigateurs, FAQ en échec.
   - Pour chaque essai, notez le résultat observé, le statut (Réussi, Échec, Simulé ou Bloqué) et la preuve (capture).
   - Faites un commit avec `docs/recette.md` et poussez-le avant la revue.
   - **C'est terminé quand** chaque essai de la landing est daté, relié au hash du commit testé et a un statut et une preuve.

## Rythme conseillé

| Heure | Étape | Point de passage du formateur |
|---|---|---|
| 14 h 00 – 15 h 05 | Étapes 1, 2, début de 3 | Vers 14 h 45 : test au clavier seul, à 360 px, d'un membre qui n'a pas écrit le code. |
| 15 h 25 – 16 h 20 | Fin de 3, étapes 4 et 5 | Vers 16 h 00 : FAQ renommée ou requête bloquée dans les DevTools ; le contenu de secours reste visible. |
| 16 h 20 – 16 h 30 | Étape 6 | Les essais sont datés et reliés au commit. |

## Vérifications avant la revue

- Validateur W3C sans erreur ; les avertissements sont compris.
- Parcours complet au clavier : lien d'évitement, menu, FAQ, bouton vers l'application ; focus toujours visible.
- 360, 768 et 1280 px sans défilement horizontal ; deux navigateurs.
- Une seule requête vers la FAQ ; en cas d'échec, message, bouton Réessayer et contenu de secours.
- Aucune donnée du JSON n'est insérée avec `innerHTML`.
- Le lien « Signaler un problème » ouvre bien l'application citoyenne.

## Modalités de rendu

- **Où :** `landing/` et `docs/recette.md` dans le dépôt de l'équipe.
- **Revue de 16 h 30 :** démonstration au clavier sur le vidéoprojecteur, FAQ en panne, commit montré. Le formateur remplit avec vous la fiche de revue de l'équipe.

## Avant le 9 décembre à 9 h : l'intersession (3 au 8 décembre)

Le formateur ouvrira vos dépôts le 9 décembre à 9 h. Doivent y être poussés, sur la branche principale (le détail, le rythme jour par jour et les vérifications sont dans la **Fiche Intersession**) :

| Mission | Livrable | Preuve attendue |
|---|---|---|
| CIT 02 | Landing terminée et vérifiée | Essais de la landing remplis dans `docs/recette.md`, avec le commit |
| CIT 03 | Vues Twig de création, de liste « Mes signalements » et de suivi intégrées dans l'application Symfony, avec thème de formulaire accessible et Stimulus ; branchées sur l'API pédagogique (chapitre 4, partie B) | Un signalement déposé puis retrouvé par sa référence, ou l'écart noté dans le contrat |
| CIT 04 | Squelette du dashboard React en couches, liste branchée sur l'API pédagogique (chapitre 3) | Tableau « Réel ou simulé ? » du README |
| Contrat | `docs/contrat-api.yaml` en version 0.2 au moins | Commit qui décrit les routes utilisées |
| README de démarrage | Versions, ports, commandes, `.env.example` de vos interfaces | Un membre relance tout depuis un clone neuf |
| Suivi du projet | Blocages et arbitrages de périmètre notés | Section « Limites connues » du README |

**Répartition conseillée :** un binôme sur les vues Twig / Symfony UX, un binôme sur React, une personne garante du contrat, du README et de la recette. Chacun doit pouvoir expliquer le travail des autres le 9.

## Si vous êtes bloqués

| Situation | Que faire |
|---|---|
| La FAQ ne se charge pas, la console parle de CORS | La page est ouverte en `file://`. Servez-la : `npx serve landing`, Live Server, ou `node api-pedagogique/server.mjs --static landing --port 8080`. |
| Le menu ne s'ouvre jamais | La classe `js` est-elle posée sur `html` ? Le script est-il chargé avec `defer` ? L'identifiant de `aria-controls` existe-t-il ? |
| Le lien d'évitement n'apparaît pas au focus | Il est masqué avec `display: none` : utilisez un positionnement hors écran qui revient sur `:focus`. |
| L'application Symfony n'existe pas encore | Faites pointer le lien vers la route prévue au contrat (`/signalements/nouveau`) et notez « À faire » dans le README : le lien sera vérifié le 9. |
