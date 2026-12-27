// Trouver et relancer une séance : recherche par mot ou par besoin, favoris, dernières séances, lignes compactes.
window.Choix = (() => {
const S = Seances.S, T = Seances.T, ec = (t) => String(t).replace(/[&<"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '"': '&quot;' }[c])), plat = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, ' ').trim();
let api = null;
// dans chaque thème, les séances rangées par besoin ; une séance oubliée ici arrive dans « Autres »
const RANGS = {
  acu: [['Chaque jour', ['acup', 'z_matin']], ['Visage et cheveux', ['z_v', 'z_l', 'z_c']], ['Ventre et digestion', ['z_b', 'z_transit']], ['Dos', ['z_sacro']], ['Détente', ['z_d', 'z_calme']], ['Gua sha', ['g_express', 'z_gua', 'g_gonfle', 'g_machoire', 'g_bajoues', 'g_yeux', 'g_nuque', 'g_bras', 'g_coucher']]],
  mouv: [['Ton programme', ['kurma', 'm_kA', 'm_kB']], ['Souplesse et fascias', ['m_fA', 'm_fB', 'm_ps', 'm_is']], ['Force', ['m_ab', 'm_po', 'm_ja', 'm_br']], ['Automassage', ['m_ba']]]
};
// les mots que l'on tape sans qu'ils soient dans le nom de la séance
const MOTS = {
  kurma: 'programme sport souplesse etirement kurmasana', acup: 'soir points relaxation', m_kA: 'yoga tortue souplesse', m_kB: 'yoga tortue souplesse', m_fA: 'etirement souplesse raideur', m_fB: 'etirement souplesse raideur', m_ps: 'hanche etirement bassin lombaires', m_ab: 'gainage ventre transverse abdominaux dos lombaires sacro', m_br: 'muscles biceps epaules bouteilles halteres', m_ja: 'cuisses fessiers muscles genoux', m_po: 'fessiers fesses ischios muscles', m_is: 'ischios jambes etirement souplesse', m_ba: 'massage balle dos pieds tensions',
  z_v: 'machoire joues cou rides', z_c: 'crane massage chute repousse tete', z_b: 'digestion ballonnements colon constipation transit gaz', z_d: 'stress relaxation poignet pied', z_l: 'rides front bouche fermete', z_calme: 'stress anxiete angoisse relaxation', z_matin: 'energie reveil', z_gua: 'visage cou pierre', g_express: 'visage rapide', g_gonfle: 'poches cernes oedeme drainage matin', g_machoire: 'bruxisme dents tensions', g_bajoues: 'ovale menton double menton relachement', g_yeux: 'ecran fatigue front sourcils mal de tete migraine', g_nuque: 'cou epaules torticolis tensions', g_bras: 'souris clavier poignet coude', g_coucher: 'sommeil dormir nuit relaxation',
  bassin: 'sacro iliaque lombaires gainage fessiers mal au dos lumbago', bassin_c: 'sacro iliaque lombaires fessiers mal au dos lumbago rapide', z_sacro: 'sacrum bassin lombaires mal au dos fesse sciatique', z_transit: 'transit digestion ventre intestin toilettes ballonnements',
  dodo: 'dormir sommeil coucher endormir insomnie jambes au mur', reveil: 'insomnie rendormir dormir nuit', tete: 'ruminer penser ecrire carnet insomnie angoisse mental dormir nuit', pause: 'respirer respiration souffle stress angoisse anxiete bureau', sphere: 'meditation visualisation relaxation cristal calme', coh: 'respirer respiration souffle stress coeur anxiete 365', epa: 'trapezes nuque tensions stress', ecran: 'bureau travail yeux ordinateur', nuque: 'cou cervicales torticolis', haut: 'omoplates posture poitrine epaules', mou: 'fatigue energie sieste', doux: 'matin reveil etirement', lum: 'marcher soleil matin dehors', card: 'maigrir gras calories boxe', renf: 'muscles force gainage pompes maigrir', drain: 'lymphe lymphatique ballonnements digestion massage retention', dravis: 'lymphe lymphatique poches cernes gonfle', mar: 'marcher dehors calories maigrir', ventre: 'maigrir gras abdos graisse calories'
};
// ce que contient chaque séance tirée du programme
const DETAIL = { m_kA: 'Vers la posture de la tortue, assis et penché', m_kB: 'Vers la posture de la tortue, hanches ouvertes', m_fA: 'Étirements longs des grandes lignes du corps', m_fB: 'Étirements longs, suite des grandes lignes', m_ps: 'Avant des hanches, après être resté assis', m_ab: 'Transverse, gainage et dos stable', m_br: 'Biceps, épaules et dos, avec deux bouteilles', m_ja: 'Fessiers, côté des hanches et mollets', m_po: 'Fessiers et arrière des cuisses', m_is: 'Avec une sangle, sans tirer sur le genou', m_ba: 'Dos, fessiers et pieds, avec une balle' }, dit = (id) => id === 'kurma' ? api.blocs() : DETAIL[id] || S[id].d;
const VIDES = new Set('de du des d la le les l un une au aux a en et pour mon ma mes mal avoir j ai seance seances'.split(' ')), racine = (w) => w.length > 4 ? w.replace(/(s|x|es)$/, '') : w;
let index = null, lieuJ = '';
function table() { const j = new Date().toDateString(); if (index && lieuJ === j) return index; lieuJ = j; index = Object.keys(S).map((id) => ({ id, n: ' ' + plat(Seances.nom(id)), m: ' ' + plat(MOTS[id] || '') + ' ' + plat((DETAIL[id] || '') + ' ' + S[id].d) + ' ' + plat(T[S[id].h].t) + (S[id].gs ? ' gua sha' : ''), e: ' ' + plat([...new Set(Seances.etapes(id).filter((x) => !x.prep).map((x) => x.n))].join(' ')) })); return index; }
const mots = (q) => { const l = plat(q).split(' ').filter(Boolean), u = l.filter((w) => !VIDES.has(w)); return (u.length ? u : l.length > 1 ? l : l.filter((w) => w.length > 1)).map(racine); };
// séances qui répondent à tous les mots : par le nom d'abord, puis par le besoin ; les étapes seulement si rien d'autre ne convient
function chercher(q) { const w = mots(q); if (!w.length) return [];
  const note = (x, prof) => { let s = 0; for (const m of w) { const c = ' ' + m; s += x.n.includes(c) ? 3 : x.m.includes(c) ? 1 : prof && x.e.includes(c) ? .5 : NaN; } return s; }, trier = (prof) => table().map((x) => [x.id, note(x, prof)]).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]).map((x) => x[0]);
  const l = trier(false); return l.length ? l : trier(true).slice(0, 8); }
// une séance avec des précautions s'ouvre d'abord sur sa fiche, tant qu'elle n'a jamais été faite
const faite = (id) => Object.values(api.done()).some((l) => l.includes(id)), partir = (id) => S[id].av && !faite(id) ? api.voir(id) : api.lancer(id);
const favoris = () => window.suite?.favoris() || [], aime = (id) => favoris().includes(id);
function recentes(n = 6) { const o = [], d = api.done(); for (const k of Object.keys(d).sort().reverse().slice(0, 30)) for (const id of [...d[k]].reverse()) if (S[id] && !o.includes(id)) { o.push(id); if (o.length === n) return o; } return o; }
const ETOILE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg>', LIRE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13L18.5 12z"/></svg>';
const etoile = (id) => `<button type="button" class="eto" data-fav="${id}" aria-pressed="${aime(id)}" aria-label="Favori : ${ec(Seances.nom(id))}">${ETOILE}</button>`;
const ligne = (id) => `<div class="lg"><button type="button" class="lgo" data-voir="${id}"><img src="img/s/${id}.webp" alt="" loading="lazy" style="background:${T[S[id].h].c}"><span><b>${ec(Seances.nom(id))}</b><small>${api.min(id)} min · ${ec(dit(id))}</small></span></button>${etoile(id)}<button type="button" class="lgp" data-part="${id}" aria-label="Commencer : ${ec(Seances.nom(id))}">${LIRE}</button></div>`;
const lignes = (l) => `<div class="lgs">${l.map((id) => ligne(id)).join('')}</div>`;
function theme(th) { const l = Object.keys(S).filter((id) => S[id].h === th), r = RANGS[th]; if (!r) return lignes(l); const vus = new Set(r.flatMap((x) => x[1])), autres = l.filter((id) => !vus.has(id));
  return [...r, ...(autres.length ? [['Autres', autres]] : [])].map(([n, x]) => [n, x.filter((id) => l.includes(id))]).filter((x) => x[1].length).map(([n, x]) => `<h3 class="st">${n}</h3>${lignes(x)}`).join(''); }
// rangée de l'accueil : favoris d'abord, puis les dernières séances faites
function rangee() { const f = favoris(), r = recentes(6).filter((id) => !f.includes(id)), l = [...f, ...r].slice(0, 8); if (!l.length) return '';
  return `<h3>${f.length ? r.length ? 'Tes favoris et dernières séances' : 'Tes favoris' : 'Tes dernières séances'}</h3><div class="rel">${l.map((id) => `<button type="button" data-part="${id}" aria-label="Commencer : ${ec(Seances.nom(id))}, ${api.min(id)} min"><img src="img/s/${id}.webp" alt="" loading="lazy" style="background:${T[S[id].h].c}"><span><b>${ec(Seances.nom(id))}</b><small>${aime(id) ? ETOILE : ''}${api.min(id)} min</small></span></button>`).join('')}</div>`; }
// les mêmes boutons servent partout : lancer, voir la fiche, mettre en favori
document.addEventListener('click', (e) => { const b = e.target.closest('[data-part],[data-fav],.lgo'); if (!b || !api) return; const { part, fav, voir } = b.dataset;
  if (fav) { const v = window.suite.favori(fav); document.querySelectorAll(`[data-fav="${fav}"]`).forEach((x) => x.setAttribute('aria-pressed', v)); return api.change(); }
  const d = b.closest('dialog'); if (d) d.close(); part ? partir(part) : api.voir(voir); });
return { init(a) { api = a; }, chercher, etoile, ligne, lignes, theme, rangee, recentes, favoris, partir, detail: (id) => DETAIL[id] || S[id].d };
})();
