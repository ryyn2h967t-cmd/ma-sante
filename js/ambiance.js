// Fonds sonores : nappe, mélodie et souffle grave fabriqués par l'application, sons de nature enregistrés (dossier sons/), et bruit du souffle.
window.Ambiance = (() => {
const SONS = { '': 'Sans', nappe: 'Nappe douce', melodie: 'Mélodie lente', ruisseau: 'Ruisseau', foret: 'Oiseaux en forêt', vagues: 'Vagues', pluie: 'Pluie en forêt', nuit: 'Nuit d’été', feu: 'Feu de bois', grave: 'Souffle grave' };
const NATURE = ['ruisseau', 'foret', 'vagues', 'pluie', 'nuit', 'feu'], RACCORD = 2.5;
let reg = { son: 'nappe', vol: 45, air: 1, airvol: 50 }, N = null, bruits = {}, reverb = null, air = null, tEssai = 0;
let hors = null; const ctx = () => hors || Voix.ctx(), vol = () => Math.pow(reg.vol / 100, 1.6) * .9;
const ACC = [[220, 329.6, 440, 554.4], [185, 277.2, 370, 440], [146.8, 220, 293.7, 370], [164.8, 246.9, 329.6, 415.3]], GAMME = [440, 493.9, 554.4, 659.3, 740, 880, 987.8];
// bruit en boucle, raccordé sans clic : blanc pour la pluie, brun pour le reste
function bruit(k) { const ac = ctx(), c0 = k + ac.sampleRate; if (bruits[c0]) return bruits[c0]; const n = ac.sampleRate * 6 | 0, f = ac.sampleRate / 2 | 0, b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let v = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; d[i] = k === 'brun' ? (v = (v + .02 * w) / 1.02) * 3.2 : w * .35; } for (let i = 0; i < f; i++) d[i] = d[i] * (i / f) + d[n - f + i] * (1 - i / f); } return bruits[c0] = b; }
const boucle = (k) => { const s = ctx().createBufferSource(); s.buffer = bruit(k); s.loop = true; s.loopEnd = 5.5; s.start(); return s; };
const filtre = (t, f, q) => { const x = ctx().createBiquadFilter(); x.type = t; x.frequency.value = f; if (q) x.Q.value = q; return x; };
const gain = (v) => { const g = ctx().createGain(); g.gain.value = v; return g; };
// une seule réverbération pour toute l'application : une par séance finissait par remplir la mémoire
function salle() { if (reverb) return reverb; const ac = ctx(), cv = ac.createConvolver(), mix = gain(.5), n = ac.sampleRate * 2.6 | 0, b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); } cv.buffer = b; cv.connect(mix); mix.connect(ac.destination); return reverb = cv; }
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
function lancer(son, secours) {
  const ac = ctx(), out = gain(0), src = [], timers = []; out.connect(ac.destination);
  const chaque = (s, f) => { f(); timers.push(setInterval(() => { if (ac.state === 'running') f(); }, s * 1000)); };
  if (son === 'nappe' || son === 'melodie') {
    const lp = filtre('lowpass', 1500); lp.connect(out); out.connect(salle()); let k = 0, j = 3;
    const p = son === 'nappe' ? 1 : .45;
    chaque(11, () => { const t = ac.currentTime; for (const hz of ACC[k++ % 4]) for (const [type, det] of [['sine', 0], ['triangle', 4]]) { const o = ac.createOscillator(), g = gain(0); o.type = type; o.frequency.value = hz; o.detune.value = det; g.gain.setTargetAtTime((type === 'sine' ? .2 : .07) * p, t, 2.2); g.gain.setTargetAtTime(0, t + 9, 2.2); o.connect(g); g.connect(lp); o.start(t); o.stop(t + 18); } });
    if (son === 'melodie') chaque(2.75, () => { if (Math.random() < .28) return; j = Math.max(0, Math.min(GAMME.length - 1, j + [-2, -1, -1, 1, 1, 2][Math.random() * 6 | 0])); const t = ac.currentTime + Math.random() * .4; for (const [m, a, d] of [[1, .26, 3.4], [2, .07, 1.8], [3.01, .025, .9]]) { const o = ac.createOscillator(), g = gain(.0001); o.frequency.value = GAMME[j] * m; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(a, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(lp); o.start(t); o.stop(t + d + .05); } });
  } else if (NATURE.includes(son) && !secours) {
    // deux lectures décalées, à peine plus lente à droite : l'espace s'ouvre et la boucle ne se répète jamais à l'identique
    nature(son).then((b) => { if (out.fini) return; for (const [cote, vite, de] of [[-.65, 1, 0], [.65, .97, .47]]) { const s = ac.createBufferSource(), g = gain(1.7); s.buffer = b; s.loop = true; s.playbackRate.value = vite; s.connect(g); if (ac.createStereoPanner) { const c = ac.createStereoPanner(); c.pan.value = cote; g.connect(c); c.connect(out); } else g.connect(out); s.start(0, b.duration * de); src.push(s); } })
      .catch(() => { if (!out.fini && N?.out === out && /vagues|pluie/.test(son)) { stop(.1); N = lancer(son, true); } });
  } else if (son === 'vagues') {
    for (const [lent, dec, f] of [[.085, 0, 900], [.061, 2, 520]]) { const s = boucle('brun'), lp = filtre('lowpass', f), g = gain(.5), l = ac.createOscillator(), lg = gain(.42), lf = gain(f * .45); l.frequency.value = lent; l.connect(lg); lg.connect(g.gain); l.connect(lf); lf.connect(lp.frequency); s.connect(lp); lp.connect(g); g.connect(out); l.start(ac.currentTime + dec); src.push(s, l); }
  } else { const s = boucle(son === 'pluie' ? 'blanc' : 'brun'), lp = filtre('lowpass', son === 'pluie' ? 2600 : 600); s.connect(lp); if (son === 'pluie') { const hp = filtre('highpass', 400); lp.connect(hp); hp.connect(out); } else lp.connect(out); src.push(s); }
  // la voix passe devant : le fond baisse tant qu'elle parle
  let bas = false; timers.push(setInterval(() => { const v = Voix.occupee(); if (v !== bas) { bas = v; out.gain.setTargetAtTime(vol() * (v ? .38 : 1), ac.currentTime, v ? .12 : .7); } }, 120));
  out.gain.setTargetAtTime(vol(), ac.currentTime, 1.2); return { son, out, src, timers };
}
// nappe et mélodie en boucle de 44 secondes, écho compris : écrites une fois, elles servent à toutes les pistes
const musiques = {};
function musique(son, hz) { return musiques[son] ||= (async () => {
  const T = 66, oc = new OfflineAudioContext(1, T * hz, hz); hors = oc;
  try {
    const lp = filtre('lowpass', 1500), cv = oc.createConvolver(), mix = gain(.5), n = hz * 2.6 | 0, b = oc.createBuffer(1, n, hz), d = b.getChannelData(0), p = son === 'nappe' ? 1 : .45; for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2);
    cv.buffer = b; lp.connect(oc.destination); lp.connect(cv); cv.connect(mix); mix.connect(oc.destination);
    for (let t = 0, k = 2; t < T; t += 11) for (const f of ACC[k++ % 4]) for (const [type, det] of [['sine', 0], ['triangle', 4]]) { const o = oc.createOscillator(), g = gain(0); o.type = type; o.frequency.value = f; o.detune.value = det; g.gain.setTargetAtTime((type === 'sine' ? .2 : .07) * p, t, 2.2); g.gain.setTargetAtTime(0, t + 9, 2.2); o.connect(g); g.connect(lp); o.start(t); o.stop(t + 18); }
    if (son === 'melodie') for (let q = 0, j = 3; q < 16; q++) { if (Math.random() < .28) continue; j = Math.max(0, Math.min(GAMME.length - 1, j + [-2, -1, -1, 1, 1, 2][Math.random() * 6 | 0])); for (const t of [q * 2.75 - 22, q * 2.75 + 22]) if (t >= 0) for (const [m, a, d] of [[1, .26, 3.4], [2, .07, 1.8], [3.01, .025, .9]]) { const o = oc.createOscillator(), g = gain(.0001); o.frequency.value = GAMME[j] * m; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(a, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(lp); o.start(t); o.stop(t + d + .05); } }
  } finally { hors = null; }
  return oc.startRendering();
})().catch((e) => { delete musiques[son]; throw e; }); }
function stop(t = 1) { clearTimeout(tEssai); if (!N) return; const n = N, ac = ctx(); N = null; n.out.fini = true; n.timers.forEach(clearInterval); n.out.gain.cancelScheduledValues(ac.currentTime); n.out.gain.setTargetAtTime(0, ac.currentTime, t / 4); setTimeout(() => { n.src.forEach((s) => { try { s.stop(); } catch {} }); n.out.disconnect(); }, t * 1000 + 400); }
const couper = (s) => { if (!air) return; const a = air, t = ctx().currentTime; air = null; try { a.fin.gain.setValueAtTime(1, t); a.fin.gain.linearRampToValueAtTime(0, t + s); a.src.stop(t + s + .05); } catch {} };
return {
  SONS, get: () => reg, regler(o) { reg = { ...reg, ...o }; if (N) N.out.gain.setTargetAtTime(vol(), ctx().currentTime, .1); },
  jouer() { stop(.4); if (reg.son) N = lancer(reg.son); }, stop, active: () => !!N,
  essai() { stop(.3); if (!reg.son) return; N = lancer(reg.son); tEssai = setTimeout(() => stop(2), 9000); },
  // Même fond et même souffle, écrits d'avance dans la piste de l'écran éteint
  async graver(oc, T, souffles, paroles, fond) {
    const son = fond ? reg.son : '', nat = NATURE.includes(son) ? await nature(son).catch(() => null) : null, tour = son === 'nappe' || son === 'melodie' ? await musique(son, oc.sampleRate) : null; hors = oc;
    try {
      const out = gain(0), v = vol(); out.connect(oc.destination); out.gain.setTargetAtTime(v, 0, 1.2); for (const [a, b] of paroles) { out.gain.setTargetAtTime(v * .38, a, .12); out.gain.setTargetAtTime(v, b, .7); } out.gain.setTargetAtTime(0, Math.max(0, T - 6), 1.2);
      if (nat) for (const [vite, de] of [[1, 0], [.97, .47]]) { const s = oc.createBufferSource(), g = gain(1.2); s.buffer = nat; s.loop = true; s.playbackRate.value = vite; s.connect(g); g.connect(out); s.start(0, nat.duration * de); }
      else if (tour) { const s = oc.createBufferSource(); s.buffer = tour; s.loop = true; s.loopStart = 22; s.loopEnd = 66; s.connect(out); s.start(0); }
      else if (son) { const s = boucle('brun'), lp = filtre('lowpass', 600); s.connect(lp); lp.connect(out); }
      if (reg.air) for (const e of souffles) souffler(oc, oc.destination, e.up, e.r, e.t);
    } finally { hors = null; }
  },
  muet(v) { muet = v; if (v) couper(.3); },
  // souffle(inspire, secondes) ; sans argument : silence
  souffle(up, d) { couper(.3); if (muet || up === undefined || !reg.air || !(d > .8)) return; try { const ac = ctx(); air = souffler(ac, ac.destination, up, d, ac.currentTime + .02); } catch {} },
};
function souffler(ac, vers, up, d, t) { const src = ac.createBufferSource(), hp = filtre('highpass', 350), bp = filtre('bandpass', 1200, .9), g = gain(0), fin = gain(1); d = Math.min(12, d);
    const arc = (p, a, b, t0, len) => { const c = new Float32Array(33); for (let i = 0; i < 33; i++) c[i] = a + (b - a) * (1 - Math.cos(Math.PI * i / 32)) / 2; p.setValueCurveAtTime(c, t0, len); }, v = (up ? .8 : 1) * reg.airvol / 100 * .5;
    src.buffer = bruit('blanc'); src.loop = true; src.loopEnd = 5.5; arc(bp.frequency, up ? 1000 : 1300, up ? 1700 : 750, t, Math.min(.5, d * .3)); arc(g.gain, 0, v, t, d * .4); arc(g.gain, v, 0, t + d * .41, d * .55);
    src.connect(hp); hp.connect(bp); bp.connect(g); g.connect(fin); fin.connect(vers); src.start(t, Math.random() * 5); src.stop(t + d); src.onended = () => fin.disconnect(); return { src, fin }; }
})();
