# Chantier 3 · Dashboard React en couches et revue de l'intégration Symfony/Twig

**Mercredi 9 décembre, matin · Missions CIT 04 et CIT 03 · Référence : chapitres 3 et 4 (partie B) du Guide d'architecture**

## Scénario

Karim, agent du service technique, ouvrira votre dashboard chaque matin pour traiter les signalements de son secteur. Il doit pouvoir filtrer, ouvrir, lire l'historique et faire confiance aux chiffres. Pendant ce temps, Léa dépose des signalements depuis l'application citoyenne. Ce matin, vous **structurez le vrai dashboard de votre équipe** et vous faites **relire l'intégration de vos vues Twig dans Symfony** par le formateur.

## Les mots de cette fiche

| Mot | Ce que c'est | Où le trouver |
|---|---|---|
| API pédagogique | Le serveur Node.js du kit qui fournit les signalements fictifs (SIG-001 à SIG-010) à vos interfaces, sur le port 3001. Redémarré, il revient à ses données de départ. | `api-pedagogique/` du kit et son `README.md` |
| Couche | Un dossier de `src/` qui n'a qu'une responsabilité : parler au serveur (`api/`), décrire le métier (`domain/`), gérer une lecture (`hooks/`), afficher (`components/`). | Guide, chapitre 3 |
| Client API | La seule fonction qui appelle `fetch` (dans le Guide : `requeteApi`). Elle ajoute le jeton et transforme chaque réponse en échec en `ErreurApi` (message lisible et code HTTP). | `src/api/client.js` |
| Jeton | La valeur envoyée dans l'en-tête `Authorization: Bearer …` pour dire qui appelle : `demo-agent` (lire et traiter), `demo-lecteur` (lire), `demo-citoyen` (déposer). | `README.md` de l'API pédagogique |
| Profil | Le rôle de démonstration choisi dans le dashboard (agent, lecteur, « Non connecté »…). Le client API en déduit le jeton à envoyer. | Guide, chapitre 3 |
| Adaptateur | La fonction qui traduit un signalement de l'API (`title`, `district`, `created_at`) en objet de l'interface (`titre`, `quartier`, `creeLe`). Dans le Guide : `versSignalement`. | `src/api/signalements.js` |
| Hook | Une fonction React qui commence par `use` et regroupe une logique réutilisable. Ici : `useRequete`, qui gère l'état d'une lecture. | `src/hooks/useRequete.js` |
| Écart, `x-ecarts` | Une différence entre ce que renvoie l'API et ce que dit votre contrat. On l'absorbe dans l'adaptateur et on la note dans la rubrique `x-ecarts` du contrat. | `docs/contrat-api.yaml` (exemple : `contrat/` du kit) |
| `VITE_API_CIBLE` | La variable qui dit au proxy de Vite vers quelle API envoyer les requêtes `/api`. Changer d'API = changer cette seule valeur. | `dashboard/.env.local` (modèle : `dashboard/.env.example`) |
| Réel ou simulé ? | Le tableau du README qui dit, route par route, si l'écran lit l'API (Réel) ou une donnée écrite en dur (Simulé). | README, section 6 (trame : `modeles/README-modele.md`) |
| 422 et 303 | Deux codes de réponse du serveur Symfony : 422 = saisie refusée, le formulaire revient avec ses erreurs ; 303 = envoi accepté, redirection vers la page de suivi. | Guide, chapitre 4, partie B |
| Post/Redirect/Get | Après un envoi réussi, le serveur redirige (303) vers une page lue en GET : recharger la page (F5) ne renvoie donc pas le formulaire. | Guide, chapitre 4, partie B |
| Jeton d'idempotence | Un champ caché du formulaire : si le même envoi arrive deux fois, le serveur ne crée qu'un seul signalement. | Guide, chapitre 4, partie B |
| Stimulus, Turbo | Les deux outils Symfony UX côté navigateur : Stimulus ajoute un comportement à du HTML (ici, bloquer le second clic) ; Turbo envoie le formulaire et remplace la page sans rechargement complet. | Guide, chapitre 4, partie B |
| Jeton CSRF, `raw` | Le jeton CSRF est un champ caché qui prouve que l'envoi vient bien de votre formulaire. `raw` est le filtre Twig qui désactive l'échappement : à ne jamais utiliser sur une saisie. | Guide, chapitre 4, partie B |

## Votre mission, dans votre dépôt

### Partie A · Le dashboard React (CIT 04)

Les étapes 1 à 7 ci-dessous sont les étapes A1 à A7 du tableau « Rythme conseillé ». Le code va dans `dashboard/`. Le patron de chaque fichier est commenté au chapitre 3 du Guide : adaptez-le, ne le recopiez pas.

1. **Arborescence en couches (9 h 45 – 10 h 35).** Un nouveau venu doit savoir où chercher sans ouvrir un seul fichier, et chaque changement ne doit toucher qu'un dossier.
   - Créez dans `dashboard/src/` les dossiers `api/` (client et services), `domain/` (statuts, libellés), `hooks/` et `components/`.
   - Rangez chaque fichier existant dans le bon dossier : par exemple l'adresse de l'API et le jeton dans `api/`, les libellés des statuts dans `domain/`.
   - Retirez des composants tout appel à `fetch` et toute lecture d'un champ de l'API (`title`, `district`…) : ils ne lisent que des objets déjà traduits.
   - **C'est terminé quand** l'arborescence répond seule aux questions « où est l'adresse de l'API ? » et « où sont les libellés des statuts ? », et qu'aucun composant n'appelle `fetch`.
2. **Client API isolé (9 h 45 – 10 h 35).** Si chaque composant appelle `fetch`, l'adresse, le jeton et la gestion des erreurs sont copiés partout ; un seul client les centralise.
   - Dans `src/api/client.js`, écrivez une seule fonction (`requeteApi` dans le Guide) qui construit l'URL (`/api` + chemin), ajoute l'en-tête `Authorization: Bearer <jeton>` selon le profil, puis appelle `fetch`.
   - Traduisez chaque échec en une erreur lisible qui porte son code : 401, 403, 404, 409, 422, 5xx, et l'absence de réponse (réseau, code 0). Le tableau des codes de réponse du chapitre 3 donne le message et la réaction pour chacun.
   - **C'est terminé quand** une requête sans jeton, une ressource inconnue et un serveur arrêté produisent chacune une erreur avec le bon code et un message compréhensible.
3. **Adaptateur (9 h 45 – 10 h 35).** Si l'API renomme un champ, une seule ligne doit changer, et jamais un composant.
   - Dans `src/api/signalements.js`, écrivez la fonction qui traduit un signalement de l'API vers le modèle de l'interface (`versSignalement` dans le Guide).
   - Convertissez-y les dates ISO en objets `Date` (`new Date(…)`), une fois pour toutes.
   - Si l'API pédagogique renvoie d'autres champs que votre contrat, absorbez l'écart dans l'adaptateur et notez-le dans `x-ecarts` de `docs/contrat-api.yaml`.
   - **C'est terminé quand** vous savez répondre à la question du formateur vers 10 h 15 : « Dans quel fichier corrigez-vous si `district` devient `area` ? » Réponse attendue : l'adaptateur seulement.
4. **Hook de lecture (10 h 55 – 12 h 00).** La liste, le détail et les statistiques se chargent de la même façon : ce code s'écrit une fois.
   - Dans `src/hooks/useRequete.js`, écrivez un hook qui expose un statut unique (`chargement`, `succes` ou `erreur`) plutôt que trois booléens, les données, l'erreur et une fonction `relancer`.
   - Dans vos composants, chaque lecture tient en un appel au hook. Dans ses dépendances, passez des valeurs simples (par exemple `filtres.quartier`), pas un objet ou une fonction recréés à chaque rendu.
   - **C'est terminé quand** la liste se charge une seule fois par changement de filtre et que `relancer` refait exactement la même lecture.
5. **États d'interface (10 h 55 – 12 h 00).** Karim doit toujours savoir si l'écran charge, s'il est vide ou si quelque chose a échoué.
   - Écrivez un composant (`EtatRequete` dans le Guide) qui affiche de la même façon, partout, le chargement, le vide et l'erreur, et n'affiche ses enfants qu'avec des données réelles.
   - Le message de chargement porte `role="status"`, le message d'erreur `role="alert"`.
   - Proposez « Réessayer » après une panne ou une erreur réseau, mais pas après un 401 ou un 403 : réessayer n'y changerait rien.
   - **C'est terminé quand**, avec `?latence=2500` puis `?panne=1` sur l'API pédagogique, chaque vue affiche le bon état, et que le profil « Non connecté » n'affiche pas de bouton Réessayer.
6. **Statistiques datées (10 h 55 – 12 h 00).** Les statistiques sont recalculées par le serveur au plus toutes les 30 s : sans leur date, un élu pourrait comparer deux chiffres incohérents sans le savoir.
   - Lisez la date de calcul fournie par `GET /api/stats` (champ `computed_at` de l'API pédagogique) et convertissez-la dans l'adaptateur.
   - Affichez-la près des chiffres, au format français (par exemple « Calculées le … », avec `Intl.DateTimeFormat`).
   - **C'est terminé quand** le panneau des statistiques affiche sa date de calcul.
7. **Réel ou simulé (10 h 55 – 12 h 00).** Le jury doit savoir ce qui fonctionne vraiment ; et changer d'API doit se faire en changeant une variable, pas des composants.
   - Lancez l'API pédagogique : `node api-pedagogique/server.mjs` (adresse `http://127.0.0.1:3001`).
   - Dans `dashboard/.env.local`, indiquez `VITE_API_CIBLE=http://127.0.0.1:3001` ; le proxy de `vite.config.js` envoie alors les requêtes `/api` vers cette adresse. Relancez Vite après chaque modification.
   - Mettez à jour le tableau « Réel ou simulé ? » du README : une ligne par route du contrat, avec son état.
   - Si une route manque, affichez une donnée en dur, notez-la « Simulé » dans le README, et rejouez l'essai dès que la route est branchée.
   - **C'est terminé quand** le dashboard affiche les signalements de l'API pédagogique et que le README dit, route par route, ce qui est réel et ce qui est simulé.

### Partie B · Revue de l'intégration Symfony/Twig (CIT 03)

Le formateur passe dans chaque équipe avec la grille ci-dessous. Préparez la démonstration **sur votre application**, onglet Réseau ouvert. Ce qui relève du traitement serveur (codes 422 et 303, jeton d'idempotence) est vérifié, pas codé par vous : un écart se note dans le contrat.

Pour vous préparer, avant votre passage (entre 10 h 55 et 12 h 00, 10 min par équipe) :

- Lancez l'application citoyenne et ouvrez les outils de développement du navigateur (F12), onglet Réseau.
- Préparez chaque geste de la grille : un envoi avec un champ en erreur (réponse 422), un envoi valide (réponse 303 puis page de suivi, puis F5), un double clic avec le réseau ralenti, l'inspecteur sur un champ en erreur.
- Si une réponse n'est pas celle attendue (par exemple 200 au lieu de 422), ne la corrigez pas côté serveur : notez l'écart dans le contrat (voir « Si vous êtes bloqués »).

| Point revu | Ce que vous montrez |
|---|---|
| Erreurs de validation | L'erreur renvoyée par le serveur s'affiche sous le champ, les autres saisies sont conservées ; la réponse est bien un **422** (sinon, écart à noter dans le contrat). |
| Accessibilité des erreurs | Dans l'inspecteur : `aria-invalid="true"` et `aria-describedby` vers l'aide et l'erreur ; focus sur le récapitulatif. |
| Post/Redirect/Get | Après un envoi valide, la page de suivi s'affiche (réponse **303** attendue du serveur) ; F5 ne renvoie rien. |
| Double envoi | Réseau ralenti, double clic : un seul POST grâce à Stimulus ; le champ caché du jeton d'idempotence est rendu et conservé après un 422. |
| Liste et suivi | La liste « Mes signalements » et la page de suivi affichent la référence, le statut et l'historique, avec leurs états vide et erreur. |
| Sécurité côté vue | Le jeton CSRF est rendu dans le formulaire ; aucune saisie affichée avec `raw`. |

## Rythme conseillé

| Heure | Étape | Point de passage du formateur |
|---|---|---|
| 9 h 45 – 10 h 35 | A1 à A3 | Vers 10 h 15 : « Dans quel fichier corrigez-vous si `district` devient `area` ? » Réponse attendue : l'adaptateur seulement. |
| 10 h 55 – 12 h 00 | A4 à A7, revue B à tour de rôle (10 min par équipe) | Le formateur appelle chaque équipe pour la partie B ; les autres continuent la partie A. |

## Vérifications avant la revue

- L'arborescence répond seule aux questions « où est l'adresse de l'API ? » et « où sont les libellés des statuts ? ».
- Avec `?latence=2500` puis `?panne=1` sur l'API pédagogique, chaque vue affiche le bon état ; profil « Non connecté » : pas de bouton Réessayer.
- Les statistiques affichent leur date de calcul.
- Le README dit, route par route, ce qui est réel et ce qui est simulé.
- Les six points de la partie B sont démontrables sur votre application.

## Modalités de rendu

- **Où :** `dashboard/`, les gabarits et contrôleurs Stimulus de `citoyen/`, `docs/contrat-api.yaml`, `README.md`.
- **Revue de 12 h :** suivez une donnée de `requeteApi` jusqu'au composant, montrez la bascule Simulé → Réel (ou ce qui la bloque), montrez le 422 et le 303 côté citoyen.

## Si vous êtes bloqués

| Situation | Que faire |
|---|---|
| Toutes les requêtes répondent 401 | Vérifiez `Authorization: Bearer demo-agent` dans l'onglet Réseau (espace, pas de guillemets). |
| Les requêtes partent vers 5173 et reviennent en HTML | Le proxy de Vite n'est pas pris en compte : redémarrez Vite, vérifiez le préfixe `/api`. |
| La liste se recharge en boucle | Un objet ou une fonction recréé à chaque rendu est dans les dépendances de l'effet : passez des valeurs simples. |
| `Invalid Date` dans la liste | La conversion `new Date(…)` manque dans l'adaptateur, ou le champ est mal nommé. |
| Le serveur répond 200 au lieu de 422 | C'est un écart au contrat : notez-le dans le contrat (indice : `render()` répond 422 tout seul si on lui passe `$form` et non `$form->createView()`). |
| Turbo « ne fait rien » à l'envoi du formulaire | La réponse est un 200 : Turbo attend une redirection (303) ou une erreur 4xx. En attendant la correction côté serveur, désactivez Turbo sur ce formulaire (`data-turbo="false"`) et notez-le. |
| L'API pédagogique renvoie d'autres champs que le contrat | Absorbez l'écart dans l'adaptateur, notez-le dans `x-ecarts` et mettez le contrat à jour. |
