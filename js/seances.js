// Catalogue des séances et déroulé de chacune. Durées en secondes.
window.Seances = (() => {
const T = {
  mouv: { t: 'Mouvement', p: 'Ton programme vers Kurmasana', c: '#ffd3a8', k: '#2b1a10', i: 'lun', n: 'Tes 48 semaines, tes blocs et tes durées sont repris, puis un programme renforcé prend la suite. Les consignes jambes tendues ménagent les genoux : voûtes plantaires remontées, genoux jamais poussés vers l\'arrière. Fais valider ces repères par ton kiné, ses conseils passent avant l\'application.' },
  acu: { t: 'Acupression', p: 'Visage, cheveux, ventre, détente', c: '#f0a08a', k: '#2e110a', i: 'visage', n: 'Les points, les schémas animés et le gua sha se déroulent ici, sans ouvrir une autre application.' },
  dra: { t: 'Drainage', p: 'Ventre et visage', c: '#a9d49a', k: '#14300f', i: 'drain', n: 'Lis « À lire avant » avant la première séance. Le drainage détend et peut aider le transit, mais il ne fait pas maigrir et n\'efface pas les rides.' },
  som: { t: 'Sommeil', p: 'S\'endormir et se rendormir', c: '#2f3166', k: '#fff', i: 'dim', n: 'Une insomnie présente plusieurs nuits par semaine depuis trois mois mérite un avis médical : la séance ne remplace pas ce suivi.' },
  str: { t: 'Stress', p: 'Redescendre en quelques minutes', c: '#8fd0cf', k: '#0b2f33', i: 'mer', n: 'Le souffle est sans effort et sans rétention. En cas de vertige, reprends ta respiration normale.' },
  dos: { t: 'Dos et nuque', p: 'Après des heures d\'écran', c: '#b9c8f2', k: '#141d3a', i: 'bras', n: 'Des gestes doux, sans forcer. Bouger un peu, souvent, compte plus qu\'une longue séance. Une douleur qui descend dans un bras ou une jambe, des fourmillements, une faiblesse, de la fièvre ou un choc récent demandent un avis médical avant de commencer.' },
  ene: { t: 'Énergie', p: 'Relancer un coup de mou', c: '#ffd04f', k: '#2d2200', i: 'bras', n: 'À placer le matin ou l\'après-midi, pas juste avant de dormir.' },
  pds: { t: 'Perte de poids', p: 'Bouger plus, sans choc', c: '#f7785a', k: '#2e0d04', i: 'gainage', n: 'Aucun saut ni accroupi, pour ménager les genoux. L\'exercice seul fait peu maigrir : l\'alimentation compte davantage. L\'application suit la tendance de ton poids et la dépense de tes séances.' },
};
const VOUTE = 'Remonte les voûtes plantaires et garde les genoux souples.', L = [6, 4], E = [5, 5];
// étape : mouvement 3D, nom, durée, consigne, puis options (k : au départ, t : au milieu, x : en plus, beat : [expire, inspire])
const e = (mv, n, d, c, o = {}) => ({ mv, n, d, c, p: 0, ...o });
const AVD = 'Reste toujours dans un geste confortable. Demande un avis médical avant de commencer après un choc, ou si tu as une douleur qui descend dans un bras ou une jambe, des fourmillements, une faiblesse, de la fièvre ou un mal de tête inhabituel. Arrête en cas de vertige.';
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
  sphere: { h: 'str', t: 'La sphère de cristal', d: 'Méditation guidée, assis, les yeux fermés', i: 'mer', e: [
    e('sphere', 'S\'installer', 60, 'Installe-toi assis, le dos bien droit. Pose les mains sur les genoux, et ferme les yeux.', { p: 10, beat: L, x: 'Une chaise convient aussi bien que le sol.', t: 'À chaque expiration, laisse les épaules descendre un peu plus.', calm: 1, yeux: 0 }),
    e('sphere', 'La sphère apparaît', 105, 'Imagine, devant ta poitrine, une petite lueur dans le calme.', { sph: 'nait', sc: ['Peu à peu, cette lueur prend la forme d\'une sphère de cristal.', 'Elle est parfaitement ronde, lisse et transparente.', 'Elle flotte sans effort, juste devant toi.', 'Regarde la lumière entrer dans le cristal, et se séparer en couleurs très fines.', 'Si l\'image reste floue, ce n\'est pas grave. Il suffit de sentir qu\'elle est là.'], calm: 1, yeux: 0 }),
    e('sphere', 'Elle respire avec toi', 120, 'Maintenant, laisse la sphère respirer avec toi.', { sph: 'souffle', beat: L, sc: ['Quand tu inspires, elle grandit un peu, et devient plus lumineuse.', 'Quand tu expires, elle revient doucement à sa taille.', 'Il n\'y a rien à forcer. Elle suit ton souffle, tout simplement.', 'Si une pensée passe, regarde-la glisser sur le cristal, sans entrer.', 'Puis reviens à la lumière, au centre de la sphère.'], calm: 1, yeux: 0 }),
    e('sphere', 'Déposer ce qui pèse', 105, 'Pense à ce qui pèse en ce moment, sans entrer dans les détails.', { sph: 'brume', sc: ['À l\'expiration, souffle cette tension vers la sphère, comme une brume légère.', 'Le cristal la reçoit. La brume tourne lentement à l\'intérieur.', 'Regarde-la s\'éclaircir, un peu plus à chaque souffle.', 'Il ne reste qu\'une lumière claire et tranquille.', 'Tu n\'as rien à résoudre maintenant.'], calm: 1, yeux: 0 }),
    e('sphere', 'La lumière descend', 120, 'La sphère monte maintenant au-dessus de ta tête.', { sph: 'haut', sc: ['Elle laisse couler une lumière douce et tiède.', 'La lumière passe sur le front, les paupières et la mâchoire.', 'Elle descend dans le cou et les épaules, jusqu\'au bout des doigts.', 'Elle remplit la poitrine et le ventre.', 'Elle descend dans les jambes, jusqu\'aux pieds.', 'Tout ton corps est clair et calme, comme le cristal.'], calm: 1, yeux: 0 }),
    e('sphere', 'Garder la sphère en soi', 85, 'La sphère redescend devant toi, et devient toute petite.', { sph: 'coeur', sc: ['Elle se pose au centre de ta poitrine, et elle y reste.', 'Choisis un mot qui va bien avec ce calme, et répète-le une fois en silence.', 'Tu pourras retrouver cette sphère dans la journée, le temps d\'un souffle.', 'Reste encore un instant avec elle.'], calm: 1, yeux: 0 }),
    e('sphere', 'Revenir', 45, 'Sens à nouveau le sol sous toi, et les sons autour.', { sph: 'fin', sc: ['Bouge doucement les doigts, puis les orteils.', 'Étire-toi si tu en as envie, puis ouvre les yeux.'], calm: 1, yeux: 0 })] },
  coh: { h: 'str', t: 'Cohérence cardiaque', d: 'Six respirations par minute', i: 'mer', e: [
    e('tailleur', 'Six respirations par minute', 300, 'Assis, le dos droit. Inspire cinq secondes, expire cinq secondes.', { p: 6, beat: E, calm: 1, x: 'Suis la lumière : elle s\'ouvre à l\'inspiration.', t: 'Garde un souffle léger, sans chercher à remplir les poumons à fond.' })] },
  epa: { h: 'str', t: 'Relâcher les épaules', d: 'Contre les tensions du haut du dos', i: 'bras', e: [
    e('hausser', 'Hausser et lâcher', 60, 'Monte les épaules en inspirant, laisse-les tomber en expirant.', { p: 6, beat: [4, 4], x: VOUTE }),
    e('epaules', 'Tourner les épaules', 60, 'Fais de grands cercles lents vers l\'arrière.', { t: 'Le cou reste long, la mâchoire relâchée.' }),
    e('tete', 'Pencher la tête', 120, 'Laisse l\'oreille descendre vers l\'épaule, sans tirer avec la main.', { two: 1, x: 'L\'épaule opposée reste basse.' }),
    e('tailleur', 'Souffle lent', 60, 'Assieds-toi, et laisse les bras se poser.', { beat: L, calm: 1 })] },
  ecran: { h: 'dos', t: 'Pause écran', d: 'Assis ou debout, entre deux heures de travail', i: 'bras', av: AVD, e: [
    e('menton', 'Rentrer le menton', 50, 'Regarde droit devant. Recule doucement le menton, comme pour te grandir, puis relâche.', { p: 8, x: 'La tête glisse vers l\'arrière, elle ne se penche pas.', t: 'Le mouvement est petit, et ne fait jamais mal.' }),
    e('regard', 'Regarder sur les côtés', 60, 'Tourne lentement la tête d\'un côté, reviens au centre, puis va de l\'autre côté.', { x: 'Garde les épaules basses et le menton à la même hauteur.', t: 'Arrête-toi si la tête tourne.' }),
    e('omoplates', 'Serrer les omoplates', 60, 'Garde les coudes pliés. Tire doucement les bras vers l\'arrière pour rapprocher les omoplates, puis relâche.', { x: 'Les épaules restent loin des oreilles.', t: 'Le bas du dos ne se creuse pas.' }),
    e('epaules', 'Tourner les épaules', 45, 'Fais de grands cercles lents vers l\'arrière.', { t: 'Le cou reste long, la mâchoire relâchée.' }),
    e('etirer', 'Grand étirement', 45, 'Monte les bras vers le plafond, et grandis-toi.', { x: VOUTE })] },
  nuque: { h: 'dos', t: 'Nuque légère', d: 'Pour un cou raide ou fatigué', i: 'bras', av: AVD, e: [
    e('hausser', 'Hausser et lâcher', 45, 'Monte les épaules en inspirant, laisse-les tomber en expirant.', { p: 8, beat: [4, 4], x: VOUTE }),
    e('tete', 'Pencher la tête', 100, 'Laisse l\'oreille descendre vers l\'épaule, sans tirer avec la main.', { two: 1, x: 'L\'épaule opposée reste basse.' }),
    e('regard', 'Regarder sur les côtés', 70, 'Tourne lentement la tête d\'un côté, reviens au centre, puis va de l\'autre côté.', { x: 'Garde les épaules basses et le menton à la même hauteur.', t: 'Arrête-toi si la tête tourne.' }),
    e('menton', 'Rentrer le menton', 60, 'Regarde droit devant. Recule doucement le menton, comme pour te grandir, puis relâche.', { x: 'La tête glisse vers l\'arrière, elle ne se penche pas.', t: 'Le mouvement est petit, et ne fait jamais mal.' }),
    e('epaules', 'Tourner les épaules', 45, 'Fais de grands cercles lents vers l\'arrière.', { t: 'Le cou reste long, la mâchoire relâchée.' }),
    e('tailleur', 'Souffle lent', 60, 'Assieds-toi, et laisse les bras se poser.', { beat: L, calm: 1 })] },
  haut: { h: 'dos', t: 'Haut du dos', d: 'Ouvrir la poitrine et réveiller les omoplates', i: 'bras', av: AVD, e: [
    e('cercles', 'Grands cercles de bras', 60, 'Dessine de grands cercles lents, sans forcer sur les épaules.', { p: 8, x: VOUTE }),
    e('omoplates', 'Serrer les omoplates', 75, 'Garde les coudes pliés. Tire doucement les bras vers l\'arrière pour rapprocher les omoplates, puis relâche.', { x: 'Les épaules restent loin des oreilles.', t: 'Le bas du dos ne se creuse pas.' }),
    e('tourner', 'Tourner le buste', 60, 'Pieds fixes, bras relâchés. Laisse le buste tourner d\'un côté à l\'autre.', { t: 'Les genoux regardent devant, ils ne tournent pas avec le buste.' }),
    e('etirer', 'Grand étirement', 60, 'Monte les bras vers le plafond, et grandis-toi.', { x: VOUTE }),
    e('omoplates', 'Serrer les omoplates, deuxième tour', 75, 'Reprends plus lentement, et garde les omoplates serrées un instant.', { t: 'Le cou reste long, la mâchoire relâchée.' }),
    e('epaules', 'Tourner les épaules', 45, 'Fais de grands cercles lents vers l\'arrière.'),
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
let R = { acu: 20, doux: 0, si: 0, ec: [], cote: '' };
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
for (const [k, t, d] of [['calme', 'Calme', 'Souffle guidé et points apaisants'], ['matin', 'Routine du matin', 'Pour se mettre en route']]) X['z_' + k] = { h: 'acu', libre: 1, t, d, i: 'visage', f: () => acu('acu', Acu.seance(k)) };
// gua sha : une séance par usage ; z_gua garde son nom, pour que les séances déjà faites comptent toujours
const AVG = 'Toujours sur une peau huilée, sans douleur ni bleu : une légère rougeur passe en quelques minutes. À éviter sur une plaie, une infection, une poussée d\'acné, d\'eczéma ou de rosacée, un coup de soleil, ou après une injection ou une opération récente. Demande d\'abord un avis médical si tu prends un anticoagulant, si tu fais facilement des bleus, ou en cas de caillot, de diabète, de cancer en traitement, de maladie du cœur ou de grossesse. ';
for (const [g, t, d, av] of [['gua', 'Gua sha complet', 'Visage et cou en entier, sans se presser', 'Le visage peut paraître plus reposé pendant quelques heures. Aucun effet durable sur les rides ou l\'ovale n\'est prouvé.'],
  ['express', 'Gua sha express', 'L\'essentiel du visage, l\'huile déjà étalée', ''],
  ['gonfle', 'Gua sha, visage gonflé', 'Au réveil, des gestes très légers vers le cou', 'Un gonflement soudain, douloureux ou d\'un seul côté demande un avis médical rapide.'],
  ['machoire', 'Gua sha, mâchoire serrée', 'Après une journée tendue ou une nuit à serrer les dents', 'Si la mâchoire se bloque ou si la douleur dure, parles-en à ton dentiste ou à ton médecin.'],
  ['bajoues', 'Gua sha, bajoues', 'Dix minutes pour le bas du visage, du menton vers l\'oreille', 'Un essai de huit semaines, à raison de dix minutes cinq fois par semaine, a mesuré un contour du visage réduit d\'environ 2 millimètres. Il portait sur 34 femmes de 20 à 50 ans, sans groupe resté sans massage, et pas sur les bajoues elles-mêmes. On ne sait pas si l\'effet dure après l\'arrêt.'],
  ['yeux', 'Gua sha, front et yeux fatigués', 'Après l\'écran, autour des sourcils et des tempes', 'Un mal de tête brutal ou inhabituel, ou une vue qui change, demande un avis médical.'],
  ['nuque', 'Gua sha, nuque raide', 'Nuque, côtés du cou et haut des épaules', 'Un petit essai a trouvé moins de douleurs de nuque une semaine après une séance faite par un praticien. Le faire soi-même n\'a pas été testé dans cet essai.'],
  ['bras', 'Gua sha, avant-bras fatigués', 'Après le clavier, la souris ou le téléphone', 'Des fourmillements ou une perte de force dans la main demandent un avis médical.'],
  ['coucher', 'Gua sha du soir', 'Gestes lents et souffle, avant de dormir', '']]) X[g === 'gua' ? 'z_gua' : 'g_' + g] = { h: 'acu', libre: 1, gs: 1, t, d, i: 'visage', av: AVG + av, f: () => acu('acu', Acu.seance(g)) };
// objectif ventre : du mouvement qui essouffle un peu, les grands muscles, puis le ventre ; les exercices au sol viennent du programme
N.ventre = { h: 'pds', t: 'Objectif ventre', d: 'Cardio sans impact, grands muscles et ventre', i: 'gainage', av: 'Les abdos seuls ne font pas fondre le gras du ventre : une analyse de 13 études, avec plus de 1 100 personnes, n\'a trouvé aucune perte particulière à l\'endroit travaillé. Ce qui compte est le total de mouvement de la semaine. Chez des adultes en surpoids, le tour de taille diminue nettement à partir d\'environ 150 minutes par semaine d\'effort qui essouffle un peu, et davantage vers 300 minutes. Fais donc cette séance deux ou trois fois par semaine, et ajoute de la marche active les autres jours. L\'alimentation compte au moins autant. Mesure ton tour de taille une fois par mois, au même endroit : il bouge parfois avant le poids.', e: (() => {
  const [ec, bo, co, vi, bc, rc] = N.card.e, [po, pt, ga, , , re] = N.renf.e, a = Programme.steps({ app: 'abdos', p: { r: 'A' } }), sol = (i) => a.filter((x) => x.i === i).map((x) => ({ ...x, d: 75, p: 12, av: '' }));
  return [{ ...ec, d: 90 }, { ...vi, d: 60 }, { ...bo, d: 60 }, { ...co, d: 60 }, { ...bc, d: 60 }, { ...po, d: 60 }, { ...vi, d: 60 }, { ...bo, d: 60 }, { ...bc, d: 60 }, { ...rc, d: 45 }, { ...pt, d: 75 }, ...sol(2), { ...ga, d: 80 }, { ...re, d: 60 }]; })() };
// bassin stable : abdos profonds et fessiers sans charge, d'après le niveau du jour
X.bassin = { h: 'dos', t: 'Bassin stable', d: 'Abdos profonds et fessiers, tout en douceur', i: 'pont', av: 'Rien ne doit réveiller la douleur : fais un geste plus petit, ou passe-le. Les conseils de ton kiné passent avant l\'application. Une gêne au milieu du bas du dos ne vient pas toujours de l\'articulation sacro-iliaque, plus souvent sensible d\'un seul côté : si elle dure ou revient, fais-la examiner. Demande un avis médical rapidement en cas de fièvre, de chute récente, de douleur qui descend dans une jambe ou de douleur qui réveille la nuit. Appelle les urgences si une jambe perd de la force, si l\'entrejambe s\'engourdit, ou si tu as du mal à uriner ou à te retenir.', f: (d) => {
  const L = Programme.libre(d), ab = [...Programme.steps({ app: 'abdos', p: { r: 'A', prep: 12 } }), ...Programme.steps({ app: 'abdos', p: { r: 'B', prep: 12 } })], ge = Programme.enRepos(d) || R.doux, un = (l, i, n) => l.filter((s) => s.i === i).slice(0, n), J = Programme.steps(L.ja[1]), Q = Programme.steps(L.ps[1]);
  const l = [...un(ab, 0, 1).map((s) => ({ ...s, d: 60 })), ...un(ab, 2, 1).map((s) => ({ ...s, d: 60 })), ...un(ab, 8, 1).map((s) => ({ ...s, d: 60 })), ...un(J, 23, 1).map((s) => ({ ...s, d: 40 })), ...un(J, 30, 2).map((s) => ({ ...s, d: s.d + (R.cote && cote(s) !== R.cote ? 15 : 0) })), ...(ge ? [] : [...un(ab, 1, 1).map((s) => ({ ...s, d: 45 })), ...un(ab, 3, 1).map((s) => ({ ...s, d: 60 }))]), ...un(Q, 12, 1).map((s) => ({ ...s, d: 60 }))];
  return l.map((s) => ({ h: 'dos', ...s, av: /^Change de côté/.test(s.av || '') ? s.av : '' })); } };
// la même en cinq minutes : respiration, pont, coquillages et repos
X.bassin_c = { ...X.bassin, t: 'Bassin stable, version courte', d: 'Respiration, pont et fessiers, couché', f: (d) => X.bassin.f(d).filter((s) => /^(Respiration du transverse|Pont$|Coquillage|Repos du psoas)/.test(s.n)) };
// le creux de la fesse : moitié-moitié, ou plus long du côté sensible, gardé pour la fin
const fesse = (g, beat) => {
  const o = { beat, x: 'Garde le poids sur les deux pieds, et les genoux souples.', t: 'Si une sensation descend dans la jambe, déplace les doigts.' }, un = (side, d, p, c) => g('sac_fesse', 'Le creux de la fesse', d, c, { ...o, side, p, y: 'Point VB30, Huantiao, côté ' + (side > 0 ? 'droit' : 'gauche') }), c = 'Pose les doigts dans le creux de la fesse, juste derrière l\'os de la hanche.', s = { g: -1, d: 1 }[R.cote];
  return s ? [un(-s, 40, 9, c), un(s, 64, 8, s < 0 ? 'Même chose sur le côté gauche.' : 'Change de côté. Côté droit.')] : [g('sac_fesse', 'Le creux de la fesse', 80, c, { ...o, y: 'Point VB30, Huantiao', p: 9, two: 1 })];
};
// acupression du bas du dos : gestes montrés sur le personnage, puis points de la jambe déjà dans l'application
X.z_sacro = { h: 'acu', libre: 1, t: 'Acupression sacro-iliaque', d: 'Reins, sacrum, fesse et jambe, sans forcer', i: 'sacro', av: 'Ces points viennent des essais sur le mal de dos en général, pas sur l\'articulation sacro-iliaque. Dans un petit essai de 67 adultes, la douleur a baissé d\'environ 35 % après six semaines d\'acupression faite soi-même. La pression soulage, mais elle ne remplace pas le renforcement des abdos profonds et des fessiers : garde aussi la séance « Bassin stable ». Appuie dans les muscles, jamais sur la colonne. À éviter pendant une grossesse, sur une peau lésée, en cas de phlébite ou de caillot, d\'os fragiles ou de fracture récente ; demande d\'abord un avis si tu prends un anticoagulant. Demande un avis médical rapidement en cas de fièvre, de chute récente, de douleur qui descend dans une jambe ou qui réveille la nuit. Appelle les urgences si une jambe perd de la force, si la peau s\'endort entre les cuisses, ou si uriner devient difficile.', f: () => {
  const pt = (n) => acu('acu', [Acu.toutes().find((s) => s.n.startsWith(n))]), g = (...x) => ({ h: 'acu', ...e(...x) }), PR = 'Souffle en appuyant, puis inspire en relâchant.', B = [3, 5];
  return [...pt('Respiration'),
    g('sac_reins', 'Le creux des reins', 56, 'Mets-toi debout, genoux souples. Pose les mains à plat sur les reins, le bout des doigts à deux doigts de chaque côté de la colonne.', { y: 'Point V23, Shenshu', p: 13, beat: B, x: PR, t: 'Appuie dans le muscle, jamais sur la colonne.' }),
    g('sac_os', 'Le sacrum', 56, 'Descends les mains sur l\'os plat, tout en bas du dos. Frotte lentement de haut en bas, avec le plat des doigts.', { y: 'Points V31 à V34, Baliao', p: 9, x: 'Reste léger : l\'os est juste sous la peau.', t: 'Cherche une chaleur douce, sans douleur.' }),
    ...fesse(g, B),
    g('sac_creux', 'Derrière les genoux', 40, 'Assieds-toi, genoux pliés, pieds au sol. Glisse le bout des doigts dans le pli, derrière chaque genou.', { y: 'Point V40, Weizhong', p: 16, beat: B, x: 'Appuie à peine : des vaisseaux et un nerf passent ici.', t: 'Les genoux restent pliés et relâchés.' }),
    g('sac_jambe', 'Le côté de la jambe', 48, 'Pose les doigts sur le côté extérieur de la jambe, dans le creux sous la petite bosse de l\'os, juste en dessous du genou.', { y: 'Point VB34, Yanglingquan', p: 9, beat: B, x: PR }),
    ...pt('RP6'), ...pt('R3'), ...pt('Respiration finale')]; } };
// acupression pour la constipation : les points et le massage de l'essai de Hong Kong, dans le même ordre
X.z_transit = { h: 'acu', libre: 1, t: 'Acupression constipation', d: 'Ventre et coudes, puis long massage du ventre', i: 'drain', av: 'Dans un essai de 78 personnes, ces points suivis d\'un massage du ventre, une fois par jour pendant dix jours, ont réduit les symptômes encore deux semaines après. Les preuves restent modestes. Fais la séance au moins deux heures après un repas, allongé ou bien calé, sans jamais appuyer jusqu\'à la douleur. Aux toilettes, surélève les pieds sur un petit marchepied, les genoux plus hauts que les hanches, et ne retarde pas l\'envie. Appuyer alors doucement plusieurs fois sur la peau entre l\'anus et les parties génitales a aussi aidé dans un essai de 100 adultes. Bois assez, marche, et augmente les fibres peu à peu. À éviter pendant une grossesse, après une opération récente du ventre, ou si l\'intestin est enflammé ou saigne. Prends rendez-vous chez le médecin si ça dure, si ça revient souvent ou si ça change d\'un coup, s\'il y a du sang dans les selles ou un amaigrissement. Appelle les urgences si le ventre est très douloureux ou gonflé, avec des vomissements, ou sans gaz ni selles.', f: () => {
  const pt = (n, x) => { const s = Acu.toutes().find((s) => s.n.startsWith(n)); return acu('acu', [{ ...s, ...x }]); };
  return [...pt('Respiration'), ...pt('VC12', { d: 60 }), ...pt('E25', { d: 60 }),
    ...acu('acu', [{ z: 'd', n: 'GI11, Quchi', k: 'arm', fm: 'gi11', m: 'film', d: 120, w: 'Plie le coude. Le point est au bout du pli, du côté du pouce.', h: 'Presse du bout de l\'index 5 secondes, puis relâche. 60 secondes par côté.', bi: ['Coude droit', 'Coude gauche'] }]),
    ...pt('Massage du ventre', { d: 240 }), ...pt('Trajet du côlon', { d: 80 }), ...pt('Respiration finale', { d: 40 })]; } };
const S = { ...X, ...N }, cache = {};
// gestes que la difficulté allonge ou raccourcit ; échauffement et retour au calme ne changent pas
const DUR = new Set(['pompes', 'pont', 'gainage', 'boxe', 'cote', 'vite', 'boxecote', 'actif', 'pointes']), dosable = (id) => ['mouv', 'ene', 'pds'].includes(S[id]?.h);
// Dépense de chaque geste en MET (1 = au repos), d'après le Compendium of Physical Activities 2024 : étirement et yoga 2,3, gainage 2,8,
// musculation légère 3,5, cardio sans matériel 4, marche 3 à 4,8. Rien n'est compté pour le souffle, l'acupression et le drainage.
const MET = { pompes: 3.5, pont: 2.8, gainage: 2.8, boxe: 4, cote: 4, boxecote: 4, vite: 3.8, marche: 3, dehors: 3, actif: 4.8, cercles: 2.8, omoplates: 2.3, pointes: 2.8, etirer: 2.3, tourner: 2.3, materiel: 1.5 };
const met = (s) => !/mouv|ene|pds/.test(s.h) ? 1 : s.mv ? MET[s.mv] || 1.3 : s.lib === 'bras' ? 3.5 : s.eff ? 2.8 : s.lib === 'kurma' && [7, 22, 28].includes(s.i) || s.lib === 'abdos' && s.calm ? 1.3 : 2.3;
const brut = (id, d) => { const s = S[id]; return s.f ? s.f(d) : s.e.filter((x) => x.mv !== 'gainage' || !Programme.enRepos(d)).map((x) => ({ h: s.h, ...x, ...(DUR.has(x.mv) ? { d: Math.round(x.d * Programme.effort(d)) } : {}) })); };
// u : repère fixe de l'étape, même quand un remplacement change la liste
const etapes = (id, d = new Date()) => cache[id + d.toDateString() + (Programme.get().court || '')] ||= remplacer(brut(id, d).map((x, k) => ({ ...x, u: id + ':' + k })), d, new Set(R.ec));
// ---------- « Pas celui-ci » : un mouvement écarté laisse la place à un voisin, pris parmi ceux de l'application ----------
// clé : « bibliothèque|numéro » ou « |geste ». Chaque liste va du plus proche au plus doux ; aucun remplaçant n'ajoute d'appui sur les genoux.
const REMP = { 'kurma|0': ['abdos|2', 'abdos|0'], 'kurma|1': ['kurma|7'], 'kurma|2': ['kurma|7'], 'kurma|3': ['kurma|2', 'kurma|31'], 'kurma|4': ['kurma|7'], 'kurma|5': ['kurma|2'], 'kurma|6': ['kurma|7'], 'kurma|7': ['kurma|22', 'kurma|14', 'abdos|0'], 'kurma|8': ['fascias|4'], 'kurma|9': ['kurma|14', 'fascias|2'], 'kurma|11': ['kurma|15', 'kurma|14'], 'kurma|12': ['kurma|15', 'kurma|14'], 'kurma|13': ['kurma|15', 'kurma|14'], 'kurma|14': ['fascias|2', 'kurma|22'], 'kurma|15': ['kurma|14', 'kurma|7'], 'kurma|16': ['kurma|17', '|omoplates'], 'kurma|17': ['kurma|16', '|omoplates'],
  'kurma|19': ['kurma|15', 'kurma|14'], 'kurma|20': ['kurma|15', 'kurma|14'], 'kurma|21': ['kurma|15', 'kurma|14'], 'kurma|22': ['kurma|14', 'abdos|0'], 'kurma|23': ['abdos|2', 'abdos|8'], 'kurma|24': ['kurma|23', '|omoplates'], 'kurma|27': ['|omoplates', '|etirer'], 'kurma|29': ['kurma|31', 'kurma|30'], 'kurma|30': ['kurma|31', 'abdos|2'], 'kurma|31': ['kurma|30', 'abdos|2'], 'kurma|32': ['abdos|8', '|omoplates'], 'kurma|33': ['kurma|23', '|marche'], 'kurma|34': ['kurma|35'], 'kurma|35': ['kurma|36', 'kurma|34'], 'kurma|36': ['kurma|2', 'kurma|7'], 'kurma|37': ['fascias|4', 'fascias|15'], 'kurma|38': ['kurma|39', '|omoplates'], 'kurma|39': ['kurma|38', '|epaules'],
  'fascias|0': ['kurma|7'], 'fascias|1': ['fascias|12'], 'fascias|2': ['kurma|14', 'kurma|22'], 'fascias|3': ['kurma|15', 'fascias|2'], 'fascias|4': ['fascias|15', 'fascias|5'], 'fascias|5': ['fascias|15', '|tourner'], 'fascias|6': ['kurma|7'], 'fascias|8': ['|tourner', '|etirer'], 'fascias|17': ['fascias|9', '|etirer'], 'fascias|9': ['fascias|17', '|tourner', '|etirer'], 'fascias|10': ['|tourner', '|etirer'], 'fascias|12': ['fascias|15', 'abdos|0'], 'fascias|13': ['fascias|12', 'abdos|2'], 'fascias|14': ['fascias|12'], 'fascias|15': ['fascias|12', 'fascias|5'], 'fascias|16': ['fascias|15', 'fascias|12'],
  'abdos|0': ['abdos|2'], 'abdos|1': ['abdos|0'], 'abdos|2': ['abdos|8', 'abdos|0'], 'abdos|3': ['abdos|8', 'abdos|2'], 'abdos|4': ['abdos|2', 'abdos|0'], 'abdos|5': ['abdos|2', 'abdos|8'], 'abdos|6': ['abdos|2', 'abdos|8'], 'abdos|7': ['fascias|15', 'kurma|22'], 'abdos|8': ['abdos|2', 'abdos|0'], 'abdos|9': ['abdos|8', 'abdos|2'], 'abdos|10': ['abdos|8', 'abdos|2'], 'abdos|11': ['abdos|2', 'abdos|8'],
  'bras|0': ['|cercles', '|epaules'], 'bras|2': ['bras|4', '|omoplates'], 'bras|3': ['bras|2', '|cercles'], 'bras|4': ['bras|2', '|omoplates'], 'bras|5': ['bras|3', '|cercles'], '|pompes': ['|boxe', '|cercles'],
  '|menton': ['|regard', '|epaules'], '|regard': ['|menton', '|epaules'], '|omoplates': ['|epaules', '|cercles'], '|hausser': ['|epaules', '|omoplates'], '|epaules': ['|hausser', '|cercles'], '|tete': ['|epaules', '|regard'], '|marche': ['|cercles', '|etirer'], '|cercles': ['|epaules', '|etirer'], '|pointes': ['|marche', '|cercles'], '|vite': ['|marche', '|boxe'], '|etirer': ['|cercles', '|epaules'], '|tourner': ['|etirer', '|cercles'], '|boxe': ['|cercles', '|marche'], '|cote': ['|marche', '|boxe'], '|boxecote': ['|boxe', '|marche'], '|pont': ['abdos|2', 'abdos|8'], '|gainage': ['abdos|8', 'abdos|2'] };
// ---------- Sacro-iliaque fragile ----------
// Laissés de côté : appui sur une jambe, jambes très écartées ou croisées, fentes, torsions, grandes flexions et cambrures.
// La liste va du remplaçant le plus proche au plus éloigné ; les abdos profonds reviennent souvent, exprès.
const SI = { 'kurma|3': ['abdos|2', 'abdos|8'], 'kurma|4': ['kurma|7', 'kurma|22'], 'kurma|5': ['abdos|0', 'abdos|2'], 'kurma|6': ['kurma|7', 'kurma|22'], 'kurma|8': ['abdos|8', 'fascias|12'], 'kurma|9': ['abdos|2', 'kurma|22'], 'kurma|11': ['abdos|0', 'kurma|22'], 'kurma|12': ['abdos|0', 'kurma|22'], 'kurma|13': ['kurma|22', 'abdos|2'], 'kurma|15': ['kurma|7', 'abdos|2'], 'kurma|19': ['abdos|2', 'abdos|8'], 'kurma|20': ['abdos|8', 'kurma|22'], 'kurma|21': ['abdos|0', 'fascias|12'], 'kurma|24': ['kurma|23', '|omoplates'], 'kurma|27': ['|omoplates', '|etirer'], 'kurma|29': ['abdos|2', 'abdos|8'], 'kurma|32': ['abdos|8', 'abdos|2'],
  'fascias|1': ['abdos|0', 'fascias|12'], 'fascias|2': ['kurma|14', 'kurma|22'], 'fascias|3': ['abdos|2', 'kurma|7'], 'fascias|5': ['fascias|15', 'abdos|0'], 'fascias|6': ['|etirer', 'kurma|7'], 'fascias|8': ['abdos|0', 'fascias|12'], 'fascias|9': ['|omoplates', '|etirer'], 'fascias|10': ['abdos|2', 'kurma|22'], 'fascias|14': ['abdos|2', 'fascias|12'], 'fascias|17': ['|cercles', '|etirer'], 'abdos|11': ['abdos|2', 'abdos|0'], '|tourner': ['|omoplates', '|cercles'] };
const SI_SOL = ['abdos|0', 'abdos|2', 'abdos|8', 'kurma|22', 'fascias|12', 'kurma|14', 'kurma|7'];
const SI_PETIT = 'Garde un étirement léger, sans rien forcer dans le bas du dos.', SI_BOUGE = 'Le bassin reste immobile. S\'il bouge, fais un geste plus petit.', SI_PONT = 'Monte seulement tant que c\'est confortable, sans cambrer le bas du dos.', SI_CHAT = 'Fais un petit mouvement, sans aller au bout.';
const SI_DIT = { 'kurma|2': SI_PETIT, 'kurma|14': SI_PETIT, 'kurma|22': SI_PETIT, 'fascias|4': SI_PETIT, 'fascias|15': SI_PETIT, 'fascias|0': SI_PETIT, 'kurma|1': SI_PETIT, 'abdos|7': SI_PETIT, 'fascias|16': SI_PETIT, 'abdos|2': SI_BOUGE, 'abdos|8': SI_BOUGE, 'abdos|3': SI_BOUGE, 'kurma|30': SI_BOUGE, 'kurma|31': SI_BOUGE, 'kurma|23': SI_PONT, 'fascias|13': SI_PONT, 'abdos|6': SI_PONT, '|pont': SI_PONT, 'kurma|0': SI_CHAT };
const SI_COURT = { 'kurma|2': 30, 'fascias|4': 30, 'fascias|15': 30 };
const SI_AV = 'Ici, ton bassin est ménagé. Si la gêne augmente, passe au mouvement suivant.';
// debout, puis à quatre pattes, puis assis, puis allongé : pas d'aller-retour au sol après les remplacements
const ETAGE = (k) => /^bras|^\|(?!pont|gainage)|^kurma\|(4|11|12|13|33|34|39)$|^fascias\|(6|9|17)$/.test(k) ? 0 : /^kurma\|(0|1|8)$|^abdos\|(1|3|4|7|9|10)$|^fascias\|(0|1|14|16)$/.test(k) ? 1 : /^kurma\|(5|6|9|14|15|16|17|19|20|21|24)$|^fascias\|(2|3|8|10)$/.test(k) ? 2 : 3;
const cle = (s) => { if (!s || s.acu || s.prep || s.warm && s.lib !== 'bras') return ''; const k = (s.mv ? '' : s.lib || '') + '|' + (s.mv || s.i); return REMP[k] ? k : ''; };
const APPUIS = { kurma: [0, 8, 9], fascias: [1, 7, 8, 14, 16], abdos: [1, 3, 4, 5, 7, 9] }, appui = (k) => { const [l, i] = k.split('|'); return k === '|gainage' || !!APPUIS[l]?.includes(+i); };
const cote = (s) => { const t = s.n + ' ' + (s.y || ''); return /gauche/i.test(t) ? 'g' : /\bdroite?\b/i.test(t) ? 'd' : ''; };
// modèles : chaque mouvement tel qu'il est vraiment proposé, au niveau du jour si possible, sinon à une autre semaine du programme
let mods = null, modsD = '';
const modeles = (d) => { const c = d.toDateString(); if (mods && modsD === c) return mods; mods = {}; modsD = c; const pose = (s) => { const k = cle(s); if (k && !s.rep2 && !/deuxième|^Même/.test(s.n + ' ' + (s.y || '') + s.c)) (mods[k] ||= []).push(s); };
  for (const x of Object.values(N)) if (x.h !== 'dra' && x !== N.ventre) x.e.forEach((s) => pose({ h: x.h, ...s }));
  for (const w of [null, 1, 9, 21, 33, 45, 60]) { const j = w === null ? d : new Date(+Programme.start + ((w - 1) * 7 + 1) * 864e5 + 432e5), L = Object.values(Programme.libre(j)).map((b) => b[1]); Programme.libre(j); L.forEach((b) => Programme.steps(b).forEach(pose)); }
  return mods; };
// étapes d'une séance, bassin ménagé : un mouvement déconseillé cède sa place à un voisin absent de la séance, ou disparaît
// 1 : réglage permanent ; une date : option prise pour ce jour-là seulement
const siLe = (d) => R.si === 1 || (!!R.si && R.si === Programme.iso(d));
function menager(l, d, ex) {
  if (l.some((s) => s.sib)) return l; const pris = new Set(l.map(cle)), o = [], rem = {}, repos = Programme.enRepos(d) || R.doux, us = (z, s) => { z.us = [...(z.us || [z.u]), ...(s.us || [s.u])]; }; let att = null, change = false;
  const bon = (q, k) => !SI[q] && !ex.has(q) && !(appui(q) && (repos || !appui(k))) && modeles(d)[q];
  l.forEach((s, j) => { const k = cle(s);
    if (s.lib === 'kurma' && s.i === 28 && j && SI[cle(l[j - 1])]) { if (o.length) us(o.at(-1), s); else (att ||= []).push(s); return; } // la pause suit l'effort qu'elle repose
    if (!SI[k]) { const z = { ...s, u: s.u }; if (SI_DIT[k]) z.x = SI_DIT[k]; if (SI_COURT[k]) z.d = Math.min(z.d, SI_COURT[k]); if (att) { att.forEach((a) => us(z, a)); att = null; } o.push(z); return; }
    change = true; const c = cote(s), b = s.bloc || '', deja = rem[b + k];
    if (deja) { deja.d = Math.min(90, deja.d + s.d); us(deja, s); return; } // l'autre côté, ou la deuxième série
    const q = [...SI[k], ...(ETAGE(k) ? SI_SOL : ['|omoplates', '|etirer', '|cercles'])].find((x) => bon(x, k) && !pris.has(x));
    if (!q) { if (o.length) us(o.at(-1), s); else (att ||= []).push(s); return; }
    pris.add(q); const m = modele(q, s, d), z = { ...m, h: s.h, bloc: s.bloc, tete: s.tete, sid: s.sid, de: s.de, u: s.u, src: k, rem: s.rem || s.n, sir: 1, av: '', d: Math.max(30, Math.min(75, s.d)), p: Math.max(m.p || 0, 8), rep2: 0, bis: 0 };
    if (cote(m)) { z.two = 1; z.n = m.n.replace(/,? (côté|jambe|pied|cuisse) (droite?|gauche)( devant)?/i, ''); z.y = ''; } else if (m.lib !== 'bras') z.y = '';
    if (SI_DIT[q]) z.x = SI_DIT[q]; if (SI_COURT[q]) z.d = cote(m) ? 60 : SI_COURT[q]; rem[b + k] = z; o.push(z); });
  if (att && o.length) att.forEach((a) => us(o[0], a));
  if (change) { const B = []; for (const s of o) { const z = B.at(-1); if (z && z.b === (s.bloc || '')) z.l.push(s); else B.push({ b: s.bloc || '', l: [s] }); }
    for (const b of B) { if (!b.l.some((s) => s.sir)) continue; let e = 0; const t = b.l.find((s) => s.tete)?.tete; let n = 0; while (n < b.l.length && (b.l[n].warm || ['kurma|0', 'kurma|1'].includes(cle(b.l[n])))) n++; b.l = [...b.l.slice(0, n), ...b.l.slice(n).map((s, i) => [s, i, e = cle(s) ? ETAGE(cle(s)) : e]).sort((a, c) => a[2] - c[2] || a[1] - c[1]).map((x) => x[0])]; b.l.forEach((s, i) => { s.tete = i ? '' : t || ''; }); }
    const f = B.flatMap((b) => b.l); f.forEach((s, i) => { const v = f[i - 1], w = l.findIndex((x) => x.u === s.u); if (v && (v.sir || l[w - 1]?.u !== v.u)) s.av = (s.av || '').match(/Change de côté\.|Récupère quelques secondes, puis deuxième série\./)?.[0] || '';
      const e = cle(s) ? ETAGE(cle(s)) : -1, h = v && cle(v) ? ETAGE(cle(v)) : 9; if ((s.sir || v?.sir) && h < 2 && e > 1) s.p = Math.max(s.p || 0, h ? 13 : 15); }); o.splice(0, o.length, ...f); }
  if (o.length && /mouv|dos|ene|pds/.test(o[0].h)) o[0] = { ...o[0], av: SI_AV, y: o[0].y || '' };
  return o.map((s) => ({ ...s, sib: 1 }));
}
// premier remplaçant permis, de proche en proche ; on évite celui qui vient d'être fait ou qui arrive juste après
function choisir(k, s, d, ex, pres) {
  const repos = Programme.enRepos(d) || R.doux, vu = new Set([k]), file = [...REMP[k]], ok = []; for (let q; (q = file.shift());) { if (vu.has(q)) continue; vu.add(q); file.push(...(REMP[q] || [])); if (!ex.has(q) && !(siLe(d) && SI[q]) && !(appui(q) && (repos || !appui(k))) && modeles(d)[q]) ok.push(q); }
  return ok.slice(0, 5).find((q) => !pres.includes(q)) || ok[0] || '';
}
const modele = (q, s, d) => { const c = cote(s), l = modeles(d)[q], n = (x) => (cote(x) === (c || 'd') ? 4 : 0) + (s.y && x.y === s.y ? 2 : 0) + (x.h === s.h ? 1 : 0); return l.reduce((a, x) => n(x) > n(a) ? x : a, l[0]); };
// l : étapes ; ex : clés écartées. Deux côtés remplacés par un geste sans côté deviennent une seule étape.
function remplacer(l, d, ex, avant) {
  if (siLe(d)) l = menager(l, d, ex); if (!ex.size) return l; const o = []; let pk = cle(avant);
  l.forEach((s, j) => { const k = cle(s), q = k && ex.has(k) ? choisir(k, s, d, ex, [pk, cle(l[j + 1])]) : ''; if (!q) { o.push(s); pk = k; return; }
    const m = modele(q, s, d), c = cote(s), z = o.at(-1); if (c === 'g' && !cote(m) && z?.rem && z.src === k && cle(z) === q && z.d + s.d <= 150) { z.d += s.d; z.us = [...(z.us || [z.u]), s.u]; return; }
    const deux = cote(m) && !c, nu = (t) => t && t.replace(/,? (côté|jambe|pied|cuisse) (droite?|gauche)( devant)?/i, '');
    o.push({ ...m, h: s.h, bloc: s.bloc, tete: s.tete, sid: s.sid, de: s.de, u: s.u, src: k, rem: s.rem || s.n, d: s.d, av: /^Change de côté/.test(m.av || '') && c === 'g' ? 'Change de côté.' : '', p: Math.max(m.p || 0, s.mv ? s.p || 0 : 0, m.mv && s.lib ? 8 : 0), y: cote(m) || m.lib === 'bras' ? m.y : '', ...(deux ? { two: 1, n: nu(m.n) } : {}), ...(m.lib === 'bras' && m.y !== s.y ? { y: '', dire: [m.n, m.c], dk: undefined } : {}) }); pk = q; });
  return o;
}
const remplacable = (s, d, ex) => { const k = cle(s); return k && !!choisir(k, s, d, new Set([...ex, k]), []) ? k : ''; };
const nomCle = (k, d = new Date()) => { const m = modeles(d)[k]?.[0]; return m ? m.n.replace(/ de la (jambe|cuisse) (droite|gauche)/i, ' de la $1').replace(/,? (côté|jambe|pied|cuisse) (droite?|gauche)( devant)?/i, '') : ''; };

// ---------- « J'ai un moment » : une petite séance selon le temps et l'état ----------
// dans l'ordre où les séances s'enchaînent bien
const ETATS = { fatigue: ['Fatigué', ['doux', 'ecran', 'mou', 'lum', 'z_matin', 'coh']], stress: ['Stressé', ['epa', 'g_machoire', 'z_calme', 'pause', 'coh']], raide: ['Raide', ['doux', 'ecran', 'haut', 'nuque', 'm_fA', 'm_is', 'g_nuque']], forme: ['En forme', ['mou', 'card', 'ventre', 'renf', 'm_br', 'm_ab', 'mar', 'haut']], genoux: ['Genoux sensibles', ['ecran', 'nuque', 'haut', 'm_br', 'g_nuque', 'coh']], sacro: ['Sacro-iliaque', ['bassin_c', 'bassin', 'z_sacro', 'coh']], nuit: ['Avant de dormir', ['tete', 'g_coucher', 'z_calme', 'dodo', 'pause']], ventre: ['Ventre lourd', ['lum', 'z_b', 'pause', 'coh']] };
// f(id) : 0 si la séance n'a pas été faite récemment, jusqu'à 4 si elle vient de l'être
function composer(T, etat, d, f = () => 0) {
  let l = ETATS[etat][1]; if (etat === 'forme' && (Programme.enRepos(d) || R.doux)) l = ['m_br', 'haut', 'mou', 'ecran']; const m = l.map((k) => Math.max(1, Math.round(duree(etapes(k, d)) / 60))), o = [];
  for (let b = 1; b < 1 << l.length; b++) { const ids = l.filter((_, i) => b >> i & 1), t = l.reduce((a, _, i) => a + (b >> i & 1 ? m[i] : 0), 0); if (ids.length > 3 || t > T + 1 || (ids.includes('bassin') && ids.includes('bassin_c'))) continue; o.push({ ids, min: t, v: Math.abs(T - t) * 1.2 + (ids.length - 1) * 1.1 + ids.reduce((a, k) => a + f(k), 0) }); }
  return o.sort((a, b) => a.v - b.v).slice(0, 5);
}
// matériel à avoir sous la main, annoncé sur la carte de la séance puis au tout début
const bouteilles = (l) => l.some((s) => s.bt);
const preparer = (l) => bouteilles(l) ? [{ h: 'mouv', prep: 1, mv: 'materiel', n: 'Prépare ton matériel', p: 18, d: 0, c: 'Pour cette séance, il te faut deux bouteilles d\'eau pleines, une pour chaque main. Pose-les sur une table stable, à portée de main.', y: 'Deux bouteilles d\'eau et une table', bloc: l[0].bloc, sid: l[0].sid, de: l[0].de }, ...l] : l;
const duree = (l) => l.reduce((a, s) => a + s.d + (s.p || 0), 0);
return { modeles, SI, SI_DITS: [SI_PETIT, SI_BOUGE, SI_PONT, SI_CHAT, SI_AV], T, S, ZN, ETATS, composer, cle, remplacer, remplacable, nomCle, REMP, etats: () => R, zone, met, dosable, etapes, bouteilles, preparer, duree, min: (id, d) => Math.max(1, Math.round(duree(etapes(id, d)) / 60)), nom: (id, d = new Date()) => S[id].nom ? S[id].nom(d) : S[id].t,
  regler(o) { R = { ...R, ...o }; for (const k in cache) delete cache[k]; mods = null; } };
})();
