import { LIBELLES_STATUT, QUARTIERS } from "../domain/statuts";

// Filtres de la liste (quartier, statut, recherche)
// Composant contrôlé : il affiche les valeurs reçues et prévient App à chaque changement
function FiltresSignalements({ filtres, onChange }) {
  function changer(evenement) {
    onChange({ ...filtres, [evenement.target.name]: evenement.target.value });
  }

  return (
    <section className="filtres">
      <h2 className="filtres-titre">Filtres</h2>
      <form
        className="filtres-grille"
        role="search"
        onSubmit={(evenement) => evenement.preventDefault()}
      >
        <div className="champ">
          <label htmlFor="filtre-recherche">
            Recherche
            <input
              id="filtre-recherche"
              type="search"
              name="recherche"
              value={filtres.recherche}
              onChange={changer}
              placeholder="Titre ou référence (SIG-011)"
            />
          </label>
        </div>

        <div className="champ">
          <label htmlFor="filtre-quartier">
            Quartier
            <select
              id="filtre-quartier"
              name="quartier"
              value={filtres.quartier}
              onChange={changer}
            >
              <option value="">Tous</option>
              {QUARTIERS.map((quartier) => (
                <option key={quartier} value={quartier}>
                  {quartier}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="champ">
          <label htmlFor="filtre-statut">
            Statut
            <select
              id="filtre-statut"
              name="statut"
              value={filtres.statut}
              onChange={changer}
            >
              <option value="">Tous</option>
              {Object.entries(LIBELLES_STATUT).map(([code, libelle]) => (
                <option key={code} value={code}>
                  {libelle}
                </option>
              ))}
            </select>
          </label>
        </div>
      </form>
    </section>
  );
}

export default FiltresSignalements;
