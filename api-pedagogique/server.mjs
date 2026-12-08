// API pédagogique Novaria Signal – Kit équipe PFR Front.
// Serveur local, données fictives : c'est l'API que consomment vos écrans pendant le PFR Front.
// Données fictives en mémoire, réinitialisées à chaque démarrage. Aucune dépendance (Node 20+).
// Lancement : node api-pedagogique/server.mjs [--aleatoire] [--static <dossier>] [--port 3001]
// À documenter dans votre README et votre contrat d'interface : chaque route branchée ici est « Simulée ».
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ici = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const option = (nom) => { const i = args.indexOf(nom); return i >= 0 ? args[i + 1] : undefined; };
const PORT = Number(option('--port') ?? process.env.PORT ?? 3001);
const ALEATOIRE = args.includes('--aleatoire');
const DOSSIER_STATIQUE = option('--static') ? path.resolve(option('--static')) : null;

// Jetons de démonstration : ils simulent deux profils d'agents. Ce ne sont pas des secrets.
const PROFILS = {
  'demo-agent': { nom: 'Agent du service technique', droits: ['lire', 'traiter'] },
  'demo-lecteur': { nom: 'Élu en consultation', droits: ['lire'] },
  'demo-citoyen': { nom: 'Habitant connecté', droits: ['deposer'] },
};
const CATEGORIES = ['eclairage', 'voirie', 'proprete', 'mobilier'];
const QUARTIERS = ['Centre', 'Nord', 'Sud'];
const clesIdempotence = new Map(); // Idempotency-Key -> id du signalement créé
const TRANSITIONS = { submitted: ['in_progress', 'rejected'], in_progress: ['resolved'], resolved: [], rejected: [] };

const signalements = JSON.parse(await readFile(path.join(ici, 'data/signalements.json'), 'utf8'));
let statistiques = null;

// Les statistiques sont recalculées au plus toutes les 30 s, comme un calcul planifié côté serveur.
function lireStatistiques() {
  const maintenant = Date.now();
  if (!statistiques || maintenant - Date.parse(statistiques.computed_at) > 30_000) {
    const by_status = {}; const by_district = {};
    for (const s of signalements) {
      by_status[s.status] = (by_status[s.status] ?? 0) + 1;
      by_district[s.district] = (by_district[s.district] ?? 0) + 1;
    }
    statistiques = { total: signalements.length, by_status, by_district, computed_at: new Date(maintenant).toISOString() };
  }
  return statistiques;
}

function envoyer(res, statut, donnees, entetes = {}) {
  res.writeHead(statut, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...entetes });
  res.end(donnees === undefined ? '' : JSON.stringify(donnees));
}
const attendre = (ms) => new Promise((r) => setTimeout(r, ms));

function resume({ id, reference, title, category, district, status, created_at, updated_at }) {
  return { id, reference, title, category, district, status, created_at, updated_at };
}

async function lireCorps(req) {
  let brut = '';
  for await (const morceau of req) { brut += morceau; if (brut.length > 4096) throw Object.assign(new Error('Corps trop volumineux'), { statut: 413 }); }
  try { return JSON.parse(brut || '{}'); } catch { throw Object.assign(new Error('JSON invalide'), { statut: 400 }); }
}

async function servirStatique(req, res, url) {
  const relatif = decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname);
  const fichier = path.resolve(DOSSIER_STATIQUE, '.' + relatif);
  if (!fichier.startsWith(DOSSIER_STATIQUE + path.sep)) return envoyer(res, 403, { error: 'Accès refusé' });
  const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp' };
  try {
    const contenu = await readFile(fichier);
    res.writeHead(200, { 'Content-Type': (types[path.extname(fichier)] ?? 'application/octet-stream') + '; charset=utf-8', 'Cache-Control': 'no-cache' });
    res.end(contenu);
  } catch { envoyer(res, 404, { error: 'Fichier absent' }); }
}

const serveur = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  try {
    if (!url.pathname.startsWith('/api/')) {
      if (DOSSIER_STATIQUE && req.method === 'GET') return servirStatique(req, res, url);
      return envoyer(res, 404, { error: 'Route absente' });
    }

    // Outils de simulation : ?latence=1500 ralentit la réponse, ?panne=1 simule une indisponibilité.
    const latence = Number(url.searchParams.get('latence')) || (ALEATOIRE ? Math.round(Math.random() * 1500) : 150);
    await attendre(Math.min(latence, 5000));
    if (url.searchParams.get('panne') === '1') return envoyer(res, 503, { error: 'Service momentanément indisponible' });

    if (url.pathname === '/api/health') return envoyer(res, 200, { status: 'ok' });

    // Toutes les autres routes exigent un jeton de démonstration.
    const jeton = (req.headers.authorization ?? '').replace(/^Bearer\s+/i, '');
    const profil = PROFILS[jeton];
    if (!profil) return envoyer(res, 401, { error: 'Authentification requise' }, { 'WWW-Authenticate': 'Bearer' });

    if (req.method === 'GET' && !profil.droits.includes('lire')) return envoyer(res, 403, { error: 'Ce profil ne peut pas consulter les signalements' });
    if (url.pathname === '/api/stats' && req.method === 'GET') return envoyer(res, 200, lireStatistiques());

    if (url.pathname === '/api/signalements' && req.method === 'GET') {
      const district = url.searchParams.get('district');
      const status = url.searchParams.get('status');
      const q = (url.searchParams.get('q') ?? '').trim().toLowerCase();
      const data = signalements
        .filter((s) => (!district || s.district === district) && (!status || s.status === status)
          && (!q || s.title.toLowerCase().includes(q) || s.reference.toLowerCase() === q))
        .sort((a, b) => b.created_at.localeCompare(a.created_at))
        .map(resume);
      return envoyer(res, 200, { data, count: data.length });
    }

    // Dépôt d'un signalement (utile si votre application citoyenne passe par l'API).
    if (url.pathname === '/api/signalements' && req.method === 'POST') {
      if (!profil.droits.includes('deposer')) return envoyer(res, 403, { error: 'Ce profil ne peut pas déposer de signalement' });
      const cle = req.headers['idempotency-key'];
      if (cle && clesIdempotence.has(cle)) {
        // Même clé = même intention : on renvoie le signalement déjà créé, sans doublon.
        return envoyer(res, 200, signalements.find((s) => s.id === clesIdempotence.get(cle)));
      }
      const { title = '', category = '', district = '', description = '' } = await lireCorps(req);
      const fields = {};
      if (String(title).trim().length < 5 || String(title).trim().length > 80) fields.title = 'Entre 5 et 80 caractères';
      if (!CATEGORIES.includes(category)) fields.category = `Valeur attendue : ${CATEGORIES.join(', ')}`;
      if (!QUARTIERS.includes(district)) fields.district = `Valeur attendue : ${QUARTIERS.join(', ')}`;
      if (String(description).trim().length < 20) fields.description = 'Au moins 20 caractères';
      if (Object.keys(fields).length) return envoyer(res, 422, { error: 'Données invalides', fields });
      const id = Math.max(...signalements.map((s) => s.id)) + 1;
      const maintenant = new Date().toISOString();
      const nouveau = { id, reference: `SIG-${String(id).padStart(3, '0')}`, title: title.trim(), category, district, status: 'submitted',
        description: description.trim(), created_at: maintenant, updated_at: maintenant, history: [{ status: 'submitted', at: maintenant }] };
      signalements.push(nouveau);
      if (cle) clesIdempotence.set(cle, id);
      return envoyer(res, 201, nouveau, { Location: `/api/signalements/${id}` });
    }

    const correspondance = url.pathname.match(/^\/api\/signalements\/(\d+)$/);
    if (correspondance) {
      const signalement = signalements.find((s) => s.id === Number(correspondance[1]));
      if (!signalement) return envoyer(res, 404, { error: 'Signalement introuvable' });
      if (req.method === 'GET') {
        if (!profil.droits.includes('lire')) return envoyer(res, 403, { error: 'Ce profil ne peut pas consulter les signalements' });
        return envoyer(res, 200, signalement);
      }
      if (req.method === 'PATCH') {
        if (!profil.droits.includes('traiter')) return envoyer(res, 403, { error: 'Ce profil ne peut pas traiter les signalements' });
        const { status } = await lireCorps(req);
        if (!(status in TRANSITIONS)) return envoyer(res, 422, { error: 'Statut inconnu', fields: { status: 'Valeur attendue : in_progress, resolved ou rejected' } });
        if (!TRANSITIONS[signalement.status].includes(status)) {
          return envoyer(res, 409, { error: `Transition interdite : ${signalement.status} vers ${status}`, current: signalement });
        }
        const maintenant = new Date().toISOString();
        signalement.status = status;
        signalement.updated_at = maintenant;
        signalement.history.push({ status, at: maintenant });
        return envoyer(res, 200, signalement);
      }
      return envoyer(res, 405, { error: 'Méthode non autorisée' }, { Allow: 'GET, PATCH' });
    }
    return envoyer(res, 404, { error: 'Route absente' });
  } catch (erreur) {
    return envoyer(res, erreur.statut ?? 500, { error: erreur.statut ? erreur.message : 'Erreur interne' });
  }
});

serveur.listen(PORT, '127.0.0.1', () => {
  console.log(`API de démonstration Novaria Signal : http://127.0.0.1:${PORT}/api/health`);
  console.log('Jetons de démonstration : demo-agent (lire, traiter), demo-lecteur (lire), demo-citoyen (déposer)');
  console.log('API pédagogique : données fictives, en mémoire. Notez dans votre contrat les routes que vous utilisez.');
  if (ALEATOIRE) console.log('Latence aléatoire activée (0 à 1,5 s par requête)');
  if (DOSSIER_STATIQUE) console.log(`Fichiers statiques servis depuis ${DOSSIER_STATIQUE}`);
});
