import { LIBELLES_STATUT } from "../domain/statuts";
import ActionsSignalement from "./ActionsSignalement";

// Liste des signalements
function ListeSignalements({ signalements, onMisAJour }) {
  return (
    <ul>
      {signalements?.map((signalement) => (
        <li key={signalement.id}>
          {signalement.titre} - {signalement.reference} -{" "}
          {LIBELLES_STATUT[signalement.statut]}
          {/* Seul un signalement « Nouveau » peut être pris en charge */}
          {signalement.statut === "submitted" && (
            <ActionsSignalement signalement={signalement} onMisAJour={onMisAJour} />
          )}
        </li>
      ))}
    </ul>
  );
}

export default ListeSignalements;
