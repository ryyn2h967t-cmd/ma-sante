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
const wim = (o) => !o || o.n < 42 ? `<label class="cb"><input type="checkbox" data-gu="wim"${E('wim') ? ' checked' : ''}><span>Finir par Wim Hof<small class="mute" style="display:block">Semaines 7 et 8. Toujours allongé, jamais dans l'eau ni en conduisant.</small></span></label>` : '';
function programme() {
  const o = ou(), c = window.Plus.pauses();
  if (!o) return `<div class="fiche" id="psf"><h3>Programme de souffle, 8 semaines</h3><p>Une séance de 5 à 13 minutes par jour, du souffle calme au carré, puis à Buteyko. L'application choisit pour toi, et tu vois ta pause progresser.</p><p class="mute">Un jour sauté ne fait rien perdre : tu reprends où tu en étais.</p>${wim()}<div class="rpr"><button class="btn" data-gu="go">Commencer le programme</button></div><details class="avis"><summary>Voir les huit semaines</summary>${liste()}</details></div>`;
  return `<div class="fiche" id="psf"><h3>${o.fini ? 'Programme de souffle terminé' : `Programme de souffle, semaine ${o.s + 1} sur 8`}</h3>${barre(o)}${o.fini ? '<p>Bravo. Garde une ou deux séances qui te plaisent, et mesure ta pause une fois par semaine.</p>' : `<p><b>${semaines()[o.s][0]}.</b> ${semaines()[o.s][1]}</p>${o.auj ? `<p>C'est fait pour aujourd'hui. Demain : ${ec(nom(o.id))}.</p>` : Choix.lignes([o.id])}`}<div class="rpr">${o.fini ? '<button class="btn2" data-gu="re">Recommencer</button>' : o.auj ? '' : '<button class="btn2" data-gu="saut">Passer cette séance</button>'}</div>${c ? `<div class="cou">${c}</div>` : ''}<details class="avis"><summary>Les huit semaines et les réglages</summary>${liste(o)}${wim(o)}${o.fini ? '' : '<button class="btn2" data-gu="stop">Arrêter le programme</button>'}</details></div>`;
}
// ---------- Force du centre ----------
const PAL = ['Réveiller', 'Tenir le bassin', 'Allonger', 'Porter'], MES = { dos: 'Dos collé au sol', pla: 'Planche sur les genoux' }, LOT = 12, jours = (a, b) => Math.round((api.day0(b) - api.day0(a)) / 864e5);
function centreOu() { const v = E('cen'); if (!v) return null; const [de, n] = v.split('|'), t = api.aj(), id = 'cen' + n, D = api.done(), l = Object.keys(D).filter((d) => D[d].some((k) => /^cen\d$/.test(k))).sort(), fait = l.filter((d) => d >= de && D[d].includes(id)).length, T = Object.keys(E('ct')).sort(), der = l.at(-1), aa = E('aa'), g = l.slice(-3).map((d) => Object.entries(aa[d] || {}).find(([k, x]) => /(^|\+)cen\d(\+|$)/.test(k) && x[0] === 'gene' && x[2] != null)?.[1]).filter(Boolean);
  return { n: +n, id, fait, plein: fait >= LOT, ec: der ? jours(der, t) : 99, test: !T.length || jours(T.at(-1), t) >= 28, T, mal: g.filter((x) => x[2] > x[1]).length > 1 }; }
const mesures = (T) => { const C = E('ct'), l = T.slice(-6), sec = (v) => v + ' s'; return l.length ? `<h3>Tes tests</h3><div class="tab">${Object.keys(MES).map((k) => { const x = l.filter((d) => C[d][k]); if (!x.length) return ''; const a = C[x[0]][k], b = C[x.at(-1)][k]; return `<div><span>${MES[k]}</span><b>${sec(b)}</b>${x.length > 1 ? `<em class="${b > a ? 'mieux' : ''}">${b === a ? 'stable' : (b > a ? '+' : '−') + Math.abs(b - a) + ' s'}</em>` : ''}</div>`; }).join('')}</div><p class="mute">Dernier test le ${api.fd(T.at(-1))}.</p>` : ''; };
const etatC = (o) => o.ec === 0 ? 'C\'est fait pour aujourd\'hui. Laisse un jour de repos avant la prochaine.' : o.ec === 1 ? 'Tu l\'as faite hier : aujourd\'hui, repos.' : '';
function centre() {
  const o = centreOu(), det = `<details class="avis"><summary>Les quatre paliers</summary><ol class="s8l">${PAL.map((n, k) => `<li${o?.n === k + 1 ? ' aria-current="step"' : ''}><b>${k + 1}. ${n}</b><span>${ec(S['cen' + (k + 1)].d)}</span></li>`).join('')}</ol>${o ? '<button class="btn2" data-gu="cstop">Arrêter le programme</button>' : ''}</details>`;
  if (!o) return `<div class="fiche" id="pcen"><h3>Force du centre, 4 paliers</h3><p>Des abdos profonds qui tiennent le bassin et déchargent les genoux. Trois séances de 6 à 10 minutes par semaine, et un petit test chaque mois.</p><p class="mute">Compte environ un mois par palier. Rien ne monte tout seul : c'est toi qui décides.</p><div class="rpr"><button class="btn" data-gu="cgo">Commencer au palier 1</button></div>${det}</div>`;
  return `<div class="fiche" id="pcen"><h3>Force du centre, palier ${o.n} sur 4</h3><div class="s8 s4" role="img" aria-label="${Math.min(o.fait, LOT)} séances faites sur ${LOT} à ce palier">${PAL.map((_, k) => `<i><b style="width:${k + 1 < o.n ? 100 : k + 1 === o.n ? Math.min(1, o.fait / LOT) * 100 : 0}%"></b></i>`).join('')}</div><p><b>${PAL[o.n - 1]}.</b> ${Math.min(o.fait, LOT)} séance${o.fait > 1 ? 's' : ''} sur ${LOT}.</p>${o.mal ? `<p>La gêne monte après ces séances. ${o.n > 1 ? 'Reviens au palier d\'avant' : 'Fais des gestes plus petits, ou une pause'}, et parles-en à un professionnel de santé.</p>` : ''}${o.test ? `<p><b>C'est le moment du petit test.</b></p>${Choix.lignes(['cen_t'])}` : ''}${etatC(o) ? `<p>${etatC(o)}</p>` : ''}${Choix.lignes([o.id])}${o.plein ? `<p>${LOT} séances faites, bravo. ${o.n < 4 ? 'Si tout reste confortable, tu peux monter.' : 'Garde ce palier deux fois par semaine.'}</p>` : ''}<div class="rpr">${o.plein && o.n < 4 && !o.mal ? `<button class="btn" data-gu="c${o.n + 1}">Monter au palier ${o.n + 1}</button>` : ''}${o.plein ? `<button class="btn2" data-gu="c${o.n}">Refaire ce palier</button>` : ''}${o.n > 1 ? `<button class="btn2" data-gu="c${o.n - 1}">Revenir au palier ${o.n - 1}</button>` : ''}</div>${mesures(o.T)}${det}</div>`;
}

// ---------- Mes enchaînements ----------
const lireS = () => E('en').map((v) => { const [n, l] = v.split('|'); return { v, n, ids: l.split(',') }; }), dur = (l) => l.reduce((a, k) => a + api.min(k), 0), JOUER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13L18.5 12z"/></svg>';
const rangS = (x, i, edit) => `<div class="lg"><button type="button" class="lgo" data-gu="${edit ? 'emod' : 'evoir'}" data-i="${i}"${edit ? ` aria-label="Modifier ${ec(x.n)}"` : ''}><img src="img/s/${x.ids[0]}.webp" alt="" loading="lazy" style="background:${Seances.T[S[x.ids[0]].h].c}"><span><b>${ec(x.n)}</b><small>${dur(x.ids)} min · ${x.ids.map((k) => ec(nom(k))).join(', ')}</small></span></button>${edit ? `<button type="button" class="lien" data-gu="esup" data-i="${i}">Supprimer</button>` : ''}<button type="button" class="lgp" data-gu="ejoue" data-i="${i}" aria-label="Commencer : ${ec(x.n)}">${JOUER}</button></div>`;
const suites = () => { const l = lireS(); return l.length ? `<h3>Mes enchaînements</h3><div class="lgs">${l.map((x, i) => rangS(x, i, 1)).join('')}</div>` : ''; };
// la suite en cours : ordre à changer, puis à garder sous un nom
let mod = '', brouillon = null, gardee = false;
const oublie = () => { mod = ''; brouillon = null; };
// un numéro libre pour un enchaînement sans nom
const libreN = (L) => { let i = 1; while (L.some((x) => x.split('|')[0] === 'Mon enchaînement ' + i)) i++; return 'Mon enchaînement ' + i; };
document.addEventListener('input', (e) => { if (e.target.id === 'enn') brouillon = e.target.value; });
const ordre = (p) => { if (!p.length) oublie(); return p.length < 2 ? '' : `<h3>Ta suite, dans l'ordre</h3><ol class="ord">${p.map((k, i) => `<li><b>${i + 1}</b><span>${ec(nom(k))}<small>${api.min(k)} min</small></span><button type="button" data-o="-${i}" aria-label="Monter ${ec(nom(k))}"${i ? '' : ' disabled'}>↑</button><button type="button" data-o="+${i}" aria-label="Descendre ${ec(nom(k))}"${i < p.length - 1 ? '' : ' disabled'}>↓</button><button type="button" data-o="x${i}" aria-label="Retirer ${ec(nom(k))}">✕</button></li>`).join('')}</ol><form id="ens" class="f"><label>Nom de cet enchaînement<input id="enn" maxlength="40" autocomplete="off" value="${ec(brouillon ?? (mod ? mod.split('|')[0] : ''))}" placeholder="Par exemple : Mon soir"></label><button class="btn2">${mod ? 'Enregistrer' : 'Garder'}</button></form><p id="enm" role="status" class="mute"></p>`; };
const bouge = (p, o) => { const l = [...p], i = +o.slice(1); if (o[0] === 'x') l.splice(i, 1); else { const j = i + (o[0] === '+' ? 1 : -1); if (j >= 0 && j < l.length) [l[i], l[j]] = [l[j], l[i]]; } return l; };
document.addEventListener('submit', (e) => { if (e.target.id !== 'ens') return; e.preventDefault(); const L = E('en'), n = ($('enn').value.replace(/[|\s]+/g, ' ').trim() || libreN(L)).slice(0, 40), v = n + '|' + api.pick().join(','), i = L.indexOf(mod), k = i; if (L.some((x, j) => j !== i && x.split('|')[0].toLowerCase() === n.toLowerCase())) { $('enm').textContent = `« ${n} » existe déjà : choisis un autre nom.`; $('enn').focus(); return; } if (k < 0 && L.length >= 30) { $('enm').textContent = 'Tu as déjà trente enchaînements : supprimes-en un d\'abord.'; return; }
  E('en', k >= 0 ? L.map((x, j) => j === k ? v : x) : [...L, v]); oublie(); gardee = true; api.refaire(); const m = $('enm'); if (m) m.textContent = `« ${n} » est gardé. Il t'attend aussi dans Aujourd'hui.`; });

// accueil : enchaînements et programmes en cours, prêts à lancer
function jour() { const l = lireS(), c = centreOu(), id = c && (c.test ? 'cen_t' : c.id); return `<div class="pgj"><p class="pgt"><b>Méditation du jour</b></p>${Choix.lignes(['medite'])}${(api.done()[api.aj()] || []).includes('medite') ? '<p class="mute">C\'est fait pour aujourd\'hui.</p>' : ''}</div><div class="pgj"><p class="pgt"><b>${l.length ? 'Mes enchaînements' : ''}</b><button type="button" class="lien" data-gu="enouv">${l.length ? 'Composer' : 'Composer un enchaînement'}</button></p>${l.length ? `<div class="lgs">${l.map((x, i) => rangS(x, i)).join('')}</div>` : ''}</div>${jourS()}${c ? `<div class="pgj"><p class="pgt"><b>Force du centre, palier ${c.n} sur 4</b><button type="button" class="lien" data-gu="cvoir">Le programme</button></p>${etatC(c) ? `<p class="mute">${etatC(c)}</p>` : Choix.lignes([id])}</div>` : ''}`; }
// la séance de souffle du jour
function jourS() { const o = ou(); if (!o || o.fini) return ''; return `<div class="pgj"><p class="pgt"><b>Souffle, semaine ${o.s + 1} sur 8</b><button type="button" class="lien" data-gu="voir">Le programme</button></p>${o.auj ? `<p class="mute">C'est fait pour aujourd'hui. Demain : ${ec(nom(o.id))}.</p>` : Choix.lignes([o.id])}</div>`; }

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
  return `<div class="lgs">${b.l.map((x) => { const l = x.k.split('+'); return `<div class="lg"><button type="button" class="lgo" data-gu="bvoir" data-ids="${x.k}"><img src="img/s/${l[0]}.webp" alt="" loading="lazy" style="background:${Seances.T[S[l[0]].h].c}"><span><b>${l.map((i) => ec(nom(i))).join(', ')}</b><small>${x.q === 'gene' ? 'Gêne en baisse de ' + f1(x.m) : `${f1(x.m)} point${x.m >= 2 ? 's' : ''} ${Q[x.q][4]} en plus`}, sur ${x.n} fois</small></span></button><button type="button" class="lgp" data-gu="bjoue" data-ids="${x.k}" aria-label="Commencer : ${l.map((i) => ec(nom(i))).join(', ')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13L18.5 12z"/></svg></button></div>`; }).join('')}</div><p class="mute">Écart moyen entre avant et après. C'est une tendance dans tes notes, pas une preuve.</p>`; }

document.addEventListener('click', (e) => { const b = e.target.closest('[data-gu],[data-av],[data-ap]'); if (!b || b.tagName !== 'BUTTON') return;
  if (b.dataset.av) { if (!A) return; A.av = +b.dataset.av; garde(null); $('av0').innerHTML = '<span role="status">C\'est noté.</span>'; clearTimeout(tA); tA = setTimeout(() => { $('av0').hidden = true; }, 1200); return; }
  if (b.dataset.ap) { b.parentNode.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b)); return note('gene', +b.dataset.ap); }
  const g = b.dataset.gu, t = api.aj(); if (g === 'voir') return api.theme('res', 'psf'); if (g === 'cvoir') return api.theme('mouv', 'pcen');
  if (g[0] === 'b') { const l = b.dataset.ids.split('+'), n = l.map(nom).join(', '); return g === 'bjoue' ? api.lance(l.length > 1 ? 'Séance libre' : n, l) : api.voirF(l.length > 1 ? 'Séance libre' : n, l); }
  if (g[0] === 'e') { const x = lireS()[+b.dataset.i]; if (g === 'enouv') { if (gardee || mod) api.pick([]); gardee = false; oublie(); return api.libre(); } if (!x) return; if (g === 'ejoue') return api.lance(x.n, x.ids); if (g === 'evoir') return api.voirF(x.n, x.ids); if (g === 'emod') { oublie(); gardee = false; mod = x.v; api.pick(x.ids); api.libre(); return $('enn')?.scrollIntoView({ block: 'center' }); }
    if (!b.dataset.ok) { b.dataset.ok = 1; b.textContent = 'Confirmer'; return; } E('en', E('en').filter((v) => v !== x.v)); if (mod === x.v) oublie(); return api.refaire(); }
  if (g[0] === 'c') { if (g === 'cstop' && !b.dataset.ok) { b.dataset.ok = 1; b.textContent = 'Confirmer l\'arrêt'; return; } { const n = g === 'cgo' ? '1' : g[1]; E('cen', g === 'cstop' ? '' : ((api.done()[t] || []).includes('cen' + n) && E('cen') ? plus1(t) : t) + '|' + n); } api.refaire(); return ($('pcen')?.querySelector('.lgo,.btn') || $('pcen'))?.focus?.({ preventScroll: true }); }
  if (g === 'go' || g === 're') { E('psaut', []); E('psf', t); } if (g === 'saut') { const s = E('psaut'); E('psaut', [...s, t + '#' + s.length]); }
  if (g === 'stop') { if (!b.dataset.ok) { b.dataset.ok = 1; b.textContent = 'Confirmer l\'arrêt'; return; } E('psf', ''); E('psaut', []); }
  api.refaire(); ($('psf')?.querySelector('.lgo,.btn,.btn2') || $('psf'))?.focus?.({ preventScroll: true }); });
document.addEventListener('change', (e) => { if (e.target.dataset?.gu === 'wim') { E('wim', +e.target.checked); api.refaire(); $('psf')?.querySelector('[data-gu=wim]')?.focus({ preventScroll: true }); } });
return { init(a) { api = a; }, centre, suites, ordre, bouge, programme, jour, ou, avant, apres, note, fermer, bien, bienH, quoi };
})();
