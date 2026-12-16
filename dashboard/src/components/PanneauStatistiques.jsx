// Statistiques avec leur date de calcul
function PanneauStatistiques({ stats }) {
  return (
    <section className="compteur">
      <p id="compteur-signalement">
        Total : {stats.total} signalement{stats.total > 1 ? "s" : ""}
      </p>
      <p id="date-calcul">
        (Calculé le : <strong>{stats.calculeLe.toLocaleString("fr-FR")}</strong>
        )
      </p>
    </section>
  );
}

export default PanneauStatistiques;
