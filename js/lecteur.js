// Lecteur de séances : décor 3D partagé avec l'accueil, voix enregistrée, minuteur et souffle.
window.Lecteur = (() => {
const $ = (i) => document.getElementById(i), V = Voix, M = V.MOTS, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ez = (u) => { u = cl(u); return u * u * u * (u * (u * 6 - 15) + 10); }, sm = (u) => { u = cl(u); return u * u * (3 - 2 * u); };
const calme = matchMedia('(prefers-reduced-motion:reduce)'), large = matchMedia('(min-width:900px) and (min-aspect-ratio:1/1),(min-aspect-ratio:1/1) and (max-height:520px)');
let trame = 0, W = null, avecB = false, rate = null, cv = null, hote = null, dim = '', R = 1, lent = 0, nb = 0;
let appuie = '', L = [], i = 0, el = 0, run = false, ouvert = false, last = 0, ti = null, dits = {}, phase = '', tours = 0, coteDit = 0, bipN = -1, fini = false, verrou = null, tps = 0, vecu = [], tout = [], poids = 0, sec = -1, titre = '', surFin = () => {}, surFerme = () => {}, surNote = () => {}, autre = null, bips = true, heros = null, geste = 0;

// ---------- Scène ----------
async function scene() {
  if (W || rate) return W; return enCours ||= creer().finally(() => { enCours = null; });
}
let enCours = null, essais = 0;
async function creer() {
  cv = $('c'); cv.addEventListener('webglcontextlost', () => { perdu = true; }); cv.addEventListener('webglcontextrestored', renouer); perdu = false;
  try { W = await Monde.create(cv, POSES, { shadow: innerWidth < 700 ? 1024 : 2048 }); document.body.classList.add('d3'); }
  catch (x) { rate = x; document.body.classList.add('plat'); }
  return W;
}
// l'appareil a repris la mémoire graphique (longue veille, trop d'onglets) : on refait la scène sur une toile neuve
let perdu = false;
function renouer() { if (!perdu || document.hidden || enCours || essais++ > 6) return; const n = cv.cloneNode(); cv.replaceWith(n); W = null; hote = null; dim = ''; neuf = true; scene().then(() => { if (!W) return; if (ouvert) { poser($('pc')); mg = null; } else accueil(); }); }
// consigne d'installation en cours : numéro et avancement 0..1
function pasA(s, t) { const n = s.pas, T = n.reduce((a, x) => a + x.length + 11, 0); let a = 0, j = 0; for (; j < n.length - 1; j++) { const d = n[j].length + 11; if (t < s.p * (a + d) / T) break; a += d; } return [j, Math.max(0, t - s.p * a / T) / (s.p * (n[j].length + 11) / T)]; }
const poser = (n) => { if ((hote !== n || cv?.parentNode !== n) && cv) { n.prepend(cv); hote = n; dim = ''; } };
const taille = () => { const w = hote.clientWidth, h = hote.clientHeight, d = Math.min(devicePixelRatio || 1, 2) * R, k = w + '|' + h + '|' + d; if (k !== dim && w && h) { dim = k; W.size(w, h, d); } return [w, h]; };
// posture d'une étape à l'instant h (négatif pendant l'installation)
const clef = {};
function cles(lib, n) { return clef[lib + n] ||= (() => { const p = POSES[lib][n]; if (p.k0) { const k = Object.keys(p).filter((x) => /^k\d+$/.test(x)).sort((a, b) => a.slice(1) - b.slice(1)); return { rep: k, pre: ['k0'] }; } const q = p.q.split(' '), a = q.indexOf('E'), b = q.lastIndexOf('E'); return { h: q.slice(a, b + 1), pre: q.slice(0, a + 1) }; })(); }
const demi = (s) => s.mi ?? s.d / 2, cote = (s, h) => s.two && h >= demi(s) ? 1 : 0;
function souffle(s, h) { // souffle : b de 0 (vide) à 1 (plein) et phase
  if (s.ph) { // cycle à plusieurs temps : pauses poumons pleins ou vides, double inspiration
    const C = s.ph.reduce((a, x) => a + x[1], 0), z = Math.max(0, h) % C; let a = 0, q = 0; for (; q < s.ph.length - 1 && z >= a + s.ph[q][1]; q++) a += s.ph[q][1];
    const [p, l, b] = s.ph[q], v = s.ph.at(q - 1)[2], u = (z - a) / l; return { b: v + (b - v) * ez(u), p, tour: Math.floor(Math.max(0, h) / C), r: Math.ceil(l - (z - a)), q, u }; }
  if (!s.beat) return null; let [o, n] = s.beat, c = o + n, t = Math.max(0, h) % c, tour = Math.floor(Math.max(0, h) / c);
  if (s.vers) { // le souffle s'allonge d'un cycle à l'autre, de « beat » jusqu'à « vers », atteint aux trois quarts de l'étape
    let z = 0; for (tour = 0; ; tour++) { const u = Math.min(1, z / ((s.d0 || s.d) * .75)); [o, n] = s.beat.map((x, k) => Math.round((x + (s.vers[k] - x) * u) * 2) / 2); c = o + n; if (Math.max(0, h) < z + c) break; z += c; } t = Math.max(0, h) - z; }
  if (s.lib) return t < o ? { b: 1 - ez(t / o), p: 'out', tour, r: Math.ceil(o - t) } : { b: ez((t - o) / n), p: 'in', tour, r: Math.ceil(c - t) };
  return t < n ? { b: ez(t / n), p: 'in', tour, r: Math.ceil(n - t) } : { b: 1 - ez((t - n) / o), p: 'out', tour, r: Math.ceil(c - t) };
}
function image(s, t, dt, o) { // t : temps depuis le début de l'étape
  if (!W || perdu) return; W.bouteilles = avecB; const p = s.p || 0, h = t - p, d3 = s.mv && Monde.MV[s.mv], lib = s.lib || d3?.lib, n = s.lib ? s.i : d3?.i, c = cote(s, h), side = (s.side || 1) * (c ? -1 : 1);
  W.theme(s.h); W.play(s.lib ? { lib, i: n, side, sansB: s.sansB } : { mv: s.mv, side }, o.cut); const f = souffle({ ...s, lib }, h), a = { t: s.two && c ? h - demi(s) : Math.max(0, h), dt, dur: s.d, b: f ? f.b : undefined, sway: calme.matches ? 0 : 1, sph: s.sph, yeux: s.yeux, ...o };
  if (!f) delete a.b;
  if (lib) { const K = cles(lib, n), am = s.amp ?? 1;
    if (!A.p0 && h < 0 && t > .02 && t < 1.2 && !s.pas && p > 4) { const v = W.passage?.() || 0, N = K.pre.length - 1, q = v ? Math.min(24, Math.ceil(v + .4 + Math.max(1.2, N * (N > 3 ? 1.8 : 1.2)))) : 0; if (q > p && N > 1) s.p = q; } // un long passage finit avant la mise en place : l'installation s'allonge un peu, rien n'est coupé
    if (h < 0 && s.souffle && K.pre.length > 1) { const N = K.pre.length - 1, l = N > 1 ? Math.max(2.2, Math.min(3.4, p / 2 - .6)) : 2.2, u = t < p / 2 ? 1 - ez(cl((t - .3) / l, 0, 1)) : ez(cl((t - p + l + .6) / (l + .2), 0, 1)), x = cl(u, 0, .9999) * N, j = Math.floor(x); a.k = [K.pre[j], K.pre[j + 1], x - j]; a.pre = 1; a.g = .3; } // même posture une deuxième fois : on redescend, on souffle, on remonte
    else if (h < 0 && K.pre.length > 1) { const N = K.pre.length - 1, pc = Math.max(0, Math.min(p - 4, (W.passage?.() || 0) - 1.2)), q = s.pas && pasA(s, t), x = q ? cl(q[0] - 1 + cl((q[1] - .15) / .5, 0, .9999), 0, N - .0001) : cl((t - .8 - pc) / Math.max(1.2, Math.min(p - 1.2 - pc, N * 2.2)), 0, .9999) * N, j = Math.floor(x); a.k = [K.pre[j], K.pre[j + 1], ez(x - j)]; a.pre = 1; a.g = j ? .5 : .15; }
    else if (K.rep) { const k = K.rep, N = k.length - 1; let x; if (s.warm || !s.rep) x = (Math.max(0, h) / 4.4) % 1; else { const [u, v, w, z] = s.rep, C = u + v + w + z, y = Math.max(0, h) % C; x = y < u ? ez(y / u) : y < u + v ? 1 : y < u + v + w ? 1 - ez((y - u - v) / w) : 0; } x = cl(x, 0, .9999) * N; const j = Math.floor(x); a.k = [k[j], k[j + 1], x - j]; a.g = h < 0 ? .25 : 1; }
    else { const H = K.h, N = H.length - 1; if (!N) a.k = [H[0], H[0], 0]; else { const [ou, inn] = s.beat || [6, 4], C = ou + inn, y = Math.max(0, h), j = Math.floor(y / C) * 2, r = y % C, m = N % 2 ? N + 1 : N; const A = H[j % m], B = H[(j + 1) % m] || H[0], D = H[(j + 2) % m] || H[0]; const u0 = r < ou ? ez(r / ou) : 1 - ez((r - ou) / inn); a.k = r < ou ? [A, B, u0 * am] : D === A ? [A, B, u0 * am] : [B, D, 1 - u0]; } a.g = .85; }
  }
  const [w, hh] = taille(); if (!w || !hh) return; const rg = (ouvert && !fini) || vit ? Plus.regard(o.cut ? 0 : dt) : null; if (rg) { a.yaw = rg.yaw; a.tilt = rg.tilt; a.zoom = rg.zoom; } W.frame({ ...a, w, h: hh }); montrer();
}
// La toile reste cachée tant que la photo du lieu n'est pas là, puis trois images de plus, le temps que la lumière et l'herbe s'installent.
let bonnes = 0, depuis = 0;
function montrer() { const n = performance.now(); if (W.pret()) bonnes++; else { if (bonnes || !depuis) depuis = n; bonnes = 0; } const v = bonnes > 3 || !bonnes && n - depuis > 6000; if (v !== cv.classList.contains('vu')) cv.classList.toggle('vu', v); }

// ---------- Séance ----------
const duree = (s) => (s.p || 0) + s.d, total = () => L.reduce((a, s) => a + duree(s), 0);
function marges() { const r = $('pan').getBoundingClientRect(), p = $('pl').getBoundingClientRect(); return large.matches ? { gauche: r.right - p.left, bas: 0, haut: innerHeight <= 520 ? 60 : 40 } : { gauche: 0, bas: p.bottom - r.top, haut: 78 }; }
let cadre = null, mg = null;
const tailleActe = () => { const a = $('pa'); a.style.removeProperty('--pa'); if (!large.matches) a.style.setProperty('--pa', Math.max(170, $('pan').getBoundingClientRect().top - a.getBoundingClientRect().top - 12) + 'px'); };
// où en est la séance, pour la reprendre plus tard au début de l'étape
// calories dépensées en plus du repos : (MET - 1) x poids x heures, installation comprise, pauses exclues
const calories = () => poids ? L.reduce((a, s, k) => a + (Seances.met(s) - 1) * poids * (tout[k] || 0) / 3600, 0) : 0;
const noter = () => { if (ouvert && !fini) surNote(i || el > 20 ? { i, vecu: L.map((_, k) => Math.round(vecu[k] || 0)), tout: L.map((_, k) => Math.round(tout[k] || 0)), us: L.map((s) => s.u || ''), tps: Math.round(tps), n: L.length, reste: L.slice(i).reduce((a, s) => a + duree(s), 0) } : null); };
function aller(n, net) {
  i = n; el = 0; dits = {}; phase = ''; appuie = ''; tours = 0; coteDit = 0; bipN = -1; sec = -1; geste = 0; const s = L[i], a = !!s.acu;
  trace(s, null); $('pb').textContent = ''; $('pl').dataset.h = s.h; $('pl').classList.toggle('acu', a); $('pn').textContent = s.de ? titre + ' · ' + s.de : s.bloc || titre;
  $('pe').textContent = s.n; $('py').textContent = [s.y, a && s.ou].filter(Boolean).join(' · '); $('pd').textContent = s.pas ? s.pas[0] : s.c; $('pk').textContent = ''; $('p1').textContent = s.pas ? 'Je suis prêt' : s.prep ? 'C\'est prêt' : 'Suivant';
  $('p0').disabled = !i; $('ps').innerHTML = L.map((x, j) => `<i style="flex:${duree(x)}"><b style="transform:scaleX(${j < i ? 1 : 0})"></b></i>`).join('');
  $('pc').style.setProperty('--im', `url(img/${Seances.S[s.sid]?.i || Seances.T[s.h].i}.webp)`); $('pf').hidden = !a; window.suite?.fiche(s.acu); $('pq').textContent = i + 1 < L.length ? 'Ensuite : ' + L[i + 1].n : 'Dernière étape'; V.taire();
  if (a) { Acu.montrer(s.acu); const v = s.vue; $('fi').innerHTML = [['Où', v.l], ['Pression', v.p], ['Effet recherché', v.e], ['Outil', v.o]].filter((x) => x[1]).map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join(''); }
  if (L[i + 1]?.acu) Acu.preparer(L[i + 1].acu); if (L[i + 1]) V.prete(textes(L[i + 1]));
  $('qd').hidden = a || !!s.prep || !W?.vuC?.(s);
  $('p30').hidden = true; $('pin').hidden = !s.insp; $('pin').textContent = s.bt || 'J\'inspire'; $('pz1').hidden = !autre?.peut(s); choix(false); if (n) { Plus.recadrer(); } $('prc').hidden = true;
  recaler(); mg = null; if (a) tailleActe(); { const cut = net || !n || !!L[n - 1].acu || L[n - 1].h !== s.h; peindre(cut ? 0 : 1e-6, cut); } // un pas nul figerait d'un coup le cercle, la caméra, le regard et la sphère
}
// « Pas celui-ci » : la séance attend, puis continue avec le remplaçant ; les étapes déjà faites ne changent pas
let marchait = false;
function choix(v) { $('pan').classList.toggle('choix', v); $('pz2').hidden = !v; if (!v) return;
  const q = L.slice(i), n = autre.voir(q, L[i - 1]); $('pz2').innerHTML = `<p>À la place : ${n}</p><div><button data-x="j">Aujourd'hui seulement</button><button data-x="t">À chaque séance</button><button data-x="">Garder celui-ci</button></div>`; $('pz2').querySelector('button').focus({ preventScroll: true }); mg = null; }
// ---------- Écran éteint ----------
// Les séances de souffle, de méditation, de nuit, d'acupression et de drainage ont une piste sonore complète, fabriquée au début de la séance.
// Sur l'iPhone, elle remplace le son en direct dès qu'elle est prête : le téléphone n'accepte pas de lancer un son une fois verrouillé.
// Sur le Mac, elle prend le relais seulement quand la fenêtre est cachée. La séance suit alors l'horloge de la piste.
const A = { el: null, url: '', de: null, p0: null, actif: false, tour: 0, att: 0, fond: true };
const place = () => A.de[i] + el, retard = () => Math.max(0, A.el.currentTime - place());
function recaler(force) { if (A.actif && !A.suit && (force || Math.abs(A.el.currentTime - place()) > .8)) A.el.currentTime = place(); }
// paroles, gongs et souffles de toute la séance, aux mêmes instants que pendant la séance à l'écran
function partition() {
  const ev = [], fin = L.length - 1; let a = 0; const de = [];
  L.forEach((s, k) => { de.push(a); const p = s.p || 0, z = a + p, d = s.d, q = s.acu, dit = (t, dire, f) => { if (dire && dire.length) ev.push({ t, dire, ...(f ? { fin: f } : {}) }); }, son = (t, q) => { if (bips || s.cloche) ev.push({ t, son: q }); };
    dit(a + .1, textes(s).join(' ')); if (s.pas) { let q = -1; for (let t = 0; t < p; t += .25) { const j = pasA(s, t)[0]; if (j !== q) { q = j; dit(a + t + .2, s.pas[j]); } } }
    if (!s.prep) { if (p) { if (!s.sg) son(z, 'gong'); dit(z + .1, s.dk || s.k || (s.calm || p < 7 ? '' : M.go)); }
      if (s.two) { son(z + demi(s), 'gong'); dit(z + demi(s) + .1, s.autre?.length ? s.autre.join(' ') : M.autre); }
      if (s.x) dit(z + d * .2, s.x, z + d * .42); if (s.t) dit(z + d * .46, s.t, z + d * .7);
      if (q) { // acupression : zones et étapes à voix haute, puis le souffle avec sa retenue
        for (const e of Acu.pressions(q)) if (presse(s, e.t, e.m)) ev.push({ t: z + e.t, son: e.m, v: Ambiance.repere() });
        if (q.sc) q.sc.forEach((x, j) => dit(z + (j ? j / q.sc.length * d : 8), x)); else if (q.m === 'mass' && q.L) s.sc.slice(1).forEach((x, j) => dit(z + (j + 1) * d / 3, x));
        if (q.m === 'breath' && !q.free) for (const e of Acu.souffles(q)) { if (e.m !== 'ret') ev.push({ t: z + e.t, up: e.m === 'in', r: e.r }); if (repere(s, e.m)) ev.push({ t: z + e.t, son: e.m, v: Ambiance.repere() }); if (d - e.t > 2) dit(z + e.t + .02, M[e.m], z + e.t + 1); } }
      if (s.sc && s.mv) s.sc.forEach((x, j) => dit(z + Math.max(j ? 0 : s.vite ? .3 : 6, j / s.sc.length * d), x, z + (j + 1) / s.sc.length * d));
      if (!q && !s.calm && d >= 25) dit(z + d - 10.4, M.dix, z + d - 8);
      const s2 = s.mv && Monde.MV[s.mv]?.lib ? { ...s, lib: 1 } : s, c = s.beat && s.beat[0] + s.beat[1]; let ph = '';
      if (c) for (let h = 0; h < d; h += .1) { const f = souffle(s2, h + .001); if (f.p === ph) continue; ph = f.p; if (repere(s, ph) && libre3(s, h)) ev.push({ t: z + h, son: ph, v: Ambiance.repere() }); if (!/ret|vide/.test(ph)) ev.push({ t: z + h, up: ph !== 'out', r: bref(s, ph, f.r) }); if (redit(s, ph, f.tour) && d - h > 2) dit(z + h + .02, motDe(s, ph, f.tour), z + h + 1); }
      if (!s.cloche) for (const f of s.two ? [demi(s), d] : [d]) for (const x of [3, 2, 1]) son(z + f - x, 'bip'); }
    a += duree(s); if (k === fin) { son(a, 'gong'); if (!s.cloche) dit(a + .2, M.fin); } });
  return { ev: ev.map((e) => Array.isArray(e.dire) ? { ...e, dire: e.dire.join(' ') } : e), de, T: a + Ambiance.QUEUE };
}
function preparerVeille(t = 1500) {
  clearTimeout(A.att); const n = ++A.tour; if (!Veille.possible(L)) return;
  A.att = setTimeout(async () => { const x = partition(), p0 = L.map((s) => s.p || 0); try {
    const b = await Veille.graver(x.ev, x.T, { voix: V.active(), fond: A.fond }); if (n !== A.tour || !ouvert || fini) return;
    if (A.url) URL.revokeObjectURL(A.url); A.url = URL.createObjectURL(b); A.de = x.de; A.pp = p0; A.el.loop = false; A.el.src = A.url; A.el.load(); if (L[i]?.cloche) $('pk').textContent = 'Tu peux éteindre l\'écran : la cloche de fin sonnera quand même.'; if (Veille.mobile && run) relayer();
  } catch (e) { console.warn('piste', e?.message || e); } }, t);
}
// le direct se tait, la piste continue au même endroit
function relayer() {
  if (A.actif || !A.url || !ouvert || fini) return false; A.p0 = A.pp; L.forEach((s, k) => { if (s.p && s.p !== A.p0[k]) { if (k === i) el = Math.max(0, el - (s.p - A.p0[k])); s.p = A.p0[k]; } });
  A.actif = true; V.muet(true); Ambiance.muet(true); Ambiance.stop(.6); recaler(true); if (run) A.el.play().catch(() => direct()); return true;
}
function direct() { if (!A.actif) return; A.actif = false; A.el.pause(); V.muet(false); Ambiance.muet(false); if (ouvert && !fini && A.fond) Ambiance.jouer(); }
// un réglage a changé : on revient au direct le temps de refaire la piste
function refaireVeille() { direct(); A.p0 = null; if (A.url) { URL.revokeObjectURL(A.url); A.url = ''; } preparerVeille(1200); }
function finVeille() { A.tour++; clearTimeout(A.att); const jouait = A.actif; A.actif = false; A.p0 = null; if (A.el) { A.el.pause(); A.el.removeAttribute('src'); A.el.load(); } if (A.url) { URL.revokeObjectURL(A.url); A.url = ''; } if (jouait) { V.muet(false); Ambiance.muet(false); } }
// un premier son presque vide, lancé par le toucher « Commencer », donne le droit de jouer la piste plus tard
function ouvrirVeille() {
  A.fond = true; if (!Veille.possible(L)) return; if (!A.el) { A.el = new Audio(); A.el.preload = 'auto'; A.el.addEventListener('pause', () => { if (A.actif && run && !fini && !A.el.ended && !A.el.seeking) jouer(false); }); A.el.addEventListener('ended', () => { if (!A.actif) return; if (!fini) avancer(total()); V.muet(false); Ambiance.muet(false); A.actif = false; }); }
  A.el.src = Veille.muette; A.el.loop = true; A.el.play().catch(() => {}); commandes(); preparerVeille();
}
// écran verrouillé : titre et boutons
function commandes() { const m = navigator.mediaSession; if (!m) return; try { m.metadata = new MediaMetadata({ title: titre, artist: 'Ma santé', artwork: [{ src: 'icones/512.png', sizes: '512x512', type: 'image/png' }] }); for (const [k, f] of [['play', () => jouer(true)], ['pause', () => jouer(false)], ['nexttrack', () => { suivant(); }], ['previoustrack', () => $('p0').click()]]) m.setActionHandler(k, () => { if (ouvert && !fini) f(); }); } catch {} }
// la séance a continué sans l'écran : on la remet où en est le son
function avancer(q, garder = () => true) { while (q > 0) { const s = L[i], x = Math.min(q, duree(s) - el); el += x; tps += x; q -= x; tout[i] = Math.min(duree(s), (tout[i] || 0) + x); vecu[i] = Math.min(s.d, (vecu[i] || 0) + Math.max(0, Math.min(x, el - (s.p || 0)))); if (el < duree(s) - .01) break; if (i + 1 >= L.length) { terminer(); return; } A.suit = true; aller(i + 1, true); A.suit = false; if (!garder(L[i])) break; } dits.debut = 1; last = performance.now(); }
// « + 30 s » : l'étape dure plus longtemps ; si elle a deux côtés, le premier allongé allonge aussi le second
const plus30 = () => { const s = L[i], h = el - (s?.p || 0); if (!s || s.acu || s.prep || s.fixe || h < 0 || s.d >= 1200) return; const m = demi(s), un = s.two && h < m, c = s.calm && s.beat ? (s.ph ? s.ph.map((x) => x[1]) : s.vers || s.beat).reduce((x, y) => x + y) : 30, k = Math.max(1, Math.round(30 / c)) * c; /* des souffles entiers, autour de 30 s */ L[i] = { ...s, d0: s.d0 || s.d, d: s.d + (un ? 2 * k : k), ...(s.two ? { mi: un ? m + k : m } : {}) }; dits.dix = 0; bipN = -1; sec = -1; $('ps').children[i].style.flex = duree(L[i]); if (A.el && Veille.possible(L)) refaireVeille(); peindre(1e-6); };
$('p30').onclick = plus30; $('pin').onclick = () => { const s = L[i], v = Math.round(el - (s.p || 0)); if (typeof s.mes === 'string') { if (v < 1) return; window.suite?.centre?.(s.mes, Math.min(v, s.d)); } else if (s.mes) { if (v < 1) return; tenues.push(v); const m = Math.round(tenues.reduce((a, b) => a + b, 0) / tenues.length), t = (n) => n + ' seconde' + (n > 1 ? 's' : ''); window.suite?.pause?.(m); if (L[i + 1]) L[i + 1] = { ...L[i + 1], y: 'Ta pause : ' + t(v) + (tenues.length > 1 ? '. Moyenne : ' + t(m) : '') }; } if (!run) jouer(true); suivant(); }; $('pz1').onclick = () => { marchait = run; jouer(false); choix(true); };
$('pz2').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const x = b.dataset.x; choix(false); mg = null; if (x) { L = [...L.slice(0, i), ...autre.faire(L.slice(i), L[i - 1], x === 't')]; vecu.length = tout.length = Math.min(vecu.length, i); avecB = bouteilles(L); refaireVeille(); aller(i); } if (marchait || x) jouer(true); $('pp').focus({ focusVisible: false, preventScroll: true }); };
const bouteilles = (l) => l.some((s) => s.lib === 'bras' && POSES.bras[s.i].w && !s.sansB);
// le mot du souffle : « Inspire » et « Expire », ou ceux de l'étape (narines alternées, bourdon) ; dit aux premiers souffles, puis de temps en temps
// repère sonore à chaque changement de souffle ; laissé de côté quand le souffle est trop rapide pour être suivi à l'oreille
const repere = (s, p) => { if (!p || !(Ambiance.repere() > 0)) return false; const c = s.ph ? s.ph.reduce((a, x) => a + x[1], 0) : s.beat ? s.beat[0] + s.beat[1] : 9; return c >= 2.4; };
// « presse » et « relâche » en acupression : mêmes petits sons ; les trois bips du décompte les remplacent à la toute fin
const compte3 = (s, h, q) => bips && (s.two && h < demi(s) ? demi(s) - h : s.d - h) <= q, presse = (s, h, m) => !!m && Ambiance.repere() > 0 && !compte3(s, h, 3.6), libre3 = (s, h) => s.h !== 'acu' || !compte3(s, h, 3.05);
const bref = (s, p, r) => s.ph ? r : Math.min(r, Math.max(.4, s.beat[p === 'out' ? 0 : 1])); // un souffle très court garde un bruit très court
// tracé du cycle : la lumière suit les côtés du carré ou du triangle
const COINS = { 4: [[10, 54], [10, 10], [54, 10], [54, 54]], 3: [[32, 56], [6, 10], [58, 10]] };
function trace(s, f) { const g = $('trc'), v = !(s.trace && f); if (g.hidden !== v) g.toggleAttribute('hidden', v); if (v) return; const P = COINS[s.ph.length], a = P[f.q], b = P[(f.q + 1) % P.length], x = a[0] + (b[0] - a[0]) * f.u, y = a[1] + (b[1] - a[1]) * f.u, [g0, g1, c] = g.children; g0.setAttribute('d', 'M' + P.join('L') + 'Z'); g1.setAttribute('d', 'M' + P.slice(0, f.q + 1).join('L') + `L${x},${y}`); c.setAttribute('cx', x); c.setAttribute('cy', y); }
const motDe = (s, p, n) => s.mots?.[p] ? s.mots[p][n % s.mots[p].length] : M[p], redit = (s, p, n) => s.mots !== 0 && (n < (s.tj ? 6 : 3) || n % 4 === 0 || s.tj && p === 'in');
const textes = (s) => s.dire || [s.tete, s.av, s.n, /^Tour/.test(s.y || '') ? s.y : '', s.pas ? '' : s.p ? s.c : [s.c, s.k].filter(Boolean).join(' ')].filter(Boolean);
const dire = (k, l, o) => { if (dits[k] || !l || !l.length) return; if (V.dire(l, o) || !o?.fond || !V.active()) dits[k] = 1; };
function voix(s, h) {
  if (!dits.debut) { dits.debut = 1; V.dire(textes(s), { coupe: 1 }); }
  if (s.pas && h < 0) { const n = s.pas, j = pasA(s, el)[0]; if (!dits['p' + j]) { dits['p' + j] = 1; $('pd').textContent = n[j]; $('py').textContent = `Installation, ${j + 1} sur ${n.length}`; V.dire(n[j]); } }
  if (s.pas && h >= 0 && !dits.pose) { dits.pose = 1; $('pd').textContent = s.c; $('py').textContent = s.y || ''; $('p1').textContent = 'Suivant'; }
  if (h < 0 || s.prep) return; const u = h / s.d, a = !!s.acu;
  if (s.p && !dits.go) { dits.go = 1; if ((bips || s.cloche) && !s.sg) V.gong(); V.dire(s.dk || s.k || (s.calm || s.p < 7 ? '' : M.go)); if (s.k) $('pk').textContent = s.k; }
  if (cote(s, h) && !coteDit) { coteDit = 1; if (bips) V.gong(); V.dire(s.autre?.length ? s.autre : M.autre, { coupe: 1 }); if (a) $('pk').textContent = s.autre?.[0] || ''; }
  if (!a) {
    if (s.x && u > .2 && u < .42) { $('pk').textContent = s.x; dire('x', s.x, { fond: 1 }); }
    if (s.t && u > .46 && u < .7) { $('pk').textContent = s.t; dire('t', s.t, { fond: 1 }); }
    if (s.sc && s.mv) { const k = Math.min(s.sc.length - 1, Math.floor(u * s.sc.length)); if (h > (s.vite ? .3 : 6) || k) { if (!dits['s' + k]) $('pk').textContent = s.sc[k]; dire('s' + k, s.sc[k], { fond: 1 }); } }
    if (s.lib && !s.calm && s.d >= 45 && u > .76 && u < .9) { const l = Programme.D[s.eff || s.rep ? 'effort' : 'hold']; dire('h', l[i % l.length], { fond: 1 }); }
    if (!s.calm && s.d >= 25 && s.d - h < 10.5 && s.d - h > 8) dire('dix', M.dix, { fond: 1 });
  }
  const f = a ? null : souffle(s.mv && Monde.MV[s.mv]?.lib ? { ...s, lib: 1 } : s, h); let mot = f && f.p, tour = f ? f.tour : tours;
  if (a && s.acu.m === 'breath') { const c = $('cue').textContent; mot = /^Inspire/.test(c) ? 'in' : /^Expire/.test(c) ? 'out' : /^Retiens/.test(c) ? 'ret' : ''; if (mot === 'in' && phase !== 'in') tours++; }
  if (mot !== phase) { phase = mot; if (/^(in|out|plus)$/.test(mot)) Ambiance.souffle(mot !== 'out', f ? bref(s, mot, f.r) : (s.acu.br || [4, 0, 6])[mot === 'in' ? 0 : 2]); else Ambiance.souffle(); if (repere(s, mot) && libre3(s, h)) V.repere(mot, Ambiance.repere()); if (mot && (a || redit(s, mot, tour)) && s.d - h > 2) V.dire(a ? M[mot] : motDe(s, mot, tour), { fond: 1 }); }
  if (a) { const m = Acu.pression(s.acu, h); if (m !== appuie) { appuie = m; if (presse(s, h, m)) V.repere(m, Ambiance.repere()); } }
  if (!a) trace(s, f); $('pb').textContent = f && h >= 0 && s.compte ? `${Math.min(s.compte, f.tour + 1)} sur ${s.compte}` : f && h >= 0 && s.mots !== 0 ? motDe(s, f.p, f.tour).replace(/,.*|\.$/, '') + ' ' + f.r : '';
}
function peindre(dt, cut) {
  if (!A.actif) Ambiance.approche(L.length - i > 4 ? 99 : L.slice(i).reduce((a, x) => a + duree(x), 0) - el);
  const s = L[i], p = s.p || 0, h = el - p, r = Math.ceil(h < 0 ? -h : s.d - h);
  if (r !== sec) { sec = r; if (run && r % 10 === 0) noter(); { const q = s.mes && h >= 0 ? Math.floor(h) : Math.max(0, r); $('pt').textContent = Math.floor(q / 60) + ':' + String(q % 60).padStart(2, '0'); } { const v = h < 0 || !!s.acu || !!s.prep || !!s.fixe || s.d >= 1200; if ($('p30').hidden !== v) $('p30').hidden = v; } $('pi').textContent = h < 0 ? (s.prep ? 'Avant de commencer' : 'Installe-toi') : ''; const reste = Math.max(1, Math.round((L.slice(i).reduce((a, x) => a + duree(x), 0) - el) / 60)); $('pr').textContent = `${i + 1} sur ${L.length} · ${reste} min${poids && L.some((x) => Seances.met(x) > 1) ? ' · ' + Math.round(calories()) + ' kcal' : ''}`; }
  $('ps').children[i].firstChild.style.transform = `scaleX(${cl(el / duree(s))})`;
  if (s.acu) { Acu.image(performance.now() / 1000, Math.max(0, h), run || el > 0); return; }
  mg ||= marges(); const gl = `${innerWidth}x${innerHeight}${large.matches}`; // le panneau change de hauteur d'une étape à l'autre : l'image glisse vers son nouveau cadre au lieu de sauter
  if (cut || !dt || !cadre || cadre.gl !== gl || calme.matches) cadre = { gl, ...mg }; else for (const k of ['gauche', 'bas', 'haut']) cadre[k] += (mg[k] - cadre[k]) * (1 - Math.exp(-Math.max(dt, .016) * 3));
  image(s, el, dt, { cut, gauche: cadre.gauche, bas: cadre.bas, haut: cadre.haut, halo: cercle(s), ti: s.ti });
}
function pas(now) {
  if (!ouvert) return; trame = requestAnimationFrame(pas); const reel = Math.max(0, Math.min(1.5, (now - last) / 1000)), ecoule = A.actif && run && !fini ? (A.el.seeking ? 0 : Math.min(1.5, retard())) : reel, dt = Math.min(.25, reel); last = now; if (fini) { fond(dt); return; }
  if (run) { el += ecoule; tps += ecoule; const s = L[i]; tout[i] = Math.min(duree(s), (tout[i] || 0) + ecoule); const h = el - (s.p || 0); if (h > 0) vecu[i] = Math.min(s.d, (vecu[i] || 0) + ecoule); voix(s, h); const z = s.d - h, f = s.two && h < demi(s) ? demi(s) - h : z; if (bips && !s.cloche && h > 0 && f <= 3 && f > 0 && Math.ceil(f) !== bipN) { bipN = Math.ceil(f); V.bip(); } if (f > 3.2) bipN = -1; if (h >= s.d) { if (typeof s.mes === 'string') window.suite?.centre?.(s.mes, s.d); return suivant(true); }; }
  peindre(run ? dt : 1e-6); // qualité adaptée à l'appareil
  if (!L[i].acu && W) { nb++; if (dt > .034) lent++; if (nb >= 90) { if (lent > 45 && !W.alleger?.() && R > .5) R = Math.max(.5, R * .82); nb = lent = 0; } }
}
function suivant(auto) { if (i + 1 < L.length) { A.suit = !!auto; aller(i + 1); A.suit = false; if (!auto && !run) jouer(true); } else terminer(); }
// cercle doré du souffle : respirations, postures de repos et longues tenues au sol, quand le souffle est le guide
const CERCLE = /^(kurma(0|14|28)|fascias(2|12|16)|abdos7|scan|repos|hausser|arbre|tailleur)$/, cercle = (s) => s.mv !== 'mur' && s.mv !== 'paumes' && (s.beat && s.mv && s.calm) || CERCLE.test(s.mv || s.lib + s.i) ? 1 : 0;
let tf = 0; const fond = (dt) => { tf += dt; image({ h: L.at(-1).h, mv: 'souffle', d: 999, beat: [6, 4] }, tf, dt, { halo: .8, bas: large.matches ? 0 : hote.clientHeight * .45, gauche: large.matches ? hote.clientWidth * .45 : 0, haut: 60 }); };
// séances pratiquées pour de vrai : au moins la moitié du temps d'exercice, sans compter l'installation ni les étapes sautées
const PART = .5, faites = () => { const t = {}; L.forEach((s, k) => { const q = t[s.sid] ||= [0, 0]; q[0] += vecu[k] || 0; q[1] += s.d; }); return Object.keys(t).filter((k) => t[k][0] >= PART * t[k][1]); };
function terminer() { if (fini) return; fini = true; surNote(null); run = false; if (!A.actif) finVeille(); V.taire(); V.pause(false); Ambiance.stop(Ambiance.QUEUE); V.gong(); if (!L.at(-1).cloche) V.dire(M.fin); eveil(false); tf = 0; $('pl').classList.remove('acu'); $('pl').classList.add('fini'); surFin({ faites: faites(), min: Math.round(tps / 60), etapes: L.length, genoux: L.some((s) => /mouv|pds|ene/.test(s.h)), dos: L.some((s) => /mouv|pds|ene|dos/.test(s.h)) }); $('px2').focus({ preventScroll: true }); $('pz').scrollTop = 0; longue(); }
const longue = () => $('pz').classList.toggle('long', $('pz').scrollHeight > $('pz').clientHeight + 2); { const o = new ResizeObserver(longue); o.observe($('pz')); for (const x of $('pz').children) o.observe(x); }
async function eveil(v) { try { if (v && !verrou) { verrou = await navigator.wakeLock?.request('screen'); verrou?.addEventListener('release', () => { verrou = null; }); } else if (!v && verrou) { verrou.release(); verrou = null; } } catch { verrou = null; } }
function jouer(v) { run = v; if (!v) noter(); $('pl').classList.toggle('stop', !v); $('pp').textContent = v ? 'Pause' : 'Reprendre'; V.pause(!v); if (A.actif) { if (v) { recaler(); A.el.play().catch(() => direct()); } else A.el.pause(); } else if (v && Veille.mobile && A.url) relayer(); if (navigator.mediaSession && A.el) navigator.mediaSession.playbackState = v ? 'playing' : 'paused'; eveil(v); last = performance.now(); }
let tenues = [];
function ouvrir(t, l, o) { vit = null; tenues = []; V.frais(); titre = t; L = l; avecB = bouteilles(l); l.forEach((s, i) => { const a = l[i - 1]; if (a && s.lib && a.lib === s.lib && a.i === s.i && (a.side || 1) === (s.side || 1) && !s.two && !s.pas && s.p >= 7) s.souffle = 1; }); // la même posture deux fois de suite : on redescend, on souffle, on remonte
  autre = o.autre || null; surFin = o.fin; surFerme = o.ferme; surNote = o.note || (() => {}); fini = false; tps = o.de?.tps || 0; vecu = [...o.de?.vecu || []]; tout = [...o.de?.tout || o.de?.vecu || []]; ouvert = true; Plus.recadrer(); $('pl').classList.remove('fini', 'stop'); $('pl').showModal(); $('pp').focus({ focusVisible: false }); if (cv) poser($('pc')); else scene().then(() => { if (ouvert && W) poser($('pc')); }); aller(o.de?.i || 0, true); Ambiance.viser(Ambiance.butDe(l)); jouer(true); Ambiance.jouer(); ouvrirVeille(); $('pm').setAttribute('aria-pressed', Ambiance.active()); marqueSouffle(); last = performance.now(); cancelAnimationFrame(trame); trame = requestAnimationFrame(pas); }
const fermer = () => { if (!ouvert || $('pl').open) return; sons(false); noter(); ouvert = false; const silence = !run && !fini; run = false; if (silence) { finVeille(); Ambiance.stop(.05); } else if (A.actif && A.fond && !(fini && A.el.ended)) { const t = A.el.currentTime, q = A.el.duration - t; finVeille(); Ambiance.relais(t, 4, fini ? Ambiance.QUEUE - q : -1); } else { finVeille(); Ambiance.stop(3); } V.taire(); V.pause(false); eveil(false); surFerme(fini ? [] : faites()); accueil(); };
$('pl').addEventListener('close', fermer);
$('px').onclick = $('px2').onclick = () => $('pl').close(); $('pp').onclick = () => jouer(!run); $('p1').onclick = () => { const s = L[i]; if (s.pas && el < s.p) { V.taire(); el = s.p; recaler(true); if (!run) jouer(true); } else suivant(); }; $('p0').onclick = () => aller(el > 4 || !i ? i : i - 1);
$('pm').onclick = () => { const v = A.fond = !(A.actif ? A.fond : Ambiance.active()); if (A.el && Veille.possible(L)) refaireVeille(); v ? Ambiance.active() || Ambiance.jouer() : Ambiance.stop(.6); $('pm').setAttribute('aria-pressed', Ambiance.active()); };
// bruit du souffle : se coupe tout de suite, revient dès le prochain souffle ; même réglage que dans Suivi
const marqueSouffle = () => { $('pg').setAttribute('aria-pressed', !!Ambiance.get().air); $('pbi').setAttribute('aria-pressed', !!Ambiance.get().rep); };
// repère « inspire, expire » : même principe
$('pbi').onclick = () => { const v = Ambiance.get().rep ? 0 : 1, o = { rep: v }; if (v && !Ambiance.get().repvol) o.repvol = 50; if (window.suite) suite.son(o); else Ambiance.regler(o); if (A.el && Veille.possible(L)) refaireVeille(); if (v) V.repere(phase || 'in', Ambiance.repere()); marqueSouffle(); };
$('pg').onclick = () => { const v = Ambiance.get().air ? 0 : 1, o = { air: v }; if (v && !Ambiance.get().airvol) o.airvol = 50; if (window.suite) suite.son(o); else Ambiance.regler(o); if (A.el && Veille.possible(L)) refaireVeille(); if (v) Ambiance.souffle(phase !== 'out', 2.5); else Ambiance.souffle(); marqueSouffle(); };
// tous les sons au même endroit : ce qui joue, et à quel volume
const sons = (v) => { $('psb').hidden = !v; $('pso').setAttribute('aria-expanded', v); if (!v) return; const R = Ambiance.get(); $('psf0').innerHTML = Object.entries(Ambiance.SONS).map(([k, n]) => `<option value="${k}"${k === R.son ? ' selected' : ''}>${n}</option>`).join(''); $('psv').value = R.vol; $('psw').value = R.airvol; $('psr').value = R.repvol; };
$('pso').onclick = () => sons($('psb').hidden);
const poseSon = (o) => window.suite ? suite.son(o) : Ambiance.regler(o), repiste = () => { if (A.el && Veille.possible(L)) refaireVeille(); };
$('psf0').onchange = (e) => { poseSon({ son: e.target.value }); A.fond = !!e.target.value; repiste(); A.fond ? Ambiance.jouer() : Ambiance.stop(.6); $('pm').setAttribute('aria-pressed', Ambiance.active()); };
for (const [i, k] of [['psv', 'vol'], ['psw', 'airvol'], ['psr', 'repvol']]) { $(i).oninput = (e) => Ambiance.regler({ [k]: +e.target.value }); $(i).onchange = (e) => { poseSon({ [k]: +e.target.value }); repiste(); if (k === 'airvol') Ambiance.souffle(phase !== 'out', 2.5); if (k === 'repvol') V.repere(phase || 'in', Ambiance.repere()); }; }
$('pl').addEventListener('pointerdown', (e) => { if (!$('psb').hidden && !e.target.closest('#psb,#pso')) sons(false); });
$('pl').addEventListener('cancel', (e) => { if (!$('psb').hidden) { e.preventDefault(); sons(false); $('pso').focus(); } });
$('pv').onclick = () => { const v = !V.active(); V.active(v); if (A.el && Veille.possible(L)) refaireVeille(); $('pv').setAttribute('aria-pressed', v); };
addEventListener('resize', () => { mg = null; if (ouvert && !fini && L[i].acu) tailleActe(); }); new ResizeObserver(() => { mg = null; if (ouvert && !fini && L[i]?.acu) tailleActe(); }).observe($('pan')); // écran éteint : la séance continue si elle a sa piste sonore ; sinon elle se met en pause, sauf la marche dehors, dont le temps continue de compter
let parti = 0; const dehors = (s) => /^(dehors|actif)$/.test(s?.mv || '');
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) renouer();
  if (document.hidden) { if (ouvert && run && !fini) { if (A.actif || relayer()) { noter(); return; } if (dehors(L[i])) { parti = Date.now(); noter(); } else jouer(false); } return; }
  if (A.actif && ouvert && run && !fini) { avancer(retard()); if (!fini) { eveil(true); if (!Veille.mobile) direct(); } }
  if (parti && ouvert && run) { const q = (Date.now() - parti) / 1000; parti = 0; avancer(q, dehors); if (!fini) { eveil(true); V.pause(false); } }
  accueil(); });
$('pl').addEventListener('keydown', (e) => { if (e.target.closest('#psb')) return; if (e.target.closest('button,summary') && e.key === ' ') return; if (e.key === ' ') { e.preventDefault(); if (!fini) jouer(!run); } if (!fini && e.key === 'ArrowRight') suivant(); if (!fini && e.key === 'ArrowLeft') $('p0').click(); });
// la liste des étapes met la séance en attente ; choisir une étape la relance
const liste = () => { const m = run; let saute = false; jouer(false); Plus.etapes(L, i, (n) => { saute = true; if (n !== i) aller(n); jouer(true); }, () => { if (!saute && m && ouvert && !fini) jouer(true); $('pp').focus({ focusVisible: false, preventScroll: true }); }); };
$('ps').onclick = $('pr').onclick = liste;
Plus.tourner($('pc'), () => W?.dec.salle, () => { $('prc').hidden = !Plus.tournee(); }); $('prc').onclick = () => { Plus.recadrer(); $('prc').hidden = true; $('pp').focus({ focusVisible: false }); };
Acu.monter($('pa'), (t) => { if (run) V.dire(t, { fond: 1 }); });

// ---------- Accueil animé ----------
let boucle = 0, th = 0, lh = 0, neuf = true;
function accueil(s) {
  if (s) { const k = heros && heros.mv + heros.i + heros.h; heros = s; if (k !== s.mv + s.i + s.h) { th = s.p || 0; neuf = true; } } if (!heros || ouvert || vit?.n.offsetParent) return;
  scene().then(() => { if (!W || ouvert) return; if (hote !== $('hc')) neuf = true; poser($('hc')); if (!boucle) { lh = performance.now(); boucle = requestAnimationFrame(tourne); } });
}
function tourne(now) {
  boucle = 0; if (vit || ouvert || document.hidden || !$('hc').offsetParent) return; boucle = requestAnimationFrame(tourne); if (now - lh < 31) return; const dt = Math.min(.1, (now - lh) / 1000); lh = now;
  const r = $('hc').getBoundingClientRect(); if (r.bottom < 0) return; th += dt; const b = $('txt').getBoundingClientRect(), g = r.width > 760; const p = heros.p || 0; if (th > p + heros.d) th = p;
  image(heros, th, dt, { cut: neuf, ...(g ? { gauche: r.width * .42, haut: 56, bas: 26, halo: heros.halo } : { haut: b.bottom - r.top + 4, bas: 8, halo: heros.halo }) }); neuf = false; if (calme.matches && cv.classList.contains('vu')) { cancelAnimationFrame(boucle); boucle = 0; }
}
// ---------- Vitrine : le personnage dans une fiche ou dans le suivi, à tourner au doigt ----------
let vit = null, bv = 0;
function vitrine(n, s, o = {}) {
  if (!n || !s) { vit = null; Plus.recadrer(); Plus.regard(0); return; }
  const meme = vit?.n === n && vit.s.mv === s.mv && vit.s.lib === s.lib && vit.s.i === s.i; if (!meme) { Plus.recadrer(); Plus.regard(0); } vit = { n, s, o, t: meme ? vit.t : s.p || 0, neuf: !meme, l: performance.now() };
  if (!n.dataset.tour) { n.dataset.tour = 1; Plus.tourner(n, () => W?.dec.salle, () => {}); }
  scene().then(() => { n.hidden = !W; if (!W || !vit || ouvert) return; poser(n); if (!bv) bv = requestAnimationFrame(anime); });
}
function anime(now) {
  bv = 0; if (!vit || ouvert) return; if (!vit.n.isConnected || !vit.n.offsetParent) { vit = null; return; } bv = requestAnimationFrame(anime); if (document.hidden || now - vit.l < 31) return; const dt = Math.min(.1, (now - vit.l) / 1000), r = vit.n.getBoundingClientRect(); vit.l = now; if (r.bottom < 0 || r.top > innerHeight) return;
  poser(vit.n); vit.t += calme.matches && !vit.neuf ? 0 : dt; const p = vit.s.p || 0; if (vit.t > p + vit.s.d) vit.t = p; image(vit.s, vit.t, calme.matches && !vit.neuf ? 1e-6 : dt, { cut: vit.neuf, haut: 10, bas: 10, ...vit.o }); vit.neuf = false;
}
// mouvement à transmettre à l'app Santé : sans les marches dehors, que l'iPhone compte déjà
const bouge = () => { let m = 0, c = 0; L.forEach((s, k) => { const x = Seances.met(s); if (x > 1 && !s.prep && !dehors(s)) { m += tout[k] || 0; c += (x - 1) * poids * (tout[k] || 0) / 3600; } }); return { minutes: Math.round(m / 60), kcal: Math.round(c) }; };
return { cercle, vitrine, ouvrir, accueil, total, calories, bouge, etat: () => ({ i, el, run, W, R, rate, ouvert, fini }), regler: (o) => { if (o.poids !== undefined) poids = +o.poids || 0; if (o.bips !== undefined) bips = o.bips; if (o.voix !== undefined) { V.active(o.voix); $('pv').setAttribute('aria-pressed', o.voix); } },
  aller: (n, t = 0) => { aller(n, true); el = t; run = false; peindre(0, true); } };
})();
