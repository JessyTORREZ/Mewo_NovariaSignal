import { useState } from "react";
import { lireStatistiques, listerSignalements } from "./api/signalements";
import EtatRequete from "./components/EtatRequete";
import FiltresSignalements from "./components/FiltresSignalements";
import ListeSignalements from "./components/ListeSignalements";
import PanneauStatistiques from "./components/PanneauStatistiques";
import { useRequete } from "./hooks/useRequete";
import { useValeurDifferee } from "./hooks/useValeurDifferee";

export default function App() {
  // État partagé : les filtres (affichés par les filtres, utilisés par la liste)
  const [filtres, setFiltres] = useState({ quartier: "", statut: "", recherche: "" });
  // La recherche n'est envoyée qu'après 300 ms sans frappe
  const rechercheDifferee = useValeurDifferee(filtres.recherche, 300);

  const liste = useRequete(
    (signal) =>
      listerSignalements(
        { quartier: filtres.quartier, statut: filtres.statut, recherche: rechercheDifferee },
        "agent",
        signal,
      ),
    [filtres.quartier, filtres.statut, rechercheDifferee],
  );
  const stats = useRequete((signal) => lireStatistiques("agent", signal), []);

  // Après une action réussie, on relit ce que dit le serveur au lieu de modifier la liste à la main
  function apresAction() {
    liste.relancer();
    stats.relancer();
  }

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
      <FiltresSignalements filtres={filtres} onChange={setFiltres} />
      <EtatRequete
        {...liste}
        estVide={liste.donnees?.length === 0}
        messageVide="Aucun signalement ne correspond à ces filtres"
      >
        <ListeSignalements signalements={liste.donnees} onMisAJour={apresAction} />
      </EtatRequete>
    </main>
  );
}
