// Affiche les états chargement, vide et erreur
function EtatRequete({
  relancer,
  statut,
  erreur,
  estVide,
  messageVide,
  children,
}) {
  if (statut === "chargement") {
    return (
      <p className="etat-vide" role="status">
        Chargement…
      </p>
    );
  }

  if (statut === "erreur") {
    const peutReessayer = !(erreur?.statut === 401 || erreur?.statut === 403);
    return (
      <div className="alerte alerte--erreur" role="alert">
        <p>{erreur.message}</p>
        {peutReessayer && (
          <button type="button" className="bouton bouton-neutre" onClick={relancer}>
            Réessayer
          </button>
        )}
      </div>
    );
  }

  if (estVide) {
    return <p className="etat-vide" role="status">{messageVide}</p>;
  }

  return children;
}

export default EtatRequete;
