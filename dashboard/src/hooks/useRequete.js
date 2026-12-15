import { useCallback, useEffect, useState } from "react";

// Hook de lecture : état chargement / succès / erreur et fonction relancer
export function useRequete(charger, dependances) {
  const [etat, setEtat] = useState({
    statut: "chargement",
    donnees: null,
    erreur: null,
  });
  const [essai, setEssai] = useState(0);
  useEffect(() => {
    // Un contrôleur par lecture : il permet d'annuler la requête devenue inutile
    const controleur = new AbortController();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEtat((precedent) => ({ ...precedent, statut: "chargement" }));
    charger(controleur.signal)
      .then((donnees) => setEtat({ statut: "succes", donnees, erreur: null }))
      .catch((erreur) => {
        if (erreur.name === "AbortError") return; // annulation volontaire, pas une panne
        setEtat({ statut: "erreur", donnees: null, erreur });
      });
    // Nettoyage : annule la lecture précédente avant d'en lancer une nouvelle
    return () => controleur.abort();
  }, [...dependances, essai]);
  const relancer = useCallback(() => setEssai((n) => n + 1), []);
  return { ...etat, relancer };
}
