# Fiche d'essais versionnée – Équipe <JGK Jessy, Guillaume et Kilian>

> Trame du **Chantier 4** (9 décembre après-midi, CIT 06). À placer dans `docs/recette.md`.
> Chaque essai renvoie à un critère du Chantier 1 (`docs/parcours.md`) et au **commit testé**.

**Version testée :** `bf94128` sur la branche `main` · **Date :** 16/12/2026 · **Testeur :** Jessy (E-01, E-07 et E0-8) Guillaume (E-02) Kilian (E-03 à E-06)Kilian (E-03 à E-06) ; <testeurs des autres essais>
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
| E-01 | CA-01 | Landing, clavier seul | lien d'évitement en premier | Au 1er Tab, « Aller au contenu » apparaît en haut à gauche, avant tout autre élément | Réussi | [capture](recette/E01.png) | — |
| E-02 | CA-02 | Formulaire citoyen, titre de 3 caractères | 422, erreur sous le champ, saisies conservées | Le titre de 3 caractère « oui » est concervé et une erreur apparâit sous le champ de saisie « Le titre doit contenir au moins 5 caractères. ». On observe bien une erreur : POST 422 dans l'onglet Réseau du navigateur. titre, catégorie, quartier et description conservés (joué par script, Chromium, 360 px, port 8100) | Réussi | [capture](recette/E02.png) | — |
| E-03 | CA-03 | Dashboard, « Prendre en charge » | statut changé après réponse serveur | SIG-009 : le bouton affiche « Enregistrement… » et la carte reste « Nouveau » pendant l'envoi ; « En cours » après le PATCH 200 | Réussi | [capture](recette/E03.jpg) | |
| E-04 | CA-04 | Deux onglets, même signalement | message de conflit 409 + état réel | SIG-010 : « Un collègue a déjà traité ce signalement. État réel : En cours. » ; la carte garde le badge « Nouveau » et son bouton | Réussi | [capture](recette/E04.jpg) | Rafraîchir la carte après un 409 (Jessy, <date>) |
| E-05 | CA-09 | `?panne=1` sur le dashboard | message de panne, aucun faux succès | Le dashboard ignore `?panne=1` : la panne 503 n'est pas jouable. En complément, API arrêtée : « Le serveur est injoignable. » et bouton « Réessayer », aucune fausse liste | Bloqué | [capture, API arrêtée](recette/E05.jpg) | Transmettre `panne=1` à l'API depuis le dashboard, puis rejouer (Jessy, <date>) |
| E-06 | — | Double clic sur chaque bouton d'envoi | une seule requête dans l'onglet Réseau | Dashboard : un seul PATCH 200 (SIG-008). Formulaire citoyen : un seul POST 303, puis la page de suivi de SIG-011 (joué par Kilian, auteur du formulaire) | Réussi | [dashboard](recette/E06.jpg), [formulaire](recette/E06-envoi-formulaire.jpg) | Faire rejouer le formulaire par un autre membre (<qui>, <date>) |
| E-07 | CA-05 | Landing à 360 px : ouvrir « Menu », puis « Signaler un problème » | arrivée sur le formulaire de dépôt de l'application citoyenne, sans formulaire sur la landing | Menu fermé au chargement, ouvert au clic ; « Signaler un problème » mène à `http://127.0.0.1:8000/signalements/nouveau` (HTTP 200), formulaire Symfony affiché (titre, catégorie, quartier, description). Même adresse pour le bouton du hero. Commit `f46668b` | Réussi | [menu 360 px](recette/E07-1-menu-360.png), [formulaire](recette/E07-2-formulaire-360.png) | — |
| E-08 | CA-10 | Landing avec `data/faq.json` bloqué (DevTools, « Bloquer l'URL de la requête ») | 3 questions de secours + rappel 112, « Signaler un problème » toujours utilisable | Requête `faq.json` bloquée : message « Les questions n'ont pas pu être chargées, veuillez réessayer. » + bouton « Réessayer » ; les 3 questions de secours et « En cas d'urgence, appelez le 112 » restent affichés ; « Signaler un problème » mène toujours au formulaire (HTTP 200). Commit `f46668b` | Réussi | [capture](recette/E08-faq-secours.png) | Faire rejouer par un membre qui n'a pas codé la FAQ (Guillaume ou Kilian) |
| E-SIG | CA-05, CA-06, CA-03 | **Trajet de bout en bout SIG-xxx** : dépôt citoyen → traitement agent → statut visible côté citoyen | même référence dans les trois interfaces | | | | |

## Preuve automatisée (Playwright)

Commande : `npm test`, depuis `verification/` · **Commit de l'application testée :** `1e8eb58` · **Date :** 16/12/2026, 15 h 01 · Chromium, sur des serveurs réservés aux tests.

```text
Running 2 tests using 1 worker

  ✓  1 [chromium] › e-sig.spec.mjs:10:1 › E-SIG : du dépôt citoyen au statut mis à jour par l’agent (7.0s)
  ✓  2 [chromium] › parcours-critique.spec.js:3:1 › E-03 : l'agent prend en charge un signalement (1.2s)

  2 passed (12.4s)
```

Le test E-SIG vérifie : landing → formulaire, envoi vide (422, une erreur sous chaque champ), envoi valide (303), prise en charge (PATCH 200), « En cours » puis « Résolu » côté citoyen.
Il complète l'essai E-SIG joué à la main (ligne E-SIG ci-dessus), il ne le remplace pas.

## Test croisé de reprise via le README

| Équipe testeuse | Commit cloné | Temps pour tout lancer | Questions posées (= manques du README) | Corrigé dans le commit |
|---|---|---|---|---|
| <…> | | | | |

## Bilan

- Réussis : <n> · Simulés : <n> · Échecs : <n> · Bloqués : <n>
- Prochaine action prioritaire : <…> (qui, quand, preuve de fin)
