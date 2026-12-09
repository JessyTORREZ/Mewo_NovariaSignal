import { listerSignalements } from "./api/signalements";
import EtatRequete from "./components/EtatRequete";
import ListeSignalements from "./components/ListeSignalements";
import { useRequete } from "./hooks/useRequete";

export default function App() {
  const liste = useRequete(() => listerSignalements({}, "agent"), []);
  return (
    <main>
      <h1>Bonjour</h1>
      <EtatRequete
        {...liste}
        estVide={liste.donnees?.length === 0}
        messageVide="Aucun signalement ne correspond à ces filtres"
      >
        <ListeSignalements signalements={liste.donnees} />
      </EtatRequete>
    </main>
  );
}
