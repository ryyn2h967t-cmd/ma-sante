// Méditations guidées : qi gong, visualisation et yoga. Textes écrits pour l'application, d'après des pratiques traditionnelles.
window.Medit = (() => {
const S = Seances.S, e = (mv, n, d, c, o = {}) => ({ mv, n, d, c, p: 6, calm: 1, sg: 1, yeux: 0, ...o });
// a : assis, le souffle guidé par deux phrases ; v : assis, des images dites l'une après l'autre ; ti : couleur du cercle
const a = (n, d, c, i, o, beat = [6, 5], x = {}) => e('tailleur', n, d, c, { beat, mots: { in: [i], out: [o] }, ...x }), v = (n, d, c, sc, x = {}) => e('tailleur', n, d, c, { sc, ...x });
const debut = (d = 50) => e('tailleur', 'S\'installer', d, 'Assieds-toi confortablement, le dos long, et ferme les yeux.', { p: 8, beat: [5, 4], x: 'Une chaise convient aussi bien que le sol.', t: 'À chaque expiration, laisse les épaules descendre un peu plus.' });
const couche = (d = 60) => e('scan', 'S\'allonger', d, 'Allonge-toi sur le dos, bien au chaud, et ferme les yeux.', { p: 10, beat: [5, 4], x: 'Un coussin sous les genoux soulage le bas du dos.', t: 'Laisse le sol porter tout ton poids.' });
const fin = (d = 45) => v('Revenir', d, 'Sens à nouveau le sol sous toi, et les sons autour.', ['Bouge doucement les doigts, puis les orteils.', 'Étire-toi si tu en as envie, puis ouvre les yeux.']);
const VERT = '#3fd86c', ROUGE = '#ff5946', JAUNE = '#ffd030', BLANC = '#f4f7ff', BLEU = '#4680ff', EAU = '#2fc3ea', TERRE = '#dc8a34', CIEL = '#8f7bff';

const ajoute = (id, t, d, mots, l, av) => { S[id] = { h: 'med', t, d, i: 'mer', mots: 'meditation relaxation ' + mots, ...(av ? { av } : {}), e: l }; };

ajoute('me_peau', 'La respiration par la peau', 'Qi gong : tout le corps respire, de la moelle jusqu\'à la peau', 'qi gong chi kung corps pores energie enveloppe', [debut(),
  a('Le souffle dans le ventre', 45, 'Amène le souffle dans le ventre, comme dans un ballon.', 'Inspire, le ventre se gonfle de tous les côtés.', 'Expire, le ballon se dégonfle.', [5, 4]),
  v('Sentir sa peau', 70, 'Porte maintenant ton attention sur ta peau, tout autour du corps.', ['Sens l\'air sur le visage et sur les mains.', 'Sens les vêtements sur les épaules, le dos et les jambes.', 'La peau est une enveloppe fine, vivante, et sans aucune couture.', 'Sens-la tout entière, devant et derrière.']),
  a('Les mains respirent', 66, 'Commence par les mains. Imagine que l\'air passe à travers la peau.', 'Inspire, l\'air entre par toute la peau des mains.', 'Expire, il ressort par la peau, doux et tiède.', [6, 5], { p: 8 }),
  a('Les bras et les épaules', 66, 'La peau des bras et des épaules se met à respirer aussi.', 'Inspire, l\'air entre par toute la peau des bras.', 'Expire, les bras deviennent plus légers.'),
  a('Les pieds et les jambes', 66, 'Descends dans les pieds et les jambes.', 'Inspire, l\'air entre par la peau des pieds et des jambes.', 'Expire, les jambes se relâchent.'),
  a('Le dos et le ventre', 66, 'La peau du dos et du ventre s\'ouvre à son tour.', 'Inspire, l\'air entre par le dos, les côtés et le ventre.', 'Expire, tout le tronc s\'adoucit.', [6, 5]),
  a('De la peau à la moelle', 132, 'Tout le corps respire maintenant d\'un seul bloc, de la peau jusqu\'au cœur des os.', 'Inspire, le souffle entre jusqu\'au centre des os.', 'Expire, il s\'étend de nouveau, jusqu\'à la peau.', [7, 5], { p: 8 }),
  v('Une bulle autour de toi', 80, 'Laisse le souffle dépasser un peu la peau.', ['À l\'expiration, il forme autour de toi une bulle calme et tiède.', 'À l\'inspiration, la bulle revient tout près du corps.', 'Il n\'y a rien à pousser. Elle bouge toute seule, avec le souffle.', 'Tu es à l\'abri, au milieu de cet espace.']),
  v('Laisser faire', 70, 'Oublie maintenant les images, et sens simplement ton corps qui respire.', ['Peut-être que la limite de la peau devient plus floue.', 'Reste ici, tranquille, sans rien chercher.'], { p: 7 }), fin()]);

ajoute('me_portes', 'Les cinq portes', 'Qi gong : le souffle va du ventre aux paumes, aux pieds et au sommet du crâne', 'qi gong chi kung paumes pieds crane energie dantian ancrage', [debut(),
  v('Le centre du ventre', 70, 'Porte ton attention sous le nombril, au centre du ventre.', ['Imagine une petite boule tiède, posée à l\'intérieur.', 'C\'est le point de départ du souffle, et l\'endroit où il revient.', 'À chaque souffle, elle devient un peu plus chaude.']),
  a('Le creux des mains', 88, 'Les deux premières portes sont au creux des mains.', 'Inspire, le souffle se rassemble dans le ventre.', 'Expire, il passe par les bras, et sort au creux des mains.', [6, 5]),
  v('Sentir les mains', 40, 'Observe un moment le creux de tes mains.', ['Il y a peut-être de la chaleur, ou de petits picotements.', 'S\'il n\'y a rien, c\'est très bien aussi.']),
  a('Les deux pieds', 88, 'Les deux portes suivantes sont sous les pieds, juste derrière les orteils.', 'Inspire, le souffle se rassemble dans le ventre.', 'Expire, il descend dans les jambes, et sort sous les pieds.', [6, 5], { p: 7 }),
  v('Sentir ses racines', 40, 'Observe la plante de tes pieds.', ['Imagine des racines, larges et tranquilles.', 'Le bas du corps devient lourd et stable.']),
  a('Le sommet du crâne', 66, 'La cinquième porte est tout en haut de la tête.', 'Inspire, le souffle se rassemble dans le ventre.', 'Expire, il monte sans effort, jusqu\'au sommet du crâne.', [6, 5]),
  a('Les cinq portes ensemble', 132, 'Ouvre maintenant les cinq portes en même temps.', 'Inspire, tout revient vers le centre du ventre.', 'Expire, le souffle rayonne vers les mains, les pieds et la tête.', [7, 5]),
  v('Revenir au centre', 80, 'Laisse les cinq portes se refermer doucement.', ['La chaleur des mains revient dans le ventre.', 'Celle des pieds et de la tête y revient aussi.', 'La petite boule est là, tiède et tranquille.', 'Range-la au fond du ventre, et laisse-la se reposer.']), fin()]);

ajoute('me_orbite', 'La petite circulation', 'Qi gong : l\'attention monte le long du dos et redescend devant, sans forcer', 'qi gong chi kung orbite microcosmique colonne energie circulation dantian', [debut(),
  v('Se poser dans le ventre', 80, 'Pose ton attention dans le bas du ventre, et laisse-la s\'y reposer.', ['Le souffle est calme, le ventre bouge à peine.', 'La langue se pose juste derrière les dents du haut.', 'Pendant toute la séance, l\'attention passe. Elle ne s\'arrête nulle part.']),
  v('Le chemin du dos', 90, 'Découvre d\'abord le chemin qui monte, sans t\'occuper du souffle.', ['Il part du ventre, et passe sous le bassin.', 'Il remonte par le sacrum, puis dans le creux des reins.', 'Il passe entre les omoplates, puis derrière la nuque.', 'Il arrive tout en haut de la tête.']),
  v('Le chemin de devant', 80, 'Découvre maintenant le chemin qui descend.', ['Il passe sur le front, et entre les sourcils.', 'Il glisse derrière la langue, et dans la gorge.', 'Il descend au milieu de la poitrine, puis dans l\'estomac.', 'Il revient dans le ventre, là où il a commencé.']),
  a('Monter et descendre', 132, 'Relie les deux chemins, avec le souffle.', 'Inspire, l\'attention monte le long du dos.', 'Expire, elle redescend devant, jusqu\'au ventre.', [6, 5]),
  a('Une boucle tranquille', 144, 'Laisse la boucle devenir plus légère, comme une plume portée par l\'air.', 'Inspire, elle monte sans effort.', 'Expire, elle redescend toute seule.', [7, 5], { p: 7 }),
  v('Laisser tourner', 60, 'Laisse le souffle libre. La boucle continue, ou bien elle s\'arrête.', ['Ne la cherche pas, et ne la retiens pas.', 'Si une tension apparaît, reviens dans le ventre.'], { p: 7 }),
  v('Rassembler dans le ventre', 90, 'Ramène toute ton attention dans le ventre. Cette étape est importante, prends ton temps.', ['Imagine une chaleur douce, qui se rassemble sous le nombril.', 'Elle tourne lentement sur elle-même, de plus en plus petite.', 'Elle se pose, et tout le corps se repose autour d\'elle.'], { p: 9 }), fin()],
  'Cette méditation se fait sans forcer et sans fixer un point du corps. Si tu sens une pression dans la tête, de l\'agitation ou un malaise, ramène l\'attention dans le ventre, ouvre les yeux et arrête. En cas de trouble psychique, demande d\'abord un avis médical.');

const son = (n, c, s, img, ti, p = 9) => a(n, 77, c, 'Inspire doucement par le nez.', s, [7, 4], { p, ti, x: img });
ajoute('me_sons', 'Les six sons', 'Qi gong : un son très doux à l\'expiration pour chaque organe', 'qi gong chi kung liu zi jue sons organes foie coeur rate poumons reins voix', [debut(40),
  v('Trouver le bon volume', 40, 'Chaque son se fait à l\'expiration, presque en silence, comme un murmure.', ['Le souffle compte plus que la voix.', 'Les lèvres et la mâchoire restent souples.'], { p: 8 }),
  son('Le foie', 'Porte ton attention sous les côtes, à droite. Son bruit est « chu », comme dans « chuchoter ».', 'Expire, avec le son du foie.', 'Imagine une forêt verte, juste après la pluie.', VERT),
  son('Le cœur', 'Porte ton attention au milieu de la poitrine. Son bruit est « heu », comme dans « heureux ».', 'Expire, avec le son du cœur.', 'La poitrine s\'ouvre, large et lumineuse.', ROUGE),
  son('La rate et l\'estomac', 'Porte ton attention sous les côtes, à gauche. Son bruit est « hou », comme le vent dans les arbres.', 'Expire, avec le son de la rate.', 'Imagine un champ de blé, chaud et doré.', JAUNE),
  son('Les poumons', 'Porte ton attention dans les poumons. Leur bruit siffle doucement, comme au début du mot « silence ».', 'Expire, avec le son des poumons.', 'Imagine l\'air clair et frais de la montagne.', BLANC),
  son('Les reins, dans le bas du dos', 'Porte ton attention dans le dos, de chaque côté de la colonne. Leur bruit est « tchoué », comme pour souffler sur une bougie.', 'Expire, avec le son des reins.', 'Imagine une eau profonde et tranquille.', BLEU, 11),
  son('Tout le corps', 'Ce dernier son relie la tête, le ventre et les pieds. C\'est « chi », comme dans « chiffon », avec un léger sourire.', 'Expire, avec ce dernier son.', 'La tension descend de la tête jusqu\'aux pieds.', undefined, 10),
  v('Écouter le silence', 70, 'Laisse le souffle redevenir silencieux.', ['Observe ce que les sons ont laissé dans le corps.', 'Reste un moment dans ce calme.']), fin()],
  'Le son reste un murmure et le souffle ne force jamais. En cas de vertige, reprends ta respiration normale.');

ajoute('me_lumiere', 'Le corps de lumière', 'Visualisation : une lumière douce te remplit, des orteils à la tête', 'visualisation lumiere chaleur calme dormir corps balayage', [couche(),
  v('Une lumière aux pieds', 80, 'Imagine une lumière douce, posée près de tes pieds.', ['Donne-lui la couleur que tu veux. Dorée, blanche, ou bleue.', 'Elle est tiède, comme le soleil du matin.', 'Elle entre par les orteils, et remplit lentement les deux pieds.'], { mv: 'scan' }),
  v('Les deux jambes', 80, 'La lumière monte dans les chevilles, puis dans les jambes.', ['Elle entoure les genoux, et les réchauffe.', 'Elle remplit les cuisses, jusqu\'aux hanches.', 'Les jambes sont claires, lourdes et tranquilles.'], { mv: 'scan' }),
  v('Le bassin et le ventre', 80, 'Elle arrive dans le bassin, et s\'y étale comme une eau calme.', ['Le bas du dos se dépose dans cette lumière.', 'Le ventre se remplit, et se détend.', 'Chaque souffle la rend un peu plus claire.'], { mv: 'scan' }),
  v('Le dos et la poitrine', 80, 'La lumière monte dans le dos, vertèbre après vertèbre.', ['Elle ouvre les côtes, de tous les côtés.', 'Elle entre dans le cœur, et le cœur se repose.', 'Toute la poitrine devient large et légère.'], { mv: 'scan' }),
  v('Les bras et les mains', 70, 'Elle passe dans les épaules, et coule dans les deux bras.', ['Elle remplit les coudes, les poignets, puis les mains.', 'Elle brille doucement au bout des doigts.'], { mv: 'scan' }),
  v('Le cou et la tête', 80, 'Elle monte dans la gorge et la nuque.', ['La mâchoire se desserre, et la langue se pose.', 'Les yeux se reposent dans la lumière.', 'Elle remplit toute la tête, jusqu\'au sommet du crâne.'], { mv: 'scan' }),
  a('Un seul corps de lumière', 121, 'Tout le corps est maintenant rempli de lumière.', 'Inspire, la lumière devient plus claire.', 'Expire, elle s\'étend dans tout le corps.', [6, 5], { mv: 'scan' }),
  v('Se reposer dedans', 80, 'Il n\'y a plus rien à faire. Repose-toi dans cette lumière.', ['S\'il reste un endroit plus sombre, laisse-le comme il est.', 'La lumière est là, tout autour de lui.'], { mv: 'scan' }),
  v('Revenir', 45, 'Sens à nouveau le sol sous toi, et les sons autour.', ['Bouge doucement les doigts, puis les orteils.', 'Étire-toi si tu en as envie, puis ouvre les yeux.'], { mv: 'scan' })]);

ajoute('me_terre', 'Le souffle vers la terre', 'Allongé, l\'attention descend dans le sol à chaque expiration', 'terre ancrage racines sol lourdeur dormir stress agitation', [couche(),
  v('Ce qui touche le sol', 80, 'Sens tous les endroits où ton corps touche le sol.', ['Les talons, les mollets, et l\'arrière des cuisses.', 'Le bassin, le dos, et les épaules.', 'Les bras, les mains, et l\'arrière de la tête.'], { mv: 'scan' }),
  a('Laisser descendre le poids', 88, 'À chaque expiration, donne un peu plus de poids au sol.', 'Inspire, sens ton corps en entier.', 'Expire, laisse-le devenir plus lourd.', [6, 5], { mv: 'scan' }),
  a('Juste sous le dos', 88, 'Laisse maintenant ton attention passer sous toi, dans la terre.', 'Inspire, reste avec ton corps.', 'Expire, descends un peu dans la terre.', [6, 5], { mv: 'scan' }),
  v('Plus profond', 100, 'Descends encore, sans te presser, un peu plus à chaque souffle.', ['La terre est sombre, douce et silencieuse.', 'Elle est immense, et elle porte tout sans effort.', 'Il y a toujours de la place en dessous.', 'Si quelque chose retient, arrête-toi là. C\'est assez profond.'], { mv: 'scan' }),
  a('Déposer', 99, 'Confie à la terre ce que tu n\'as plus besoin de porter.', 'Inspire, laisse venir le calme de la terre.', 'Expire, dépose ce qui pèse.', [7, 4], { mv: 'scan' }),
  v('Se reposer dans l\'espace', 90, 'Repose-toi maintenant dans cet espace, sous toi et autour de toi.', ['Tu n\'as plus rien à tenir.', 'Le souffle se fait tout seul.', 'La terre respire avec toi, lentement.'], { mv: 'scan' }),
  v('Remonter', 60, 'Reviens doucement vers la surface, souffle après souffle.', ['Retrouve ton dos, tes jambes et tes mains.', 'Garde sous toi cette profondeur tranquille.'], { mv: 'scan' }),
  v('Revenir', 45, 'Sens à nouveau le sol sous toi, et les sons autour.', ['Bouge doucement les doigts, puis les orteils.', 'Étire-toi si tu en as envie, puis ouvre les yeux.'], { mv: 'scan' })]);

const pt = (n, c, sc, o = {}) => e('scan', n, sc.length * 5, c, { sc, vite: 1, ...o });
const bras = (x) => ['L\'épaule ' + x + '.', 'Le coude.', 'Le poignet.', 'Le pouce.', 'L\'index.', 'Le majeur.', 'L\'annulaire.', 'Le petit doigt.', 'Le poignet.', 'Le coude.', 'De nouveau l\'épaule.', 'Le creux de la gorge.'], jambe = (x) => ['La hanche ' + x + '.', 'Le genou.', 'La cheville.', 'Le gros orteil.', 'Le deuxième orteil.', 'Le troisième.', 'Le quatrième.', 'Le petit orteil.', 'La cheville.', 'Le genou.', 'La hanche.', 'Le bas du ventre.'];
ajoute('me_points', 'Les 61 points', 'Yoga, allongé : l\'attention passe d\'un point du corps au suivant, idéal le soir', 'yoga nidra shavayatra soixante et un dormir sommeil nuit insomnie corps balayage', [couche(),
  v('Comment faire', 45, 'Je vais nommer soixante et un points. Porte simplement ton attention sur chacun.', ['Imagine à chaque fois une petite étoile bleue.', 'Si tu en manques un, reprends au suivant.'], { mv: 'scan', p: 9 }),
  pt('Le front et la gorge', 'Commence par la tête.', ['Le milieu du front.', 'Le creux de la gorge.'], { d: 16 }),
  pt('Le bras droit', 'Descends dans le bras droit, et reviens.', bras('droite')),
  pt('Le bras gauche', 'Descends dans le bras gauche, et reviens.', bras('gauche')),
  pt('La poitrine et le ventre', 'Descends maintenant au milieu du corps.', ['Le centre de la poitrine.', 'Le côté droit de la poitrine.', 'Le centre de la poitrine.', 'Le côté gauche de la poitrine.', 'Le centre de la poitrine.', 'Le nombril.', 'Le bas du ventre.']),
  pt('La jambe droite', 'Descends dans la jambe droite, et reviens.', jambe('droite')),
  pt('La jambe gauche', 'Descends dans la jambe gauche, et reviens.', jambe('gauche')),
  pt('Remonter', 'Remonte maintenant vers la tête.', ['Le nombril.', 'Le centre de la poitrine.', 'Le creux de la gorge.', 'Le milieu du front.'], { d: 24 }),
  e('scan', 'Tout le corps à la fois', 90, 'Sens maintenant tout le corps, comme un ciel rempli de petites étoiles.', { p: 7, beat: [6, 4], x: 'Le souffle les fait briller, très doucement.' }),
  v('Rester ou dormir', 80, 'Reste ici aussi longtemps que tu veux.', ['Si le sommeil vient, laisse-le venir.', 'Sinon, bouge doucement les doigts, puis ouvre les yeux.'], { mv: 'scan' })]);

const elem = (n, ti, c, sc, i, o) => [v(n, 60, c, sc, { p: 8, ti }), a('Respirer avec ' + n[0].toLowerCase() + n.slice(1), 55, 'Reste avec cette image, et respire.', i, o, [6, 5], { p: 5, ti })];
ajoute('me_elements', 'Les cinq éléments', 'Yoga : terre, eau, feu, air et espace, du bassin à la gorge', 'yoga bhuta shuddhi chakra tattva terre eau feu air espace visualisation', [debut(),
  ...elem('La terre', TERRE, 'Porte ton attention à la base du corps, là où tu touches le sol.', ['Imagine une terre brune, chaude et solide.', 'Une montagne ne fait aucun effort pour tenir.', 'Tu es stable, comme elle.'], 'Inspire, la force monte du sol.', 'Expire, tu te poses plus profondément.'),
  ...elem('L\'eau', EAU, 'Monte dans le bas du ventre, sous le nombril.', ['Imagine un lac, sous une lumière claire.', 'L\'eau trouve toujours un chemin, sans se presser.', 'Laisse les hanches et le ventre devenir fluides.'], 'Inspire, une vague se soulève.', 'Expire, elle s\'étale sur le sable.'),
  ...elem('Le feu', ROUGE, 'Monte vers l\'estomac, au-dessus du nombril.', ['Imagine un feu calme, dans une cheminée.', 'Il réchauffe tout le ventre, sans brûler.', 'Il te donne de l\'élan et de la clarté.'], 'Inspire, la flamme grandit un peu.', 'Expire, sa chaleur se diffuse.'),
  ...elem('L\'air', VERT, 'Monte au milieu de la poitrine.', ['Imagine un vent léger, dans de grands arbres verts.', 'Il passe entre les côtes, et tout s\'allège.', 'Le cœur a toute la place qu\'il veut.'], 'Inspire, le vent entre dans la poitrine.', 'Expire, il emporte ce qui est lourd.'),
  ...elem('L\'espace', CIEL, 'Monte dans la gorge, et laisse-la s\'ouvrir.', ['Imagine un ciel immense, à la tombée du jour.', 'Les sons, les pensées et les nuages y passent librement.', 'Rien ne peut remplir ce ciel, ni l\'abîmer.'], 'Inspire, le ciel s\'agrandit.', 'Expire, tu t\'y reposes.'),
  v('Redescendre', 90, 'Redescends maintenant, un élément après l\'autre.', ['Le ciel, dans la gorge. Puis le vent, dans la poitrine.', 'Le feu tranquille, dans le ventre. Puis le lac, un peu plus bas.', 'Et la terre, solide, sous toi.', 'Tous les cinq sont là, chacun à sa place.']), fin()]);

ajoute('me_foie', 'Le foie en vert', 'Qi gong : une lumière verte pour relâcher l\'agacement et les tensions', 'qi gong chi kung foie vert colere irritation printemps bois yeux couleur organe', [debut(),
  v('Trouver le foie', 60, 'Porte ton attention sous les côtes, du côté droit.', ['C\'est là que se trouve le foie. Il est large, chaud, et il travaille sans arrêt.', 'Adresse-lui un léger sourire.', 'Laisse les côtes de droite se desserrer.'], { ti: VERT }),
  v('Le vert du printemps', 90, 'Imagine maintenant une forêt au printemps, tôt le matin.', ['Les feuilles viennent de s\'ouvrir. Leur vert est tendre et lumineux.', 'La lumière passe à travers, et tout devient vert autour de toi.', 'L\'air sent la mousse et la terre mouillée.', 'Choisis le vert qui te fait du bien.'], { ti: VERT }),
  a('Inspirer le vert', 99, 'Laisse cette lumière verte entrer dans le foie, à chaque souffle.', 'Inspire, la lumière verte remplit le foie.', 'Expire, elle s\'étale dans tout le côté droit.', [6, 5], { ti: VERT, p: 7 }),
  a('Laisser partir l\'agacement', 110, 'Pense à ce qui t\'a énervé ces derniers temps, sans entrer dans les détails.', 'Inspire, le vert devient plus clair.', 'Expire, l\'agacement s\'en va, comme une fumée grise.', [7, 4], { ti: VERT, p: 7 }),
  v('Jusqu\'aux yeux', 70, 'Dans la tradition, le foie est relié aux yeux.', ['Laisse la lumière verte monter jusqu\'aux yeux, et les rafraîchir.', 'Le front s\'ouvre, les tempes se relâchent.', 'Le regard se repose, derrière les paupières.'], { ti: VERT }),
  v('Comme un jeune arbre', 80, 'Le vert remplit maintenant tout le corps.', ['Tu es souple et solide, comme un jeune arbre.', 'Le vent peut passer. L\'arbre plie, et il revient.', 'Garde un peu de ce vert sous les côtes, pour la journée.'], { ti: VERT }), fin()]);

const org = (n, ti, c, sc, i, o, r = 'Respirer le ' + n.split(' ').pop()) => [v(n, 60, c, sc, { p: 8, ti }), a(r, 55, 'Respire maintenant avec cette couleur.', i, o, [6, 5], { p: 5, ti })];
ajoute('me_organes', 'Les cinq organes et leurs couleurs', 'Qi gong : foie vert, cœur rouge, rate jaune, poumons blancs, reins bleus', 'qi gong chi kung foie coeur rate estomac poumons reins vert rouge jaune blanc bleu saisons elements couleur organe', [debut(40),
  ...org('Le foie, en vert', VERT, 'Porte ton attention sous les côtes, du côté droit.', ['Imagine le vert tendre des jeunes feuilles.', 'Il éclaire le foie, et rafraîchit les yeux.', 'C\'est la couleur du printemps, et de l\'élan.'], 'Inspire, la lumière verte remplit le foie.', 'Expire, l\'agacement s\'en va.'),
  ...org('Le cœur, en rouge', ROUGE, 'Porte ton attention au milieu de la poitrine, un peu à gauche.', ['Imagine le rouge clair d\'un soleil d\'été.', 'Il réchauffe le cœur, sans le presser.', 'C\'est la couleur de la joie.'], 'Inspire, la lumière rouge remplit le cœur.', 'Expire, l\'agitation s\'en va.'),
  ...org('La rate, en jaune', JAUNE, 'Porte ton attention sous les côtes, du côté gauche.', ['Imagine le jaune d\'un champ de blé mûr.', 'Il réchauffe la rate et l\'estomac.', 'C\'est la couleur de la terre, et de la confiance.'], 'Inspire, la lumière dorée remplit le ventre.', 'Expire, les soucis s\'en vont.'),
  ...org('Les poumons, en blanc', BLANC, 'Porte ton attention dans les deux poumons.', ['Imagine le blanc très pur d\'un matin de neige.', 'Il est frais, clair et silencieux.', 'C\'est la couleur de ce que l\'on laisse partir.'], 'Inspire, la lumière blanche remplit les poumons.', 'Expire, la tristesse s\'en va.'),
  ...org('Les reins, en bleu', BLEU, 'Porte ton attention dans le bas du dos, de chaque côté de la colonne.', ['Imagine le bleu profond de la mer, la nuit.', 'Il apaise les reins, et tout le bas du dos.', 'C\'est la couleur du repos.'], 'Inspire, la lumière bleue remplit les reins.', 'Expire, la peur s\'en va.'),
  v('Les cinq couleurs ensemble', 80, 'Laisse maintenant les cinq couleurs briller en même temps.', ['Chacune est à sa place, et nourrit la suivante.', 'Elles se mélangent, et deviennent une lumière dorée.', 'Cette lumière se rassemble derrière le nombril, et s\'y repose.'], { p: 7 }), fin()]);

return { ids: Object.keys(S).filter((k) => /^me_/.test(k)) };
})();
