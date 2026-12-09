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
    return <p role="status">Chargement…</p>;
  }

  if (statut === "erreur") {
    const peutReessayer = !(erreur?.statut === 401 || erreur?.statut === 403);
    return (
      <div role="alert">
        <p>{erreur.message}</p>
        {peutReessayer && <button type="button" onClick={relancer}>Réessayer</button>}
      </div>
    );
  }

  if (estVide) {
    return <p role="status">{messageVide}</p>;
  }

  return children;
}

export default EtatRequete;
