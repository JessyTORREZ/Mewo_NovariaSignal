import { useState } from "react";
import { changerStatut } from "../api/signalements";
import { LIBELLES_STATUT } from "../domain/statuts";

// Action « Prendre en charge » : pas de faux succès, pas de double envoi, conflit 409 expliqué
function ActionsSignalement({ signalement, onMisAJour }) {
  const [envoiEnCours, setEnvoiEnCours] = useState(false);
  const [erreur, setErreur] = useState(null);

  async function prendreEnCharge() {
    if (envoiEnCours) return; // un second clic est ignoré
    setEnvoiEnCours(true);
    setErreur(null);
    try {
      await changerStatut(signalement.id, "in_progress", "agent");
      // Succès confirmé par le serveur : on relit la liste et les statistiques
      onMisAJour();
    } catch (e) {
      if (e.statut === 409 && e.etatReel) {
        setErreur(
          `Un collègue a déjà traité ce signalement. État réel : ${LIBELLES_STATUT[e.etatReel.statut]}.`,
        );
      } else {
        setErreur(e.message);
      }
    } finally {
      setEnvoiEnCours(false);
    }
  }

  return (
    <div className="carte-actions">
      <button
        type="button"
        className="bouton bouton-carte"
        onClick={prendreEnCharge}
        disabled={envoiEnCours}
      >
        {envoiEnCours ? "Enregistrement…" : "Prendre en charge"}
      </button>
      {erreur && (
        <div
          className="alerte alerte--erreur"
          role="alert"
          style={{ marginTop: "0.5rem" }}
        >
          <p>{erreur}</p>
        </div>
      )}
    </div>
  );
}

export default ActionsSignalement;
