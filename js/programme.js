// Programme « Remise en forme » : mêmes semaines, mêmes blocs et mêmes durées que l'application d'origine.
window.Programme = (() => {
const D = {"abdos":[{"n":"Respiration du transverse","t":60,"t2":45,"beat":[5,4],"br":1,"set":"Sur le dos, plie les genoux, pieds à plat. Pose les mains sur le bas du ventre.","key":"Expire lentement par la bouche, et rapproche le nombril de la colonne, comme pour fermer un pantalon serré.","tip":"Le bassin et les côtes ne bougent pas. Seul le bas du ventre se creuse."},{"n":"Ventre creusé à quatre pattes","t":50,"t2":40,"beat":[5,4],"br":1,"set":"À quatre pattes, mains sous les épaules, genoux sous les hanches. Laisse le ventre se relâcher.","key":"À l'expiration, remonte le nombril vers la colonne, sans arrondir le dos.","tip":"Le dos reste plat et immobile. Relâche le ventre à l'inspiration."},{"n":"Talons au sol en alternance","t":60,"beat":[3.2,2.6],"set":"Sur le dos, monte un genou, puis l'autre, au-dessus des hanches. Bras le long du corps.","key":"Descends un pied vers le sol en expirant. Le bas du dos ne doit pas se décoller.","tip":"Si le dos se creuse, descends le pied moins bas.","out":"Repose les pieds l'un après l'autre."},{"n":"Bras et jambe opposés, à quatre pattes","t":60,"beat":[3.6,2.8],"set":"À quatre pattes, dos plat. Creuse légèrement le ventre avant de bouger.","key":"Allonge un bras et la jambe opposée en expirant. Le bassin reste bien à plat.","tip":"Imagine un verre d'eau posé sur le bas du dos. Allonge-toi plutôt que de monter haut."},{"n":"Planche sur les genoux","t":25,"sets":2,"beat":[3,2.6],"set":"Avant-bras au sol, coudes sous les épaules. Au signal, recule les genoux et descends le bassin.","key":"Aligne la tête, le bassin et les genoux. Serre les fessiers et le bas du ventre.","tip":"Continue à respirer, et repousse le sol avec les avant-bras.","out":"Repose le ventre au sol."},{"n":"Planche latérale sur les genoux","t":25,"two":1,"beat":[3,2.6],"side":"Appui sur l'avant-bras {R}","set":"Sur le côté {R}, coude {R} sous l'épaule, genoux pliés vers l'arrière. Au signal, monte le bassin.","key":"Pousse le bassin vers le haut et vers l'avant. Le corps reste droit, des épaules aux genoux.","tip":"Éloigne l'épaule {Rf} de l'oreille, et continue à respirer."},{"n":"Pont","t":60,"beat":[3.4,3],"set":"Sur le dos, pieds à plat. Creuse le bas du ventre, puis monte doucement le bassin.","key":"Garde les côtes basses et le ventre creusé. Ce sont les fessiers qui montent le bassin.","tip":"Pousse dans les talons, sans cambrer le bas du dos.","out":"Redescends lentement."},{"n":"Posture de l'enfant","t":45,"beat":[4.5,3.5],"calm":1,"set":"À quatre pattes, recule les fesses vers les talons. Pose le front, bras allongés.","key":"Relâche complètement le ventre, et respire dans le bas du dos.","tip":"Un coussin sous les fesses peut aider."},{"n":"Bras et jambe opposés, sur le dos","t":60,"beat":[3.6,2.8],"set":"Sur le dos, monte un genou, puis l'autre, au-dessus des hanches. Tends les bras vers le plafond.","key":"Allonge une jambe et le bras opposé en expirant. Le bas du dos reste près du sol.","tip":"Si le dos se creuse, garde la jambe plus haute.","out":"Repose les pieds l'un après l'autre."},{"n":"Genoux décollés","t":25,"sets":2,"beat":[3,2.6],"set":"À quatre pattes, orteils retournés sous les pieds. Au signal, décolle les genoux de quelques centimètres.","key":"Dos plat, genoux juste au-dessus du sol. Le ventre reste creusé.","tip":"Repousse le sol avec les mains, et garde un souffle régulier.","out":"Repose les genoux."},{"n":"Planche sur les avant-bras","t":30,"sets":2,"beat":[3,2.6],"set":"Avant-bras au sol, coudes sous les épaules. Au signal, recule les pieds et tends les jambes.","key":"Serre les fessiers et le bas du ventre. Le bassin ne descend pas.","tip":"Si le bas du dos se creuse, pose les genoux et continue.","out":"Repose les genoux, puis le ventre."},{"n":"Planche latérale jambes tendues","t":30,"two":1,"beat":[3,2.6],"side":"Appui sur l'avant-bras {R}","set":"Sur le côté {R}, coude {R} sous l'épaule, jambes tendues. Au signal, monte le bassin et lève le bras {L}.","key":"Pousse le bassin vers le haut. Le corps reste droit, de la tête aux pieds.","tip":"Si c'est trop dur, plie les genoux et garde le bassin haut."}],"bras":[{"n":"Cercles de bras","sub":"Échauffement","warm":1,"rep":[2.4],"go":["Tourne"],"set":"Échauffement. Debout, bras tendus sur les côtés. Fais des cercles souples.","key":"Épaules basses, loin des oreilles. Agrandis les cercles peu à peu.","tip":"Change de sens quand tu veux."},{"n":"Pompes sur les genoux","sub":"Triceps et poitrine","rep":[2.2,0.2,1.6,0.4],"go":["Descends","Pousse"],"set":"Au sol, en appui sur les genoux, mains un peu plus larges que les épaules. Inspire en descendant, souffle en poussant.","key":"Serre le ventre et les fessiers. Le corps reste droit des genoux à la tête.","tip":"Trop dur ? Descends moins bas, ou fais-les mains contre un mur."},{"n":"Curl biceps","sub":"Biceps et avant-bras","rep":[1.6,0.3,2.4,0.3],"go":["Monte","Freine"],"set":"Debout, une bouteille dans chaque main, paumes vers l'avant. Souffle en montant.","key":"Les coudes restent collés au corps. Seuls les avant-bras bougent.","tip":"Freine bien la descente. Ne balance pas le dos."},{"n":"Développé épaules","sub":"Épaules et triceps","rep":[1.6,0.3,2.4,0.3],"go":["Pousse","Freine"],"set":"Debout, les bouteilles à hauteur des épaules, paumes devant. Pousse vers le haut en soufflant.","key":"Serre le ventre et les fessiers pour ne pas creuser le bas du dos.","tip":"Si l'épaule gêne, monte moins haut, un peu vers l'avant."},{"n":"Rowing buste penché","sub":"Dos et biceps","rep":[1.6,0.4,2.2,0.3],"go":["Tire","Freine"],"set":"Plie les genoux, penche le buste, dos plat, bras pendants. Tire les coudes vers l'arrière en soufflant.","key":"Le mouvement part des coudes. Serre les omoplates en haut.","tip":"Garde le dos plat et la nuque longue. Si le dos fatigue, redresse-toi un peu."},{"n":"Extension triceps","sub":"Arrière des bras","rep":[1.6,0.3,2.4,0.3],"go":["Tends","Freine"],"set":"Debout, coudes levés près de la tête, bouteilles derrière la nuque. Tends les bras vers le haut en soufflant.","key":"Les coudes restent hauts et pointent vers l'avant. Seuls les avant-bras bougent.","tip":"Tiens bien les bouteilles. Trop dur ? Prends-en une seule, à deux mains."}],"fascias":[{"n":"Chien tête en bas","t":60,"set":"Mains au sol, monte le bassin, genoux souples.","key":"Repousse le sol avec les mains, et envoie les fesses vers le haut et l'arrière.","tip":"Pédale doucement, genoux souples. Les talons n'ont pas besoin de toucher le sol."},{"n":"Fente basse inclinée","t":45,"two":1,"side":"Jambe {Rf} derrière","set":"Genou {R} au sol derrière, pied {L} devant. Lève le bras {R} et penche-toi à {Lf}.","key":"Serre le fessier {R} et rentre le bassin avant de te pencher.","tip":"Grandisse-toi d'abord, puis incline-toi, sans creuser le bas du dos."},{"n":"Papillon penché","t":90,"set":"Assis, plantes de pieds jointes. Penche-toi et laisse le dos s'arrondir.","key":"Relâche la tête et les épaules. C'est le poids du buste qui étire, pas les bras.","tip":"Ne tire pas sur les pieds. Laisse les genoux descendre tout seuls."},{"n":"Jambes écartées, penché en avant","t":120,"set":"Assis, jambes écartées, genoux un peu fléchis. Penche-toi en partant du bassin.","key":"Bascule le bassin vers l'avant. C'est lui qui part en premier, pas la tête.","tip":"À chaque expiration, avance un peu les mains, sans forcer."},{"n":"Figure 4 sur le dos","t":60,"two":1,"side":"Cheville {Rf} croisée","set":"Sur le dos, cheville {Rf} sur le genou {L}. Main {Rf} entre les jambes, tiens l'arrière de la cuisse {Lf}.","key":"Garde le bassin posé au sol, et tire la cuisse, pas le genou.","tip":"Fléchis le pied {R} pour protéger le genou. La tête reste au sol."},{"n":"Torsion allongée","t":60,"two":1,"side":"Genou {L} vers la {Rf}","set":"Sur le dos, laisse descendre le genou {L} vers la {Rf}. Ouvre les bras.","key":"Garde l'épaule {Lf} au sol, même si le genou reste plus haut.","tip":"Un coussin sous le genou peut aider. Expire longuement."},{"n":"Ligne postérieure","t":120,"set":"Debout, avant des pieds sur un livre, talons au sol. Rentre le menton et enroule le dos.","key":"Enroule le dos vertèbre par vertèbre, menton rentré, bras relâchés.","tip":"Plie puis tends doucement les genoux.","out":"Remonte lentement, vertèbre par vertèbre."},{"n":"Ligne fonctionnelle postérieure","t":60,"two":1,"side":"Jambe {Rf} pliée devant","set":"Posture du pigeon, jambe {Rf} pliée devant. Allonge le bras {L} en diagonale vers la {Rf}.","key":"Recule le bassin pendant que la main {Lf} s'allonge loin devant.","tip":"Si le genou tire, passe à la figure 4 sur le dos."},{"n":"Ligne fonctionnelle antérieure","t":60,"two":1,"side":"Jambe {Lf} tendue","set":"À genoux, jambe {Lf} tendue sur le côté. Ouvre le bras {R} vers le haut et l'arrière.","key":"Tourne d'abord la poitrine vers la {Rf}, puis ouvre le bras {R}.","tip":"Main {Lf} en appui. Garde la jambe {Lf} allongée, sans forcer sur le genou."},{"n":"Ligne latérale","t":60,"two":1,"side":"Jambe {Rf} derrière","set":"Debout près d'un mur, croise la jambe {Rf} derrière. Lève le bras {R} et penche-toi à {Lf}.","key":"Pousse la hanche vers la {Rf}, pendant que le bras {R} s'allonge vers la {Lf}.","tip":"Penche-toi bien sur le côté, sans partir vers l'avant."},{"n":"Ligne spirale","t":60,"two":1,"side":"Jambe {Rf} pliée","set":"Assis, pied {R} à l'extérieur du genou {L}. Grandisse-toi et tourne à {Rf}.","key":"Grandisse-toi à l'inspiration, tourne à l'expiration.","tip":"La poitrine et le visage tournent du même côté, sans forcer sur la nuque."},{"n":"Ligne antérieure","t":45,"two":1,"side":"Jambe {Rf} derrière","set":"Genou {R} au sol derrière, dessus du pied au sol. Lève les bras et ouvre la poitrine.","key":"Serre le fessier {R} et rentre le bassin avant d'ouvrir la poitrine.","tip":"Va vers le haut plutôt que vers l'arrière. La nuque reste longue."},{"n":"Repos du psoas","t":60,"set":"Sur le dos, plie les genoux, pieds à plat écartés comme le bassin. Mains sur le ventre.","key":"Ne force rien. Laisse le poids des cuisses descendre dans les hanches.","tip":"Laisse le ventre se gonfler à l'inspiration, et se relâcher à l'expiration."},{"n":"Pont","t":60,"set":"Toujours sur le dos. Serre les fessiers et monte doucement le bassin.","key":"Ce sont les fessiers qui montent le bassin, pas le bas du dos.","tip":"Pousse dans les talons, et garde les côtes basses.","out":"Redescends lentement."},{"n":"Fente psoas","t":60,"two":1,"side":"Jambe {Rf} derrière","set":"Genou {R} au sol sur un coussin, pied {L} devant. Buste droit, mains sur la cuisse.","key":"Serre le fessier {R} et rentre le bassin. Ensuite seulement, avance un peu.","tip":"Le buste reste droit. Si le bas du dos se creuse, recule légèrement."},{"n":"Genou vers la poitrine","t":60,"two":1,"side":"Jambe {Rf} allongée","set":"Sur le dos, ramène le genou {L} vers la poitrine. Allonge la jambe {Rf} au sol.","key":"Garde le bas du dos proche du sol pendant que la jambe {Rf} s'allonge.","tip":"Pousse le talon {R} au loin, sans décoller le bassin."},{"n":"Posture de l'enfant","t":60,"set":"À quatre pattes, recule les fesses vers les talons. Pose le front, bras allongés.","key":"Recule les fesses vers les talons, pendant que les mains s'allongent devant.","tip":"Relâche le ventre et le bas du dos. Un coussin sous les fesses peut aider."},{"n":"Spirale debout","t":60,"two":1,"side":"Jambe {Rf} devant","set":"Debout, croise la jambe {Rf} devant l'autre. Lève le bras {R} et penche-toi à {Lf}.","key":"Tourne la poitrine et le regard vers le ciel, sous le bras levé.","tip":"Respire dans le flanc étiré, sans creuser le bas du dos."}],"x":{"Spirale debout":"Respire dans le flanc étiré. Si un côté te semble plus raide, restes-y un peu plus longtemps.","Chien tête en bas":"Écarte bien les doigts et pousse le sol avec toute la main, pas seulement le talon de la main.","Fente basse inclinée":"Sens l'étirement qui court de la hanche jusqu'au bout des doigts. Le genou au sol reste sur sa serviette.","Papillon penché":"Laisse la tête lourde. À chaque expiration, le dos s'arrondit un tout petit peu plus.","Jambes écartées, penché en avant":"Les rotules regardent le plafond. Si l'arrière du genou tire, plie-le un peu plus.","Figure 4 sur le dos":"Relâche les épaules et la nuque au sol. C'est la hanche qui s'ouvre, pas le genou qui force.","Torsion allongée":"Laisse le poids de la jambe faire le travail. Le ventre se relâche à chaque expiration.","Ligne postérieure":"Imagine une ligne qui part de la plante des pieds et remonte jusqu'au crâne. C'est elle qu'on allonge.","Ligne fonctionnelle postérieure":"Allonge la diagonale, de la hanche jusqu'à la main opposée. Le bassin reste lourd.","Ligne fonctionnelle antérieure":"Ouvre la poitrine comme une porte. Le genou au sol reste bien calé sur la serviette.","Ligne latérale":"Sens tout le flanc s'ouvrir, de la hanche aux côtes. Respire dans ce côté.","Ligne spirale":"Pense à grandir avant de tourner. La rotation monte du bassin vers les épaules.","Ligne antérieure":"L'avant de la hanche s'étire. Le bas du dos reste long, sans se creuser.","Repos du psoas":"Laisse le dos s'élargir sur le tapis. Il n'y a rien à faire, juste relâcher.","Pont":"Les genoux restent dans l'axe des pieds, sans s'écarter ni se rapprocher.","Fente psoas":"Petit mouvement, gros effet. Avance à peine, en gardant le genou avant au-dessus de la cheville.","Genou vers la poitrine":"Tiens la cuisse, pas le tibia, pour laisser le genou tranquille.","Posture de l'enfant":"Si les genoux n'aiment pas, glisse un coussin entre les fesses et les talons.","Respiration du transverse":"Le ventre se creuse comme si tu fermais une ceinture, doucement, sans bloquer la respiration.","Ventre creusé à quatre pattes":"Le dos reste plat comme une table. Seul le ventre remonte vers la colonne.","Talons au sol en alternance":"Le bas du dos ne décolle pas du sol. Si c'est le cas, raccourcis le mouvement.","Bras et jambe opposés, à quatre pattes":"Allonge-toi dans les deux sens, comme si quelqu'un tirait la main et le pied.","Planche sur les genoux":"Pousse le sol avec les avant-bras, et garde les fesses alignées avec le dos.","Planche latérale sur les genoux":"Monte la hanche du dessus vers le plafond. Le corps forme une ligne droite.","Bras et jambe opposés, sur le dos":"Le bas du dos reste collé au sol pendant que le bras et la jambe s'éloignent.","Genoux décollés":"Les genoux flottent à deux centimètres du sol. Pas plus, et le dos reste plat.","Planche sur les avant-bras":"Serre les fessiers et rentre légèrement le bassin. Le bas du dos ne s'affaisse pas.","Planche latérale jambes tendues":"L'épaule reste au-dessus du coude. Si c'est trop dur, pose le genou du dessous.","Cercles de bras":"Fais de grands cercles lents, comme pour dessiner dans l'air.","Pompes sur les genoux":"Les coudes partent légèrement vers l'arrière, pas complètement sur les côtés.","Pompes mains sur une table":"Les coudes partent légèrement vers l'arrière. Le corps reste droit des talons à la tête.","Curl biceps":"Compte deux temps pour monter, trois pour descendre.","Curl à la serviette":"Le pied résiste, les mains montent. Plus tu tires, plus c'est dur.","Développé épaules":"Les poignets restent au-dessus des coudes, tout le long du mouvement.","Développé à la serviette":"Écarte fort les mains sur la serviette, comme pour la déchirer, pendant que les bras montent.","Rowing buste penché":"Imagine que tu veux pincer un crayon entre les omoplates.","Rowing à la serviette":"Écarte fort les mains et ramène la serviette vers le ventre en serrant les omoplates.","Extension triceps":"Les coudes restent serrés près de la tête. Seuls les avant-bras bougent.","Extension triceps à la serviette":"La main du bas résiste, le bras du haut se tend. Change de bras au signal."},"hold":["Très bien. Relâche la mâchoire et les épaules.","Respire lentement par le nez. L'expiration est plus longue que l'inspiration.","C'est le moment où le corps lâche un peu. Reste.","Bien. Pas de douleur vive : juste une tension confortable.","Garde le visage détendu, tu y es presque."],"effort":["Garde le rythme, c'est très bien.","Souffle sur l'effort.","Reste propre, même si c'est dur. La qualité avant la vitesse.","Encore un peu. Le ventre reste serré."]};
const START = new Date(2026, 11, 21), NW = 48; // lundi 21 décembre 2026
// Après la semaine 48 : phase 5, le programme renforcé, en cycles de 12 semaines qui se renouvellent.
// Avec « stable », on garde au contraire les semaines 37 à 48 en boucle, sans augmenter.
const boucle = (w) => (w > NW && set.stable ? NW - 11 + (w - NW - 1) % 12 : w);
const kphOf = (w) => Math.min(5, Math.ceil(w / 12));
let set = { dur: 15, renfo: 0, sansb: 0, fesse: 0, doux: 0, trans: 8, stable: 0, dif: 0 };
let KPH = 1, NIV = 0, SOUPLE = false, DIF = 0, RESTE = 0;
// Niveau 4 au premier cycle renforcé, 5 au deuxième, puis chaque cycle repart un mois au niveau 4 : l'effort ondule sans grimper sans fin
const palierOf = (w) => (w > NW ? (w > NW + 12 && (w <= NW + 24 || (w - NW - 1) % 12 > 3) ? 5 : 4) : w > 36 ? 3 : w > 24 ? 2 : w > 12 ? 1 : 0);
// Difficulté choisie, de -2 à 2 : elle décale le niveau de force, entre 0 et 5 ; ce qui dépasse allonge ou raccourcit les efforts.
// Genoux au repos : on peut alléger, jamais durcir.
const doser = (w, vac) => { const v = palierOf(w) - (w % 4 === 0 ? 1 : 0) - (set.renfo ? 1 : 0), x = Math.max(0, v) + set.dif; DIF = vac ? Math.min(0, set.dif) : set.dif; NIV = vac ? 0 : Math.min(5, Math.max(0, x)); RESTE = vac ? DIF : x - NIV; };
const REPOSE = { kurma: [28], abdos: [7], fascias: [16] };
const dose = (b, l) => { if (!DIF) return l; const niv = b.app === 'bras' || (b.app === 'kurma' && (b.p.se === 'P' || (b.p.se === 'J' && !b.p.from))) || (b.app === 'abdos' && b.p.r === 'B'), force = niv && !(set.fesse && b.app === 'kurma');
  return l.map((s) => { if (s.warm || (REPOSE[s.lib] || []).includes(s.i)) return s; // un étirement peut raccourcir, il ne s'allonge jamais
    const k = s.eff ? (force ? RESTE : DIF) * .1 : Math.min(0, DIF) * .1; return k ? { ...s, d: Math.max(10, Math.round(s.d * (1 + k))) } : s; }); };
const K = (se, extra) => ({ app: 'kurma', p: { ph: KPH === 5 && se === 'A' && SOUPLE ? 4 : KPH, se, genou: 1, ...extra, ...(NIV && !set.fesse && !(set.si && se === 'P') && (se === 'P' || (se === 'J' && !extra?.from)) ? { niv: NIV } : {}) } });
const A = (app, p) => ({ app, p: { ...p, ...(NIV && (app === 'bras' || (app === 'abdos' && p.r === 'B')) ? { niv: NIV } : {}) } });
const GEN = {
  kA: 'Uttanasana et Janu Sirsasana genoux fléchis, une brique sous le genou plié.',
  kB: 'Lézard : serviette sous le genou arrière, tibia avant vertical, sinon Figure 4 sur le dos. Malasana assis sur une brique.',
  kBsoft: 'Version douce : sans lézard ni Malasana aujourd\'hui.',
  kBfin: 'Prasarita mains sur les briques, genoux souples.',
};
const JAMB = 'Rien ne plie sous charge : tout se fait couché, sauf les montées sur pointes, jambes tendues et mains au mur.';
const KA = {
  1: ['Chat-vache, chien, puis les postures de la séance A de la phase 1.', GEN.kA],
  2: ['Chat-vache, chien, jambe tendue au plafond puis ouverte sur le côté, Prasarita C, épaules entre les jambes, pinces assises.', 'Pinces assises : genoux un peu fléchis si l\'arrière du genou tire.'],
  3: ['Chat-vache, chien, Padahastasana, Prasarita épaules entre les jambes, Upavistha, Paschimottanasana, jambe tendue levée, Purvottanasana.', 'La chaise contre le mur est remplacée par la jambe tendue levée : les cuisses travaillent sans plier le genou sous charge.'],
};
KA[4] = [KA[3][0], KA[3][1]];
KA[5] = ['Chat-vache, chien, puis les flexions avant en poussant et relâchant, jambe tendue levée, superman, Purvottanasana.', KA[3][1]];
const KTIP = 'Si l\'intérieur du genou tire quand les bras poussent sous les jambes, plie davantage les genoux.';
const KB = {
  2: ['Chat-vache, chien, papillon et jambes écartées à la place du pigeon, bras sous les genoux assis, Kurmasana préparatoire.', 'Pas de pigeon ni de Malasana : des postures assises les remplacent. ' + KTIP, 5, 'Papillon, Kurmasana préparatoire, genoux vers la poitrine.'],
  3: ['Chat-vache, chien, papillon et jambes écartées à la place du pigeon, Kurmasana genoux fléchis sur une brique, pont.', 'Pas de pigeon : des postures assises le remplacent. ' + KTIP, 4, 'Kurmasana genoux fléchis sur une brique, pont, genoux vers la poitrine.'],
  4: ['Chat-vache, chien, bras sous les genoux assis, Prasarita, Kurmasana complète, Purvottanasana, le poisson.', 'Pas de Malasana : les bras passent sous les genoux en position assise. ' + KTIP, 4, 'Kurmasana complète, Purvottanasana, le poisson.'],
};
KB[5] = ['Chat-vache, chien, bras sous les genoux assis, Prasarita, Kurmasana en poussant et relâchant, Purvottanasana, le poisson.', KB[4][1], 4, 'Kurmasana en poussant et relâchant, Purvottanasana, le poisson.'];
const PONT_B = () => NIV > 1 && !set.fesse && !set.si ? ({ t: 'Pont sur une jambe', desc: [0, 0, 30, 40, 45, 50][NIV] + ' secondes de chaque côté, bassin horizontal. Trop dur : garde les deux pieds au sol.', knee: 'Arrête si le genou d\'appui se plaint, et reviens au pont à deux pieds.', short: 1, ...K('P') }) : ({ t: 'Pont talons éloignés', desc: 'Deux fois ' + (NIV === 1 && !set.fesse && !set.si ? 40 : 30) + ' secondes, talons loin des fesses : ça renforce l\'arrière des cuisses et protège le tendon sous la fesse.', knee: 'Genoux à peine pliés, aucune charge dessus.', short: 1, ...K('P') });
const ISCH_B = () => ({ t: 'Ischio-jambiers, en douceur', desc: 'Couché avec la sangle, une jambe puis l\'autre, puis les jambes contre le mur. 3 minutes.', knee: 'Genou un peu plié si l\'arrière du genou tire. Tension douce, jamais sous la fesse.', short: 1, ...K('I') });
const POS = {
  fascias: { lv: { 0: 1, 1: 1, 2: 2, 3: 2, 4: 3, 5: 3, 6: 0, 7: 2, 8: 1, 9: 0, 10: 2, 11: 1, 12: 3, 13: 3, 14: 1, 15: 3, 16: 1, 17: 0 }, R: { A: [0, 1, 2, 3, 4, 5], B: [6, 9, 17, 8, 10, 7], C: [14, 1, 16, 12, 13, 15] } },
  abdos: { lv: { 0: 3, 1: 1, 2: 3, 3: 1, 4: 1, 5: 3, 6: 3, 7: 1, 8: 3, 9: 1, 10: 1, 11: 3 }, R: { A: [0, 2, 6, 5, 1, 3, 4, 7], B: [0, 8, 11, 1, 3, 9, 10, 7] } },
};
// Repos des genoux : rien à genoux, à quatre pattes ni accroupi, quel que soit le bloc
let REPOS = false;
const APPUI = { kurma: [0, 8, 9], fascias: [1, 7, 8, 14, 16], abdos: [1, 3, 4, 5, 7, 9] }, enRepos = (t) => !!set.vac && t >= set.vac[0] && t <= set.vac[1];
// Exercices d'un bloc fascias ou abdos, dans l'ordre où la séance les joue
function exIds(b) {
  let ids = POS[b.app].R[b.p.r || 'A'];
  if (b.p.swap) { const [a, c] = String(b.p.swap).split(':').map(Number); ids = ids.map((i) => (i === a ? c : i)); }
  if (b.p.ex) { const k = String(b.p.ex).split(',').map(Number); ids = ids.filter((i) => k.includes(i)); }
  // Gêne sous la fesse : ni jambes écartées penché en avant, ni ligne postérieure debout
  if (b.app === 'fascias' && set.fesse) ids = ids.filter((i) => i !== 3 && i !== 6);
  if (REPOS) { ids = ids.filter((i) => !APPUI[b.app].includes(i)); if (b.app === 'abdos' && ids.length < 2) ids = [0, 2, 6]; }
  return ids;
}
// Durée réelle d'un bloc en secondes, calculée comme le font les séances
const FT = [60, 45, 90, 120, 60, 60, 120, 60, 60, 60, 60, 45, 60, 60, 60, 60, 60, 60], F2 = [1, 4, 5, 7, 8, 9, 10, 11, 14, 15, 17];
// par phase : secondes tenues, nombre de transitions, secondes en moins quand les flexions avant sont raccourcies
const KT = { A: { 1: [600, 8, 210], 2: [600, 9, 220], 3: [600, 6, 180], 4: [600, 6, 180] }, B: { 1: [600, 11, 60], 2: [600, 8, 60], 3: [600, 7, 120], 4: [600, 7, 150] }, fin: { 1: [300, 6, 60], 2: [240, 3, 60], 3: [360, 3, 120], 4: [360, 3, 120] } };
function secs(b) {
  const tr = set.trans ?? 8, p = b.p;
  if (b.app === 'automassage') return 600;
  if (b.app === 'bras' && p.niv === 3 && p.mode === 'std') return p.tours === 1 ? 327 : 607;
  if (b.app === 'bras') return p.tours === 1 ? (p.mode === 'std' ? 322 : 302) : (p.mode === 'std' ? 592 : 557);
  if (b.app === 'abdos') return 300;
  if (b.app === 'fascias') {
    let prep = 0, hold = 0;
    exIds(b).forEach((i, k) => { prep += +p.prep + (k ? 0 : 3); hold += FT[i]; if (F2.includes(i)) { prep += Math.max(9, Math.round(p.prep * .7)); hold += FT[i]; } });
    return prep + hold * (p.mode === 'ten' ? Math.min(1, ((p.cap || 600) - prep) / hold) : 1);
  }
  if (p.se === 'P') return p.niv === 1 || p.niv === 3 ? 90 : 70;
  if (p.se === 'I') return 180 + 2 * tr;
  if (p.se === 'J') return p.from ? 40 : (p.skip ? 265 + 7 * tr : 305 + 8 * tr) + (p.niv || 0) * 5 + (p.niv ? 5 : 0);
  if (p.to) return p.to - p.from > 1 ? 120 + 3 * tr : 60;
  const [h, n, less] = KT[p.from ? 'fin' : p.se][p.ph || 1], sk = p.skip ? String(p.skip).split(',').length : 0;
  return h - sk * 60 + (n - sk) * tr - (set.fesse ? less : 0);
}
function blockPos(b) {
  if (b.app === 'bras') return [0, 0];
  const P = POS[b.app];
  if (P) {
    let ids = P.R[b.p.r || 'A'] || P.R.A;
    ids = exIds(b);
    if (!ids.length) return [1, 3];
    return [P.lv[ids[0]], P.lv[ids[ids.length - 1]]];
  }
  if (b.app === 'kurma') { const se = b.p.se; return se === 'P' || se === 'I' ? [3, 3] : se === 'J' ? (b.p.skip ? [3, 3] : b.p.from ? [0, 0] : [0, 3]) : b.p.from ? (KPH > 1 && !b.p.to ? [2, 3] : +b.p.from >= 8 ? [2, 2] : [0, 2]) : [1, b.p.se === 'B' && KPH === 1 ? 2 : 3]; }
  return [1, 3];
}
function posOrder(B) {
  if (B.length < 2 || B.length > 5) return B;
  const pos = B.map(blockPos);
  const cost = (o) => o.reduce((c, x, k) => c + (k ? Math.max(0, pos[o[k - 1]][1] - pos[x][0]) * 10 + Math.abs(pos[o[k - 1]][1] - pos[x][0]) : 0), 0) + o.reduce((c, x, k) => c + Math.abs(x - k) * 0.01, 0);
  const perms = (a) => a.length < 2 ? [a] : a.flatMap((x, k) => perms(a.filter((_, j) => j !== k)).map((r) => [x, ...r]));
  let best = null, bc = Infinity;
  for (const o of perms(B.map((_, k) => k))) { const c = cost(o); if (c < bc) { bc = c; best = o; } }
  return best.map((k) => B[k]);
}
function plan(w, d, dur, soft, vac) {
  const ph = w <= 4 ? 1 : w <= 8 ? 2 : 3, light = w % 4 === 0;
  SOUPLE = w % 2 === 0;
  const kph = kphOf(w); KPH = kph; doser(w, vac);
  const prep = ph === 1 ? 18 : 12, bmode = ph === 1 || soft ? 'doux' : 'std';
  const expr = ph === 3 ? { r: 'B', ex: '0,1,8,3' } : { r: 'A', ex: '0,1,2,3' };
  const fin = ph === 1 ? { r: 'A', ex: '4,5,6,7' } : { r: 'B', ex: '9,10,11,7' };
  const finD = ph === 1 ? 'Pont, planche latérale puis planche sur les genoux, posture de l\'enfant.' : 'Planche latérale jambes tendues, ours, planche avant-bras, posture de l\'enfant.';
  const B = [];
  const add = (t, desc, knee, b) => B.push({ t, desc, knee, ...b });
  // Au sol seulement : les montées sur pointes se font à part, debout, avant de descendre
  const jambes = () => add('Hanches et jambes', 'Couché : pont, pont sur une jambe, coquillage, jambe levée sur le côté, superman.', JAMB, K('J', { tip: JAMB, skip: '8' }));
  let extra = null;
  switch (d) {
    case 0:
      add('Kurmasana, séance A', KA[kph][0], KA[kph][1], K('A', { tip: KA[kph][1] }));
      add('Bras, premier tour', 'Cercles de bras, pompes sur une table, curl, développé, rowing, triceps : un tour.', 'Pompes mains sur une table, aucun appui sur les genoux.', A('bras', { mode: bmode, tours: 1 }));
      extra = jambes;
      break;
    case 1:
      add('Fascias, routine A', soft ? 'Chien, papillon, jambes écartées, figure 4, torsion. Sans la fente basse aujourd\'hui.' : 'Chien, fente basse, papillon, jambes écartées, figure 4, torsion.', soft ? 'Version douce : pas de fente.' : 'Fente basse : serviette sous le genou, tibia avant vertical, une main sur une brique.', A('fascias', { r: 'A', mode: 'ten', prep, ...(soft ? { ex: '0,2,3,4,5' } : {}) }));
      add('Abdos profonds, début', ph === 3 ? 'Sur le dos : transverse, bras et jambe opposés. Puis à quatre pattes : ventre creusé, bras et jambe opposés.' : 'Sur le dos : transverse, talons au sol. Puis à quatre pattes : ventre creusé, bras et jambe opposés.', 'Serviette pliée sous les genoux à quatre pattes.', A('abdos', { ...expr, prep }));
      extra = jambes;
      break;
    case 2:
      add('Psoas, jour léger', soft ? 'Posture de l\'enfant, puis sur le dos : repos du psoas, pont, genou vers la poitrine. Sans les fentes aujourd\'hui.' : 'Fente psoas, fente basse, posture de l\'enfant, puis sur le dos : repos du psoas, pont, genou vers la poitrine.', soft ? 'Version douce : pas de fente.' : 'Fente psoas : tibia avant vertical, bassin avancé de quelques centimètres seulement.', A('fascias', { r: 'C', mode: 'ten', prep, ...(soft ? { ex: '12,13,15,16' } : {}) }));
      // Avec un deuxième bloc, le psoas garde ses étirements : le pont est déjà dans « Hanches et jambes »
      if (dur === 15 && !light) { B[0].p.ex = soft ? '12,15,16' : '14,15,16'; B[0].desc = soft ? 'Posture de l\'enfant, puis sur le dos : repos du psoas, genou vers la poitrine. Sans les fentes aujourd\'hui.' : 'Fente psoas, posture de l\'enfant, puis sur le dos : genou vers la poitrine.'; }
      jambes();
      if (dur !== 10 && !light) add('Mollets, debout', 'Montées sur la pointe des pieds, mains au mur.', 'Jambes tendues sans verrouiller les genoux.', K('J', { from: 8, to: 9 }));
      break;
    case 3:
      if (kph > 1) add('Kurmasana, séance B', KB[kph][0], KB[kph][1], K('B', { tip: KB[kph][1] }));
      else add('Kurmasana, séance B', soft ? 'Chat-vache, chien, Prasarita, papillon, Upavistha, bras de Gomukhasana et de l\'aigle.' : 'Chat-vache, chien, Prasarita, lézard, Malasana assis sur une brique, papillon, Upavistha, bras de Gomukhasana et de l\'aigle.', soft ? GEN.kBsoft : GEN.kB, K('B', { tip: soft ? GEN.kBsoft : GEN.kB, ...(soft ? { skip: '2,3,4' } : {}) }));
      add('Abdos profonds, fin', finD, ph === 1 ? 'Serviette pliée sous les genoux.' : 'Ours : genoux à deux centimètres du sol, pas plus.', A('abdos', { ...fin, prep }));
      extra = jambes;
      break;
    case 4:
      add('Bras, séance complète', 'Échauffement puis deux tours des cinq exercices.', 'Pompes mains sur une table. Rowing genoux à peine fléchis.', A('bras', { mode: bmode }));
      add('Hanches : papillon et figure 4', 'Deux étirements tirés de la routine A des fascias.', 'Figure 4 : tire la cuisse, jamais le genou.', A('fascias', { r: 'A', mode: 'full', ex: '2,4', prep }));
      // Programme renforcé, version 20 minutes : le troisième tour de bras prend la place des abdos, déjà faits la veille
      if (NIV > 4 && dur === 20) { B[0].p.tours = 3; B[0].desc = 'Échauffement puis trois tours des cinq exercices.'; }
      else extra = () => add('Abdos profonds, fin', finD, 'Serviette pliée sous les genoux.', A('abdos', { ...fin, prep }));
      break;
    case 5:
      if (light) return { light, test: true, B: [{ t: 'Yoga doux', desc: 'Chien, fente basse, papillon, jambes écartées, figure 4, torsion. Semaine allégée.', knee: 'Serviette sous le genou.', ...A('fascias', { r: 'A', mode: 'ten', prep: 12 }) }] };
      add('Fascias, routine B', soft ? 'Les lignes des fascias, avec la Figure 4 à la place du pigeon, sans la ligne à genoux.' : 'Les lignes des fascias, avec la Figure 4 à la place du pigeon.', soft ? 'Version douce : rien sur les genoux.' : 'Pas de pigeon : la Figure 4 sur le dos le remplace.', A('fascias', { r: 'B', mode: 'ten', prep, swap: '7:4', ...(soft ? { ex: '6,4,9,17,10' } : {}) }));
      if (kph > 1) add('Kurmasana, fin de la séance B', KB[kph][3], KTIP, K('B', { from: KB[kph][2], tip: KTIP }));
      else add('Kurmasana, fin de la séance B', 'De Prasarita jusqu\'aux bras de l\'aigle.', GEN.kBfin, K('B', { from: 5, tip: GEN.kBfin }));
      extra = jambes;
      break;
    case 6:
      return { rest: true, light, B: [
        { t: 'Psoas, si tu as envie', desc: 'Repos actif : marche, et cette séance douce si le corps la demande.', knee: '', ...A('fascias', { r: 'C', mode: 'ten', prep }) },
        { t: 'Hanches et jambes, si tu as envie', desc: 'Les cinq minutes de renforcement du mercredi, une deuxième fois dans la semaine.', knee: JAMB, ...K('J', { tip: JAMB }) }] };
  }
  const foc = null;
  if (light || dur === 10) B.length = 1;
  else if (dur === 20 && extra && !foc) extra();
  // Samedi, phase 1 : la routine B est coupée en deux, pour faire tout ce qui est debout avant de descendre au sol
  if (d === 5 && kph === 1 && B.length > 1) {
    const f = B[0], ids = exIds(f), up = ids.filter((i) => i === 6 || i === 9 || i === 17), low = ids.filter((i) => i !== 6 && i !== 9 && i !== 17);
    if (up.length && low.length) B.splice(0, 1,
      { ...f, t: 'Fascias, routine B, debout', desc: up.includes(6) ? 'Ligne postérieure, ligne latérale et spirale debout.' : 'Ligne latérale et spirale debout.', knee: 'Souples, jamais verrouillés.', p: { ...f.p, ex: up.join(','), cap: 300 } },
      { ...f, t: 'Fascias, routine B, au sol', desc: low.includes(8) ? 'Ligne fonctionnelle antérieure, spirale, puis figure 4 sur le dos.' : 'Spirale, puis figure 4 sur le dos.', p: { ...f.p, ex: low.join(','), cap: 300 } });
  }
  // Pont talons éloignés le mardi et le vendredi : 1 minute, pour l'arrière des cuisses
  if (d === 1 || d === 4 || (d === 5 && DIF > 0)) B.push(PONT_B()); // le samedi, fait d'étirements, seulement si la difficulté est montée
  // Ischio-jambiers le mercredi, et le samedi le point le plus en retard aux tests (sauf version 10 minutes)
  if (dur !== 10 && !light) {
    if (d === 2) B.push(set.fesse ? PONT_B() : ISCH_B());
    if (foc) B.push(foc);
  }
  return { light, B: posOrder(B) };
}


const W=[['cat','Chat-vache',60,"Échauffement. À quatre pattes : on creuse le dos à l'inspiration, on l'arrondit à l'expiration."],['dog','Chien tête en bas',60,'Échauffement. Talons vers le sol, genoux un peu fléchis si besoin, dos long.']];
const A3=[['pada','Uttanasana puis Padahastasana',60,'Mains glissées sous les pieds, ventre vers les cuisses.'],['prasE','Prasarita, épaules entre les jambes',60,'Mains aux chevilles par l\'arrière, sommet de la tête vers le sol.'],['upavD','Upavistha Konasana, poitrine qui descend',120,'Mains aux gros orteils, le bassin bascule, la poitrine avance.'],['paschD','Paschimottanasana',120,'Ventre sur les cuisses, nuque relâchée.'],['chair','Chaise contre le mur',60,'Les quadriceps qui tendront les jambes en phase 4.'],['purvo','Purvottanasana',20,'Planche inversée, bassin haut.'],['relax','Pause',10,'Souffle.'],['purvo','Purvottanasana',20,'Deuxième fois, bassin haut.'],['relax','Allongé',10,'Relâche le dos.']];
const S={
1:{A:{t:'Ischios',s:[['supta','Supta Padangusthasana, jambe droite',60,'Sangle autour du pied, jambe tendue vers le plafond, l\'autre jambe au sol.'],['supta','Supta Padangusthasana, jambe gauche',60,'Même chose de l\'autre côté.'],['uttk','Uttanasana genoux fléchis',60,'Ventre sur les cuisses, puis tends doucement les jambes sans décoller le ventre.'],['janu','Janu Sirsasana, côté droit',60,'Jambe droite tendue, sangle autour du pied, dos long.'],['janu','Janu Sirsasana, côté gauche',60,'Même chose avec la jambe gauche tendue.'],['paschS','Paschimottanasana avec sangle',120,'Assis sur une couverture, on bascule le bassin, le dos reste long.'],['wall','Jambes contre le mur',60,'Allongé, jambes relâchées contre le mur.']]},
  B:{t:'Hanches et épaules',s:[['lizard','Lézard, pied droit devant',60,'Avant-bras sur des briques à l\'intérieur du pied avant.'],['lizard','Lézard, pied gauche devant',60,'Même chose de l\'autre côté.'],['mala','Malasana',60,'Accroupi, talons sur une couverture roulée si besoin, coudes qui poussent les genoux.'],['pras','Prasarita Padottanasana A',60,'Jambes écartées, mains au sol ou sur des briques, dos long.'],['baddha','Baddha Konasana',60,'Plantes de pieds jointes, assis sur une couverture, le buste s\'allonge.'],['upav','Upavistha Konasana',60,'Jambes écartées, genoux vers le plafond, le bassin bascule.'],['gomu','Bras de Gomukhasana, côté droit',30,'Bras droit en haut, sangle entre les mains.'],['gomu','Bras de Gomukhasana, côté gauche',30,'Bras gauche en haut.'],['garuda','Bras de l\'aigle, côté droit',30,'Bras droit sous le gauche, paumes qui se rejoignent.'],['garuda','Bras de l\'aigle, côté gauche',30,'Inverse les bras.']]}},
2:{A:{t:'Flexion avant',s:[['supta','Supta Padangusthasana droite',30,'Main sur le gros orteil si possible.'],['supta','Jambe droite ouverte sur le côté',30,'La jambe descend sur le côté, bassin au sol.'],['supta','Supta Padangusthasana gauche',30,'Main sur le gros orteil si possible.'],['supta','Jambe gauche ouverte sur le côté',30,'La jambe descend sur le côté, bassin au sol.'],['prasC','Prasarita Padottanasana C',60,'Mains jointes dans le dos, les bras descendent vers le sol.'],['prasE','Prasarita, épaules entre les jambes',60,'Mains aux chevilles par l\'arrière.'],['pasch','Paschimottanasana sans sangle',120,'Mains autour des pieds, ventre vers les cuisses.'],['upav','Upavistha Konasana',120,'Assis sur une couverture, les mains avancent sur le sol, dos long.']]},
  B:{t:'Hanches et préparation de la tortue',s:[['pigeon','Pigeon, jambe droite devant',90,'Buste vers l\'avant, bassin bien posé.'],['pigeon','Pigeon, jambe gauche devant',90,'Même chose de l\'autre côté.'],['malaT','Malasana, mains derrière les talons',60,'Les bras glissent à l\'intérieur des genoux.'],['baddha','Baddha Konasana',60,'Buste vers les pieds.'],['kprep','Kurmasana préparatoire',60,'Genoux bien fléchis, un bras puis l\'autre sous chaque genou, sans chercher à descendre.'],['kprep','Kurmasana préparatoire (2e fois)',60,'Un peu plus loin sous les genoux si c\'est confortable.'],['knees','Genoux vers la poitrine',60,'Allongé, on relâche le bas du dos.']]},
  C:{t:'Renforcement',s:[]}},
3:{A:{t:'Flexion avant et jambes',s:A3},
  B:{t:'Entrée dans la tortue',s:[['pigeon','Pigeon, jambe droite devant',60,'Buste vers l\'avant.'],['pigeon','Pigeon, jambe gauche devant',60,'Même chose de l\'autre côté.'],['kbrick','Kurmasana genoux fléchis',120,'Épaules sous les genoux, bras étendus sur les côtés, poitrine posée sur la brique. Sortie : genoux vers toi, puis dégage les bras.'],['kbrick','Kurmasana genoux fléchis (2e fois)',120,'Pousse légèrement les talons vers l\'avant, sans tendre complètement.'],['bridge','Pont',60,'Contre-posture : on rouvre l\'avant du corps.'],['knees','Genoux vers la poitrine',60,'Relâche le dos.']]},
  C:{t:'Renforcement',s:[]}},
4:{A:{t:'Entretien (séance A de la phase 3)',s:A3},
  B:{t:'Kurmasana complète',s:[['malaT','Malasana, mains derrière les talons',60,'Préparation des épaules sous les genoux.'],['prasE','Prasarita, épaules entre les jambes',60,'Sommet de la tête vers le sol.'],['kfull','Kurmasana',120,'Talons qui poussent, jambes qui se tendent, le poids des jambes fait descendre la poitrine. Menton au sol en dernier.'],['kfull','Kurmasana (2e fois)',120,'Même entrée, un peu plus loin. Sortie : plie les genoux, dégage les bras.'],['purvo','Purvottanasana',30,'Contre-posture, bassin haut.'],['fish','Matsyasana, le poisson',60,'Sommet de la tête au sol, poitrine ouverte.'],['relax','Allongé',30,'Relâche tout.']]},
  C:{t:'Renforcement',s:[]}},
// Programme renforcé : on ne va pas plus loin dans les postures, on y devient fort
5:{A:{t:'Force dans la souplesse',s:[['pada','Uttanasana puis Padahastasana',50,'Mains sous les pieds. Appuie doucement les pieds dans tes mains cinq secondes, puis relâche et laisse descendre le ventre.'],['prasE','Prasarita, épaules entre les jambes',60,'Mains aux chevilles par l\'arrière, sommet de la tête vers le sol.'],['upavD','Upavistha Konasana, poitrine qui descend',90,'Genoux un peu pliés, appuie doucement les talons dans le sol cinq secondes, puis relâche et avance la poitrine.'],['paschD','Paschimottanasana',90,'Genoux un peu pliés, appuie doucement les talons dans le sol cinq secondes, puis relâche et laisse descendre le buste.'],['purvo','Purvottanasana',30,'Planche inversée, bassin haut.'],['relax','Pause',10,'Souffle.'],['purvo','Purvottanasana',30,'Deuxième fois, bassin haut.'],['relax','Allongé',10,'Relâche le dos.'],['chair','Jambe tendue levée',60,''],['superman','Superman',50,'À plat ventre, bras tendus devant. Souffle et décolle un peu les bras, la poitrine et les jambes, le regard vers le sol. Tiens deux secondes et repose.']]},
  B:{t:'Kurmasana, force et maîtrise',s:[['malaT','Malasana, mains derrière les talons',60,'Préparation des épaules sous les genoux.'],['prasE','Prasarita, épaules entre les jambes',60,'Sommet de la tête vers le sol.'],['kfull','Kurmasana',120,'Appuie doucement les bras dans le sol et les cuisses sur les bras cinq secondes, puis relâche et laisse descendre la poitrine.'],['kfull','Kurmasana (2e fois)',120,'Même chose, sans verrouiller les genoux. Sortie : plie les genoux, dégage les bras.'],['purvo','Purvottanasana',40,'Contre-posture, bassin haut.'],['fish','Matsyasana, le poisson',50,'Sommet de la tête au sol, poitrine ouverte.'],['relax','Allongé',30,'Relâche tout.']]},
  C:{t:'Renforcement',s:[]}}
};
const PONT=[
 ['bridge','Pont talons éloignés',30,'Sur le dos, talons posés loin des fesses, genoux à peine pliés. Pousse dans les talons et monte le bassin en serrant les fessiers. Tu sens travailler l\'arrière des cuisses.'],
 ['relax','Pause',10,'Redescends le bassin et respire.'],
 ['bridge','Pont talons éloignés (2e fois)',30,'Même chose. Pousse dans les talons, le bassin reste horizontal.']
];
// Ischio-jambiers, tout en douceur : couché, sans charge sur les genoux ni sur le tendon sous la fesse
const ISCHIOS=[
 ['supta','Ischios avec sangle, jambe droite',60,'Sur le dos, jambe gauche pliée pied au sol. Sangle autour du pied droit : monte la jambe jusqu\'à une tension douce, genou un peu plié si besoin. Expire et laisse la jambe venir, sans tirer fort.'],
 ['supta','Ischios avec sangle, jambe gauche',60,'Même chose avec la jambe gauche. La tension se sent au milieu de l\'arrière de la cuisse, jamais derrière le genou ni sous la fesse.'],
 ['wall','Jambes contre le mur',60,'Fesses près du mur, jambes posées dessus, genoux souples. Laisse le poids des jambes étirer doucement l\'arrière des cuisses.']
];
const JAMBES=[
 ['bridge','Pont',40,'Sur le dos, pieds à plat, écartés de la largeur du bassin. Souffle et monte le bassin en serrant les fessiers, puis redescends lentement.'],
 ['bridge1','Pont, jambe droite tendue',25,'Monte le bassin, puis tends la jambe droite dans le prolongement de la cuisse. Le bassin reste bien horizontal. Si c\'est trop dur, garde les deux pieds au sol.'],
 ['bridge1','Pont, jambe gauche tendue',25,'Même chose avec la jambe gauche tendue. Le bassin ne penche pas.'],
 ['clam','Coquillage, couché sur le côté droit',35,'Couché sur le côté droit, hanches et genoux pliés, pieds l\'un sur l\'autre. Ouvre le genou du dessus sans bouger le bassin, puis referme lentement.'],
 ['clam','Coquillage, couché sur le côté gauche',35,'Même chose sur le côté gauche. Les pieds restent collés.'],
 ['sideleg','Jambe levée, couché sur le côté droit',35,'Jambe du dessous pliée si tu veux, jambe du dessus tendue, orteils vers l\'avant. Monte-la d\'une trentaine de centimètres sans tourner le bassin, puis redescends lentement.'],
 ['sideleg','Jambe levée, couché sur le côté gauche',35,'Même chose sur le côté gauche. Le mouvement est petit et lent.'],
 ['superman','Superman',35,'À plat ventre, bras tendus devant. Souffle et décolle un peu les bras, la poitrine et les jambes, le regard vers le sol. Tiens deux secondes et repose.'],
 ['calf','Montées sur la pointe des pieds',40,'Debout face au mur, mains posées dessus, jambes tendues. Monte sur la pointe des pieds, tiens une seconde, et redescends lentement.']
];

const KNEE={
 pigeon:st=>/droite/.test(st[1])?['baddha','Papillon, à la place du pigeon',st[2],'Plantes de pieds jointes, sur une brique si le dos s\'arrondit, le buste s\'allonge vers les pieds. Même ouverture de hanches que le pigeon, sans tordre le genou.']:['upav','Jambes écartées, à la place du pigeon',st[2],'Assis, jambes écartées, genoux vers le plafond. Les mains avancent, le bassin bascule.'],
 mala:st=>['mala','Malasana, assis sur une brique',st[2],'Assieds-toi sur une ou deux briques, pieds larges, talons au sol. Les coudes écartent doucement les genoux, le dos s\'allonge. Ne descends jamais sans appui sous les fesses.'],
 malaT:st=>['kprep','Bras sous les genoux, assis',st[2],'Assis, jambes écartées et genoux pliés, glisse les bras à l\'intérieur des genoux, mains derrière les talons. Même travail d\'épaules que Malasana, sans charge sur les genoux.'],
 chair:st=>['slr','Jambe tendue levée',st[2],'Sur le dos, un genou plié pied au sol. L\'autre jambe tendue, cuisse contractée : monte-la à la hauteur du genou plié et redescends lentement. Change de jambe à mi-temps.']
};

const BALLE = [
  ['Plante du pied droit', 'Debout, une main au mur. Roule la balle du talon aux orteils, lentement, en appuyant un peu.', 'debout', 114, 130, 'mPied', 1],
  ['Plante du pied gauche', 'Même chose de l\'autre côté. Insiste là où c\'est sensible, en respirant.', 'debout', 86, 130, 'mPied', -1],
  ['Mollet droit', 'Assis au sol, jambes allongées, mains derrière toi. La balle sous le mollet droit : avance et recule de quelques centimètres.', 'assis', 120, 112, 'mMollet', 1],
  ['Mollet gauche', 'Même chose à gauche. Pour appuyer plus, pose l\'autre jambe par-dessus.', 'assis', 120, 112, 'mMollet', -1],
  ['Arrière de la cuisse droite', 'Assis sur une chaise ou au sol, la balle sous la cuisse droite, au milieu. Tends et plie doucement la jambe, sans forcer le genou.', 'assis', 86, 112, 'mCuisse', 1],
  ['Arrière de la cuisse gauche', 'Même chose à gauche. Reste loin de l\'arrière du genou.', 'assis', 86, 112, 'mCuisse', -1],
  ['Fessier droit', 'Assis au sol, la balle sous la fesse droite, la jambe droite allongée. Fais de petits cercles.', 'assis', 58, 112, 'mFesse', 1],
  ['Fessier gauche', 'Même chose à gauche. Respire lentement, relâche le poids sur la balle.', 'assis', 58, 112, 'mFesse', -1],
  ['Haut du dos', 'Couché sur le dos, genoux pliés et pieds au sol. La balle entre l\'omoplate et la colonne, d\'un côté puis de l\'autre. Jamais sur la colonne.', 'dos', 56, 112, 'mDos', 1],
  ['Épaules et trapèzes', 'Debout dos au mur, la balle sur le haut de l\'épaule, entre le cou et l\'épaule. Plie un peu les jambes pour la faire rouler, d\'un côté puis de l\'autre.', 'mur', 144, 40, 'mEpaule', 1],
];
const R = { abdos: { A: [0, 2, 6, 5, 1, 3, 4, 7], B: [0, 8, 11, 1, 3, 9, 10, 7] } };
const J = (o) => JSON.parse(JSON.stringify(o)), idx = (n) => POSES.names.indexOf(n);
const flip = (s, f) => (s || '').replace(/\{(R|L)(f?)\}/g, (m, k, x) => ((k === 'R') !== !!f ? (x ? 'droite' : 'droit') : 'gauche'));
const K3 = { uttk: 'fold', utt: 'fold', pada: 'fold', paschS: 'pasch', paschD: 'pasch', upavD: 'upav' }, FLIP = { lizard: -1 };
const EFF = /^(slr|clam|sideleg|superman|calf|bridge|bridge1|chair)$/;
const LV = { uttk: 0, pras: 0, prasC: 0, prasE: 0, pada: 0, chair: 0, calf: 0, cat: 1, dog: 1, lizard: 1, malaT: 1, mala: 1, pigeon: 2, baddha: 2, upav: 2, upavD: 2, janu: 2, pasch: 2, paschS: 2, paschD: 2, purvo: 2, kprep: 2, kbrick: 2, kfull: 2, gomu: 2, garuda: 2, supta: 3, wall: 3, bridge: 3, bridge1: 3, slr: 3, fish: 3, knees: 3, clam: 3, sideleg: 3, superman: 3 };
// Étape commune au lecteur : n nom, d durée, p installation, c consigne, k geste clé, t conseil, x conseil en plus, y côté
function kurma(p) {
  const niv = p.niv || 0, P = J(PONT), Jb = J(JAMBES); let st;
  if (niv === 1) P[0][2] = P[2][2] = 40;
  else if (niv) { const t = [0, 0, 30, 40, 45, 50][niv], c = 'Pousse dans le talon posé et garde le bassin horizontal. Si le bassin penche ou si ça tire sous la fesse, repose les deux pieds.'; P.splice(0, 3, ['bridge1', 'Pont, jambe droite tendue', t, 'Sur le dos, pieds à plat. Monte le bassin, puis tends la jambe droite dans le prolongement de la cuisse. ' + c], ['relax', 'Pause', 10, 'Redescends le bassin et respire.'], ['bridge1', 'Pont, jambe gauche tendue', t, 'Même chose avec la jambe gauche tendue. ' + c]); }
  if (niv) { Jb[0][2] = [0, 40, 35, 30, 30, 30][niv]; Jb[1][2] = Jb[2][2] = [0, 30, 35, 40, 45, 50][niv]; if (niv > 3) for (const i of [3, 4, 5, 6, 7]) Jb[i][2] = niv === 4 ? 40 : 45; }
  const se = p.se; st = se === 'J' ? Jb : se === 'P' ? P : se === 'I' ? J(ISCHIOS) : W.concat(S[p.ph][se].s);
  if (set.fesse) st = st.map((s) => /^(pasch|paschS|paschD|upav|upavD|pras|prasC|prasE|pada|uttk|janu|supta|kfull|kbrick|kprep)$/.test(s[0]) ? [s[0], s[1], Math.max(20, Math.round(s[2] / 2)), 'Version légère : genoux bien pliés, petite amplitude. ' + s[3]] : s);
  st = st.map((s) => KNEE[s[0]] ? KNEE[s[0]](s) : s);
  if (p.skip) { const k = String(p.skip).split(',').map(Number); st = st.filter((_, i) => !k.includes(i)); }
  const f = p.from || 0, all = st; st = st.slice(f, p.to); if (!st.length) st = all;
  const nw = 'JPI'.includes(se) || f ? 0 : Math.min(2, st.length); let lv = 0;
  const rest = st.slice(nw).map((s, n) => { if (s[0] in LV) lv = LV[s[0]]; return { s, n, lv }; }).sort((a, b) => a.lv - b.lv || a.n - b.n); st = st.slice(0, nw).concat(rest.map((x) => x.s));
  // Entre deux Purvottanasana, on souffle assis, mains déjà posées derrière : se recoucher obligerait à se relever d'un bloc
  st.forEach((s, i) => { if (s[0] === 'relax' && st[i + 1]?.[0] === 'purvo') st[i + 1].pause = s[2]; }); st = st.filter((s, i) => !st[i + 1]?.pause);
  return st.map((s, i) => { const rel = s[0] === 'relax', prev = st[i - 1]; return { n: s[1].replace(' (2e fois)', ', deuxième fois'), d: s[2], p: s.pause || (rel || (prev && prev[0] === 'relax') ? 0 : (set.trans ?? 8) + (i ? 0 : 4)), ...(s.pause ? { souffle: 1 } : {}), c: s[3], lib: 'kurma', i: idx(K3[s[0]] || s[0]), side: (/gauche/i.test(s[1]) ? -1 : 1) * (FLIP[s[0]] || 1), beat: EFF.test(s[0]) ? [3, 3] : [6, 4], eff: EFF.test(s[0]) ? 1 : 0, calm: rel || s[2] < 25 ? 1 : 0 }; });
}
function bras(p) {
  const P = J(D.bras), sb = set.sansb, niv = p.niv || 0, add = (i, k, t) => { P[i][k] += ' ' + t; };
  P[1].n = 'Pompes mains sur une table'; P[1].set = 'Mains sur le bord d\'une table ou d\'un plan de travail, un peu plus larges que les épaules, pieds au sol, corps droit. Inspire en descendant, souffle en poussant.';
  P[1].key = 'Serre le ventre et les fessiers. Le corps reste droit des talons à la tête.'; P[1].tip = 'Trop dur ? Descends moins bas, ou fais-les mains contre un mur. Pour tes genoux : aucun appui dessus.';
  add(4, 'tip', 'Pour tes genoux : à peine fléchis, pose une main sur la table si le dos fatigue.');
  if (sb) {
    Object.assign(P[2], { n: 'Curl à la serviette', set: 'Debout, le milieu d\'une serviette sous le pied droit, une extrémité dans chaque main, paumes vers l\'avant. Le pied appuie, les mains montent en tirant. Souffle en montant.', key: 'Les coudes restent collés au corps. Tire fort contre le pied.', tip: 'Plus le pied appuie, plus c\'est dur. Change de pied au deuxième tour.' });
    Object.assign(P[3], { n: 'Développé à la serviette', set: 'Debout, une serviette tendue entre les mains, à hauteur des épaules. Écarte fort les mains et pousse vers le haut en soufflant.', key: 'Écarte les mains comme pour déchirer la serviette, tout le long du mouvement.', tip: 'Serre le ventre pour ne pas creuser le bas du dos.' });
    Object.assign(P[4], { n: 'Rowing à la serviette', set: 'Buste à peine penché, genoux souples. Serviette tendue devant toi, bras tendus. Tire les coudes vers l\'arrière en écartant fort les mains.', key: 'Le mouvement part des coudes. Serre les omoplates à la fin.', tip: 'Plus tu écartes les mains, plus c\'est dur. Garde le dos plat.' });
    Object.assign(P[5], { n: 'Extension triceps à la serviette', set: 'Une main tient la serviette derrière la nuque, coude levé. L\'autre main la tient dans le bas du dos et tire vers le bas. Tends le bras du haut en soufflant.', key: 'Le coude du haut reste près de la tête. La main du bas résiste.', tip: 'Change de bras à la moitié.' });
  }
  // r0 et r3 : passage par la table ; r1 et r2 : d'un exercice debout au suivant, juste le temps de changer de position
  let H = { doux: { hold: 30, r0: 12, r1: 10, r2: 8, r3: 11 }, std: { hold: 40, r0: 10, r1: 7, r2: 5, r3: 8 } }[p.mode || 'std'];
  if (p.mode === 'doux' && DIF > 0) H = { ...H, hold: 30 + 5 * DIF };
  if (niv) {
    for (const i of [2, 3, 4, 5]) { P[i].rep = [0, [1.6, .3, 3.4, .3], [1.8, 1, 3.4, .3], [2, 1.2, 4, .3], [1.8, .4, 3.2, .3], [1.8, 1, 3.2, .3]][niv]; P[i].key = ['', 'Freine le retour pendant trois secondes.', 'Freine le retour, et garde une seconde de pause au point le plus dur.', 'Quatre secondes pour le retour, et une vraie pause au point le plus dur.', 'Freine le retour pendant trois secondes.', 'Freine le retour, et garde une seconde de pause au point le plus dur.'][niv] + ' ' + P[i].key; }
    P[1].rep = [0, [3.2, .3, 1.6, .4], [3.2, 1, 1.6, .4], [4, 1.2, 1.6, .4], [4, 1.6, 1.6, .4], [4, 2, 1.6, .4]][niv]; P[1].key = ['', 'Descends pendant trois secondes.', 'Descends pendant trois secondes, puis une seconde de pause en bas.', 'Descends pendant quatre secondes, puis une pause en bas.', 'Descends pendant quatre secondes, puis une pause en bas.', 'Descends pendant quatre secondes, puis une pause en bas.'][niv] + ' ' + P[1].key;
    P[2].set += ' ' + (sb ? 'Tire plus fort sur la serviette qu\'au palier d\'avant.' : ['', 'Si la dernière série était facile, prends un peu plus lourd, par exemple des bouteilles d\'un litre et demi.', 'Si le dos reste immobile, passe à deux kilos par main.', 'Si tout reste propre, essaie trois kilos par main. Sinon, garde ta charge.', 'Prends plus lourd, pour finir avec deux répétitions encore possibles.', 'Garde ta charge lourde. Si la série devient facile, ajoute un demi-kilo par main.'][niv]);
    if (niv > 2 && p.mode !== 'doux') H = { ...H, hold: niv > 4 ? 50 : 45 };
  if (sb) H = { ...H, r1: H.r1 + 5, r2: H.r2 + 2 };
  }
  const N = p.tours || 2, out = [{ i: 0, tour: 0, p: 12, d: 30 }], suite = ['', '', 'Deuxième tour. Reprends ton souffle.', 'Troisième et dernier tour. Reprends ton souffle.']; for (let tour = 1; tour <= N; tour++) for (let i = 1; i < 6; i++) out.push({ i, tour, p: tour === 1 ? (i === 1 ? H.r0 : H.r1) : i === 1 ? H.r3 : H.r2, d: H.hold });
  // l'installation dit seulement où se placer ; le geste et la respiration viennent pendant l'exercice
  const coupe = (t) => { const l = t.match(/[^.!?]+[.!?]+/g).map((x) => x.trim()), k = l.findIndex((x, j) => j && /^(Souffle|Inspire|Pousse|Tire|Tends|Écarte|Le pied appuie)/.test(x)); return k < 0 ? [t, ''] : [l.slice(0, k).join(' '), l.slice(k).join(' ')]; };
  return out.map((s) => { const q = P[s.i], [ou, geste] = coupe(q.set), un = s.tour === 1, b2 = s.i > 1 && !sb; return { n: q.n, d: s.d, p: s.p, c: s.tour > 1 ? q.key : un ? ou : q.set, k: s.tour > 1 ? '' : un ? (geste + ' ' + q.key).trim() : q.key, ...(s.tour ? { dire: un ? [s.i === 1 && N > 1 ? 'Tour 1 sur ' + N + '.' : '', q.n, ou].filter(Boolean) : [s.i === 1 ? suite[s.tour] : '', q.n].filter(Boolean), dk: un ? [geste, q.key].filter(Boolean) : [q.key] } : {}), ...(b2 ? { bt: 1 } : sb ? { sansB: 1 } : {}), t: q.tip, x: D.x[q.n], y: s.tour ? N > 1 ? 'Tour ' + s.tour + ' sur ' + N : 'Un seul tour' : 'Échauffement', av: s.i === 1 ? suite[s.tour] : '', ...(s.i === 1 ? { mv: 'pompes' } : { lib: 'bras', i: s.i }), side: 1, rep: q.rep, go: q.go, warm: q.warm, eff: 1 }; });
}
function sol(app, p) { // abdos et fascias
  const P = J(D[app]), niv = p.niv || 0, out = [], ab = app === 'abdos', add = (i, t) => { P[i].tip += ' ' + t; };
  if (ab) for (const i of [1, 3, 4, 5, 9]) add(i, 'Serviette pliée sous les genoux.');
  else { add(1, 'Pour tes genoux : serviette sous le genou arrière, tibia avant bien vertical, une main sur une brique.'); add(14, 'Pour tes genoux : tibia avant vertical, avance le bassin de quelques centimètres seulement.'); add(4, 'Pour tes genoux : tire la cuisse, jamais le genou.'); add(8, 'Pour tes genoux : serviette pliée sous le genou au sol.'); }
  if (ab && niv) { const T = { 0: [40, 35, 30, 30, 30], 1: [35, 30, 30, 30, 30], 8: [70, 80, 90, 95, 100], 3: [65, 70, 70, 75, 80], 11: [35, 40, 45, 50, 55], 9: [25, 30, 30, 35, 40], 10: [35, 40, 45, 50, 60], 7: [35, 35, 30, 30, 30] }; for (const i in T) { P[i].t = T[i][niv - 1]; delete P[i].t2; } if (niv > 1) P[9].sets = 1; P[8].beat = P[3].beat = [[4.2, 3.2], [4.8, 3.6], [5.4, 4], [5.8, 4.4], [6.2, 4.8]][niv - 1]; P[8].key += ' Va plus lentement qu\'avant, sans à-coup.'; P[3].key += ' Va plus lentement qu\'avant, sans à-coup.'; if (niv > 1) P[10].key += ' Tire les coudes vers les pieds, sans bouger, pour serrer plus fort.'; }
  const ids = exIds({ app, p }), pr = +p.prep || 12;
  ids.forEach((i, k) => { const q = P[i], b = P[ids[k - 1]]; for (let s = 0; s < (q.two ? 2 : q.sets || 1); s++) out.push({ i, f: q.two && s === 1, rep2: !q.two && s > 0, base: ab && p.r === 'B' && q.t2 || q.t, p: s ? (ab ? Math.max(q.two ? 10 : 15, Math.round(pr * .7)) : Math.max(9, Math.round(pr * .7))) : pr + (b && b.out ? (ab ? 3 : 4) : 0) + (k ? 0 : 3), out: !s && b && b.out }); });
  const prep = out.reduce((a, s) => a + s.p, 0), hold = out.reduce((a, s) => a + s.base, 0), cap = ab ? (p.ex ? (niv > 3 ? 360 : 300) : 600) : (p.cap || 600), f = ab || p.mode === 'ten' ? Math.min(1, (cap - prep) / hold) : 1;
  return out.map((s) => { const q = P[s.i], F = s.f; return { n: q.n, d: Math.floor(s.base * f), p: s.p, av: [s.out || '', F ? 'Change de côté.' : s.rep2 ? 'Récupère quelques secondes, puis deuxième série.' : ''].filter(Boolean).join(' '), c: s.rep2 ? 'Même position, au signal.' : flip(q.set, F), k: flip(q.key, F), t: flip(q.tip, F), x: flip(D.x[q.n], F), y: q.two ? flip(q.side, F) : q.sets ? (s.rep2 ? 'Deuxième série' : 'Première série') : '', bis: F ? 1 : 0, lib: app, i: s.i, side: F ? -1 : 1, beat: ab ? q.beat || [3.4, 3] : [6, 4], eff: ab && !q.calm && !q.br ? 1 : 0, calm: q.calm || q.br || !ab ? 1 : 0, amp: (ab ? { 0: 2.2, 1: 2.2, 4: 2.2, 10: 2.2, 11: 1.15 } : { 1: 1.2, 5: 1.9, 6: 1.2, 8: 2.2, 9: 2.2, 10: 2.2, 11: 1.3, 12: 2.2, 15: 1.45, 17: 1.6 })[s.i] || 1 }; });
}
const balle = () => BALLE.map((s, i) => ({ n: s[0], d: 60, p: 8, c: s[1], t: i ? '' : 'Une gêne qui fond, jamais une douleur vive. Jamais sur un os ni derrière le genou.', lib: 'kurma', i: idx(s[5]), side: s[6], beat: [3, 3], calm: 1 }));
// Genoux : jamais de verrouillage ni d'appui vers l'arrière. Repère : remonter les voûtes plantaires jambes tendues.
const VOUTE = 'Remonte les voûtes plantaires et contracte doucement les cuisses. Genoux longs, jamais poussés vers l\'arrière.', LONG = 'Contracte doucement la cuisse et garde le genou très légèrement déverrouillé, sans l\'enfoncer vers le sol.';
const HYP = {
  kurma: { 1: VOUTE, 2: 'Garde le genou de la jambe levée un peu plié. Ne tire jamais dessus avec la sangle.', 3: 'Contracte la cuisse avant de lever. Si le genou plie malgré toi, monte moins haut et ralentis.', 4: VOUTE, 5: LONG, 6: LONG, 7: 'Garde les genoux souples, sans les laisser partir vers l\'arrière.', 9: 'Garde les voûtes plantaires remontées et les genoux dans l\'axe des orteils.', 11: VOUTE, 12: VOUTE, 13: VOUTE, 15: LONG, 20: 'Les genoux restent un peu pliés, sans appuyer vers le sol.', 21: 'Les genoux restent un peu pliés, sans appuyer vers le sol.', 24: LONG, 29: 'Contracte la cuisse de la jambe allongée, sans verrouiller le genou.', 31: 'Contracte la cuisse avant de lever, sans verrouiller le genou.', 33: 'Remonte les voûtes plantaires. En bas, garde les genoux déverrouillés.' },
  abdos: { 10: 'Contracte doucement les cuisses, sans pousser les genoux vers le sol.', 11: 'Contracte doucement les cuisses, sans verrouiller les genoux.' },
  bras: { 0: 'Remonte les voûtes plantaires et garde les genoux souples.', 3: 'Remonte les voûtes plantaires et garde les genoux souples.' },
  fascias: { 0: VOUTE, 3: LONG, 6: VOUTE, 8: 'Contracte la cuisse de la jambe allongée, sans verrouiller le genou.', 9: VOUTE, 17: VOUTE },
};
const MOTS = [["jambe tendue vers le plafond", "jambe allongée vers le plafond"], ["puis tends doucement les jambes", "puis allonge doucement les jambes, sans aller jusqu'au bout"], ["jambes qui se tendent", "jambes qui s'allongent sans verrouiller"], ["mains posées dessus, jambes tendues", "mains posées dessus, jambes longues"], ["recule les pieds et tends les jambes", "recule les pieds et allonge les jambes"], ["Plie puis tends doucement les genoux.", "Plie puis allonge doucement les genoux, sans aller jusqu'au bout."], ["Pour tes genoux : aucun appui dessus.", "Aucun appui sur les genoux."], ["Tends et plie doucement la jambe, sans forcer le genou", "Allonge et plie doucement la jambe, sans aller jusqu'au bout"]];
// Installation détaillée, un geste à la fois. Ici seuls les bras travaillent : les jambes ne se croisent jamais.
const BRAS_PAS = {
  16: (h, b, d) => ({ pas: (d ? ['Relâche les bras, secoue-les, puis change de côté.'] : ['Debout, pieds écartés comme le bassin, ou assis sur une chaise. Seuls les bras travaillent, les genoux restent souples.']).concat([
    'Prends une sangle ou une serviette dans la main ' + h[1] + ', et lève ce bras vers le plafond.', 'Plie le coude ' + h[0] + ' : la main descend derrière la nuque, et la sangle pend dans le dos.', 'Passe la main ' + b[1] + ' dans le bas du dos, paume vers l\'arrière, et attrape la sangle.', 'Rapproche les deux mains le long de la sangle, et arrête-toi avant la gêne.']),
    c: 'Coude ' + h[0] + ' vers le plafond, coude ' + b[0] + ' vers le sol, les mains se rapprochent.', k: 'Le coude ' + h[0] + ' pointe vers le plafond, le coude ' + b[0] + ' vers le sol.', x: 'Garde les côtes basses, sans creuser le bas du dos.', t: 'La tête reste droite, sans partir vers l\'avant. ' }),
  17: (h, b, d) => ({ pas: (d ? ['Déroule les bras, secoue-les, puis change de côté.'] : ['Debout, pieds écartés comme le bassin, ou assis sur une chaise. Seuls les bras travaillent, les jambes ne se croisent pas.']).concat([
    'Tends les bras devant toi, à hauteur des épaules.', 'Croise-les au niveau des coudes, le bras ' + h[0] + ' sous le bras ' + b[0] + '.', 'Plie les coudes : les avant-bras montent, dos de main contre dos de main.', 'Enroule les avant-bras pour rapprocher les paumes.', 'Si elles ne se touchent pas, garde les dos de main ensemble, ou pose chaque main sur l\'épaule opposée.']),
    c: 'Bras ' + h[0] + ' sous le ' + b[0] + ', coudes à hauteur des épaules, paumes l\'une vers l\'autre.', k: 'Monte les coudes à hauteur des épaules, puis éloigne un peu les mains du visage.', x: 'Les épaules descendent, loin des oreilles.', t: 'Respire dans le haut du dos, entre les omoplates.' }),
};
const DG = [['droit', 'droite'], ['gauche', 'gauche']];
const installe = (s) => { const f = s.lib === 'kurma' && BRAS_PAS[s.i]; if (!f) return s; const g = /gauche/i.test(s.n) ? 1 : 0; Object.assign(s, f(DG[g], DG[1 - g], g)); s.p = Math.ceil(s.pas.reduce((a, x) => a + x.length / 13.5 + .8, 0)); return s; };
const genoux = (l) => l.map((s) => { const g = (HYP[s.lib] || {})[s.i]; for (const f of ['c', 'k', 't', 'x']) if (s[f]) for (const [a, b] of MOTS) s[f] = s[f].replace(a, b); if (g) { if (s.t && s.lib !== 'kurma') s.x = s.x ? s.x : s.t; s.t = g; } return installe(s); });
// Sacro-iliaque fragile : les abdos profonds ont leur place chaque jour, sauf quand la séance en contient déjà
const PROFOND = { t: 'Abdos profonds, en douceur', desc: 'Respiration du transverse et talons au sol, sur le dos.', knee: '', short: 1, ...A('abdos', { r: 'A', ex: '0,2', prep: 12 }) };
const steps = (b) => dose(b, genoux( (REPOS && b.app === 'kurma' ? (l) => l.filter((s) => !APPUI.kurma.includes(s.i)) : (l) => l)(b.app === 'kurma' ? kurma(b.p) : b.app === 'bras' ? bras(b.p) : b.app === 'balle' ? balle() : sol(b.app, b.p))));
const sec = (l) => l.reduce((a, s) => a + s.d + s.p, 0);
const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const rang = (dt) => Math.max(1, Math.floor(Math.round((new Date(dt.getFullYear(), dt.getMonth(), dt.getDate()) - START) / 864e5) / 7) + 1);
const where = (dt) => ({ w: boucle(rang(dt)), d: (dt.getDay() + 6) % 7 });
return {
  D, steps, sec, where, start: START, weeks: NW, noms: ['fondations', 'approfondissement', 'entrée dans la tortue', 'posture complète', 'programme renforcé'], phase: kphOf, semaine: rang,
  // part des efforts des autres séances : de 0,7 à 1,3
  effort: (d) => 1 + .15 * (enRepos(iso(d)) ? Math.min(0, set.dif) : set.dif),
  enRepos: (d) => enRepos(iso(d)),
  iso, set(o) { set = { ...set, ...o }; }, get: () => set,
  // séance d'une date : blocs du jour, dans l'ordre debout puis au sol
  jour(dt) { const { w, d } = where(dt), vac = REPOS = enRepos(iso(dt)), court = !!set.court && set.court === iso(dt), P = plan(w, d, court ? 10 : set.dur, !!set.doux || vac, vac); if (court && dt.getDay() === 0) P.B = P.B.slice(0, 1); if ((set.si === 1 || set.si === iso(dt)) && !(court && [0, 2, 4].includes(dt.getDay())) && !P.B.some((b) => b.app === 'abdos')) P.B = [...P.B, PROFOND]; return { ...P, w, d, ph: kphOf(w), vac, e: P.B.map((b) => { const e = steps(b); return { t: b.t, desc: vac ? [...new Set(e.map((s) => s.n.replace(/, .*/, '')))].join(', ') + '.' : b.desc, knee: vac ? 'Repos des genoux : aucun appui dessus.' : b.knee, e }; }).filter((b) => b.e.length) }; },
  // séances libres, au niveau de la semaine
  libre(dt) { const { w } = where(dt); KPH = kphOf(w); SOUPLE = false; REPOS = enRepos(iso(dt)); doser(w, REPOS); const ph = KPH, mode = 'ten', prep = 12, n2 = w > 8;
    return { kA: ['Kurmasana, séance A', K('A')], kB: ['Kurmasana, séance B', K('B', set.doux && ph === 1 ? { skip: '2,3,4' } : {})], fA: ['Fascias, routine A', A('fascias', { r: 'A', mode, prep, ...(set.doux ? { ex: '0,2,3,4,5' } : {}) })], fB: ['Fascias, routine B', A('fascias', { r: 'B', mode, prep, swap: '7:4', ...(set.doux ? { ex: '6,4,9,17,10' } : {}) })], ps: ['Psoas', A('fascias', { r: 'C', mode, prep, ...(set.doux ? { ex: '12,13,15,16' } : {}) })], ab: ['Abdos profonds', A('abdos', { r: n2 ? 'B' : 'A', prep })], br: ['Bras, séance complète', A('bras', { mode: 'std' })], ja: ['Hanches et jambes', K('J', {})], po: ['Pont talons éloignés', PONT_B()], is: ['Arrière des cuisses, en douceur', ISCH_B()], ba: ['Automassage à la balle', { app: 'balle', p: {} }] }; },
};
})();
