// Fonds sonores : fréquences choisies selon le but de la séance, fabriquées par l'application, sons de nature enregistrés (dossier sons/), et bruit du souffle.
window.Ambiance = (() => {
const SONS = { '': 'Sans', freq: 'Fréquences adaptées', ruisseau: 'Ruisseau', foret: 'Oiseaux en forêt', vagues: 'Vagues', pluie: 'Pluie en forêt', nuit: 'Nuit d’été', feu: 'Feu de bois', 'canon-orchestre': 'Canon de Pachelbel, cordes et harpe', 'canon-cordes': 'Canon de Pachelbel, cordes', 'canon-harpe': 'Canon de Pachelbel, harpe', 'canon-piano': 'Canon de Pachelbel, piano' };
const NATURE = ['ruisseau', 'foret', 'vagues', 'pluie', 'nuit', 'feu'], RACCORD = 2.5;
let reg = { son: 'freq', vol: 45, air: 1, airvol: 50, bat: 1, rep: 1, repvol: 50 }, N = null, bruits = {}, but = 'cal', air = null, tEssai = 0;
let hors = null; const ctx = () => hors || Voix.ctx(), vol = () => Math.pow(reg.vol / 100, 1.6) * .9;
// Quatre buts : b = battements par seconde, a = accord (note de référence en hertz), v = force de chaque voix (multiples de a / 8)
const BUTS = {
  som: { n: 'Sommeil', b: 3, a: 432, o: 'delta', v: [[2, .5], [3, .22], [4, .62, 1], [6, .16, 1], [8, .05]] },
  cal: { n: 'Relâcher', b: 6, a: 528, o: 'thêta', v: [[2, .44], [3, .24], [4, .56, 1], [6, .2, 1], [8, .1]] },
  att: { n: 'Attention tranquille', b: 10, a: 432, o: 'alpha', v: [[2, .4], [3, .2], [4, .5, 1], [5, .12], [6, .22, 1], [8, .14]] },
  ene: { n: 'Énergie', b: 15, a: 528, o: 'bêta', v: [[2, .36], [3, .18], [4, .46, 1], [5, .18], [6, .24, 1], [8, .16], [10, .05]] },
};
// une séance peut avoir un autre but que son thème
const THEME = { som: 'som', str: 'cal', dra: 'cal', acu: 'cal', med: 'cal', pra: 'att', mud: 'att', mouv: 'att', dos: 'att', res: 'att', ene: 'ene', pds: 'ene' },
  SEANCE = { reveil: 'ene', z_matin: 'ene', p_kapa: 'ene', mu_matin: 'ene', mu_surya: 'ene', mu_linga: 'ene', r_feu: 'ene', r_soufflet: 'ene', r_lion: 'ene', g_coucher: 'som', mu_soir: 'som', r_478: 'som', r_nuit: 'som', r_petites: 'cal', r_carre: 'cal', r_carre2: 'cal', r_tri: 'cal', r_soupir: 'cal', mu_dhyana: 'cal', mu_apaiser: 'cal', mu_digestion: 'cal', mu_lacher: 'cal', mu_coeur: 'cal', mu_hridaya: 'cal', mu_kshepana: 'cal', mu_pushan: 'cal', mu_tonus: 'ene' };
// le but qui occupe le plus de temps dans la séance
const butDe = (l, ids = []) => { const q = {}; for (const s of l) { const k = SEANCE[s.sid || (ids.length === 1 ? ids[0] : '')] || THEME[s.h] || 'cal'; q[k] = (q[k] || 0) + (s.p || 0) + s.d; } return Object.keys(q).sort((a, b) => q[b] - q[a])[0] || 'cal'; };
// bruit en boucle, raccordé sans clic : blanc pour la pluie, brun pour le reste
function bruit(k) { const ac = ctx(), c0 = k + ac.sampleRate; if (bruits[c0]) return bruits[c0]; const n = ac.sampleRate * 6 | 0, f = ac.sampleRate / 2 | 0, b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let v = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; d[i] = k === 'brun' ? (v = (v + .02 * w) / 1.02) * 3.2 : w * .35; } for (let i = 0; i < f; i++) d[i] = d[i] * (i / f) + d[n - f + i] * (1 - i / f); } return bruits[c0] = b; }
const boucle = (k) => { const s = ctx().createBufferSource(); s.buffer = bruit(k); s.loop = true; s.loopEnd = 5.5; s.start(); return s; };
const filtre = (t, f, q) => { const x = ctx().createBiquadFilter(); x.type = t; x.frequency.value = f; if (q) x.Q.value = q; return x; };
const gain = (v) => { const g = ctx().createGain(); g.gain.value = v; return g; };
// Boucle de 40 secondes sans couture : chaque voix y fait un nombre entier de tours. Les battements naissent du mélange de deux notes voisines,
// dans le son lui-même : ils s'entendent donc au casque comme au haut-parleur, en mono comme en stéréo.
const cache = {}, HZF = 24000, TF = 40;
function accord(k, bat, voies) {
  const cle = k + bat + voies; if (cache.cle === cle) return cache.b;
  const B = BUTS[k], n = HZF * TF, b = ctx().createBuffer(voies, n, HZF), P = [];
  B.v.forEach(([m, g, x], i) => { const f = B.a * m / 8; if (x && bat) P.push([f - B.b / 2, g * .62, i], [f + B.b / 2, g * .38, i]); else P.push([f, g, i]); });
  for (let c = 0; c < voies; c++) { const d = b.getChannelData(c);
    for (const [f, g, i] of P) { // oscillateur par rotation, remis juste à chaque bloc ; chaque voix enfle et retombe à son rythme, un peu décalé entre les deux oreilles
      const w = 2 * Math.PI * f / HZF, cw = Math.cos(w), sw = Math.sin(w), le = 2 * Math.PI * (1 + i % 3) / n, dec = i * 2.1 + c * .9, L = 480;
      let e = 0; for (let t = 0; t < n; t += L) { const p = 2 * Math.PI * (f * t / HZF % 1) + i; let x = Math.sin(p), y = Math.cos(p); e = 1 - .42 * (.5 + .5 * Math.sin(le * t + dec)); const e2 = 1 - .42 * (.5 + .5 * Math.sin(le * (t + L) + dec)), pas = (e2 - e) / L; for (let j = 0; j < L; j++) { d[t + j] += x * g * .46 * e; e += pas; const z = x * cw + y * sw; y = y * cw - x * sw; x = z; } } } }
  cache.cle = cle; return cache.b = b;
}
// Le Canon : 280 secondes qui s'enchaînent d'elles-mêmes, avec une demi-seconde de marge de chaque côté. Lu à 24 kHz pour ménager la mémoire.
const estCanon = (son) => /^canon-/.test(son), canon = (son) => { if (garde?.son === son) return garde.p; const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext, p = fetch(`sons/${son}.mp3`).then((r) => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }).then((a) => new Promise((ok, non) => new OC(1, 1, HZF).decodeAudioData(a, ok, non))); garde = { son, p }; p.catch(() => { if (garde?.p === p) garde = null; }); return p; };
const tourner = (ac, b, vers, de = 0) => { const s = ac.createBufferSource(), g = gain(.62); s.buffer = b; s.loop = true; s.loopStart = .5; s.loopEnd = 280.5; s.connect(g); g.connect(vers); s.start(0, .5 + de % 280); return s; };
// fin en douceur : le fond baisse de moitié pendant les vingt dernières secondes, puis s'éteint sans marche en QUEUE secondes
const AVANT = 20, QUEUE = 14, MI = .5, descente = (p, v, t, d) => { const c = new Float32Array(65); for (let i = 0; i < 65; i++) c[i] = v * Math.pow((1 + Math.cos(Math.PI * i / 64)) / 2, 1.4); p.setValueCurveAtTime(c, t, d); };
// Un enregistrement devient une boucle sans couture : sa fin est fondue dans son début. Un seul reste en mémoire à la fois.
let garde = null, muet = false;
function nature(son) {
  if (garde?.son === son) return garde.p;
  const p = fetch(`sons/${son}.mp3`).then((r) => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }).then((a) => new Promise((ok, non) => ctx().decodeAudioData(a, ok, non))).then((b) => {
    const h = b.sampleRate, coupe = h * .06 | 0, f = h * RACCORD | 0, n = b.length - 2 * coupe - f, o = ctx().createBuffer(1, n, h), x = b.getChannelData(0), d = o.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = x[coupe + i];
    for (let i = 0; i < f; i++) { const k = i / f * Math.PI / 2; d[i] = d[i] * Math.sin(k) + x[coupe + n + i] * Math.cos(k); }
    return o;
  });
  garde = { son, p }; p.catch(() => { if (garde?.p === p) garde = null; }); return p;
}
const mourants = new Set();
function lancer(son, secours, de) {
  mourants.forEach((n) => eteindre(n, .8)); // une nouvelle séance n'attend pas la fin du fondu de la précédente
  const ac = ctx(), out = gain(de === undefined ? 0 : vol()), fin = gain(1), src = [], timers = []; out.connect(fin); fin.connect(ac.destination);
  if (son === 'freq') { const s = ac.createBufferSource(); s.buffer = accord(but, reg.bat, 2); s.loop = true; s.connect(out); s.start(); src.push(s);
  } else if (estCanon(son)) { canon(son).then((b) => { if (!out.fini) src.push(tourner(ac, b, out, de)); }).catch(() => {});
  } else if (NATURE.includes(son) && !secours) {
    // deux lectures décalées, à peine plus lente à droite : l'espace s'ouvre et la boucle ne se répète jamais à l'identique
    nature(son).then((b) => { if (out.fini) return; for (const [cote, vite, k] of [[-.65, 1, 0], [.65, .97, .47]]) { const s = ac.createBufferSource(), g = gain(1.7); s.buffer = b; s.loop = true; s.playbackRate.value = vite; s.connect(g); if (ac.createStereoPanner) { const c = ac.createStereoPanner(); c.pan.value = cote; g.connect(c); c.connect(out); } else g.connect(out); s.start(0, (b.duration * k + (de || 0) * vite) % b.duration); src.push(s); } })
      .catch(() => { if (!out.fini && N?.out === out && /vagues|pluie/.test(son)) { stop(.1); N = lancer(son, true); } });
  } else if (son === 'vagues') {
    for (const [lent, dec, f] of [[.085, 0, 900], [.061, 2, 520]]) { const s = boucle('brun'), lp = filtre('lowpass', f), g = gain(.5), l = ac.createOscillator(), lg = gain(.42), lf = gain(f * .45); l.frequency.value = lent; l.connect(lg); lg.connect(g.gain); l.connect(lf); lf.connect(lp.frequency); s.connect(lp); lp.connect(g); g.connect(out); l.start(ac.currentTime + dec); src.push(s, l); }
  } else { const s = boucle(son === 'pluie' ? 'blanc' : 'brun'), lp = filtre('lowpass', son === 'pluie' ? 2600 : 600); s.connect(lp); if (son === 'pluie') { const hp = filtre('highpass', 400); lp.connect(hp); hp.connect(out); } else lp.connect(out); src.push(s); }
  // la voix passe devant : le fond baisse tant qu'elle parle
  let bas = false; timers.push(setInterval(() => { const v = Voix.occupee(); if (v !== bas) { bas = v; out.gain.setTargetAtTime(vol() * (v ? .38 : 1), ac.currentTime, v ? .12 : .7); } }, 120));
  out.gain.setTargetAtTime(vol(), ac.currentTime, 1.2); return { son, out, fin, src, timers, k: 1, de: de || 0, t0: ac.currentTime };
}
function stop(t = 1) { clearTimeout(tEssai); if (!N) return; const n = N; N = null; n.out.fini = true; n.timers.forEach(clearInterval); mourants.add(n); eteindre(n, t); }
function eteindre(n, t) { const ac = n.fin.context; clearTimeout(n.mort); { const v = n.fin.gain.value, q = ac.currentTime + .01; n.fin.gain.cancelScheduledValues(ac.currentTime); descente(n.fin.gain, v, q, t); } n.mort = setTimeout(() => { mourants.delete(n); n.src.forEach((s) => { try { s.stop(); } catch {} }); n.fin.disconnect(); }, t * 1000 + 400); }
const couper = (s) => { if (!air) return; const a = air, t = a.fin.context.currentTime; air = null; try { a.fin.gain.setValueAtTime(1, t); a.fin.gain.linearRampToValueAtTime(0, t + s); a.src.stop(t + s + .05); } catch {} };
return {
  SONS, BUTS, butDe, viser(k) { if (BUTS[k]) but = k; return but; }, get: () => reg, regler(o) { reg = { ...reg, ...o }; if (N) N.out.gain.setTargetAtTime(vol(), ctx().currentTime, .1); },
  // le moteur audio vient d'être remplacé : le fond reprend dessus, au même endroit et au même niveau
  renouer() { air = null; if (!N) return; const n = N, t = tEssai; n.timers.forEach(clearInterval); n.out.fini = true; n.src.forEach((s) => { try { s.stop(); } catch {} }); N = lancer(n.son, false, n.de + Math.max(0, n.fin.context.currentTime - n.t0)); N.k = n.k; N.fin.gain.value = n.k; tEssai = t; },
  jouer() { stop(.4); if (reg.son) N = lancer(reg.son); }, stop, active: () => !!N, AVANT, QUEUE,
  // approche(secondes restantes) : le fond commence à descendre ; il remonte si la séance s'allonge ou revient en arrière
  approche(q) { if (!N) return; const k = q >= AVANT ? 1 : MI + (1 - MI) * Math.max(0, q) / AVANT; if (Math.abs(k - N.k) < .02) return; N.k = k; N.fin.gain.setTargetAtTime(k, ctx().currentTime, .5); },
  // la piste s'arrête net quand on ferme : le même fond reprend au même endroit, et s'éteint en t secondes
  relais(de, t, passe) { stop(.2); if (!reg.son) return; const n = N = lancer(reg.son, false, Math.max(0, de)); if (passe >= 0) n.fin.gain.value = MI * Math.pow((1 + Math.cos(Math.PI * Math.min(1, passe / QUEUE))) / 2, 1.4); setTimeout(() => { if (N === n) stop(t); }, 80); },
  essai(k) { stop(.3); if (k) but = k; if (!k && !reg.son) return; N = lancer(k ? 'freq' : reg.son); tEssai = setTimeout(() => stop(2), 9000); },
  // Même fond et même souffle, écrits d'avance dans la piste de l'écran éteint
  async graver(oc, T, souffles, paroles, fond) {
    const son = fond ? reg.son : '', nat = NATURE.includes(son) ? await nature(son).catch(() => null) : estCanon(son) ? await canon(son).catch(() => null) : null; hors = oc;
    try {
      const out = gain(0), bas = gain(1), v = vol(), bout = Math.max(0, T - QUEUE); out.connect(bas); bas.connect(oc.destination); { const q = Math.max(0, bout - AVANT); bas.gain.setValueAtTime(1, q); if (bout > q) bas.gain.linearRampToValueAtTime(MI, bout); descente(bas.gain, bout > q ? MI : 1, bout + .001, Math.min(T, QUEUE) - .01); } out.gain.setTargetAtTime(v, 0, 1.2); for (const [a, b] of paroles) { out.gain.setTargetAtTime(v * .38, a, .12); out.gain.setTargetAtTime(v, b, .7); }
      if (estCanon(son)) { if (nat) tourner(oc, nat, out); }
      else if (nat) for (const [vite, de] of [[1, 0], [.97, .47]]) { const s = oc.createBufferSource(), g = gain(1.2); s.buffer = nat; s.loop = true; s.playbackRate.value = vite; s.connect(g); g.connect(out); s.start(0, nat.duration * de); }
      else if (son === 'freq') { const s = oc.createBufferSource(); s.buffer = accord(but, reg.bat, 1); s.loop = true; s.connect(out); s.start(0); }
      else if (son) { const s = boucle('brun'), lp = filtre('lowpass', 600); s.connect(lp); lp.connect(out); }
      if (reg.air) for (const e of souffles) souffler(oc, oc.destination, e.up, e.r, e.t);
    } finally { hors = null; }
  },
  // volume du repère de souffle : 0 quand il est coupé
  repere: () => reg.rep ? Math.pow(reg.repvol / 50, 1.6) * .6 : 0,
  muet(v) { muet = v; if (v) couper(.3); },
  // souffle(inspire, secondes) ; sans argument : silence
  souffle(up, d) { couper(.3); if (muet || up === undefined || !reg.air || !(d > .8)) return; try { const ac = ctx(); air = souffler(ac, ac.destination, up, d, ac.currentTime + .02); } catch {} },
};
function souffler(ac, vers, up, d, t) { const src = ac.createBufferSource(), hp = filtre('highpass', 350), bp = filtre('bandpass', 1200, .9), g = gain(0), fin = gain(1); d = Math.min(12, d);
    const arc = (p, a, b, t0, len) => { const c = new Float32Array(33); for (let i = 0; i < 33; i++) c[i] = a + (b - a) * (1 - Math.cos(Math.PI * i / 32)) / 2; p.setValueCurveAtTime(c, t0, len); }, v = (up ? .8 : 1) * reg.airvol / 100 * .5;
    src.buffer = bruit('blanc'); src.loop = true; src.loopEnd = 5.5; arc(bp.frequency, up ? 1000 : 1300, up ? 1700 : 750, t, Math.min(.5, d * .3)); arc(g.gain, 0, v, t, d * .4); arc(g.gain, v, 0, t + d * .41, d * .55);
    src.connect(hp); hp.connect(bp); bp.connect(g); g.connect(fin); fin.connect(vers); src.start(t, Math.random() * 5); src.stop(t + d); src.onended = () => fin.disconnect(); return { src, fin }; }
})();
