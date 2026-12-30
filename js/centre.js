// Force du centre : quatre paliers d'abdos profonds, et un petit test. Les gestes et leurs consignes viennent du programme.
(() => {
const S = Seances.S, AV = 'Rien ne doit réveiller une douleur : fais un geste plus petit, ou passe-le. Le bas du dos reste calme du début à la fin, et tu respires tout le temps. Demande un avis médical avant de commencer après une opération ou un accouchement récents, avec une hernie, ou si une douleur descend dans une jambe.';
const prends = (l) => { const T = ['A', 'B'].flatMap((r) => Programme.steps({ app: 'abdos', p: { r, prep: 12 } })), vus = {}; return l.flatMap(([i, d]) => { if (i === 'derive') { const s = S.genoux.e.find((x) => x.mv === 'derive'); return s ? [{ ...s, d }] : []; } const m = T.filter((s) => s.i === i), un = m.filter((s, k) => k === 0 || (s.bis || s.rep2) && k < 2); return vus[i] ? [] : (vus[i] = 1, un.map((s) => ({ ...s, d }))); }); };
const sansGenoux = (d) => Programme.enRepos(d) || !!+Programme.get().doux, APPUI = [1, 3, 4, 5];
const seance = (n, t, d, l) => { S['cen' + n] = { h: 'mouv', t, d, i: 'gainage', av: AV, mots: 'centre force abdos profonds transverse gainage ventre dos bassin sacro iliaque progression programme palier', f: (j) => prends(sansGenoux(j) ? l.filter((x) => !APPUI.includes(x[0])) : l).map((s) => ({ h: 'mouv', ...s, av: /^Change de côté/.test(s.av || '') ? s.av : '' })) }; };
seance(1, 'Force du centre, palier 1', 'Réveiller les abdos profonds, tout allongé', [[0, 60], [2, 60], ['derive', 120], [6, 60]]);
seance(2, 'Force du centre, palier 2', 'Garder le bassin immobile, allongé puis à quatre pattes', [[0, 50], [2, 75], [6, 60], [1, 45], [3, 60]]);
seance(3, 'Force du centre, palier 3', 'Allonger bras et jambes sans bouger le dos', [[0, 45], [8, 75], [6, 75], [1, 45], [3, 75], [5, 25]]);
seance(4, 'Force du centre, palier 4', 'Porter le corps : planches courtes et gestes lents', [[0, 45], [8, 90], [6, 80], [3, 80], [10, 30], [5, 30]]);
S.cen_t = { h: 'mouv', t: 'Petit test du centre', d: 'Deux mesures en quatre minutes, une fois par mois', i: 'gainage', av: AV, mots: 'centre force abdos profonds test mesure progres mois planche gainage', f: (j) => { const p = (i) => prends([[i, 60]])[0], o = { h: 'mouv', av: '', two: 0, sg: 0, fixe: 1, insp: 1, bt: 'J\'arrête', eff: 1, calm: 0 }, r = p(0), a = p(2), b = p(4);
  return [{ h: 'mouv', ...r, d: 50, av: '' },
    { ...a, ...o, n: 'Premier test, le dos collé au sol', d: 90, p: 15, mes: 'dos', k: 'Pose un pied au sol, puis l\'autre, en expirant. Touche le bouton dès que le bas du dos se décolle.', x: '', t: 'Le but est de rester bien placé, pas de tenir longtemps.' },
    { h: 'mouv', ...r, n: 'Repos entre les deux tests', d: 40, p: 6, av: '', c: 'C\'est noté. Repose les pieds, et respire tranquillement.', k: '', x: '', t: '' },
    ...(sansGenoux(j) ? [] : [{ ...b, ...o, n: 'Deuxième test, la planche sur les genoux', d: 60, p: 17, y: 'Serviette pliée sous les genoux', mes: 'pla', k: 'Reste droit, des épaules aux genoux. Touche le bouton dès que le bassin descend.', x: '', t: 'Respire tout le temps, et arrête-toi avant toute douleur.' }])]; } };
})();
