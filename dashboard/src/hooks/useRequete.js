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
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEtat((precedent) => ({ ...precedent, statut: "chargement" }));
    charger()
      .then((donnees) => setEtat({ statut: "succes", donnees, erreur: null }))
      .catch((erreur) => setEtat({ statut: "erreur", donnees: null, erreur }));
  }, [...dependances, essai]);
  const relancer = useCallback(() => setEssai((n) => n + 1), []);
  return { ...etat, relancer };
}
