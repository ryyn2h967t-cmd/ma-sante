// Voix enregistrée (Estelle, Pocket TTS de Kyutai) : chaque phrase est un extrait rangé dans une banque mp3 de l'application.
window.Voix = (() => {
const MOTS = { go: 'C\'est parti.', tiens: 'Tiens la position.', autre: 'Change de côté.', in: 'Inspire.', out: 'Expire.', ret: 'Retiens.', vide: 'Attends.', plus: 'Encore.', dix: 'Encore dix secondes.', relache: 'Relâche.', fin: 'La séance est terminée. Prends un instant pour sentir comment va ton corps.' };
// découpe un texte en phrases dites d'un trait ; les très courtes restent avec la suivante
const phrases = (t) => { const o = []; let a = ''; for (const p of (t || '').match(/[^.!?…]+[.!?…]+|[^.!?…]+$/g) || []) { a += (a ? ' ' : '') + p.trim(); if (a.length > 24) { o.push(/[.!?…]$/.test(a) ? a : a + '.'); a = ''; } } if (a) o.push(/[.!?…]$/.test(a) ? a : a + '.'); return o; };
let arret = false, ac = null, sortie = null, map = null, banque = {}, file = [], src = null, on = true, muet = false, libreA = 0, tour = 0;
const clips = new Map();
const ctx = () => { if (!ac) { try { navigator.audioSession.type = 'playback'; } catch {} // iPhone : on entend l'application même quand le bouton silencieux est mis
    ac = new (window.AudioContext || window.webkitAudioContext)(); sortie = ac.createGain(); sortie.connect(ac.destination); vuT = -1; } if (ac.state !== 'running' && !arret && !relance) ac.resume()?.catch?.(() => {}); return ac; };
// Le moteur audio du navigateur peut se figer ou devenir muet (Safari : veille, autre onglet, fenêtre cachée, changement de sortie) tout en se disant en marche.
// secouer : l'arrêter puis le relancer suffit souvent. neuf : en fabriquer un autre ; la phrase et le fond en cours reprennent dessus.
let vuT = -1, vuP = 0, fige = 0, essaye = false, relance = 0, dite = '';
function secouer() { if (!ac || arret || relance) return; const a = ac; relance = setTimeout(() => { relance = 0; if (a === ac && !arret) a.resume()?.catch?.(() => {}); }, 60); try { a.suspend()?.catch?.(() => {}); } catch {} }
function neuf() {
  if (!ac) return; const a = ac, p = src && dite; clearTimeout(relance); relance = 0; taire1(); ac = null; fige = 0; ctx(); if (arret) ac.suspend()?.catch?.(() => {});
  setTimeout(() => { try { a.close()?.catch?.(() => {}); } catch {} }, 1200); window.Ambiance?.renouer(); if (p) file.unshift(p); suite();
}
// une fois par seconde, quand quelque chose devrait s'entendre : l'horloge du moteur avance-t-elle ?
setInterval(() => {
  if (!ac || arret || muet || relance || document.hidden || !(src || file.length || window.Ambiance?.active())) { vuT = -1; fige = 0; return; }
  const t = ac.currentTime, n = performance.now(), d = (n - vuP) / 1000, ok = vuT < 0 || t - vuT > Math.min(1, d) * .2; vuT = t; vuP = n;
  if (ok) { fige = 0; essaye = false; return; }
  // interrompu (appel, Siri) : le navigateur rend le son lui-même, on redemande seulement ; un seul moteur neuf sans toucher, car il peut lui falloir un geste
  // un casque sans fil peut mettre une seconde ou deux à démarrer : on ne le bouscule pas
  fige++; if (fige === 5 && ac.state !== 'interrupted' && !essaye) { essaye = true; neuf(); } else if (fige % 5 === 2) secouer();
}, 1000);
for (const e of ['click', 'keydown', 'touchend']) addEventListener(e, () => { if (fige >= 2) neuf(); else if (ac && ac.state !== 'running' && !arret && !relance) ac.resume()?.catch?.(() => {}); }, true);
document.addEventListener('visibilitychange', () => { if (!document.hidden) secouer(); });
if (!/Chrom/.test(navigator.userAgent)) { let q = 0; addEventListener('blur', () => { q = performance.now(); }); addEventListener('focus', () => { if (q && performance.now() - q > 3000) secouer(); q = 0; }); } // Safari : un autre onglet a pu couper le son sans que la fenêtre ait été cachée
try { navigator.mediaDevices?.addEventListener('devicechange', () => { if (!document.hidden) secouer(); }); } catch {}
const carte = () => map ||= fetch('voix/carte.json').then((r) => { if (!r.ok) throw r.status; return r.json(); }).catch(() => { map = null; return {}; });
// l'hébergement peut ajouter une étiquette ID3 en tête du fichier : les positions de la carte se comptent après elle
const nu = (b) => { const u = new Uint8Array(b, 0, 10); return u[0] === 73 && u[1] === 68 && u[2] === 51 ? b.slice(10 + (u[6] << 21 | u[7] << 14 | u[8] << 7 | u[9]) + (u[5] & 16 ? 10 : 0)) : b; };
const lot = (n) => banque[n] ||= fetch(`voix/${n}.mp3`).then((r) => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).then(nu).catch(() => { delete banque[n]; return null; });
const clip = async (t) => { if (clips.has(t)) return clips.get(t); const m = (await carte())[t]; if (!m) return null; const b = await lot(m[0]); if (!b) return null; const p = await new Promise((ok) => ctx().decodeAudioData(b.slice(m[1], m[1] + m[2]), ok, () => ok(null))); clips.set(t, p); if (clips.size > 60) clips.delete(clips.keys().next().value); return p; };
const suite = async () => { if (src || !file.length || !on) return; const t = tour, x = src = {}; dite = file.shift(); const b = await clip(dite).catch(() => null); if (t !== tour) return; if (!b) { src = null; return suite(); }
  const s = ac.createBufferSource(); s.buffer = b; s.connect(sortie); s.onended = () => { if (src === s) { src = null; suite(); } }; src = s; s.start(ac.currentTime + .05); if (x) libreA = performance.now() + b.duration * 1000; };
const taire = () => { file = []; taire1(); }, taire1 = () => { tour++; if (src && src.stop) { src.onended = null; try { src.stop(); } catch {} } src = null; };
const ton = (ac, f, g, d, t) => { const o = ac.createOscillator(), a = ac.createGain(); o.frequency.value = f; a.gain.setValueAtTime(.0001, t); a.gain.exponentialRampToValueAtTime(g, t + .012); a.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(a).connect(ac.destination); o.start(t); o.stop(t + d + .05); };
// repères du souffle : deux notes qui montent pour inspirer, deux qui descendent pour expirer, une seule, basse, pour les pauses
// repère de souffle : le même petit son que les bips de fin, aigu pour inspirer, grave pour expirer, entre les deux pour les pauses
const REPERE = { in: 698.46, out: 392, ret: 523.25 };
const repere = (ac, k, v, t) => { const f = REPERE[k === 'plus' ? 'in' : k === 'vide' ? 'ret' : k]; if (f) ton(ac, f, .14 * v, .14, t); };
const note = (f, g, d, k = 0) => { if (ac && !muet) ton(ac, f, g, d, ac.currentTime + k); };
return {
  MOTS, phrases, taire, ctx,
  // au début d'une séance, le toucher permet de repartir sur un moteur neuf
  frais() { if (!ac) ctx(); else if (navigator.userActivation?.isActive) neuf(); else { ctx(); secouer(); } },
  // dire(textes, {coupe : interrompt, fond : seulement si le silence règne})
  dire(l, o = {}) { if (!on) return false; if (muet) return true; const p = [].concat(l).flatMap(phrases); if (!p.length) return false; if (o.fond && (src || file.length)) return false; if (o.coupe) taire(); ctx(); file.push(...p); suite(); return true; },
  prete(l) { [].concat(l).flatMap(phrases).slice(0, 8).reduce((q, t) => q.then(() => clip(t)), Promise.resolve()); },
  // piste de l'écran éteint : elle porte déjà la voix et les gongs, l'application se tait pendant qu'elle joue
  muet(v) { muet = v; if (v) taire(); },
  async hors(t, oc) { const m = (await carte())[t], b = m && await lot(m[0]); return b ? new Promise((ok) => oc.decodeAudioData(b.slice(m[1], m[1] + m[2]), ok, () => ok(null))) : null; },
  repere(k, v) { if (ac && !muet && v > 0) repere(ac, k, v, ac.currentTime + .01); },
  sonner(oc, q, t, v = 1) { if (REPERE[q]) repere(oc, q, v, t); else if (q === 'bip') ton(oc, 660, .09, .14, t); else { ton(oc, 528, .1, 1.4, t); ton(oc, 396, .07, 1.9, t + .08); } },
  occupee: () => !!(src || file.length),
  pause(p) { arret = !!p; if (ac) p ? ac.suspend() : ac.resume(); },
  active(v) { if (v !== undefined) { on = v; if (!v) taire(); } return on; },
  bip: () => note(660, .09, .14), gong: () => { note(528, .1, 1.4); note(396, .07, 1.9, .08); },
};
})();
