// Client API : le seul fichier qui appelle fetch (adresse /api, jeton, erreurs lisibles)
const JETONS = {
  agent: "demo-agent",
  lecteur: "demo-lecteur",
  citoyen: "demo-citoyen"
};

export class ErreurApi extends Error {
  constructor(message, statut, details = null) {
    super(message);
    this.statut = statut;
    this.details = details;
  }
}

function messagePourStatut(statut) {
  if (statut >= 500) return "Le serveur est injoignable.";
  switch (statut) {
    case 400:
      return "Requête incorrecte.";
    case 401:
      return "Vous n'êtes pas connecté ou votre session à expirée";
    case 403:
      return "Accès refusé.";
    case 404:
      return "Ressource non trouvée.";
    case 409:
      return "Conflit.";
    case 422:
      return "Entité non traitable.";
    default:
      return `Erreur inconnue (${statut}).`;
  }
}

export async function requeteApi(
  chemin,
  { profil, methode = "GET", corps, signal } = {},
) {
  const entetes = { Accept: "application/json" };
  if (JETONS[profil]) entetes.Authorization = `Bearer ${JETONS[profil]}`;
  if (corps !== undefined) entetes["Content-Type"] = "application/json";
  let reponse;
  try {
    reponse = await fetch(`/api${chemin}`, {
      method: methode,
      headers: entetes,
      signal,
      body: corps === undefined ? undefined : JSON.stringify(corps),
    });
  } catch (erreur) {
    if (erreur.name === "AbortError") throw erreur;
    throw new ErreurApi("Le serveur est injoignable.", 0);
  }
  const donnees = await reponse.json().catch(() => null);
  if (!reponse.ok) {
    throw new ErreurApi(
      messagePourStatut(reponse.status),
      reponse.status,
      donnees,
    );
  }
  return donnees;
}
