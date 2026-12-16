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
  const [filtres, setFiltres] = useState({
    quartier: "",
    statut: "",
    recherche: "",
  });
  // La recherche n'est envoyée qu'après 300 ms sans frappe
  const rechercheDifferee = useValeurDifferee(filtres.recherche, 300);

  const liste = useRequete(
    (signal) =>
      listerSignalements(
        {
          quartier: filtres.quartier,
          statut: filtres.statut,
          recherche: rechercheDifferee,
        },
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
    <>
      <header className="entete">
        <div className="entete-interieur">
          <a className="entete-retour" href="{{ path('signalement_liste') }}">
            <svg
              aria-hidden="true"
              focusable="false"
              viewBox="0 0 24 24"
              width="28"
              height="28"
            >
              <path
                d="M20 12H5m6-7-7 7 7 7"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <span className="visuellement-cache">
              Retour à mes signalements
            </span>
          </a>
          <a className="logo" href="{{ path('signalement_liste') }}">
            <svg
              className="logo-icone"
              aria-hidden="true"
              focusable="false"
              viewBox="0 0 32 32"
              width="36"
              height="36"
            >
              <circle
                cx="16"
                cy="16"
                r="14"
                fill="#c9d8ff"
                stroke="currentColor"
                stroke-width="2.5"
              />
              <circle
                cx="16"
                cy="16"
                r="6"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
              />
            </svg>
            <span>
              Novaria
              <br />
              Signal
            </span>
          </a>
        </div>
      </header>

      <main className="contenu">
        <h1 className="titre-page">Bienvenue sur le Tableau de Bord</h1>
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
          <ListeSignalements
            signalements={liste.donnees}
            onMisAJour={apresAction}
          />
        </EtatRequete>
      </main>

      <footer className="pied-de-page">
        <span className="logo"> Novaria Signal</span>
        <p>Créé par Jessy, Guillaume et Kilian - 2026 - Tous droits réservés</p>
      </footer>
    </>
  );
}
