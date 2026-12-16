import { LIBELLES_STATUT } from "../domain/statuts";
import ActionsSignalement from "./ActionsSignalement";

// Liste des signalements
function ListeSignalements({ signalements, onMisAJour }) {
  return (
    <ul className="grille-cartes">
      {signalements?.map((signalement) => (
        <li
          key={signalement.id}
          className={`carte carte--${signalement.statut}`}
        >
          <div className="carte-entete">
            <h3 className="carte-code">{signalement.reference}</h3>
            <span className={`statut statut--${signalement.statut}`}>
              {LIBELLES_STATUT[signalement.statut]}
            </span>
          </div>
          <p className="carte-titre">{signalement.titre}</p>
          <div className="carte-infos">
            {signalement.quartier && (
                <p>Quartier : {signalement.quartier}</p>
            )}
            {signalement.creeLe && (
                <p>Déposé le : {new Date(signalement.creeLe).toLocaleDateString("fr-FR")}</p>
            )}
            {signalement.modifieLe && (
                <p>Modifié le : {new Date(signalement.modifieLe).toLocaleDateString("fr-FR")}</p>
            )}
          </div>

          {/* Seul un signalement « Nouveau » peut être pris en charge */}
          {signalement.statut === "submitted" && (
            <ActionsSignalement
              signalement={signalement}
              onMisAJour={onMisAJour}
            />
          )}
        </li>
      ))}
    </ul>
  );
}

export default ListeSignalements;
