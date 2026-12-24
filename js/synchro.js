// Même suivi sur tous les appareils : une fiche par jour et une fiche de réglages, sur le compte de la personne.
// Chaque appareil garde sa copie. Une modification faite sans réseau part au retour de la connexion.
// Fusion à trois : ce qui a changé ici, ce qui a changé ailleurs, et l'état de la dernière synchronisation.
window.Synchro = (api) => {
const CLE = 'sante-synchro', JOUR = { f: [], n: {}, p: null, o: 0, z: '' }, obj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
const tri = (x) => obj(x) ? Object.fromEntries(Object.keys(x).filter((k) => x[k] !== undefined).sort().map((k) => [k, tri(x[k])])) : Array.isArray(x) ? x.map(tri) : x, cle = (x) => JSON.stringify(tri(x)) ?? '';
function fusion(b, l, r) {
  if (cle(l) === cle(r)) return l; if (cle(l) === cle(b)) return r; if (cle(r) === cle(b)) return l;
  if (obj(l) && obj(r)) { const o = {}; for (const k of new Set([...Object.keys(l), ...Object.keys(r)])) { const v = fusion(obj(b) ? b[k] : undefined, l[k], r[k]); if (v !== undefined) o[k] = v; } return o; }
  if (Array.isArray(l) && Array.isArray(r)) { const a = Array.isArray(b) ? b : []; return [...new Set([...l, ...r])].filter((x) => !a.includes(x) || l.includes(x) && r.includes(x)).sort(); }
  return l;
}
let base = {}; try { base = JSON.parse(localStorage.getItem(CLE)) || {}; } catch {}
const retenir = () => { try { localStorage.setItem(CLE, JSON.stringify(base)); } catch {} }, defaut = (id) => id === 'reglages' ? api.defaut : JOUR, estJour = (id) => /^j-\d{4}-\d\d-\d\d$/.test(id);
let col = null, pret = false, etat = 'attente', loin = {}, t = 0, cours = false, encore = false;
const dire = (e) => { if (e !== etat) { etat = e; api.etat?.(e); } };
// envoie les fiches qui ont changé ici depuis la dernière synchronisation
async function envoyer() {
  if (!pret || cours) { encore = cours; return; } cours = true;
  try {
    const ici = api.lire(); for (const id of Object.keys(base)) if (estJour(id)) ici[id] ??= JOUR;
    for (const id in ici) { const v = tri(ici[id]), k = cle(v); if (k === cle(base[id] ?? defaut(id)) || k === cle(loin[id])) continue; await col.doc(id).set(v); base[id] = loin[id] = v; retenir(); }
    dire('compte');
  } catch (e) { console.warn('synchro', e); dire('retard'); } finally { cours = false; if (encore) { encore = false; note(); } }
}
const note = () => { if (col) { clearTimeout(t); t = setTimeout(envoyer, 700); } };
function recevoir(docs) {
  const ici = api.lire(), mod = {}, rep = [];
  for (const d of docs) {
    const id = d.id, x = d.data(); if (/^reprise-/.test(id)) { rep.push({ i: id, x }); continue; } if (!estJour(id) && id !== 'reglages') continue;
    const r = tri(x), l = tri(ici[id] ?? JOUR), v = tri(fusion(base[id] ?? defaut(id), l, r)); loin[id] = r; base[id] = r; if (cle(v) !== cle(l)) mod[id] = v;
  }
  retenir(); if (Object.keys(mod).length) api.ecrire(mod); return rep;
}
async function ouvrir() {
  try {
    const u = window.claude?.use; if (!u) return dire('appareil'); const [db, user] = await Promise.all([u('db'), u('user')]), id = db && user && await user.id(); if (!id) return dire('appareil');
    col = { doc: (k) => db.doc('data/users/' + id + '/' + k) };
    db.collection('data/users/' + id).onSnapshot(async (s) => { if (s.metadata?.fromCache) return; const rep = recevoir(s.docs); pret = true; await api.reprises?.(rep); dire('compte'); note(); }, (e) => { console.warn('synchro', e); dire('retard'); });
    addEventListener('online', note); document.addEventListener('visibilitychange', () => { if (document.hidden) { clearTimeout(t); envoyer(); } else note(); }); setInterval(() => etat === 'retard' && note(), 6e4);
  } catch (e) { console.warn('synchro', e); dire('retard'); }
}
return { ouvrir, note, etat: () => etat, fusion };
};
