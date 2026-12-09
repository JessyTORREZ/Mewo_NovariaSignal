import { LIBELLES_STATUT } from "../domain/statuts";

// Liste des signalements
function ListeSignalements({ signalements }) {
  return (
    <ul>
      {signalements?.map((signalement) => (
        <li key={signalement.id}>
          {signalement.titre} - {signalement.reference} -{" "}
          {LIBELLES_STATUT[signalement.statut]}
        </li>
      ))}
    </ul>
  );
}

export default ListeSignalements;
