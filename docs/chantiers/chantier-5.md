# Chantier 5 · Recetter de bout en bout et transmettre

**Mercredi 16 décembre, journée · Mission CIT 06 · Référence : chapitre 5 du Guide d'architecture**

## Scénario

Votre produit est présenté à la mairie. Le jury demandera de suivre un signalement de la landing jusqu'à son statut final, puis une autre équipe reprendra votre projet sans vous. Aujourd'hui, vous **prouvez le trajet complet d'un signalement** et vous vérifiez que **votre README suffit** pour relancer le projet.

## Les mots de cette fiche

| Mot | Ce que c'est | Où le trouver |
|---|---|---|
| API pédagogique | Le serveur Node.js du kit qui fournit les signalements à toutes vos interfaces (port 3001). | `api-pedagogique/` du kit |
| Critère CA-xx | Une phrase écrite au Chantier 1 qui dit quand une fonction est acceptée. | `docs/parcours.md` |
| Essai E-xx | Une ligne de la fiche d'essais : les gestes, le résultat attendu, le résultat observé, un statut et une preuve. | `docs/recette.md` (trame : `modeles/recette.md`) |
| Essai E-SIG | L'essai de bout en bout : un même signalement suivi de la landing jusqu'au statut « Résolu » vu par le citoyen. | dernière ligne des essais |
| Maillon | Une étape du trajet E-SIG : dépôt, prise en charge, suivi citoyen, résolution. Chaque maillon a son propre statut. | étape 3 |
| Statut | **Réussi** (conforme, avec l'API), **Échec** (le résultat diffère), **Simulé** (conforme, mais avec une donnée en dur), **Bloqué** (impossible à jouer). | tableau « Statuts possibles » de la trame |
| Commit testé | Le code réellement essayé, identifié par son hash court : `git log --oneline -1`. | en-tête « Version testée » |
| Réel ou simulé ? | Le tableau du README qui dit, fonction par fonction, si elle lit l'API ou une donnée en dur. | README, section 6 |

## Votre mission, dans votre dépôt

### Partie A · Recetter de bout en bout (matin)

1. **Brancher les deux interfaces sur la même API (9 h 45 – 10 h 35).** Si l'application Symfony et le dashboard lisent deux sources différentes, un signalement déposé n'apparaîtra jamais dans le dashboard.
   - Lancez l'API pédagogique, puis vérifiez dans la configuration de chaque interface qu'elle vise la même adresse (`http://127.0.0.1:3001`).
   - Déposez un signalement côté citoyen, puis cherchez sa référence dans le dashboard.
   - Mettez à jour le tableau « Réel ou simulé ? » du README : une ligne par fonction, avec Réel, Simulé ou À faire.
   - **C'est terminé quand** un signalement créé dans Symfony apparaît dans le dashboard sans aucune modification à la main.
2. **Préparer la fiche d'essais (9 h 45 – 10 h 35).** Elle permet à quelqu'un d'autre de rejouer chaque essai et de savoir sur quel code il a été fait.
   - Si `docs/recette.md` n'existe pas, copiez-y `modeles/recette.md` du kit.
   - Remplissez l'en-tête « Version testée » avec le résultat de `git log --oneline -1`, et le testeur : un membre qui n'a pas écrit le code testé.
   - Pour chaque essai E-01 à E-06, indiquez dans la colonne « Critère » le CA-xx de `docs/parcours.md` qu'il prouve.
   - Rejouez les essais déjà possibles. Pour chacun, notez le résultat observé, le statut et la preuve (capture enregistrée dans `docs/recette/`).
   - **C'est terminé quand** chaque essai a un statut, et chaque Échec ou Bloqué a une action corrective : quoi, qui, pour quand.
3. **Jouer l'essai E-SIG (10 h 55 – 12 h 00).** C'est la preuve que les trois interfaces forment un seul produit.
   - Répartissez les rôles du tableau « Les rôles de l'essai E-SIG » : personne ne teste le code qu'il a écrit.
   - Notez le commit testé, puis suivez un même signalement, dans cet ordre :
   - a) Landing : cliquez sur « Signaler un problème ».
   - b) Formulaire Symfony : envoi vide, réponse **422** et une erreur sous chaque champ ; puis envoi valide, réponse **303** et page de suivi de la nouvelle référence (par exemple SIG-017).
   - c) Dashboard React : l'agent recherche cette référence et clique sur « Prendre en charge » (requête PATCH, réponse 200).
   - d) Page de suivi citoyen : le statut affiche « En cours de traitement » (F5 si besoin).
   - e) Dashboard : « Marquer comme résolu ». Côté citoyen, la page affiche « Résolu ».
   - Dans la ligne E-SIG de `docs/recette.md`, notez la référence utilisée et, dans « Résultat observé », un statut par maillon (par exemple « Dépôt : Réussi ; prise en charge : Simulé »).
   - **C'est terminé quand** la ligne E-SIG donne la référence, le commit, un statut par maillon et une preuve, et que l'essai a été joué devant le formateur ou filmé.
4. **Facultatif : automatiser la preuve (si le temps le permet).** Le même trajet, rejoué par une machine en quelques secondes.
   - Suivez « Playwright pas à pas » ci-dessous, puis adaptez `verification/parcours-critique.spec.js` à vos libellés et à vos adresses.
   - Ou lancez l'audit d'accessibilité : `npx @axe-core/cli <adresse de votre landing> --exit`.
   - **C'est terminé quand** la sortie du terminal (« 1 passed » ou la liste des erreurs) est copiée comme preuve dans `docs/recette.md`.

### Partie B · Transmettre (après-midi)

5. **Test croisé de reprise (13 h 30 – 14 h 15).** Une autre équipe doit pouvoir lancer votre projet sans vous : c'est ce que vérifiera le jury.
   - Le formateur annonce les paires : A teste B, B teste C, C teste A.
   - Chez l'équipe testée : clonez son dépôt, lancez ses interfaces en suivant uniquement son README, puis rejouez un parcours et un cas d'échec.
   - Ne posez aucune question : chaque question que vous auriez posée est une ligne qui manque à son README.
   - Notez dans la section « Test croisé de reprise » de son `docs/recette.md` : le commit cloné, le temps pour tout lancer, chaque question ou blocage.
   - **C'est terminé quand**, à 14 h 10, la fiche de l'équipe testée liste vos blocages et vous êtes revenus à votre table.
6. **Corriger le README (14 h 15 – 16 h 05).** Chaque blocage noté chez vous est un manque à combler.
   - Pour chaque blocage, corrigez le README (ou le code) dans un commit, et reportez son hash dans la colonne « Corrigé dans le commit ».
   - Complétez la section « Limites connues et prochaines actions » : ce qui reste simulé, ce qui le débloquera, qui s'en charge.
   - **C'est terminé quand** chaque blocage a son commit de correction et que le tableau « Réel ou simulé ? » est à jour.
7. **Préparer la revue finale (avant 16 h 05).** Le jury interroge chaque membre, pas seulement l'équipe.
   - Chaque membre choisit une décision, un changement et un essai qu'il a réalisés lui-même, et sait les montrer dans le dépôt : fichier, commit ou ligne de recette.
   - Préparez les réponses aux cinq questions de revue : quel besoin est couvert, quelle version vous montrez, quel essai le prouve, quelle limite subsiste, quelle action est prévue (qui, avec quelle preuve de fin).
   - **C'est terminé quand** le commit final est poussé et que chacun sait ce qu'il présentera.

## Les rôles de l'essai E-SIG

Chaque rôle est tenu par un membre différent. Règle : personne ne teste le code qu'il a écrit. À quatre, le greffier prend aussi les preuves.

| Rôle | Qui | Ce qu'il fait |
|---|---|---|
| Citoyen | un membre qui n'a pas codé l'application Symfony | Joue la landing et le formulaire (envoi vide, puis envoi valide), lit la référence créée à voix haute, vérifie le statut sur la page de suivi. |
| Agent | un membre qui n'a pas codé le dashboard | Dans le dashboard : recherche la référence, « Prendre en charge », puis « Marquer comme résolu ». |
| Greffier | le ou la garante du contrat, du README et de la recette | Ne touche pas au clavier. Remplit la ligne E-SIG au fur et à mesure : commit, statut de chaque maillon, preuve. |
| Preuves | les autres membres | Gardent l'onglet Réseau des DevTools ouvert, capturent le 422, le 303, le PATCH et la page de suivi, et enregistrent les captures dans `docs/recette/`. |

## Playwright pas à pas (étape 4)

Si vous avez installé Playwright avant le 16 (étape 8 du Chantier 4), passez directement aux deux dernières commandes. Sinon, faites dans l'ordre :

- Copiez le dossier `verification/` du kit à la racine de votre dépôt. Il contient la configuration (`playwright.config.js`), un test d'installation (`installation.spec.js`) et le parcours à adapter (`parcours-critique.spec.js`).
- Lancez vos interfaces.
- Tapez les commandes ci-dessous, une par une, à la racine du dépôt.

```bash
node -v                          # v20 ou plus
npm init -y                      # si pas de package.json à la racine
npm i -D @playwright/test
npx playwright install chromium  # une fois par poste
npx playwright test -c verification installation   # attendu : 1 passed
npx playwright test -c verification                # tous les tests
```

- **Réseau filtré, le navigateur ne se télécharge pas :** utilisez celui du poste. PowerShell : `$env:PW_NAVIGATEUR="msedge"` ; macOS ou Linux : `PW_NAVIGATEUR=chrome` devant la commande.
- **Landing ou dashboard sur un autre port :** PowerShell : `$env:LANDING_URL="http://127.0.0.1:8080"` et `$env:DASHBOARD_URL="http://127.0.0.1:5173"`.
- **Le parcours critique échoue au premier lancement :** c'est normal tant que vous n'avez pas complété les champs de votre formulaire dans le test. Une capture de l'échec est enregistrée dans `verification/test-results/`.
- **À versionner :** `package.json`, `package-lock.json` et `verification/`. **À ignorer :** `node_modules/`, `test-results/`, `playwright-report/` (voir `modeles/gitignore-exemple`). Notez la commande de lancement dans le README.

## Rythme conseillé

| Heure | Étape | Point de passage du formateur |
|---|---|---|
| 9 h 45 – 10 h 35 | Étapes 1 et 2 | Les deux interfaces lisent la même API pédagogique ; chaque maillon du trajet a un statut. |
| 10 h 55 – 12 h 00 | Étape 3 (et 4 si le temps le permet) | L'essai E-SIG est joué devant le formateur ou filmé. |
| 12 h 00 – 12 h 30 | Revue | 8 minutes par équipe : le trajet E-SIG et ses statuts. |
| 13 h 30 – 14 h 15 | Étape 5 | Les blocages de l'équipe testeuse sont notés dans la fiche. |
| 14 h 15 – 16 h 05 | Étapes 6 et 7 | Le README corrigé est poussé ; chacun sait ce qu'il présentera. |

## Vérifications avant la revue finale

- L'essai E-SIG a été joué sur un commit identifié ; son statut est honnête (Simulé si un maillon affichait une donnée en dur).
- Chaque essai de `docs/recette.md` renvoie à un critère CA-xx et à un commit.
- Un membre de l'autre équipe a lancé votre produit avec le README seul ; les manques sont corrigés dans un commit.
- Le tableau « Réel ou simulé ? » et la section « Limites connues et prochaines actions » sont à jour.

## Modalités de rendu

- **Où :** `docs/recette.md`, `README.md`, éventuellement `verification/`.
- **Revue finale (16 h 05) :** 12 minutes par équipe. Chaque membre explique une décision, un changement et un essai qu'il a réalisés lui-même. Vous montrez le commit final, la part réelle et la part simulée, les blocages et vos prochaines actions.

## Si vous êtes bloqués

| Situation | Que faire |
|---|---|
| Le trajet E-SIG ne peut pas aboutir | Symfony et le dashboard lisent-ils la même API pédagogique ? Si un maillon affiche une donnée en dur, notez l'essai « Bloqué » ou « Simulé » et l'action qui le débloque. |
| Le statut ne change pas côté citoyen | Le suivi relit-il le statut (rechargement ou cadre Turbo) ? Sinon, notez-le comme limite et faites constater le statut après F5. |
| L'équipe testeuse ne parvient pas à lancer votre projet | C'est le résultat de l'essai : notez ce qui manquait, corrigez le README, faites rejouer. |
| Playwright ne trouve pas de navigateur | Lancez une fois `npx playwright install chromium`, ou utilisez le navigateur du poste (`$env:PW_NAVIGATEUR="msedge"`), ou gardez l'essai manuel avec sa preuve : l'automatisation est facultative. |
