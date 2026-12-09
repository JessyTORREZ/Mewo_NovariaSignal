import { LIBELLES_STATUT, QUARTIERS } from "../domain/statuts";

// Filtres de la liste (quartier, statut, recherche)
// Composant contrôlé : il affiche les valeurs reçues et prévient App à chaque changement
function FiltresSignalements({ filtres, onChange }) {
  function changer(evenement) {
    onChange({ ...filtres, [evenement.target.name]: evenement.target.value });
  }

  return (
    <form role="search" onSubmit={(evenement) => evenement.preventDefault()}>
      <label>
        Recherche
        <input
          type="search"
          name="recherche"
          value={filtres.recherche}
          onChange={changer}
          placeholder="Titre ou référence (SIG-011)"
        />
      </label>

      <label>
        Quartier
        <select name="quartier" value={filtres.quartier} onChange={changer}>
          <option value="">Tous</option>
          {QUARTIERS.map((quartier) => (
            <option key={quartier} value={quartier}>
              {quartier}
            </option>
          ))}
        </select>
      </label>

      <label>
        Statut
        <select name="statut" value={filtres.statut} onChange={changer}>
          <option value="">Tous</option>
          {Object.entries(LIBELLES_STATUT).map(([code, libelle]) => (
            <option key={code} value={code}>
              {libelle}
            </option>
          ))}
        </select>
      </label>
    </form>
  );
}

export default FiltresSignalements;
