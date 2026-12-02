# Chantier 4 · Fiabiliser les échanges et recetter de bout en bout

**Mercredi 9 décembre, après-midi · Missions CIT 05 et CIT 06 · Référence : chapitres 4 (partie A) et 5 du Guide d'architecture**

## Scénario

Demain, votre produit est présenté à la mairie. Karim clique deux fois par réflexe, sa collègue traite parfois le même signalement au même moment, le réseau est lent. Et le jury demandera de suivre un signalement de la landing jusqu'à son statut final. Cet après-midi, vous rendez **vos échanges fiables**, vous **prouvez le trajet complet d'un signalement**, et une autre équipe **vérifie que votre README suffit**.

## Votre mission, dans votre dépôt

### Partie A · Fiabiliser (CIT 05)

1. **Annulation.** Le hook de lecture crée un `AbortController` par exécution, transmet le signal jusqu'à `fetch`, annule dans la fonction de nettoyage et ignore `AbortError`.
2. **Temporisation.** La recherche ne déclenche une requête qu'après 300 ms sans frappe.
3. **Anti double clic.** Chaque bouton d'action est désactivé pendant l'envoi **et** la fonction ignore un second appel.
4. **Zéro faux succès.** Le nouveau statut ne s'affiche qu'après la réponse du serveur ; ensuite, la liste filtrée et les statistiques sont relues.
5. **Conflit 409.** Le message explique le conflit et l'interface affiche l'état réel renvoyé par le serveur.

### Partie B · Recetter et transmettre (CIT 06)

6. **Fiche d'essais versionnée.** Complétez `docs/recette.md` : chaque essai renvoie à un critère `CA-xx` du Chantier 1, au commit testé, avec un statut **Réussi, Échec, Simulé ou Bloqué**, une preuve et, si besoin, une action corrective.
7. **Recette de bout en bout (essai E-SIG).** Suivez **un même signalement** : dépôt citoyen Symfony (envoi invalide puis valide) → traitement dans le dashboard React → statut mis à jour visible dans le suivi citoyen Twig. Notez la référence (ex. `SIG-017`), le commit de chaque partie et ce qui était simulé.
8. **Test croisé de reprise.** Une équipe désignée par le formateur clone votre dépôt et lance vos interfaces avec votre seul README. Vous faites de même chez elle. Notez le temps et chaque question posée, puis corrigez votre README.
9. **Facultatif : preuve automatisée.** Adaptez `verification/parcours-critique.spec.js` du kit (Playwright, environ 25 lignes) ou lancez l'audit `npx @axe-core/cli <url> --exit` ; joignez la sortie comme preuve.

## Rythme conseillé

| Heure | Étape | Point de passage du formateur |
|---|---|---|
| 14 h 00 – 15 h 05 | Étapes 1 à 5 | Vers 14 h 40 : `--aleatoire` + changements rapides de filtre ; double clic → une seule ligne PATCH dans l'onglet Réseau. |
| 15 h 25 – 15 h 45 | Étapes 6 et 7 | L'essai E-SIG est joué devant le formateur ou filmé. |
| 15 h 45 – 16 h 05 | Étape 8 (et 9 si le temps le permet) | Les questions de l'équipe testeuse sont notées dans la fiche. |

## Vérifications avant la revue finale

- Une réponse ancienne ne remplace jamais le résultat courant (requêtes *(canceled)* dans l'onglet Réseau).
- Aucun faux succès : avec `?panne=1`, l'action échoue visiblement et le statut affiché ne change pas.
- Deux onglets, même signalement : le second reçoit un 409 expliqué et voit l'état réel.
- L'essai E-SIG a été joué sur un commit identifié ; son statut est honnête (Simulé si un maillon affichait une donnée en dur).
- Un membre de l'autre équipe a lancé votre produit avec le README seul ; les manques sont corrigés dans un commit.

## Modalités de rendu

- **Où :** `dashboard/`, `docs/recette.md`, `README.md`, éventuellement `verification/`.
- **Revue finale (16 h 05) :** chaque membre explique **une décision, un changement et un essai** qu'il a réalisés lui-même. Vous montrez le commit final, la part réelle et la part simulée, les blocages et vos prochaines actions.

## Si vous êtes bloqués

| Situation | Que faire |
|---|---|
| « Le serveur est injoignable » à chaque changement de filtre | `AbortError` n'est pas ignorée, dans le hook ou dans le client. |
| Le détail affiche l'ancien signalement après un changement rapide | Le signal n'atteint pas `fetch` dans la lecture du détail, ou le composant n'affiche pas seulement les données dont l'identifiant correspond. |
| Après la prise en charge, le signalement reste dans le filtre « Nouveau » | La liste est modifiée à la main au lieu d'être relue : appelez la relance du hook. |
| Les statistiques ne bougent pas après l'action | Comportement attendu si l'API met les statistiques en cache : c'est pour cela que la date de calcul est affichée. |
| Le trajet E-SIG ne peut pas aboutir | Symfony et le dashboard lisent-ils la même API pédagogique ? Si un maillon affiche une donnée en dur, notez l'essai « Bloqué » ou « Simulé » et l'action qui le débloque. |
| L'équipe testeuse ne parvient pas à lancer votre projet | C'est le résultat de l'essai : notez ce qui manquait, corrigez le README, faites rejouer. |
