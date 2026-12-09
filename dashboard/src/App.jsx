import { listerSignalements } from "./api/signalements";
import { useRequete } from "./hooks/useRequete";

export default function App() {
  const liste = useRequete(() => listerSignalements({}, "agent"), []);
  return (
    <main>
      <h1>Bonjour</h1>
      <p>Statut : {liste.statut}</p>
      {liste.erreur && <p>{liste.erreur.message}</p>}
      <button onClick={liste.relancer}>Rafraîchir</button>
      <ul>
        {liste.donnees?.map((signalement) => (
          <li key={signalement.id}>{signalement.titre}</li>
        ))}
      </ul>
    </main>
  );
}
