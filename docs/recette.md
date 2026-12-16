# Fiche d'essais versionnée – Équipe <JGK Jessy, Guillaume et Kilian>

> Trame du **Chantier 4** (9 décembre après-midi, CIT 06). À placer dans `docs/recette.md`.
> Chaque essai renvoie à un critère du Chantier 1 (`docs/parcours.md`) et au **commit testé**.

**Version testée :** `bf94128` sur la branche `main` · **Date :** 16/12/2026 · **Testeur :** Kilian (E-03 à E-06) ; <testeurs des autres essais>
**Environnement :** Node 22.14.0, PHP 8.6.0, navigateur Firefox <version> · **API :** API pédagogique, port 3001

## Statuts possibles

| Statut | Signification |
|---|---|
| **Réussi** | le résultat attendu est observé sur l'API pédagogique |
| **Échec** | le résultat observé diffère : une action corrective est obligatoire |
| **Simulé** | réussi, mais contre une donnée en dur : à rejouer en Réel |
| **Bloqué** | impossible à jouer (dépendance absente, ex. route absente de l'API pédagogique) : noter qui débloque |

## Essais

| ID | Critère | Parcours / action | Résultat attendu | Résultat observé | Statut | Preuve | Action corrective |
|---|---|---|---|---|---|---|---|
| E-01 | CA-01 | Landing, clavier seul | lien d'évitement en premier | Au 1er Tab, « Aller au contenu » apparaît en haut à gauche, avant tout autre élément | Réussi | [Capture](../verification/screenshots/E01.png) | — |
| E-02 | CA-02 | Formulaire citoyen, titre de 3 caractères | 422, erreur sous le champ, saisies conservées | Titre « abc » : POST 422, « Le titre doit contenir au moins 5 caractères. » sous le champ et dans le récapitulatif ; titre, catégorie, quartier et description conservés (joué par script, Chromium, 360 px, port 8100) | Réussi | [capture](../verification/screenshots/E02.png) | — |
| E-03 | CA-03 | Dashboard, « Prendre en charge » | statut changé après réponse serveur | SIG-009 : le bouton affiche « Enregistrement… » et la carte reste « Nouveau » pendant l'envoi ; « En cours » après le PATCH 200 | Réussi | [capture](../verification/screenshots/E03.jpg) | |
| E-04 | CA-04 | Deux onglets, même signalement | message de conflit 409 + état réel | SIG-010 : « Un collègue a déjà traité ce signalement. État réel : En cours. » ; la carte garde le badge « Nouveau » et son bouton | Réussi | [capture](../verification/screenshots/E04.jpg) | Rafraîchir la carte après un 409 (Jessy, <date>) |
| E-05 | CA-09 | `?panne=1` sur le dashboard | message de panne, aucun faux succès | Le dashboard ignore `?panne=1` : la panne 503 n'est pas jouable. En complément, API arrêtée : « Le serveur est injoignable. » et bouton « Réessayer », aucune fausse liste | Bloqué | [capture, API arrêtée](../verification/screenshots/E05.jpg) | Transmettre `panne=1` à l'API depuis le dashboard, puis rejouer (Jessy, <date>) |
| E-06 | — | Double clic sur chaque bouton d'envoi | une seule requête dans l'onglet Réseau | Dashboard : un seul PATCH 200 (SIG-008). Formulaire citoyen : un seul POST 303, puis la page de suivi de SIG-011 (joué par Kilian, auteur du formulaire) | Réussi | [dashboard](../verification/screenshots/E06.jpg), [formulaire](../verification/screenshots/E06-envoi-formulaire.jpg) | Faire rejouer le formulaire par un autre membre (<qui>, <date>) |
| E-07 | CA-05 | Landing à 360 px : ouvrir « Menu », puis « Signaler un problème » | arrivée sur le formulaire de dépôt de l'application citoyenne, sans formulaire sur la landing | Menu fermé au chargement, ouvert au clic ; « Signaler un problème » mène à `http://127.0.0.1:8000/signalements/nouveau` (HTTP 200), formulaire Symfony affiché (titre, catégorie, quartier, description). Même adresse pour le bouton du hero. Commit `f46668b` | Réussi | [menu 360 px](../verification/screenshots/E07-1-menu-360.png), [formulaire](../verification/screenshots/E07-2-formulaire-360.png) | — |
| E-08 | CA-10 | Landing avec `data/faq.json` bloqué (DevTools, « Bloquer l'URL de la requête ») | 3 questions de secours + rappel 112, « Signaler un problème » toujours utilisable | Requête `faq.json` bloquée : message « Les questions n'ont pas pu être chargées, veuillez réessayer. » + bouton « Réessayer » ; les 3 questions de secours et « En cas d'urgence, appelez le 112 » restent affichés ; « Signaler un problème » mène toujours au formulaire (HTTP 200). Commit `f46668b` | Réussi | [capture](../verification/screenshots/E08-faq-secours.png) | Faire rejouer par un membre qui n'a pas codé la FAQ (Guillaume ou Kilian) |
| E-SIG | CA-05, CA-06, CA-03 | **Trajet de bout en bout SIG-xxx** : dépôt citoyen → traitement agent → statut visible côté citoyen | même référence dans les trois interfaces | | | | |

## Test croisé de reprise via le README

| Équipe testeuse | Commit cloné | Temps pour tout lancer | Questions posées (= manques du README) | Corrigé dans le commit |
|---|---|---|---|---|
| <…> | | | | |

## Bilan

- Réussis : <n> · Simulés : <n> · Échecs : <n> · Bloqués : <n>
- Prochaine action prioritaire : <…> (qui, quand, preuve de fin)
