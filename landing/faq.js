// FAQ : on charge les questions depuis data/faq.json
// Si ça échoue, les questions de secours du HTML restent affichées.

const liste = document.getElementById('faq-liste');
const statut = document.getElementById('faq-statut');
const bouton = document.getElementById('faq-reessayer');

const delai = 5000; // 5 secondes maximum

async function chargerFaq() {
  delete statut.dataset.etat; // on enlève le style d'erreur si on réessaie
  statut.textContent = 'Chargement…';
  bouton.hidden = true;

  try {
    const response = await fetch('data/faq.json', { signal: AbortSignal.timeout(delai) });

    // fetch ne déclenche pas d'erreur sur un 404, il faut vérifier nous-mêmes
    if (!response.ok) {
      throw new Error('Erreur HTTP ' + response.status);
    }

    const questions = await response.json();

    // on enlève les questions de secours
    liste.textContent = '';

    for (const item of questions) {
      const details = document.createElement('details');
      details.className = 'faq-item';
      const summary = document.createElement('summary');
      summary.textContent = item.question; // textContent : le texte n'est jamais lu comme du HTML
      const p = document.createElement('p');
      p.textContent = item.reponse;
      details.append(summary, p);
      liste.append(details);
    }

    statut.textContent = '';
  } catch (erreur) {
    // on garde les questions de secours et on propose de réessayer
    statut.textContent = "Les questions n'ont pas pu être chargées, veuillez réessayer.";
    statut.dataset.etat = 'erreur';
    bouton.hidden = false;
    console.error(erreur);
  }
}

bouton.addEventListener('click', chargerFaq);

chargerFaq();
