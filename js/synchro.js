// Même suivi sur tous les appareils : une fiche par jour et une fiche de réglages, sur le compte de la personne.
// Chaque appareil garde sa copie. Une modification faite sans réseau part au retour de la connexion.
// Fusion à trois : ce qui a changé ici, ce qui a changé ailleurs, et l'état de la dernière synchronisation.
window.Synchro = (api) => {
const CLE = 'sante-synchro', LIEN = 'sante-lien', JOUR = { f: [], n: {}, p: null, o: 0, z: '' }, obj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
const tri = (x) => obj(x) ? Object.fromEntries(Object.keys(x).filter((k) => x[k] !== undefined).sort().map((k) => [k, tri(x[k])])) : Array.isArray(x) ? x.map(tri) : x, cle = (x) => JSON.stringify(tri(x)) ?? '';
function fusion(b, l, r, k) {
  if (cle(l) === cle(r)) return l; if (cle(l) === cle(b)) return r; if (cle(r) === cle(b)) return l;
  if (k === 'c' && (l >= 0 || r >= 0)) return Math.max(0, (l || 0) + (r || 0) - (b || 0)); // calories : celles de chaque appareil s'ajoutent
  if (obj(l) && obj(r)) { const o = {}; for (const k of new Set([...Object.keys(l), ...Object.keys(r)])) { const v = fusion(obj(b) ? b[k] : undefined, l[k], r[k], k); if (v !== undefined) o[k] = v; } return o; }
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
const note = () => { if (lien) { clearTimeout(t); t = setTimeout(tour, 2000); } else if (col) { clearTimeout(t); t = setTimeout(envoyer, 700); } };
function recevoir(docs) {
  const ici = api.lire(), mod = {}, rep = [];
  for (const d of docs) {
    const id = d.id, x = d.data(); if (/^reprise-/.test(id)) { rep.push({ i: id, x }); continue; } if (!estJour(id) && id !== 'reglages') continue;
    const r = tri(x), l = tri(ici[id] ?? JOUR), v = tri(fusion(base[id] ?? defaut(id), l, r)); loin[id] = r; base[id] = r; if (cle(v) !== cle(l)) mod[id] = v;
  }
  retenir(); if (Object.keys(mod).length) api.ecrire(mod); return rep;
}
// ---------- Version web : une note secrète du compte GitHub de la personne, chiffrée avant l'envoi ----------
// Le code donne à la fois l'accès et la clé. Il reste dans la mémoire de l'appareil, jamais dans une sauvegarde.
const API = 'https://api.github.com/gists', lire = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, b64 = (a) => { let s = ''; for (const x of new Uint8Array(a)) s += String.fromCharCode(x); return btoa(s); }, oct = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)), hex = (a) => [...new Uint8Array(a)].map((x) => x.toString(16).padStart(2, '0')).join('');
const nomApp = () => { const u = navigator.userAgent; return /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) || /Mac/.test(u) && navigator.maxTouchPoints > 1 ? 'iPad' : /Mac/.test(u) ? 'Mac' : /Android/.test(u) ? 'Android' : 'Ordinateur'; };
let lien = null, secret = null, fichier = '', vu = null, etag = '', refaire = false, chaine = Promise.resolve();
const garderLien = () => { try { localStorage.setItem(LIEN, JSON.stringify(lien)); return true; } catch { return false; } };
async function preparer(j) { const h = (m) => crypto.subtle.digest('SHA-256', new TextEncoder().encode(m + j)); secret = await crypto.subtle.importKey('raw', await h('ma-sante-cle:'), 'AES-GCM', false, ['encrypt', 'decrypt']); fichier = 'suivi-' + hex(await h('ma-sante-nom:')).slice(0, 12) + '.txt'; vu = null; etag = ''; }
async function chiffrer(x) { const iv = crypto.getRandomValues(new Uint8Array(12)); return b64(iv) + '.' + b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, secret, new TextEncoder().encode(JSON.stringify(x)))); }
async function ouvrirNote(s) { const [i, c] = s.trim().split('.'); return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: oct(i) }, secret, oct(c)))); }
async function appel(u, o = {}) {
  const c = new AbortController(), m = setTimeout(() => c.abort(), 20000);
  try { const r = await fetch(u, { cache: 'no-store', signal: c.signal, ...o, headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + lien.j, ...o.headers } });
    if (r.status === 401 || r.status === 403 && r.headers.get('x-ratelimit-remaining') !== '0' && !r.headers.get('retry-after')) throw Object.assign(new Error('refus'), { refus: true });
    if (!r.ok && r.status !== 304 && r.status !== 404) throw new Error('GitHub ' + r.status); return r; } finally { clearTimeout(m); }
}
const contenu = async (g) => { const f = g.files?.[fichier]; return !f ? null : f.truncated ? await (await fetch(f.raw_url, { cache: 'no-store' })).text() : f.content; };
// un aller-retour : lire, fusionner, puis envoyer seulement s'il y a du nouveau ici
async function aller(der) {
  if (!lien.g) { for (let p = 1, l; !lien.g && p < 6; p++) { l = await (await appel(`${API}?per_page=100&page=${p}`)).json(); lien.g = l.find((g) => g.files?.[fichier])?.id || ''; if (l.length < 100) break; } garderLien(); }
  if (lien.g) { const r = await appel(API + '/' + lien.g, etag ? { headers: { 'If-None-Match': etag } } : {});
    if (r.status === 404) { lien.g = ''; vu = null; etag = ''; if (!der) return aller(true); }
    else if (r.status !== 304) { const s = await contenu(await r.json()); if (s == null) throw Object.assign(new Error('note illisible'), { refus: true }); vu = await ouvrirNote(s); etag = r.headers.get('etag') || ''; } }
  const w = lien.w; // dernier envoi d'ici : s'il manque à l'arrivée, un autre appareil l'a recouvert et on repart de l'état d'avant
  if (vu && w) { if (vu.h.includes(w.n)) Object.assign(base, w.s); else { base = w.b; loin = {}; } delete lien.w; garderLien(); }
  if (vu) recevoir(Object.entries(vu.f).map(([id, x]) => ({ id, data: () => x })));
  const ici = api.lire(), f = { ...vu?.f }, nv = {}; for (const id of Object.keys(base)) if (estJour(id)) ici[id] ??= JOUR;
  for (const id in ici) { const v = tri(ici[id]); if (cle(v) !== cle(f[id] ?? defaut(id))) f[id] = nv[id] = v; }
  const moi = { n: nomApp(), v: Date.now() }, a = { ...vu?.a };
  if (Object.keys(nv).length || !lien.g || !a[lien.i] || a[lien.i].n !== moi.n) {
    a[lien.i] = moi; const n = hex(crypto.getRandomValues(new Uint8Array(6))), x = { v: 1, h: [...(vu?.h || []), n].slice(-40), a, f }, corps = JSON.stringify({ description: 'Suivi chiffré', files: { [fichier]: { content: await chiffrer(x) } }, ...(lien.g ? {} : { public: false }) });
    lien.w = { n, b: { ...base }, s: nv }; garderLien();
    const r = await appel(lien.g ? API + '/' + lien.g : API, { method: lien.g ? 'PATCH' : 'POST', body: corps, headers: { 'Content-Type': 'application/json' }, keepalive: corps.length < 6e4 });
    if (r.status === 404) { lien.g = ''; delete lien.w; garderLien(); throw new Error('note absente'); }
    lien.g ||= (await r.json()).id; vu = x; etag = ''; for (const id in nv) base[id] = loin[id] = nv[id]; retenir(); garderLien();
  }
  lien.d = Date.now(); garderLien();
}
function tour() {
  if (!lien) return Promise.resolve(false); if (cours) { refaire = true; return chaine; } cours = true; clearTimeout(t); const l0 = lien;
  return chaine = (async () => { try { await aller(); dire('web'); return true; } catch (e) { if (lien !== l0) return false; dire(e.refus ? 'refus' : 'retard'); return false; } finally { cours = false; if (refaire) { refaire = false; note(); } } })();
}
// code : le jeton créé sur GitHub, ou celui copié depuis un appareil déjà relié (jeton + adresse de la note)
async function relier(s) {
  const m = /(github_pat_\w{20,}|ghp_\w{20,})(?:#([0-9a-f]{8,}))?/.exec(s.replace(/\s/g, '')); if (!m) return 'Ce n\'est pas un code GitHub. Il commence par « github_pat_ ».'; if (!crypto?.subtle) return 'Il faut ouvrir l\'application depuis son adresse web sécurisée.';
  await chaine; lien = { j: m[1], g: m[2] || '', i: lire(LIEN + '-moi') || hex(crypto.getRandomValues(new Uint8Array(4))) }; try { localStorage.setItem(LIEN + '-moi', JSON.stringify(lien.i)); } catch {}
  await preparer(lien.j); dire('attente'); if (await tour()) return ''; const r = etat; lien = null; localStorage.removeItem(LIEN); dire('appareil');
  return r === 'refus' ? 'GitHub refuse ce code. Vérifie que tu as copié le code en entier et laissé l\'autorisation « Gists ».' : 'GitHub ne répond pas. Vérifie le réseau, puis recommence.';
}
function delier() { lien = null; clearTimeout(t); localStorage.removeItem(LIEN); dire('appareil'); }
const infos = () => lien && { code: lien.j + (lien.g ? '#' + lien.g : ''), date: lien.d || 0, autres: Object.entries(vu?.a || {}).filter(([i]) => i !== lien.i).map(([, x]) => String(x.n)), moi: nomApp() };
let veille = false; function veiller() { if (veille) return; veille = true; addEventListener('online', tour); document.addEventListener('visibilitychange', () => { if (lien) tour(); }); setInterval(() => { if (lien && !document.hidden) tour(); }, 6e4); }
async function ouvrir() {
  try {
    const u = window.claude?.use; if (!u) { const x = lire(LIEN); if (x?.j && x.i && crypto?.subtle) { lien = x; await preparer(x.j); veiller(); return void tour(); } veiller(); return dire('appareil'); } const [db, user] = await Promise.all([u('db'), u('user')]), id = db && user && await user.id(); if (!id) return dire('appareil');
    col = { doc: (k) => db.doc('data/users/' + id + '/' + k) };
    db.collection('data/users/' + id).onSnapshot(async (s) => { if (s.metadata?.fromCache) return; const rep = recevoir(s.docs); pret = true; await api.reprises?.(rep); dire('compte'); note(); }, (e) => { console.warn('synchro', e); dire('retard'); });
    addEventListener('online', note); document.addEventListener('visibilitychange', () => { if (document.hidden) { clearTimeout(t); envoyer(); } else note(); }); setInterval(() => etat === 'retard' && note(), 6e4);
  } catch (e) { console.warn('synchro', e); dire('retard'); }
}
return { ouvrir, relier, delier, infos, tour, note, etat: () => etat, fusion };
};
