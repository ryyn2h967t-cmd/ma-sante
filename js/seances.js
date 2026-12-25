// Catalogue des séances et déroulé de chacune. Durées en secondes.
window.Seances = (() => {
const T = {
  mouv: { t: 'Mouvement', p: 'Ton programme vers Kurmasana', c: '#ffd3a8', k: '#2b1a10', i: 'lun', n: 'Tes 48 semaines, tes blocs et tes durées sont repris, puis un programme renforcé prend la suite. Les consignes jambes tendues ménagent les genoux : voûtes plantaires remontées, genoux jamais poussés vers l\'arrière. Fais valider ces repères par ton kiné, ses conseils passent avant l\'application.' },
  acu: { t: 'Acupression', p: 'Visage, cheveux, ventre, détente', c: '#f0a08a', k: '#2e110a', i: 'visage', n: 'Les points, les schémas animés et le gua sha se déroulent ici, sans ouvrir une autre application.' },
  dra: { t: 'Drainage', p: 'Ventre et visage', c: '#a9d49a', k: '#14300f', i: 'drain', n: 'Lis « À lire avant » avant la première séance. Le drainage détend et peut aider le transit, mais il ne fait pas maigrir et n\'efface pas les rides.' },
  som: { t: 'Sommeil', p: 'S\'endormir et se rendormir', c: '#2f3166', k: '#fff', i: 'dim', n: 'Une insomnie présente plusieurs nuits par semaine depuis trois mois mérite un avis médical : la séance ne remplace pas ce suivi.' },
  str: { t: 'Stress', p: 'Redescendre en quelques minutes', c: '#8fd0cf', k: '#0b2f33', i: 'mer', n: 'Le souffle est sans effort et sans rétention. En cas de vertige, reprends ta respiration normale.' },
  ene: { t: 'Énergie', p: 'Relancer un coup de mou', c: '#ffd04f', k: '#2d2200', i: 'bras', n: 'À placer le matin ou l\'après-midi, pas juste avant de dormir.' },
  pds: { t: 'Perte de poids', p: 'Bouger plus, sans choc', c: '#f7785a', k: '#2e0d04', i: 'gainage', n: 'Aucun saut ni accroupi, pour ménager les genoux. L\'exercice seul fait peu maigrir : l\'alimentation compte davantage. L\'application suit une tendance, sans compter les calories.' },
};
const VOUTE = 'Remonte les voûtes plantaires et garde les genoux souples.', L = [6, 4], E = [5, 5];
// étape : mouvement 3D, nom, durée, consigne, puis options (k : au départ, t : au milieu, x : en plus, beat : [expire, inspire])
const e = (mv, n, d, c, o = {}) => ({ mv, n, d, c, p: 0, ...o });
const N = {
  dodo: { h: 'som', t: 'Préparer la nuit', d: 'Jambes au mur, souffle lent, corps relâché', i: 'mur', e: [
    e('mur', 'Jambes contre le mur', 180, 'Allonge-toi, les jambes posées contre le mur, genoux souples.', { p: 10, beat: L, calm: 1, x: 'Éloigne un peu les fesses du mur si l\'arrière des genoux tire.', t: 'Laisse le bas du dos s\'étaler sur le sol.' }),
    e('souffle', 'Souffle lent', 300, 'Repose les pieds au sol, les mains sur le ventre. Expire plus longtemps que tu n\'inspires.', { beat: L, calm: 1, x: 'Le ventre se gonfle à l\'inspiration, puis redescend tout seul.', t: 'Si une pensée arrive, reviens simplement au souffle.' }),
    e('scan', 'Relâcher le corps', 120, 'Du front jusqu\'aux pieds, laisse chaque zone devenir lourde.', { calm: 1, sc: ['Relâche le front et la mâchoire.', 'Les épaules descendent.', 'Les bras deviennent lourds.', 'Le ventre se détend.', 'Les jambes s\'enfoncent dans le sol.', 'Les pieds se relâchent.'] })] },
  reveil: { h: 'som', t: 'Réveil dans la nuit', d: 'À faire au lit, sans lumière', i: 'dim', e: [
    e('souffle', 'Souffle discret', 180, 'Reste allongé. Laisse l\'air sortir doucement, sans rien forcer.', { p: 5, beat: L, calm: 1, t: 'Rien à réussir : être allongé et calme repose déjà.' }),
    e('scan', 'Tour du corps', 180, 'Porte ton attention sur chaque zone, l\'une après l\'autre.', { calm: 1, sc: ['Sens le contact des pieds avec le drap.', 'Relâche les jambes.', 'Le ventre se détend.', 'Les épaules descendent.', 'Relâche le front et la mâchoire.', 'Laisse le souffle se faire tout seul.'] })] },
  tete: { h: 'som', t: 'Vider sa tête', d: 'Poser demain sur papier avant de se coucher', i: 'dim', e: [
    e('ecrire', 'Écrire', 180, 'Note ce qui t\'occupe, puis la première chose à faire demain.', { p: 6, calm: 1, x: 'Des mots simples suffisent.', t: 'Ajoute seulement la première petite étape, pas tout le plan.' }),
    e('tailleur', 'Respirer', 120, 'Pose le stylo. Il n\'y a plus rien à régler ce soir.', { beat: L, calm: 1, x: 'Assieds-toi sur un coussin ou une chaise si tes genoux préfèrent.' })] },
  pause: { h: 'str', t: 'Pause souffle', d: 'Partout, même assis au bureau', i: 'mer', e: [
    e('tailleur', 'Souffle lent', 180, 'Assis, le dos long, les épaules basses. Expire doucement par la bouche.', { p: 6, beat: L, calm: 1, x: 'Une chaise convient aussi bien que le sol.', t: 'Desserre les dents, et laisse la langue se poser.' })] },
  coh: { h: 'str', t: 'Cohérence cardiaque', d: 'Six respirations par minute', i: 'mer', e: [
    e('tailleur', 'Six respirations par minute', 300, 'Assis, le dos droit. Inspire cinq secondes, expire cinq secondes.', { p: 6, beat: E, calm: 1, x: 'Suis la lumière : elle s\'ouvre à l\'inspiration.', t: 'Garde un souffle léger, sans chercher à remplir les poumons à fond.' })] },
  epa: { h: 'str', t: 'Relâcher les épaules', d: 'Contre les tensions du haut du dos', i: 'bras', e: [
    e('hausser', 'Hausser et lâcher', 60, 'Monte les épaules en inspirant, laisse-les tomber en expirant.', { p: 6, beat: [4, 4], x: VOUTE }),
    e('epaules', 'Tourner les épaules', 60, 'Fais de grands cercles lents vers l\'arrière.', { t: 'Le cou reste long, la mâchoire relâchée.' }),
    e('tete', 'Pencher la tête', 120, 'Laisse l\'oreille descendre vers l\'épaule, sans tirer avec la main.', { two: 1, x: 'L\'épaule opposée reste basse.' }),
    e('tailleur', 'Souffle lent', 60, 'Assieds-toi, et laisse les bras se poser.', { beat: L, calm: 1 })] },
  mou: { h: 'ene', t: 'Coup de mou', d: 'Debout, sans matériel', i: 'mollets', e: [
    e('marche', 'Marcher sur place', 60, 'Pas souples, genoux bas, les bras se balancent.', { p: 6, t: 'Redresse-toi, et regarde loin devant.' }),
    e('cercles', 'Grands cercles de bras', 60, 'Dessine de grands cercles lents, sans forcer sur les épaules.', { x: VOUTE }),
    e('pointes', 'Montées sur pointes', 60, 'Mains au mur, jambes longues. Monte sur la pointe des pieds, puis redescends lentement.', { x: 'Remonte les voûtes plantaires. En bas, garde les genoux déverrouillés.', t: 'Freine la descente.' }),
    e('vite', 'Marcher plus vite', 60, 'Accélère, puis ralentis sur les dernières secondes.', { t: 'Garde des pas légers et des genoux bas.' })] },
  doux: { h: 'ene', t: 'Réveil en douceur', d: 'Avant le petit déjeuner', i: 'bras', e: [
    e('etirer', 'Grand étirement', 60, 'Monte les bras vers le plafond, et grandis-toi.', { p: 6, x: VOUTE }),
    e('tourner', 'Tourner le buste', 60, 'Pieds fixes, bras relâchés. Laisse le buste tourner d\'un côté à l\'autre.', { t: 'Les genoux regardent devant, ils ne tournent pas avec le buste.' }),
    e('cercles', 'Cercles de bras', 60, 'Fais des cercles amples et lents.', { t: 'Le ventre reste légèrement serré.' }),
    e('pointes', 'Montées sur pointes', 60, 'Mains au mur, jambes longues. Monte sur la pointe des pieds, puis redescends lentement.', { x: 'Remonte les voûtes plantaires. En bas, garde les genoux déverrouillés.' }),
    e('marche', 'Marcher sur place', 60, 'Finis avec de l\'entrain, genoux bas.')] },
  lum: { h: 'ene', t: 'Marche à la lumière', d: 'Dehors, plutôt le matin', i: 'mollets', e: [
    e('dehors', 'Marcher dehors', 600, 'Marche à une allure confortable, le regard au loin.', { p: 6, x: 'Fais des pas courts si les genoux se font sentir.', t: 'Déroule le pied, du talon jusqu\'aux orteils.' })] },
  card: { h: 'pds', t: 'Cardio sans impact', d: 'Debout, sans saut ni accroupi', i: 'bras', e: [
    e('marche', 'Échauffement', 120, 'Marche sur place, genoux bas.', { p: 6, x: 'Les bras se balancent, les épaules restent basses.' }),
    e('boxe', 'Boxe dans le vide', 120, 'Pieds au sol, genoux souples. Envoie les poings devant toi, sans tourner sur les genoux.', { x: 'Le coude ne se tend jamais à fond.', t: 'Souffle à chaque coup.' }),
    e('cote', 'Pas de côté', 120, 'Fais de petits pas de côté, genoux souples.', { t: 'Les genoux restent dans l\'axe des orteils.' }),
    e('vite', 'Marche rapide sur place', 120, 'Accélère. Tu dois pouvoir parler, mais pas chanter.', { t: 'Des pas légers, sans jamais sauter.' }),
    e('boxecote', 'Boxe et pas de côté', 120, 'Alterne les pas et les coups, à ton rythme.', { t: 'Fais plus petit si les genoux fatiguent.' }),
    e('marche', 'Retour au calme', 120, 'Ralentis peu à peu.', { t: 'Allonge l\'expiration.' })] },
  renf: { h: 'pds', t: 'Renforcement complet', d: 'Pompes sur table, pont, gainage', i: 'pont', e: [
    e('pompes', 'Pompes mains sur table', 120, 'Mains sur le bord d\'une table stable, le corps droit. Descends lentement, puis pousse.', { p: 10, x: 'Contracte doucement les cuisses, sans verrouiller les genoux.', t: 'Repose-toi quand il le faut.' }),
    e('pont', 'Pont', 120, 'Sur le dos, pieds au sol. Souffle et monte le bassin, sans douleur aux genoux.', { p: 10, beat: [3, 3], eff: 1, x: 'Pousse dans les talons. Les genoux restent dans l\'axe des pieds.' }),
    e('gainage', 'Gainage latéral', 120, 'Sur le côté, genoux pliés, le coude sous l\'épaule. Monte le bassin, avec des pauses si besoin.', { p: 8, two: 1, x: 'Une serviette sous les genoux les protège.' }),
    e('pompes', 'Pompes mains sur table, deuxième tour', 120, 'Reprends les pompes, plus lentement.', { p: 10, t: 'Le corps reste droit, de la tête aux talons.' }),
    e('pont', 'Pont, deuxième tour', 120, 'Reprends le pont, et serre les fessiers en haut.', { p: 10, beat: [3, 3], eff: 1 }),
    e('repos', 'Allongé, au calme', 72, 'Laisse le souffle ralentir.', { beat: L, calm: 1 })] },
  drain: { h: 'dra', t: 'Auto-drainage du ventre', d: 'Allongé, un peu d\'huile, des gestes très légers', i: 'drain', av: 'À éviter en cas de fièvre ou d\'infection, de phlébite, d\'anévrisme de l\'aorte, de maladie du cœur ou des reins, de cancer en cours de traitement, de grossesse, de maladie inflammatoire de l\'intestin, de diverticulite, d\'opération récente ou de douleur inexpliquée : demande d\'abord l\'avis de ton médecin. Pas juste après un repas copieux. Le drainage détend et peut aider le transit, mais il ne fait pas maigrir.', e: [
    e('d_souffle', 'Respirer par le ventre', 60, 'Allonge-toi, un coussin sous les genoux, les mains sur le ventre. Gonfle le ventre en inspirant, puis laisse-le redescendre.', { p: 16, beat: L, calm: 1, av: 'Laisse cette séance de côté en cas de fièvre, de phlébite ou de douleur inexpliquée.', y: 'À éviter en cas de fièvre, de phlébite ou de douleur inexpliquée' }),
    e('d_clav', 'Ouvrir les clavicules', 40, 'Pose les doigts à plat dans le creux au-dessus des clavicules. Étire doucement la peau vers le centre, puis relâche.', { p: 9, x: 'Tu déplaces seulement la peau. Si tu sens le muscle, tu appuies trop.' }),
    e('d_aines', 'Ouvrir les plis de l\'aine', 40, 'Pose les mains à plat sur les plis de l\'aine. Appuie légèrement, puis relâche complètement.', { p: 8, t: 'Deux secondes pour appuyer, deux secondes pour relâcher.' }),
    e('d_cercles', 'Les grands cercles', 60, 'Étale un peu d\'huile en grands cercles lents autour du nombril, dans le sens des aiguilles d\'une montre.', { p: 8, x: 'Remonte à droite, passe sous les côtes, puis redescends à gauche.' }),
    e('d_cote', 'Le long des côtes', 42, 'Avec la main gauche, glisse du creux de l\'estomac vers le côté droit, juste sous les côtes.', { p: 8, x: 'Reste sur la partie molle, sans jamais appuyer sur les côtes.', t: 'Décolle la main avant de repartir du centre.' }),
    e('d_bascule', 'La vague', 40, 'Pose une main de chaque côté du nombril. Appuie doucement à droite, puis à gauche, comme une vague.', { p: 8, x: 'La pression vient des paumes, pas du bout des doigts.' }),
    e('d_paren', 'Les parenthèses', 48, 'De chaque côté du nombril, dessine deux parenthèses, du haut vers le bas.', { p: 7, t: 'Décolle les mains pour remonter en haut du ventre.' }),
    e('d_papillon', 'Le papillon', 84, 'Pars du bas du ventre, remonte par les côtés, puis rejoins le creux de l\'estomac en passant sous les côtes.', { p: 9, x: 'Redescends de chaque côté du nombril, sans appuyer dessus.', t: 'Les mains restent bien à plat, sans plisser la peau.' }),
    e('d_balai', 'Le geste de l\'essuie-glace', 60, 'Une main après l\'autre, balaie du côté vers le centre, juste sous les côtes.', { p: 7, t: 'Des gestes lents, qui se relaient sans pause.' }),
    e('d_colon', 'Le trajet du côlon', 75, 'Fais de petits cercles en suivant le côlon. Remonte à droite, traverse sous les côtes, redescends à gauche.', { p: 9, x: 'Si un endroit est sensible, allège le geste et continue.' }),
    e('d_fin', 'Conduire vers l\'aine', 42, 'Glisse très légèrement du nombril vers les plis de l\'aine.', { p: 7, t: 'La peau du bas du ventre se draine vers l\'aine.' }),
    e('d_souffle', 'Revenir au calme', 60, 'Repose les mains sur le ventre, et laisse le souffle ralentir.', { p: 6, beat: L, calm: 1, x: 'Relève-toi sans te presser, en passant par le côté.' })] },
  dravis: { h: 'dra', t: 'Auto-drainage du visage', d: 'Assis, visage propre, des gestes très légers', i: 'dravis', av: 'À éviter en cas de fièvre, de plaie, de poussée d\'acné, d\'herpès ou d\'infection du visage, de la bouche ou des dents, de phlébite, de maladie du cœur, d\'artère du cou rétrécie, de malaises quand on touche le cou, d\'hyperthyroïdie, de cancer en cours de traitement, ou après une injection ou une opération récente : demande d\'abord l\'avis de ton médecin. Fais-le à sec, ou avec juste assez d\'huile pour ne pas tirer la peau. Le visage peut paraître moins gonflé pendant quelques heures ; cela ne modifie ni les rides ni la forme du visage.', e: [
    e('tailleur', 'Respirer calmement', 45, 'Assieds-toi le dos long, les mains sur les genoux. Inspire par le nez, puis souffle doucement.', { p: 16, beat: L, calm: 1, av: 'Laisse cette séance de côté en cas de fièvre, de plaie ou d\'infection du visage.', y: 'À éviter en cas de fièvre, de plaie ou d\'infection du visage' }),
    e('v_clav', 'Ouvrir au-dessus des clavicules', 40, 'Pose les doigts à plat au-dessus des clavicules. Étire doucement la peau vers le bas et vers le centre, puis relâche.', { p: 10, x: 'Le geste reste très léger : seule la peau bouge.' }),
    e('v_cou', 'Les côtés du cou', 48, 'Pose les mains sous les oreilles. Étire la peau vers le bas, jusqu\'aux clavicules.', { p: 8, x: 'N\'appuie jamais sur l\'avant du cou, et reste sur les côtés.', t: 'Décolle les doigts avant de remonter sous les oreilles.' }),
    e('v_nuque', 'La base de la nuque', 40, 'Pose les mains juste sous les cheveux, de chaque côté de la colonne. Étire la peau vers le centre, puis vers le bas.', { p: 9 }),
    e('v_oreille', 'Devant les oreilles', 40, 'Pose deux doigts à plat devant chaque oreille. Étire la peau vers l\'arrière et vers le bas, puis relâche.', { p: 9 }),
    e('v_menton', 'Du menton aux oreilles', 48, 'Pars du menton, et glisse le long de la mâchoire jusqu\'aux oreilles.', { p: 7, t: 'Garde la mâchoire relâchée, les dents écartées.' }),
    e('v_bouche', 'Du coin des lèvres aux oreilles', 48, 'Pars du coin des lèvres, et traverse la joue jusqu\'au-devant des oreilles.', { p: 7, t: 'Les doigts restent à plat, sans plisser la peau.' }),
    e('v_nez', 'Du nez aux oreilles', 48, 'Pars des côtés du nez, et suis la pommette jusqu\'aux oreilles.', { p: 7, x: 'N\'appuie pas sur les narines, pour respirer librement.' }),
    e('v_yeux', 'Sous les yeux', 36, 'Ferme les yeux. Effleure le bord de l\'os, sous l\'œil, du nez vers la tempe.', { p: 8, x: 'Un simple effleurement suffit, sans toucher ni l\'œil ni la paupière.' }),
    e('v_sourcil', 'Le long des sourcils', 30, 'Suis les sourcils du centre vers les tempes, très légèrement.', { p: 6 }),
    e('v_front', 'Lisser le front', 48, 'Pose les doigts au milieu du front, et glisse vers les tempes.', { p: 6, t: 'Relâche les épaules et laisse les sourcils se détendre.' }),
    e('v_fin', 'La grande descente', 64, 'Pars des tempes, passe devant les oreilles, puis descends sur les côtés du cou jusqu\'aux clavicules.', { p: 10, x: 'C\'est le trajet de sortie : reste lent et léger.' }),
    e('tailleur', 'Revenir au calme', 40, 'Repose les mains sur les genoux, et laisse le souffle ralentir.', { p: 6, beat: L, calm: 1 })] },
  mar: { h: 'pds', t: 'Marche active', d: 'Dehors, à une allure qui essouffle un peu', i: 'mollets', e: [
    e('dehors', 'Départ tranquille', 300, 'Laisse les genoux se réchauffer.', { p: 6, t: 'Déroule le pied, du talon jusqu\'aux orteils.' }),
    e('actif', 'Allure active', 1200, 'Accélère. Tu peux parler, mais pas chanter.', { x: 'Fais des pas plus courts et plus rapides, plutôt que de grands pas.', t: 'Garde les bras souples et les épaules basses.' }),
    e('dehors', 'Retour au calme', 300, 'Ralentis jusqu\'à la fin.')] },
};
const ZN = { d: 'Détente', v: 'Visage', c: 'Cheveux', b: 'Ventre', l: 'Lifting' };
let R = { acu: 20 };
const zone = (d) => Acu.ZJ[d.getDay()];
const acu = (h, l) => l.map((s) => ({ h, acu: s, n: Acu.nom(s), d: s.d, p: 0, c: Acu.consigne(s), ou: s.w, vue: Acu.info(s), dire: Acu.dire(s), autre: Acu.autre(s), sc: Acu.zonesDites(s), two: s.bi ? 1 : 0 }));
const prog = (b) => b.flatMap((x) => x.e.map((s, i) => ({ h: 'mouv', bloc: x.t, tete: i ? '' : x.t, ...s })));
// séances existantes, calculées pour une date
const X = {
  kurma: { h: 'mouv', t: 'Remise en forme', d: 'Ta séance du jour, bloc par bloc', i: 'lun', f: (d) => prog(Programme.jour(d).e) },
  acup: { h: 'acu', t: 'Routine d\'acupression', d: 'La base du soir et la zone du jour', i: 'visage', f: (d) => acu('acu', Acu.seance('soir', zone(d), R.acu)) },
};
const lib = { kA: 'lun', kB: 'pont', fA: 'mollets', fB: 'mollets', ps: 'lun', ab: 'gainage', br: 'bras', ja: 'mollets', po: 'pont', is: 'mollets', ba: 'lun' };
for (const k in lib) X['m_' + k] = { h: 'mouv', libre: 1, t: '', d: 'Remise en forme', i: 'lun', f: (d) => { const b = Programme.libre(d)[k]; return prog([{ t: b[0], e: Programme.steps(b[1]) }]); }, nom: (d) => Programme.libre(d)[k][0].replace(/Fascias, routine/, 'Fascias, routine') };
for (const [k, t, d] of [['v', 'Visage', 'Mâchoire, joues et cou'], ['c', 'Cheveux', 'Cuir chevelu et sommet du crâne'], ['b', 'Ventre', 'Digestion et trajet du côlon'], ['d', 'Détente', 'Poignet, pied et nuque'], ['l', 'Lifting du visage', 'Front, pommettes et bouche']]) X['z_' + k] = { h: 'acu', libre: 1, t, d, i: 'visage', f: () => acu('acu', Acu.seance('zone', k)) };
for (const [k, t, d] of [['gua', 'Gua sha', 'Visage et cou, avec l\'outil et un peu d\'huile'], ['calme', 'Calme', 'Souffle guidé et points apaisants'], ['matin', 'Routine du matin', 'Pour se mettre en route']]) X['z_' + k] = { h: 'acu', libre: 1, t, d, i: 'visage', f: () => acu('acu', Acu.seance(k)) };
const S = { ...X, ...N }, cache = {};
// gestes que la difficulté allonge ou raccourcit ; échauffement et retour au calme ne changent pas
const DUR = new Set(['pompes', 'pont', 'gainage', 'boxe', 'cote', 'vite', 'boxecote', 'actif', 'pointes']), dosable = (id) => ['mouv', 'ene', 'pds'].includes(S[id]?.h);
// Dépense de chaque geste en MET (1 = au repos), d'après le Compendium of Physical Activities 2024 : étirement et yoga 2,3, gainage 2,8,
// musculation légère 3,5, cardio sans matériel 4, marche 3 à 4,8. Rien n'est compté pour le souffle, l'acupression et le drainage.
const MET = { pompes: 3.5, pont: 2.8, gainage: 2.8, boxe: 4, cote: 4, boxecote: 4, vite: 3.8, marche: 3, dehors: 3, actif: 4.8, cercles: 2.8, pointes: 2.8, etirer: 2.3, tourner: 2.3, materiel: 1.5 };
const met = (s) => !/mouv|ene|pds/.test(s.h) ? 1 : s.mv ? MET[s.mv] || 1.3 : s.lib === 'bras' ? 3.5 : s.eff ? 2.8 : s.lib === 'kurma' && [7, 22, 28].includes(s.i) || s.lib === 'abdos' && s.calm ? 1.3 : 2.3;
const etapes = (id, d = new Date()) => { const s = S[id], k = id + d.toDateString(); return s.f ? cache[k] ||= s.f(d) : s.e.filter((x) => x.mv !== 'gainage' || !Programme.enRepos(d)).map((x) => ({ h: s.h, ...x, ...(DUR.has(x.mv) ? { d: Math.round(x.d * Programme.effort(d)) } : {}) })); };
// matériel à avoir sous la main, annoncé sur la carte de la séance puis au tout début
const bouteilles = (l) => l.some((s) => s.bt);
const preparer = (l) => bouteilles(l) ? [{ h: 'mouv', prep: 1, mv: 'materiel', n: 'Prépare ton matériel', p: 18, d: 0, c: 'Pour cette séance, il te faut deux bouteilles d\'eau pleines, une pour chaque main. Pose-les sur une table stable, à portée de main.', y: 'Deux bouteilles d\'eau et une table', bloc: l[0].bloc, sid: l[0].sid, de: l[0].de }, ...l] : l;
const duree = (l) => l.reduce((a, s) => a + s.d + (s.p || 0), 0);
return { T, S, ZN, zone, met, dosable, etapes, bouteilles, preparer, duree, min: (id, d) => Math.max(1, Math.round(duree(etapes(id, d)) / 60)), nom: (id, d = new Date()) => S[id].nom ? S[id].nom(d) : S[id].t,
  regler(o) { R = { ...R, ...o }; for (const k in cache) delete cache[k]; } };
})();
