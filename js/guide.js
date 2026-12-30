// Programme de souffle sur huit semaines, état noté avant et après une séance, et séances qui font le plus de bien.
window.Guide = (() => {
const $ = (i) => document.getElementById(i), S = Seances.S, ec = (t) => String(t).replace(/[&<"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '"': '&quot;' }[c])), f1 = (v) => (Math.round(v * 10) / 10).toFixed(1).replace('.', ',').replace(',0', '');
let api = null; const E = (k, v) => window.suite.etat(k, v), nom = (id) => Seances.nom(id);

// ---------- Programme de souffle ----------
// une séance par jour, dans l'ordre ; un jour sauté ne fait rien perdre. Chaque semaine s'ouvre sur la pause de contrôle.
const SEM = [
  ['Se poser', 'Le ventre bouge, l\'expiration s\'allonge.', 'r_pause p_ventre r_tri r_soupir r_tri p_ventre coh'],
  ['Le carré', 'Quatre temps égaux, de trois à quatre secondes.', 'r_pause r_carre coh r_carre r_levres r_carre r_soupir'],
  ['Premiers pas Buteyko', 'Par le nez, un peu moins, avec de courtes pauses.', 'r_pause r_petites r_leger r_nez r_petites r_leger coh'],
  ['Allonger le carré', 'Cinq puis six secondes, et une première marche.', 'r_pause r_carre2 r_petites r_leger r_carre2 r_marche p_nadi'],
  ['Souffle réduit', 'Respirer plus petit, sans jamais forcer.', 'r_pause r_reduit r_nez r_reduit r_marche r_nuit coh'],
  ['Buteyko au quotidien', 'Assis, en marchant, puis le soir.', 'r_pause r_reduit r_marche r_leger r_reduit r_marche r_nuit'],
  ['Consolider', 'Tu gardes ce qui te réussit.', 'r_pause r_carre2 r_reduit p_ujj r_marche r_frais r_nuit'],
  ['Autonomie', 'Un peu de tout, et ta dernière mesure.', 'r_pause r_reduit p_nadi r_marche r_carre2 r_reduit r_pause']];
const WIM = [
  ['Découvrir Wim Hof', 'Les deux premiers paliers, allongé, entre des jours calmes.', 'r_pause r_wim1 coh r_wim1 r_reduit r_wim2 r_soupir'],
  ['Wim Hof, un palier de plus', 'Le troisième palier, puis ta dernière mesure.', 'r_pause r_wim2 coh r_wim3 r_reduit r_wim3 r_pause']];
const semaines = () => [...SEM.slice(0, 6), ...(E('wim') ? WIM : SEM.slice(6))], suiteS = () => semaines().flatMap((x) => x[2].split(' '));
const plus1 = (k) => { const d = api.day0(k); d.setDate(d.getDate() + 1); return api.iso(d); };
// où en est la personne : recalculé à partir des séances faites, donc juste aussi après une synchronisation
function ou() {
  const de = E('psf'); if (!de) return null; const l = suiteS(), t = api.aj(), sauts = E('psaut'), D = api.done(); let n = 0, auj = '';
  for (let d = de; d <= t && n < l.length; d = plus1(d)) { n = Math.min(l.length, n + sauts.filter((x) => x.startsWith(d + '#')).length); if (n < l.length && (D[d] || []).includes(l[n])) { if (d === t) auj = l[n]; n++; } }
  return { n, l, auj, fini: n >= l.length, s: Math.min(7, Math.floor((auj ? n - 1 : n) / 7)), id: l[n] };
}
const barre = (o) => `<div class="s8" role="img" aria-label="${o.n} séances faites sur ${o.l.length}">${semaines().map((_, k) => `<i><b style="width:${Math.max(0, Math.min(1, (o.n - k * 7) / 7)) * 100}%"></b></i>`).join('')}</div>`;
const liste = (o) => `<ol class="s8l">${semaines().map(([n, t, x], k) => `<li${o && !o.fini && k === o.s ? ' aria-current="step"' : ''}><b>${k + 1}. ${n}</b><span>${t}</span><small>${[...new Set(x.split(' '))].map((i) => ec(nom(i))).join(', ')}</small></li>`).join('')}</ol>`;
const wim = (o) => !o || o.n < 42 ? `<label class="cb"><input type="checkbox" data-g="wim"${E('wim') ? ' checked' : ''}><span>Finir par Wim Hof<small class="mute" style="display:block">Semaines 7 et 8. Toujours allongé, jamais dans l'eau ni en conduisant.</small></span></label>` : '';
function programme() {
  const o = ou(), c = window.Plus.pauses();
  if (!o) return `<div class="fiche" id="psf"><h3>Programme de souffle, 8 semaines</h3><p>Une séance de 5 à 13 minutes par jour, du souffle calme au carré, puis à Buteyko. L'application choisit pour toi, et tu vois ta pause progresser.</p><p class="mute">Un jour sauté ne fait rien perdre : tu reprends où tu en étais.</p>${wim()}<div class="rpr"><button class="btn" data-g="go">Commencer le programme</button></div><details class="avis"><summary>Voir les huit semaines</summary>${liste()}</details></div>`;
  return `<div class="fiche" id="psf"><h3>${o.fini ? 'Programme de souffle terminé' : `Programme de souffle, semaine ${o.s + 1} sur 8`}</h3>${barre(o)}${o.fini ? '<p>Bravo. Garde une ou deux séances qui te plaisent, et mesure ta pause une fois par semaine.</p>' : `<p><b>${semaines()[o.s][0]}.</b> ${semaines()[o.s][1]}</p>${o.auj ? `<p>C'est fait pour aujourd'hui. Demain : ${ec(nom(o.id))}.</p>` : Choix.lignes([o.id])}`}<div class="rpr">${o.fini ? '<button class="btn2" data-g="re">Recommencer</button>' : o.auj ? '' : '<button class="btn2" data-g="saut">Passer cette séance</button>'}</div>${c ? `<div class="cou">${c}</div>` : ''}<details class="avis"><summary>Les huit semaines et les réglages</summary>${liste(o)}${wim(o)}${o.fini ? '' : '<button class="btn2" data-g="stop">Arrêter le programme</button>'}</details></div>`;
}
// ligne de l'accueil : la séance du jour, prête à lancer
function jour() { const o = ou(); if (!o || o.fini) return ''; return `<div class="pgj"><p class="pgt"><b>Souffle, semaine ${o.s + 1} sur 8</b><button type="button" class="lien" data-g="voir">Le programme</button></p>${o.auj ? `<p class="mute">C'est fait pour aujourd'hui. Demain : ${ec(nom(o.id))}.</p>` : Choix.lignes([o.id])}</div>`; }

// ---------- Avant et après ----------
// str : calme, ene : énergie, gene : gêne ; le même geste avant et après, et l'écart dit ce que la séance apporte
const Q = { str: ['Ton calme', 1, 5, 1, 'de calme'], ene: ['Ton énergie', 1, 5, 1, 'd\'énergie'], gene: ['Ta gêne', 0, 4, -1, 'de gêne'] };
const quoi = (ids) => { const h = ids.map((k) => k === 'z_sacro' ? 'mouv' : S[k].h); return h.every((x) => /ene|pds/.test(x)) ? 'ene' : h.some((x) => /mouv|dos/.test(x)) ? 'gene' : 'str'; };
let A = null, tA = 0;
const boutons = (q, v, n) => { const [, a, b] = Q[q]; return Array.from({ length: b - a + 1 }, (_, i) => `<button type="button" data-${n}="${a + i}" aria-pressed="${v === a + i}">${a + i}</button>`).join(''); };
function avant(ids, reprise) {
  clearTimeout(tA); const b = $('av0'); b.hidden = true; A = { ids: ids.join('+'), q: quoi(ids), av: null, j: api.aj() }; if (reprise || !+api.G().etat || ids.reduce((a, k) => a + Seances.min(k), 0) < 3) return;
  b.innerHTML = `<span>${Q[A.q][0]}, là ?<small>${A.q === 'gene' ? '0 : aucune' : '5 : le mieux'}</small></span><div role="group" aria-label="${Q[A.q][0]} avant la séance, de ${Q[A.q][1]} à ${Q[A.q][2]}">${boutons(A.q, null, 'av')}</div>`; b.hidden = false; tA = setTimeout(() => { b.hidden = true; }, 25000);
}
const garde = (ap) => { const T = E('aa'), d = { ...T[A.j] }; d[A.ids] = [A.q, A.av, ap]; E('aa', { ...T, [A.j]: d }); };
const phrase = (ap) => { const [n, , , s] = Q[A.q], e = (ap - A.av) * s; return `${n} : ${A.av} avant, ${ap} après. ${e > 0 ? 'Cette séance t\'a fait du bien.' : e < 0 ? 'C\'est noté, sans jugement : un jour n\'en dit pas long.' : 'Pas de changement aujourd\'hui.'}`; };
// à la fin : la gêne a sa question ; le calme et l'énergie passent par la note habituelle
function apres() { const z = $('zx'); $('av0').hidden = true; clearTimeout(tA); z.hidden = !A || A.av == null; if (z.hidden) return; z.innerHTML = A.q === 'gene' ? `<b>Ta gêne, là, maintenant ? 0 veut dire aucune.</b><div class="nt" role="group" aria-label="Ta gêne après la séance, de 0 à 4">${boutons('gene', null, 'ap')}</div><p role="status"></p>` : '<p role="status"></p>'; }
function note(q, v) { if (!A || A.av == null || A.q !== q) return; garde(v); $('zx').querySelector('p').textContent = phrase(v); }
const fermer = () => { clearTimeout(tA); $('av0').hidden = true; A = null; };

// moyenne des écarts, à partir de deux fois
function bien() {
  const o = {}; for (const d of Object.values(E('aa'))) for (const [k, [q, a, b]] of Object.entries(d)) { if (b == null || !k.split('+').every((i) => S[i])) continue; const c = o[k + q] ||= { k, q, e: [] }; c.e.push((b - a) * Q[q][3]); }
  const l = Object.values(o).map((x) => ({ ...x, n: x.e.length, m: x.e.reduce((a, b) => a + b, 0) / x.e.length })); return { tout: l.reduce((a, x) => a + x.n, 0), l: l.filter((x) => x.n > 1 && x.m >= .3).sort((a, b) => b.m - a.m || b.n - a.n).slice(0, 5) };
}
function bienH() { const b = bien(); if (!b.l.length) return `<p class="mute">${b.tout ? `${b.tout} séance${b.tout > 1 ? 's' : ''} notée${b.tout > 1 ? 's' : ''} avant et après. Il en faut deux de la même pour comparer.` : 'Au début d\'une séance, touche un chiffre pour dire comment tu te sens. Refais-le à la fin : ici, tu verras ce qui te réussit le mieux.'}</p>`;
  return `<div class="lgs">${b.l.map((x) => { const l = x.k.split('+'); return `<div class="lg"><button type="button" class="lgo" data-voir="${l[0]}"><img src="img/s/${l[0]}.webp" alt="" loading="lazy" style="background:${Seances.T[S[l[0]].h].c}"><span><b>${l.map((i) => ec(nom(i))).join(', ')}</b><small>${x.q === 'gene' ? 'Gêne en baisse de ' + f1(x.m) : `${f1(x.m)} point${x.m >= 2 ? 's' : ''} ${Q[x.q][4]} en plus`}, sur ${x.n} fois</small></span></button><button type="button" class="lgp" data-part="${l[0]}" aria-label="Commencer : ${ec(nom(l[0]))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13L18.5 12z"/></svg></button></div>`; }).join('')}</div><p class="mute">Écart moyen entre avant et après. C'est une tendance dans tes notes, pas une preuve.</p>`; }

document.addEventListener('click', (e) => { const b = e.target.closest('[data-g],[data-av],[data-ap]'); if (!b || b.tagName !== 'BUTTON') return;
  if (b.dataset.av) { if (!A) return; A.av = +b.dataset.av; garde(null); $('av0').innerHTML = '<span role="status">C\'est noté.</span>'; clearTimeout(tA); tA = setTimeout(() => { $('av0').hidden = true; }, 1200); return; }
  if (b.dataset.ap) { b.parentNode.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b)); return note('gene', +b.dataset.ap); }
  const g = b.dataset.g, t = api.aj(); if (g === 'voir') return api.theme('res', 'psf');
  if (g === 'go' || g === 're') { E('psaut', []); E('psf', t); } if (g === 'saut') { const s = E('psaut'); E('psaut', [...s, t + '#' + s.length]); }
  if (g === 'stop') { if (!b.dataset.ok) { b.dataset.ok = 1; b.textContent = 'Confirmer l\'arrêt'; return; } E('psf', ''); E('psaut', []); }
  api.refaire(); ($('psf')?.querySelector('.lgo,.btn,.btn2') || $('psf'))?.focus?.({ preventScroll: true }); });
document.addEventListener('change', (e) => { if (e.target.dataset?.g === 'wim') { E('wim', +e.target.checked); api.refaire(); $('psf')?.querySelector('[data-g=wim]')?.focus({ preventScroll: true }); } });
return { init(a) { api = a; }, programme, jour, ou, avant, apres, note, fermer, bien, bienH, quoi };
})();
