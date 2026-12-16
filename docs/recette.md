# Fiche d'essais versionnée – Équipe <JGK Jessy, Guillaume et Kilian>

> Trame du **Chantier 4** (9 décembre après-midi, CIT 06). À placer dans `docs/recette.md`.
> Chaque essai renvoie à un critère du Chantier 1 (`docs/parcours.md`) et au **commit testé**.

**Version testée :** `<hash court du commit>` sur la branche `<main>` · **Date :** <…> · **Testeur :** <nom, pas l'auteur du code>
**Environnement :** Node <x>, PHP <x>, navigateur <x> · **API :** <API pédagogique, port 3001>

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
| E-01 | CA-01 | Landing, clavier seul | lien d'évitement en premier | | | <capture, vidéo, sortie Playwright> | |
| E-02 | CA-02 | Formulaire citoyen, titre de 3 caractères | 422, erreur sous le champ, saisies conservées | | | <onglet Réseau> | |
| E-03 | CA-03 | Dashboard, « Prendre en charge » | statut changé après réponse serveur | | | | |
| E-04 | CA-04 | Deux onglets, même signalement | message de conflit 409 + état réel | | | | |
| E-05 | CA-09 | `?panne=1` sur le dashboard | message de panne, aucun faux succès | | | | |
| E-06 | — | Double clic sur chaque bouton d'envoi | une seule requête dans l'onglet Réseau | | | | |
| E-SIG | CA-05, CA-06, CA-03 | **Trajet de bout en bout SIG-xxx** : dépôt citoyen → traitement agent → statut visible côté citoyen | même référence dans les trois interfaces | | | | |

## Test croisé de reprise via le README

| Équipe testeuse | Commit cloné | Temps pour tout lancer | Questions posées (= manques du README) | Corrigé dans le commit |
|---|---|---|---|---|
| <…> | | | | |

## Bilan

- Réussis : <n> · Simulés : <n> · Échecs : <n> · Bloqués : <n>
- Prochaine action prioritaire : <…> (qui, quand, preuve de fin)
