// Écran éteint : une séance de souffle, de méditation, de nuit, d'acupression ou de drainage devient une seule piste sonore (voix, gongs, souffle et fond),
// que l'iPhone et le Mac continuent de jouer quand la page est cachée. Tout se fabrique sur l'appareil, sans réseau.
window.Veille = (() => {
// une longue séance est gravée un peu moins finement : elle ne prend pas plus de mémoire qu'une séance de 22 minutes
const HZ = 24000, MAX = 2000, finesse = (T) => T > 1340 ? 16000 : HZ, mobile = /iPhone|iPad|Android/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const duree = (s) => (s.p || 0) + s.d;
// la séance se prête-t-elle à l'écoute seule ?
const possible = (L) => L.length > 0 && L.every((s) => /^(som|str|acu|dra|pra|mud|med|res)$/.test(s.h) && !s.lib) && L.reduce((a, s) => a + duree(s), 0) <= MAX && !!window.OfflineAudioContext;
// en-tête et échantillons d'un fichier WAV mono 16 bits
function wav(x, hz) {
  const b = new DataView(new ArrayBuffer(44)), t = (o, s) => [...s].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0))), n = x.length * 2, y = new Int16Array(x.length);
  t(0, 'RIFF'); b.setUint32(4, 36 + n, true); t(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, hz, true); b.setUint32(28, hz * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); t(36, 'data'); b.setUint32(40, n, true);
  for (let i = 0; i < x.length; i++) { const v = x[i]; y[i] = (v > 1 ? 1 : v < -1 ? -1 : v) * 32767; } return new Blob([b.buffer, y], { type: 'audio/wav' });
}
// ev : [{t, dire?, fin?, son?, up?, r?}] rangés par instant ; dire attend le silence, jusqu'à « fin » s'il est donné
async function graver(ev, T, o) {
  const hz = finesse(T), oc = new OfflineAudioContext(1, Math.ceil(T * hz), hz), buf = new Map(), paroles = []; let libre = 0;
  if (o.voix) for (const e of ev) for (const p of e.dire ? Voix.phrases(e.dire) : []) if (!buf.has(p)) buf.set(p, await Voix.hors(p, oc));
  const file = [...ev].sort((a, b) => a.t - b.t);
  while (file.length) {
    const e = file.shift(); if (e.son) { Voix.sonner(oc, e.son, e.t, e.v); continue; } if (!e.dire || !o.voix) continue;
    if (e.t < libre) { const t = libre + .15; if (e.fin === undefined || t <= e.fin) { e.t = t; let k = 0; while (k < file.length && file[k].t <= t) k++; file.splice(k, 0, e); } continue; }
    let t = e.t; const l = Voix.phrases(e.dire).map((p) => buf.get(p)).filter(Boolean); if (!l.length) continue;
    for (const b of l) { const s = oc.createBufferSource(); s.buffer = b; s.connect(oc.destination); s.start(t); t += b.duration + .06; } paroles.push([e.t, t]); libre = t;
  }
  await Ambiance.graver(oc, T, ev.filter((e) => e.r), paroles, o.fond); return wav((await oc.startRendering()).getChannelData(0), hz);
}
const muette = URL.createObjectURL(wav(new Float32Array(HZ / 4), HZ));
return { possible, graver, mobile, muette };
})();
