// Fiche à montrer à un professionnel de santé : gêne notée, séances et exercices faits, en une ou deux pages.
// Tout est calculé et mis en page sur l'appareil ; rien n'est envoyé tant que la personne ne transmet pas le fichier.
window.Fiche = (() => {
const f1 = (v) => (Math.round(v * 10) / 10).toFixed(1).replace('.', ','), moy = (l) => l.reduce((a, b) => a + b, 0) / l.length, s = (n) => n > 1 ? 's' : '';
const QUOI = { sac: 'Bas du dos', gen: 'Genoux' }, COUL = { sac: [.70, .33, .16], gen: [.05, .45, .50] };
// c : { aj, plus, fd, jours(d) -> séances faites, note(d) -> notes, etapes(id, d), nom(id, d), min(id, d), theme(id), sic, ec, si, doux, gene(q), tests, question }
function donnees(c, sem) {
  const z = c.aj(), a = c.plus(z, 1 - sem * 7), J = [], se = {}, ex = {}, r = { a, z, sem, sic: c.sic, si: c.si, doux: c.doux, ec: c.ec, tests: c.tests, question: c.question, n: 0, j: 0, min: 0, notes: { sac: [], gen: [] } };
  for (let d = a, k = 0; k < sem * 7; k++, d = c.plus(d, 1)) { const f = c.jours(d), n = c.note(d) || {}; J.push(d); r.j += !!f.length;
    for (const id of f) { const m = c.min(id, d), o = se[id] ||= { n: c.nom(id, d), x: 0, m: 0 }; o.x++; o.m += m; r.n++; r.min += m; if (!/^(mouv|dos|pds|ene)$/.test(c.theme(id))) continue; const vus = new Set();
      for (const e of c.etapes(id, d)) { if (e.prep || !(e.lib || e.mv) || vus.has(e.n)) continue; vus.add(e.n); const q = ex[e.n] ||= { n: e.n, x: 0, s: 0 }; q.x++; q.s += e.d; } }
    for (const q in r.notes) if (n[q] != null) r.notes[q].push({ d, k, v: n[q] }); }
  r.seances = Object.values(se).sort((x, y) => y.x - x.x || y.m - x.m); r.ex = Object.values(ex).sort((x, y) => y.x - x.x || y.s - x.s); r.lien = { sac: c.gene('sac'), gen: c.gene('gen') }; r.fd = c.fd; r.jours = J.length; return r;
}
const cote = (r) => r.sic === 'g' ? ', plutôt à gauche' : r.sic === 'd' ? ', plutôt à droite' : '';
// le contenu, une seule fois : l'aperçu et le fichier disent la même chose
function contenu(r) {
  const o = [], b = (t, x, y) => o.push({ t, x, y });
  b('h1', 'Fiche de suivi'); b('p', `Du ${r.fd(r.a)} au ${r.fd(r.z)}, soit ${r.sem} semaines. Les gênes sont notées par la personne, de 0 (aucune) à 10 (la pire).`);
  if (r.question) { b('h2', 'Mes questions'); b('p', r.question); }
  for (const q of ['sac', 'gen']) { const l = r.notes[q]; b('h2', QUOI[q] + (q === 'sac' ? cote(r) : '')); if (!l.length) { b('p', 'Aucune gêne notée sur cette période.'); continue; }
    const v = l.map((x) => x.v), m = Math.max(...v), p = l.filter((x) => x.v === m).map((x) => r.fd(x.d).replace(/ \d{4}$/, '')), h = v.filter((x) => x >= 4).length;
    b('tab', [['Gêne moyenne', `${f1(moy(v))} sur 10`], ['Gêne la plus forte', `${m} sur 10${m ? `, le ${p.at(-1)}` : ''}`], ['Jours à 4 ou plus', `${h} sur ${l.length} jour${s(l.length)} noté${s(l.length)}`]]); if (l.length > 1) b('courbe', q, l);
    const g = r.lien[q], li = (x) => [x.n, `${f1(x.a)} contre ${f1(x.b)}`]; if (g.plus.length) { b('h3', 'Plus de gêne autour de ces séances'); b('tab', g.plus.map(li)); } if (g.moins.length) { b('h3', 'Moins de gêne autour de ces séances'); b('tab', g.moins.map(li)); }
    if (g.plus.length || g.moins.length) b('n', 'Moyenne le jour même et le lendemain, contre les autres jours, sur les six derniers mois. Un simple rapprochement, pas une cause.'); }
  b('h2', 'Séances faites'); if (!r.n) b('p', 'Aucune séance sur cette période.'); else { b('p', `${r.n} séance${s(r.n)} sur ${r.j} jour${s(r.j)}, environ ${r.min >= 60 ? Math.floor(r.min / 60) + ' h ' + String(r.min % 60).padStart(2, '0') : r.min + ' min'}.`); b('tab', r.seances.slice(0, 12).map((x) => [x.n, `${x.x} fois`])); if (r.seances.length > 12) b('n', `Et ${r.seances.length - 12} autre${s(r.seances.length - 12)}.`); }
  if (r.ex.length) { b('h2', 'Exercices les plus faits'); b('tab', r.ex.slice(0, 16).map((x) => [x.n, `${x.x} fois, ${Math.max(1, Math.round(x.s / 60))} min`])); b('n', 'Reconstitué à partir du programme de chaque séance avec les réglages actuels. Un exercice passé ou remplacé peut y figurer.'); }
  const g = [r.si && 'séances adaptées à un bassin fragile', r.doux && 'séances du matin douces pour les genoux', r.ec.length && 'mouvements écartés : ' + r.ec.join(', ')].filter(Boolean); if (g.length) { b('h2', 'Réglages'); b('p', g.join(' ; ').replace(/^./, (x) => x.toUpperCase()) + '.'); }
  if (r.tests.length) { b('h2', 'Mesures'); b('tab', r.tests); }
  b('n', 'Calculé par l\'application à partir de ce qui y a été noté. Cette fiche ne pose aucun diagnostic.'); return o;
}
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), hex = (c) => '#' + c.map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('');
function html(r) {
  return contenu(r).map(({ t, x, y }) => t === 'tab' ? `<div class="tab">${x.map(([a, b]) => `<div><span>${esc(a)}</span><b>${esc(b)}</b></div>`).join('')}</div>` : t === 'courbe' ? `<svg class="kc" viewBox="0 0 500 130" role="img" aria-label="Gêne notée jour après jour, de ${Math.min(...y.map((p) => p.v))} à ${Math.max(...y.map((p) => p.v))} sur 10">${[0, 5, 10].map((v) => `<path d="M26 ${110 - v * 10}H494"/><text x="18" y="${114 - v * 10}" text-anchor="end">${v}</text>`).join('')}<polyline points="${y.map((p) => pt(p, r, 26, 468).map((q, i) => i ? 110 - q * 10 : q).join(',')).join(' ')}" stroke="${hex(COUL[x])}"/>${y.map((p) => `<circle cx="${pt(p, r, 26, 468)[0]}" cy="${110 - p.v * 10}" r="3.4" fill="${hex(COUL[x])}"/>`).join('')}<text x="26" y="127">${esc(r.fd(r.a))}</text><text x="494" y="127" text-anchor="end">${esc(r.fd(r.z))}</text></svg>` : t === 'n' ? `<p class="mute">${esc(x)}</p>` : `<${t === 'h1' ? 'h3 class="kt"' : t === 'h2' ? 'h4' : t === 'h3' ? 'h5' : 'p'}>${esc(x)}</${t === 'h1' ? 'h3' : t === 'h2' ? 'h4' : t === 'h3' ? 'h5' : 'p'}>`).join('');
}
const pt = (p, r, x0, l) => [Math.round((x0 + p.k / (r.jours - 1) * l) * 10) / 10, p.v];
// ---------- PDF A4, sans bibliothèque : polices Helvetica du lecteur, caractères français ----------
const LG = '278 278 355 556 556 889 667 191 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 278 278 584 584 584 556 1015 667 667 722 722 667 611 778 722 278 500 667 556 833 722 778 667 778 722 667 611 722 667 944 667 667 611 278 278 278 469 556 333 556 556 500 556 556 278 556 556 222 222 500 222 833 556 556 556 556 333 500 278 556 500 722 500 500 500 334 260 334 584'.split(' ').map(Number);
const LB = '278 333 474 556 556 889 722 238 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 333 333 584 584 584 611 975 722 722 722 722 667 611 778 722 278 556 722 611 833 722 778 667 778 722 667 611 722 667 944 667 667 611 333 278 333 584 556 333 556 611 556 611 556 333 611 611 278 278 556 278 889 611 611 611 611 389 556 333 611 556 778 556 556 500 389 280 389 584'.split(' ').map(Number);
const SPEC = { '’': 0x92, '‘': 0x91, '“': 0x93, '”': 0x94, '–': 0x96, '—': 0x97, '…': 0x85, 'œ': 0x9c, 'Œ': 0x8c, '€': 0x80, '−': 0x2d, '\u202f': 0x20, '\u00a0': 0x20 };
const oct = (t) => [...String(t).normalize('NFC')].map((c) => SPEC[c] ?? (c.charCodeAt(0) < 256 && c.length === 1 ? c.charCodeAt(0) : 0x3f)), larg = (t, z, g) => [...String(t).normalize('NFC')].reduce((a, c) => { const b = c.normalize('NFD').charCodeAt(0); return a + ((g ? LB : LG)[b - 32] || (/[œŒ—…]/.test(c) ? 1000 : 556)); }, 0) * z / 1000;
function pdf(r) {
  const H = 842, X = 48, L = 499, pages = []; let p = null, y = 0; const page = () => { p = []; pages.push(p); y = H - 52; }, place = (h) => { if (y - h < 48) page(); }, n = (v) => Math.round(v * 100) / 100;
  const ecr = (t, x, yy, z, g, c = [.09, .16, .19]) => p.push(`BT ${c.join(' ')} rg /F${g ? 2 : 1} ${z} Tf ${n(x)} ${n(yy)} Td (${oct(t).map((k) => k === 40 || k === 41 || k === 92 ? '\\' + String.fromCharCode(k) : k > 126 || k < 32 ? '\\' + k.toString(8).padStart(3, '0') : String.fromCharCode(k)).join('')}) Tj ET`);
  const trait = (x1, y1, x2, y2, c, w) => p.push(`${c.join(' ')} RG ${w} w ${n(x1)} ${n(y1)} m ${n(x2)} ${n(y2)} l S`), couper = (t, z, l, g) => { const o = []; for (const par of String(t).split('\n')) { let c = ''; for (let m of par.split(' ')) { while (larg(m, z, g) > l) { let k = m.length; while (larg(m.slice(0, k), z, g) > l) k--; if (c) { o.push(c); c = ''; } o.push(m.slice(0, k)); m = m.slice(k); } const e = c ? c + ' ' + m : m; if (larg(e, z, g) > l) { o.push(c); c = m; } else c = e; } o.push(c); } return o; };
  const bloc = (t, z, i, g, c) => { for (const l of couper(t, z, L, g)) { place(i); y -= i; ecr(l, X, y, z, g, c); } }, GR = [.38, .45, .48];
  page(); const C = contenu(r); C.forEach(({ t, x, y: d }, k) => {
    if (t === 'h1') { y -= 14; ecr(x, X, y, 22, 1, [.05, .30, .35]); y -= 6; } else if (t === 'h2') { const s2 = C[k + 1]?.t; place(s2 === 'courbe' ? 160 : s2 === 'tab' ? 90 : 60); y -= 30; ecr(x, X, y, 13.5, 1, [.05, .30, .35]); trait(X, y - 6, X + L, y - 6, [.72, .80, .82], .8); y -= 8; }
    else if (t === 'h3') { place(50); y -= 20; ecr(x, X, y, 10.5, 1); y -= 2; } else if (t === 'p') { y -= 3; bloc(x, 10.5, 14.5, 0); } else if (t === 'n') { y -= 4; bloc(x, 8.8, 11.5, 0, GR); }
    else if (t === 'tab') x.forEach(([a, b]) => { const w = larg(b, 10.5, 1), A = couper(a, 10.5, L - w - 16); place(8 + 13 * A.length); A.forEach((l, i) => { y -= i ? 13 : 17; ecr(l, X, y, 10.5, 0); if (!i) ecr(b, X + L - w, y, 10.5, 1); }); trait(X, y - 5, X + L, y - 5, [.88, .91, .92], .5); });
    else if (t === 'courbe') { place(118); const b = y - 104, h = 8.4; [0, 5, 10].forEach((v) => { trait(X + 16, b + v * h, X + L, b + v * h, [.84, .88, .89], .5); ecr(String(v), X + 10 - larg(String(v), 8), b + v * h - 3, 8, 0, GR); }); const q = d.map((e) => pt(e, r, X + 18, L - 20)), c = COUL[x];
      p.push(`${c.join(' ')} RG 1.6 w 1 j ${q.map(([u, v], i) => `${n(u)} ${n(b + v * h)} ${i ? 'l' : 'm'}`).join(' ')} S ${c.join(' ')} rg ${q.map(([u, v]) => { const a = 2.3, e = a * .5523, U = u, W = b + v * h; return `${n(U + a)} ${n(W)} m ${n(U + a)} ${n(W + e)} ${n(U + e)} ${n(W + a)} ${n(U)} ${n(W + a)} c ${n(U - e)} ${n(W + a)} ${n(U - a)} ${n(W + e)} ${n(U - a)} ${n(W)} c ${n(U - a)} ${n(W - e)} ${n(U - e)} ${n(W - a)} ${n(U)} ${n(W - a)} c ${n(U + e)} ${n(W - a)} ${n(U + a)} ${n(W - e)} ${n(U + a)} ${n(W)} c f`; }).join(' ')}`);
      ecr(r.fd(r.a), X + 18, b - 12, 8, 0, GR); const f = r.fd(r.z); ecr(f, X + L - larg(f, 8), b - 12, 8, 0, GR); y = b - 16; } });
  pages.forEach((q, i) => { p = q; const t = `Page ${i + 1} sur ${pages.length}`; ecr(t, X + L - larg(t, 8), 28, 8, 0, GR); });
  const O = ['<</Type/Catalog/Pages 2 0 R/Lang(fr-FR)>>', `<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_, i) => `${6 + 2 * i} 0 R`).join(' ')}]>>`, '<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>', '<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>', '<</Title(Fiche de suivi)/Producer(Ma sant\\351)>>'];
  pages.forEach((q, i) => { const c = q.join('\n'); O.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>>>/Contents ${7 + 2 * i} 0 R>>`, `<</Length ${c.length}>>stream\n${c}\nendstream`); });
  let t = '%PDF-1.4\n'; const pos = O.map((o, i) => { const k = t.length; t += `${i + 1} 0 obj\n${o}\nendobj\n`; return k; }), x = t.length; t += `xref\n0 ${O.length + 1}\n0000000000 65535 f \n${pos.map((k) => String(k).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<</Size ${O.length + 1}/Root 1 0 R/Info 5 0 R>>\nstartxref\n${x}\n%%EOF\n`;
  return Uint8Array.from(t, (c) => c.charCodeAt(0));
}
return { donnees, html, pdf };
})();
