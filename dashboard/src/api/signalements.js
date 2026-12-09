// Services et adaptateur : traduit les données de l'API (title, district...) pour l'interface (titre, quartier...)
import { requeteApi } from "./client.js";

export function versSignalement(api) {
  return {
    id: api.id,
    reference: api.reference,
    titre: api.title,
    categorie: api.category,
    quartier: api.district,
    statut: api.status,
    creeLe: new Date(api.created_at),
    modifieLe: new Date(api.updated_at),
  };
}

export async function listerSignalements(filtres, profil, signal) {
  const parametres = new URLSearchParams();
  if (filtres.quartier) parametres.append("district", filtres.quartier);
  if (filtres.statut) parametres.append("status", filtres.statut);
  if (filtres.recherche) parametres.append("q", filtres.recherche);

  // signal : permet au hook d'annuler la requête (voir useRequete)
  const reponse = await requeteApi(`/signalements?${parametres}`, { profil, signal });
  return reponse.data.map(versSignalement);
}

// Change le statut d'un signalement (PATCH) et renvoie le signalement mis à jour par le serveur
export async function changerStatut(id, statut, profil) {
  try {
    const api = await requeteApi(`/signalements/${id}`, {
      profil,
      methode: "PATCH",
      corps: { status: statut },
    });
    return versSignalement(api);
  } catch (erreur) {
    // 409 : l'API renvoie l'état réel du signalement, on le traduit pour l'interface
    if (erreur.statut === 409 && erreur.details?.current) {
      erreur.etatReel = versSignalement(erreur.details.current);
    }
    throw erreur;
  }
}

export async function lireStatistiques(profil, signal) {
  const api = await requeteApi("/stats", { profil, signal });
  return {
    total: api.total,
    parStatut: api.by_status,
    parQuartier: api.by_district,
    calculeLe: new Date(api.computed_at),
  };
}
