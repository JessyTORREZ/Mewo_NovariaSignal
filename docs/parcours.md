# Parcours, écrans et critères d'acceptation – Équipe AUDROIN - HOUOT - TORREZ

## 1. Publics et interfaces

| Public          | Objectif principal                                                     | Appareil dominant              | Interface                               | Mission        |
| --------------- | ---------------------------------------------------------------------- | ------------------------------ | --------------------------------------- | -------------- |
| Habitant        | signaler un problème et suivre sa résolution                           | mobile                         | Landing → application citoyenne Symfony | CIT 02, CIT 03 |
| Agent municipal | consulter les signalements, les prendre en charge, changer leur statut | poste fixe (bureau)            | Dashboard React                         | CIT 04         |
| Élu (lecture)   | consulter les statistiques                                             | tablette / ordinateur portable | Dashboard React, profil lecteur         | CIT 04         |

## 2. Parcours citoyen (de la landing au suivi)

1. La personne arrive sur la landing depuis un lien (recherche web)
2. Elle clique « Signaler un problème » → écran `citoyen/signalements/nouveau` (application citoyenne) et jeton `demo-citoyen`
3. Elle remplit son signalement : titre, description, catégorie, lieu.
4. Elle reçoit une confirmation avec son code SIG-xxx.
5. Elle peut retrouver son signalement SIG-xxx → écran `citoyen/signalements/:id`
6. Elle voit le statut changé par l'agent.

## 3. Parcours agent

1. L'agent accède à l'application React pour se connecter avec son jeton `demo-agent` et voir les signalement → api `GET /api/signalements/`
2. L'agent voit la liste et peut filtrer avec des paramétres → api `GET /api/signalements?district=&status=&q=`
3. L'agent ouvre le détail d'un signalement avant de le prendre en charge → api `GET /api/signalements/:id`
4. L'agent peut prendre en charge un signalement et modifier son statut → api `PATCH /api/signalements/:id` `{"status":"in_progress"}`

## 4. Élu

1. L'élu peut accéder aux statistiques datées avec son jeton `demo-lecteur` → api `GET /api/stats`

## 5. Matrice des 4 états (par écran qui charge des données)

| Écran                            | Chargement                                     | Vide                                                    | Erreur                                                                                                                                                                                                                                                                       | Succès                                                                                             |
| -------------------------------- | ---------------------------------------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Liste des signalements (agent)   | squelette 3 lignes + « Chargement… » annoncé   | « Aucun signalement ne correspond… »                    | 401 : "Session expirée" ; 403 "Vous n'avez pas accès à cette liste" ; 503 "Service indisponible, veuillez réessayer" + bouton reessayer                                                                                                                                      | liste (code SIG, titre, lieu, date, statut) + compteur                                             |
| Suivi citoyen (avec le code SIG) | "Recherche de votre signalement..."            | "On recherche un code précis."                          | Format invalide : "Le code doit être de type SIG-XXX" ; 404 : "Aucun signalement avec ce code, vérifiez le." ; 403 "Suivi momentanement indisponible"                                                                                                                        | Code, titre, date, statut affichés                                                                 |
| FAQ de la landing                | Rien de visible                                | FAQ en dur dans le HTML + bouton Signalement utilisable | Fichier JSON charge un contenu de secours + important "Si il s'agit d'une urgence, veuillez contacter le 112"                                                                                                                                                                | Questions en accordéon, utilisables au clavier                                                     |
| Détail d'un signalement (agent)  | Squelette du détail + "Chargement signalement" | "On recherche un code précis"                           | 401 : "Session expirée"; 404 : "Ce signalement n'existe pas ou a été supprimé." + retour liste ; 403 "accés refusé" (sans bouton) ; 409 "Signalement déjà en cours de traitement" ; 422 "Changement de statut non autorisé" ; 503 "Service indisponible, veuillez réessayer" | Titre, description, catégorie, lieu, date, statut + bouton prendre en charge (si statut "Nouveau") |

## 6. Maquettes annotées mobile first

Lien ou fichier : <docs/maquettes/…>. Annoter au minimum : ordre de lecture, cible tactile ≥ 44 px,
focus visible, emplacement des erreurs, ce qui change à partir de 48 rem.

## 7. Critères d'acceptation (Étant donné / Quand / Alors)

| ID    | Mission | Étant donné                                          | Quand                           | Alors                                                                                   |
| ----- | ------- | ---------------------------------------------------- | ------------------------------- | --------------------------------------------------------------------------------------- |
| CA-01 | CIT 02  | je suis sur la landing au clavier                    | j'appuie sur Tab                | le lien « Aller au contenu » apparaît en premier                                        |
| CA-02 | CIT 03  | j'envoie le formulaire avec un titre de 3 caractères | le serveur valide               | la page revient (HTTP 422) avec l'erreur sous le champ et mes autres saisies conservées |
| CA-03 | CIT 04  | je suis agent et le signalement est « Nouveau »      | je clique « Prendre en charge » | le statut « En cours » n'apparaît qu'après la réponse du serveur                        |
| CA-04 | CIT 05  | un collègue a déjà pris en charge ce signalement     | je clique à mon tour            | un message explique le conflit (409) et l'état réel s'affiche                           |
| CA-xx |         |                                                      |                                 |                                                                                         |

Règle : un critère est **vérifiable par quelqu'un qui ne connaît pas le projet**. Pour chaque cas nominal, écrivez au moins un cas d'échec.

## 8. Contrat d'interface avec l'API pédagogique

Voir `docs/contrat-api.yaml`. Relu par : <nom>. Date de validation : <date>.
