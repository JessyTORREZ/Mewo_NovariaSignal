# api-pedagogique – l'API pédagogique du PFR Front

Serveur Node.js local qui expose les routes de Novaria Signal avec des données fictives.
C'est l'API que consomment vos écrans pendant le PFR Front. Ce n'est pas une partie de votre produit :
votre dashboard doit pouvoir changer d'API en modifiant une seule variable (`VITE_API_CIBLE`),
grâce au client API et à l'adaptateur.

```bash
node api-pedagogique/server.mjs                 # http://127.0.0.1:3001/api/health (Node 20+, aucune dépendance)
node api-pedagogique/server.mjs --aleatoire     # latence 0-1,5 s : pour tester vos annulations
node api-pedagogique/server.mjs --port 3005     # si le port 3001 est pris
```

| Jeton (`Authorization: Bearer …`) | Droits |
|---|---|
| `demo-agent` | lire, traiter (PATCH) |
| `demo-lecteur` | lire |
| `demo-citoyen` | déposer (POST) |

| Route | Codes possibles |
|---|---|
| `GET /api/health` | 200 |
| `GET /api/signalements?district=&status=&q=` | 200, 401, 403 |
| `POST /api/signalements` (+ en-tête `Idempotency-Key` facultatif) | 201, 200 (clé déjà vue), 401, 403, 422 |
| `GET /api/signalements/:id` | 200, 401, 403, 404 |
| `PATCH /api/signalements/:id` `{"status":"in_progress"}` | 200, 401, 403, 404, 409, 422 |
| `GET /api/stats` (recalculées au plus toutes les 30 s) | 200, 401, 403 |

Simulation sur n'importe quelle route : `?latence=2000`, `?panne=1` (503).
Avec un proxy Vite, ajoutez ces paramètres à l'URL de **votre page** si votre client les relaie.

Les données (10 signalements SIG-001 à SIG-010) sont en mémoire : redémarrer = tout réinitialiser.
Vous pouvez modifier `data/signalements.json` pour coller à votre contrat, ou renommer des champs
pour **simuler un écart** avec votre contrat et vérifier que seul votre adaptateur change.
