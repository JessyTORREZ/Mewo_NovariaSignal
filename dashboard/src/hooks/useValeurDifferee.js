import { useEffect, useState } from "react";

// Renvoie la valeur seulement après une pause de frappe (300 ms par défaut)
export function useValeurDifferee(valeur, delai = 300) {
  const [valeurDifferee, setValeurDifferee] = useState(valeur);
  useEffect(() => {
    const minuteur = setTimeout(() => setValeurDifferee(valeur), delai);
    // Chaque nouvelle frappe annule le minuteur précédent
    return () => clearTimeout(minuteur);
  }, [valeur, delai]);
  return valeurDifferee;
}
