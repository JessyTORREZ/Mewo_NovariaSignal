# Fonctionnement

Le dashboard est une application **React** lancée avec **Vite** (`npm run dev`, sur le port 5173). Il affiche les signalements aux agents de la mairie, mais il ne stocke aucune donnée : tout vient de l'API pédagogique.

Le code est rangé **en couches** dans `src/` : chaque dossier a un seul rôle.

Le dossier `/api` est le seul qui parle au serveur.
- `client.js` contient `requeteApi()`, la **seule fonction qui appelle `fetch`**. Elle ajoute le jeton (`Authorization: Bearer demo-agent`) et transforme chaque code d'erreur (401, 403, 404, 409, 422, 5xx) en message lisible.
- `signalements.js` contient l'**adaptateur** `versSignalement()`, qui traduit les champs de l'API en français (`title` → `titre`, `district` → `quartier`…) et convertit les dates en `Date`. Il contient aussi les fonctions que les composants utilisent : `listerSignalements()` et `lireStatistiques()`.

_Exemple :_ si l'API renomme `district` en `area`, on ne corrige qu'une ligne, dans `versSignalement()`.

Le dossier `/domain` contient les données propres au métier, sans logique : les libellés des statuts (`submitted` → « Nouveau ») et la liste des quartiers, dans `statuts.js`.

Le dossier `/hooks` contient la logique de lecture réutilisable (`useRequete.js` : chargement, succès, erreur, relancer).

Le dossier `/components` contient l'affichage. Un composant **n'appelle jamais `fetch`** et **ne lit jamais un champ anglais** de l'API : il passe par les fonctions de `/api`.

# Lancer le dashboard

Il faut deux terminaux :

```bash
# Terminal 1 : l'API pédagogique (depuis le kit)
node api-pedagogique/server.mjs

# Terminal 2 : le dashboard
cd dashboard
cp .env.example .env.local   # la première fois seulement
npm install                  # la première fois seulement
npm run dev
```

Le **proxy** de Vite (`vite.config.js`) envoie toutes les requêtes `/api` vers l'adresse de `VITE_API_CIBLE` (fichier `.env.local`). Pour changer d'API, on modifie seulement cette variable, puis on relance Vite.
