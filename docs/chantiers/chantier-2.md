# Chantier 2 · La landing réelle et l'entrée vers l'application citoyenne

**Mercredi 2 décembre, après-midi · Mission CIT 02, amorce de CIT 03 · Référence : chapitre 2 du Guide d'architecture**

## Scénario

Le service communication va imprimer un flyer avec un QR code vers votre landing. Elle sera ouverte à l'arrêt de bus, sur un téléphone, parfois avec un lecteur d'écran, parfois avec un réseau qui coupe. Cet après-midi, vous construisez **la vraie landing de votre équipe, dans votre dépôt**, et le lien qui mène à votre application citoyenne Symfony.

## Votre mission, dans votre dépôt

1. **Structure sémantique.** Un seul `h1`, des sections titrées et reliées par `aria-labelledby`, un lien d'évitement en premier élément focalisable, un `main` identifié.
2. **Menu mobile progressif.** Un vrai `button` avec `aria-expanded` et `aria-controls`, fermeture par Échap avec retour du focus, menu replié seulement si JavaScript s'exécute (classe `js` sur `html`).
3. **CSS mobile first.** Variables CSS pour la charte, styles de base pour 360 px, paliers en `min-width` exprimés en `rem`, focus toujours visible, contraste d'au moins 4,5:1.
4. **FAQ JSON résiliente.** Chargement avec `fetch`, test de `response.ok`, délai maximal, insertion par `textContent`, contenu de secours dans le HTML, message et bouton « Réessayer » en cas d'échec.
5. **Point d'entrée vers l'application citoyenne.** Les boutons « Signaler un problème » mènent au formulaire de dépôt de votre application Symfony (même provisoire). Le choix d'URL (relative ou variable d'environnement) est noté dans le README.
6. **Premières lignes de recette.** Copiez `modeles/recette.md` dans `docs/recette.md` et remplissez les essais de la landing avec le commit testé.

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

Le formateur ouvrira vos dépôts le 9 décembre à 9 h. Doivent y être poussés, sur la branche principale :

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
