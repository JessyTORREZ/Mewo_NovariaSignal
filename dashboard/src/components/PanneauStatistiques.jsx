// Statistiques avec leur date de calcul
function PanneauStatistiques({ stats }) {
  return (
    <section>
      <p>
        Total : {stats.total} signalement{stats.total > 1 ? "s" : ""}
      </p>
      <p>Calculées le : {stats.calculeLe.toLocaleString("fr-FR")}</p>
    </section>
  );
}

export default PanneauStatistiques;
