import { lireStatistiques, listerSignalements } from "./api/signalements";
import EtatRequete from "./components/EtatRequete";
import ListeSignalements from "./components/ListeSignalements";
import PanneauStatistiques from "./components/PanneauStatistiques";
import { useRequete } from "./hooks/useRequete";

export default function App() {
  const liste = useRequete(() => listerSignalements({}, "agent"), []);
  const stats = useRequete(() => lireStatistiques("agent"), []);
  return (
    <main>
      <h1>Bonjour</h1>
      <EtatRequete
        {...stats}
        estVide={stats.donnees?.total === 0}
        messageVide="Aucune statistique disponible"
      >
        <PanneauStatistiques stats={stats.donnees} />
      </EtatRequete>
      <EtatRequete
        {...liste}
        messageVide="Aucun signalement ne correspond à ces filtres"
      >
        <ListeSignalements signalements={liste.donnees} />
      </EtatRequete>
    </main>
  );
}
