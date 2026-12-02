# Chantier 3 · Dashboard React en couches et revue de l'intégration Symfony/Twig

**Mercredi 9 décembre, matin · Missions CIT 04 et CIT 03 · Référence : chapitres 3 et 4 (partie B) du Guide d'architecture**

## Scénario

Karim, agent du service technique, ouvrira votre dashboard chaque matin pour traiter les signalements de son secteur. Il doit pouvoir filtrer, ouvrir, lire l'historique et faire confiance aux chiffres. Pendant ce temps, Léa dépose des signalements depuis l'application citoyenne. Ce matin, vous **structurez le vrai dashboard de votre équipe** et vous faites **relire l'intégration de vos vues Twig dans Symfony** par le formateur.

## Votre mission, dans votre dépôt

### Partie A · Le dashboard React (CIT 04)

1. **Arborescence en couches.** `src/api/` (client et services), `src/domain/` (statuts, libellés), `src/hooks/`, `src/components/`. Aucun composant n'appelle `fetch`, aucun composant ne lit un champ de l'API.
2. **Client API isolé.** Une seule fonction qui construit l'URL, ajoute le jeton, traduit chaque statut (401, 403, 404, 409, 422, 5xx, réseau) en une erreur lisible portant son code.
3. **Adaptateur.** Une fonction qui traduit le modèle de l'API vers celui de l'interface et convertit les dates. Les écarts avec l'API pédagogique y sont absorbés et notés dans `x-ecarts` du contrat.
4. **Hook de lecture.** Un hook qui expose un statut unique (chargement, succès, erreur) et une fonction « relancer ».
5. **États d'interface.** Un composant qui affiche chargement, vide, erreur (sans « Réessayer » sur 401 et 403) de façon homogène, avec `role="status"` et `role="alert"`.
6. **Statistiques datées.** La date de calcul fournie par l'API est affichée.
7. **Réel ou simulé.** Branchez le dashboard sur l'API pédagogique (`node api-pedagogique/server.mjs`) par la variable `VITE_API_CIBLE` ; mettez à jour le tableau « Réel ou simulé ? » du README. Si une route manque, affichez une donnée en dur notée « Simulé », et rejouez l'essai dès que la route est branchée.

### Partie B · Revue de l'intégration Symfony/Twig (CIT 03)

Le formateur passe dans chaque équipe avec la grille ci-dessous. Préparez la démonstration **sur votre application**, onglet Réseau ouvert. Ce qui relève du traitement serveur (codes 422 et 303, jeton d'idempotence) est vérifié, pas codé par vous : un écart se note dans le contrat.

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
