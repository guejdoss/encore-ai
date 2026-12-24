/* encore.ai, prototype de démonstration. Données fictives. */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const FX = 0.86, EUR = n => eur(n, '€');
const eur = (n, c) => (((c || CUR) === '$') ? Math.round(n * FX / 10) * 10 : Math.round(n)).toLocaleString('fr-FR').replace(/[\u00a0\u202f]/g, '\u00a0') + ' €';
const num = n => Math.round(n).toLocaleString('fr-FR').replace(/[\u00a0\u202f]/g, '\u00a0');
const now = () => new Date().toLocaleTimeString('fr-FR', {hour: '2-digit', minute: '2-digit'});
const GEN = {};
/* Photos de couverture des projets (Unsplash, libres de droits) */
const PH = {miroir: '1790994607770-57c4e0e4363f', peau: '1619043518800-7f14be467dca', matieres: '1637759292654-a12cb2be085e', nuit: '1547041491-e37577a4b0c0', hiver: '1612099452850-ed8efe7d58ff', vitrail: '1703145219029-82a04a714469', origines: '1681270496598-13c5365730c8', atelier: '1497219055242-93359eeed651', ligne: '1775742386675-abef58a31750', salon: '1738168246881-40f35f8aba0a', chaleur: '1669725807131-a518ee3ec1cc', assort: '1765222385397-6c2ea556086f', assort2: '1581056771107-24ca5f033842', assort3: '1550792404-f62d4ce3bb3e'};
const UNS = (id, w) => `https://images.unsplash.com/photo-${id}?w=${w || 1200}&q=72&auto=format&fit=crop`;
const COVER = (f, w) => PH[f.id] ? UNS(PH[f.id], w) : IMG(f.img);
const IMG = n => n.startsWith('as-') ? (GEN[n] || `img/${n}.svg`) : `img/${n}.jpg`;
const tc = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

/* ================= Données : clients et projets ================= */
const CLIENTS = {
  valcourt: {n: 'Maison Valcourt', k: 'Mode et maison', col: '#c99a4b', who: 'Claire Dumont', role: 'Directrice de la marque', since: 'mars 2024'},
  sorel: {n: 'Atelier Sorel', k: 'Joaillerie', col: '#4f9a72', who: 'Marc Aubert', role: 'Directeur de la communication', since: 'juin 2025'},
  coste: {n: 'Brasserie Coste', k: 'Restauration', col: '#d06a3c', who: 'Julien Coste', role: 'Fondateur', since: 'janvier 2025'},
  tandem: {n: 'Agence Tandem', k: 'Agence de publicité', col: '#4f78c4', who: 'Sarah Lévy', role: 'Productrice TV', since: 'septembre 2023'},
  assort: {n: 'Assort Health', k: 'Santé', col: '#8a63c9', who: 'Jordan Lee', role: 'Responsable de la marque', since: 'juin 2026'}
};
const FILMS = [
  {id: 'miroir', t: 'Le Miroir', c: 'valcourt', k: 'Film publicitaire, 45 s', img: 'video-v1', b: 221260, due: '4 mars', st: 'live', step: 'Premier appel avec la cliente'},
  {id: 'peau', t: 'Seconde peau', c: 'valcourt', k: 'Film publicitaire, 30 s', img: 'sb-profil', b: 140000, due: '12 avril', st: 'run', n: 1, step: 'Appel à planifier'},
  {id: 'matieres', t: 'Matières', c: 'valcourt', k: 'Vidéos réseaux sociaux', img: 'sb-sac', b: 38000, due: 'Livré', st: 'done', n: 13, step: 'Livré et clôturé'},
  {id: 'nuit', t: 'Nuit blanche', c: 'sorel', k: 'Film publicitaire, 60 s', img: 'rush-escalier', b: 186000, due: '20 février', st: 'run', n: 8, step: 'Tournage demain matin'},
  {id: 'hiver', t: 'Hiver', c: 'sorel', k: 'Vidéos réseaux sociaux', img: 'sb-cour', b: 42000, due: 'Livré', st: 'done', n: 13, step: 'Livré et clôturé'},
  {id: 'vitrail', t: 'Le Vitrail', c: 'sorel', k: 'Film de marque, 2 min', img: 'sb-escalier', b: 95000, due: '15 mars', st: 'run', n: 6, step: 'Devis des loueurs'},
  {id: 'origines', t: 'Origines', c: 'coste', k: 'Vidéos réseaux sociaux', img: 'rush-sac', b: 64000, due: '30 janvier', st: 'run', n: 11, step: 'Retours sur la V2'},
  {id: 'atelier', t: "L'Atelier", c: 'coste', k: 'Film de marque, 90 s', img: 'rush-miroir', b: 120000, due: 'Livré', st: 'done', n: 13, step: 'Clôturé'},
  {id: 'ligne', t: 'Ligne 9', c: 'tandem', k: 'Film institutionnel', img: 'sb-couloir', b: 78000, due: '8 mars', st: 'run', n: 5, step: 'Plan de travail'},
  {id: 'salon', t: 'Le Salon', c: 'tandem', k: 'Film publicitaire, 30 s', img: 'sb-salon', b: 155000, due: '2 avril', st: 'run', n: 3, step: 'Validation cliente'},
  {id: 'chaleur', t: 'Chaleur', c: 'tandem', k: 'Film publicitaire, 20 s', img: 'sb-radiateurs', b: 132000, due: '28 avril', st: 'run', n: 2, step: "Accord de l'équipe"},
  {id: 'assort', t: 'Healthcare that remembers', c: 'assort', k: 'Film manifeste, 2 min', img: 'as-12', b: 355000, due: '1er septembre', st: 'live', step: 'Premier appel avec la cliente'}
];

/* ================= Les 13 étapes, chacune est un module ================= */
const ACTS = ['Avant le tournage', 'Pendant le tournage', 'Après le tournage'];
const STAGES = [
  {id: 'appel', a: 0, t: 'Appel avec la cliente', d: 'Encore écoute, transcrit et prépare pendant l’appel.', mod: 'Transcription vocale et résumé IA'},
  {id: 'paquet', a: 0, t: 'Storyboard et budget', d: 'Ce qui a été préparé, et ce qu’il manque.', mod: 'Génération d’images et chiffrage'},
  {id: 'accord', a: 0, t: "Accord de l'équipe", d: 'Le réalisateur et la productrice valident.', mod: 'Communication et validations'},
  {id: 'claire', a: 0, t: 'Validation cliente', d: 'La cliente relit et valide depuis sa page.', mod: 'Espace client'},
  {id: 'plan', a: 0, t: 'Plan de travail', d: 'La shot list devient le planning du tournage.', mod: 'Plan de travail'},
  {id: 'chefs', a: 0, t: 'Besoins des équipes', d: 'Chaque chef de poste voit ce qui le concerne.', mod: 'Communication équipes'},
  {id: 'loueurs', a: 0, t: 'Devis des loueurs', d: 'Encore écrit à chaque loueur et compare leurs devis ligne à ligne.', mod: 'Mails et comparaison de devis'},
  {id: 'plateau', a: 1, t: 'Suivi du tournage', d: 'Le tableau de la scripte, en direct.', mod: 'Tableau de suivi'},
  {id: 'tickets', a: 1, t: 'Notes de frais', d: 'Chacun dépose ses tickets, le budget suit.', mod: 'Notes de frais et lecture des tickets'},
  {id: 'rushes', a: 2, t: 'Tri des rushes', d: 'Les prises rangées sous chaque plan.', mod: 'Dérush assisté'},
  {id: 'retours', a: 2, t: 'Retours de la cliente', d: 'Commentaires sur la vidéo, à la seconde près.', mod: 'Revue vidéo et prévisualisation IA'},
  {id: 'livraison', a: 2, t: 'Livraison', d: 'Le film dans tous ses formats.', mod: 'Export multi-formats'},
  {id: 'compta', a: 2, t: 'Clôture comptable', d: 'Ce qui a été dépensé, ce qui reste et la marge réelle du film.', mod: 'Suivi budgétaire et clôture'}
];

/* Storyboard : 12 plans, numérotés comme dans la vidéo */
let SHOTS = [
  ['sb-miroir', 'Le miroir', 'Le miroir ancien, seul au centre du salon. La lumière du matin glisse sur le cadre doré.'],
  ['sb-salon', 'Le salon', 'Plan large du salon lambrissé. La comédienne entre dans le champ.'],
  ['sb-escalier', "L'escalier", "La comédienne monte l'escalier, le miroir dans les bras.", ''],
  ['sb-sac', 'Le sac', 'Gros plan sur le sac posé devant le miroir.'],
  ['sb-profil', 'Le profil', 'Profil de la comédienne, en amorce du miroir.'],
  ['sb-miroir', 'Le reflet', 'Le reflet de la comédienne apparaît dans le miroir.', 'transform:scaleX(-1)'],
  ['sb-radiateurs', 'Les radiateurs', 'Détail des radiateurs en fonte, lumière rasante.'],
  ['sb-sac', 'Le geste', 'La main effleure le cadre du miroir.', 'background-size:170%'],
  ['sb-couloir', 'La galerie', 'Travelling le long de la galerie, sur rails.'],
  ['sb-escalier', 'Le vitrail', "Le vitrail de l'escalier colore le miroir.", 'transform:scaleX(-1)'],
  ['sb-salon', 'Le titre', 'Plan final, le nom de la collection apparaît.', 'background-size:150%;background-position:70%'],
  ['sb-cour', 'La cour', 'La comédienne traverse la cour pavée avec le miroir.']
];
/* Chaque image du storyboard devient plusieurs plans au tournage */
let SHOTLIST = {
  1: [['A', 'Plan large', 'Fixe, 32 mm', 'Le miroir seul dans le salon'], ['B', 'Gros plan', 'Travelling latéral, 85 mm', 'Le cadre doré, lumière du matin'], ['C', 'Insert', 'Fixe, 50 mm macro', 'La patine du verre']],
  2: [['A', 'Plan large', 'Fixe, 25 mm', 'Le salon, entrée de la comédienne'], ['B', 'Plan moyen', 'Panoramique, 50 mm', 'Elle avance vers le miroir']],
  6: [['A', 'Plan rapproché', 'Fixe, 50 mm', 'Le reflet apparaît'], ['B', 'Contrechamp', 'Épaule, 35 mm', 'Son regard vers le miroir']],
  9: [['A', 'Travelling', 'Dolly sur 12 m, 32 mm', 'Toute la galerie'], ['B', 'Plan moyen', 'Fixe, 50 mm', 'Le miroir porté, de dos']],
  12: [['A', 'Plan large', 'Fixe, 25 mm', 'La cour pavée'], ['B', 'Plan moyen', 'Épaule, 35 mm', 'Elle traverse avec le miroir']],
  3: [['A', 'Contre-plongée', 'Fixe, 25 mm', "La montée de l'escalier"], ['B', 'Plan moyen', 'Steadicam, 35 mm', 'Elle monte, le miroir dans les bras']],
  10: [['A', 'Plan large', 'Fixe, 32 mm', 'Le vitrail et la cage d’escalier'], ['B', 'Gros plan', 'Fixe, 85 mm', 'Les couleurs du vitrail sur le miroir'], ['C', 'Insert', 'Fixe, 100 mm macro', 'Le reflet coloré']],
  4: [['A', 'Gros plan', 'Fixe, 85 mm', 'Le sac devant le miroir'], ['B', 'Insert', 'Glissière, 100 mm', 'Le fermoir']],
  8: [['A', 'Insert', 'Fixe, 100 mm macro', 'La main sur le cadre']],
  11: [['A', 'Plan large', 'Fixe, 32 mm', 'Plan de fin, place pour le titre']],
  5: [['A', 'Plan rapproché', 'Fixe, 85 mm', 'Profil en amorce du miroir']],
  7: [['A', 'Insert', 'Glissière, 50 mm', 'Les radiateurs en fonte']]
};
let PDT = [
  {j: 'Jour 1, jeudi 21 janvier', rows: [
    ['7 h 30', 'Prêt à tourner, café', 0], ['8 h 30', 'Salon lambrissé', [1, 2, 6], 'Lumière du matin par les fenêtres est'], ['12 h 30', 'Déjeuner, cantine sur place', 0],
    ['13 h 30', 'Galerie, sur rails', [9], 'Rails posés pendant le déjeuner'], ['15 h 45', 'Cour', [12], 'Avant le coucher du soleil, 17 h 28'], ['16 h 30', 'Escalier au vitrail', [3, 10], 'Soleil rasant dans le vitrail'], ['18 h 30', 'Fin de journée, rangement', 0]]},
  {j: 'Jour 2, vendredi 22 janvier', rows: [
    ['8 h 00', 'Prêt à tourner', 0], ['8 h 30', 'Salon, coin fenêtre', [4, 8, 11], 'Inserts produit'], ['12 h 30', 'Déjeuner', 0], ['13 h 30', 'Galerie', [5, 7], 'Lumière contrôlée'], ['17 h 00', 'Fin de tournage', 0]]}
];

/* Budget : 8 postes, chaque ligne avec sa source */
let BUD = [
  {id: 'equipe', n: 'Équipe technique', src: 'Grille des salaires, convention de la production de films publicitaires', l: [['Directrice de la photographie, Inès', 4, 1250], ['Chef machiniste, Tom', 3, 650], ['Chef électricien, Sami', 3, 650], ['Machinistes, 3 personnes', 6, 420], ['Électriciens, 3 personnes', 6, 420], ['1er assistant caméra', 4, 520], ['2e assistant caméra', 3, 400], ['Scripte', 3, 480], ['Cheffe décoratrice, Marion', 6, 600], ['Costumière, Julie', 4, 450], ['Coiffure et maquillage, Nadia', 2, 500], ['Régisseur général, Karim', 8, 520], ['Charges sociales', 1, 14930]]},
  {id: 'materiel', n: 'Matériel caméra, machinerie, lumière', src: 'Tarifs publics des loueurs, avant négociation', l: [['Caméra Arriflex 416 Plus, 16 mm', 2, 1900], ['Série Zeiss Super Speed, 5 focales', 2, 1150], ['Accessoires caméra et moniteurs', 2, 900], ['Dolly Panther et 12 m de rails', 2, 1450], ['Machinerie, pieds et cubes', 2, 1100], ['HMI 4K et 1,8K, deux de chaque', 2, 2400], ['8 panneaux LED', 2, 2600], ['Groupe électrogène', 2, 1300], ['Camion équipé et chauffeur', 2, 1550], ['Essais caméra, une journée', 1, 2000], ['Assurance du matériel', 1, 1800]]},
  {id: 'pellicule', n: 'Pellicule et laboratoire', src: 'Devis du laboratoire, tarif 2026', l: [['Pellicule Kodak Vision3 16 mm, bobines de 400 pieds', 40, 168], ['Développement, 16 000 pieds', 16000, .3], ['Scan 4K, en heures', 8, 600], ['Transport et assurance des négatifs', 1, 800]]},
  {id: 'decors', n: 'Décors et accessoires', src: 'Tarif du lieu et matrice de prix de la production', l: [["Location de l'hôtel particulier, par jour", 2, 4500], ['Miroir ancien, achat et restauration', 1, 3200], ['Accessoires et mobilier', 1, 2800], ['Construction et peinture', 1, 2400], ['Remise en état du lieu', 1, 1000]]},
  {id: 'casting', n: 'Casting et comédiens', src: 'Grille des artistes-interprètes et usages du marché', l: [['Directrice de casting', 1, 2500], ['Comédienne principale, par jour', 2, 1800], ["Droits d'image, un an sur les réseaux", 1, 9000], ['Figurants, par jour', 4, 350], ['Charges sociales artistes', 1, 5500]]},
  {id: 'regie', n: 'Régie, transports, repas', src: 'Matrice de prix de la production', l: [['Repas, 30 personnes sur 2 jours', 60, 32], ['Transports équipe', 1, 1400], ['Véhicules de régie, par jour', 3, 380], ['Loges et sanitaires, par jour', 2, 650], ['Autorisations et stationnement', 1, 900], ['Journée de repérage', 1, 1800], ['Imprévus de régie', 1, 1400]]},
  {id: 'post', n: 'Post-production', src: 'Tarifs des prestataires habituels', l: [['Monteur, par jour', 8, 650], ['Salle de montage, par jour', 8, 250], ['Étalonnage, par jour', 3, 2200], ['Mixage et sound design', 1, 4800], ['Musique, droits un an', 1, 7500], ['Déclinaisons réseaux', 3, 900], ['Titrage et livrables', 1, 2700]]},
  {id: 'real', n: 'Réalisation et production', src: 'Contrat type et frais de structure', l: [['Réalisateur, Hugo, forfait', 1, 9000], ['Productrice exécutive, par jour', 6, 650], ['Assurance production', 1, 2170], ['Frais généraux', 1, 1800]]}
];
BUD.forEach(c => { c.base = c.l.reduce((a, x) => a + x[1] * x[2], 0); });
let MARGE = .15, MARGIN = ht => ht * MARGE, CUR = '€', AUDIO_SRC = 'audio/appel.mp3', V1IMG = 'video-v1', PROMPT = 'an antique mirror in an elegant Parisian apartment with wood paneling', MAILSUBJ = 'Le Miroir, Facteur Humain : demande de devis matériel', TICKET = {n: 'Taxi parisien', who: 'Karim', d: '21 janvier, 7 h 12', cat: 'Régie, transports', m: 38};
let RECAP = ['Film de 45 secondes, pour les réseaux sociaux.', 'Sortie de la collection le 4 mars.', 'Un seul objet au centre : le miroir, comme un personnage.', 'Ton tactile et lumineux. Pellicule 16 mm, avec des essais caméra.', "Enveloppe d'environ 200 000 €, sujet sensible.", 'Budget et storyboard attendus dans la journée.'];
let SCEN = "Un hôtel particulier parisien, le matin. Un miroir ancien attend seul au milieu du salon lambrissé. Une femme entre, s'approche, et son reflet apparaît. Elle soulève le miroir et le porte à travers la galerie, la cour pavée, puis l'escalier, où le vitrail le colore de rouge et de bleu. Dernier plan : le miroir reposé, le nom de la collection apparaît.";
let BUDNOTE = () => `Enveloppe annoncée par Claire : environ 200 000 €. Le budget la dépasse de ${eur(budTot() - 200000)} : Encore le signale à Léa avant tout envoi.`;

/* L'appel : audio généré, minutage de chaque réplique */
let CALL = [
  ['Léa', 0.6, 10.6, "Bonjour Claire, merci d'avoir pris le temps. Je suis avec Hugo, qui réalisera le film. L'appel est enregistré pour nos notes, ça vous va ?"],
  ['Claire', 11.7, 3.2, 'Bonjour à tous. Oui, aucun souci.'],
  ['Claire', 15.4, 10.3, "Alors voilà, on prépare la sortie de notre nouvelle collection, elle sort le 4 mars. On voudrait un film pas très long, je dirais 45 secondes, parce que c'est surtout pour les réseaux."],
  ['Claire', 26.2, 3.4, "Et on aimerait qu'il tourne autour d'un seul objet : le miroir."],
  ['Hugo', 30.1, 5.3, "Le miroir comme un personnage, d'accord. Vous avez une idée du ton ?"],
  ['Claire', 35.9, 9.3, "Je ne sais pas trop… quelque chose de très tactile, très lumineux. J'avais pensé à de la pellicule, du 16 millimètres, mais est-ce que c'est réaliste avec le délai ?"],
  ['Léa', 45.7, 5.9, "Oui, c'est faisable. Il faut juste un peu plus de préparation, et des essais caméra."],
  ['Claire', 52.1, 8.0, "Très bien. Et côté budget, on a une enveloppe d'environ 200 000 euros. Enfin… je ne voudrais pas que ça monte trop au-dessus."],
  ['Léa', 60.6, 3.5, 'On vous fera un budget détaillé, ligne par ligne.'],
  ['Claire', 64.7, 3.8, "Vous pouvez me l'envoyer vite ? On a une validation en interne."],
  ['Léa', 69.0, 2.5, 'Dans la journée, avec le storyboard.'],
  ['Claire', 72.0, 2.0, 'Parfait, merci à vous deux.']
];
let CALLDUR = 74.8;
let CHAPS = [
  [0, 'Présentations', "Léa présente l'équipe et annonce l'enregistrement"],
  [15.4, 'Date de sortie et durée', 'La cliente parle de la date de sortie, le 4 mars, et d’un film de 45 secondes'],
  [26.2, "L'idée : le miroir", 'Un seul objet au centre du film, le miroir'],
  [35.9, 'Le ton et la pellicule', 'La cliente hésite sur la pellicule 16 mm, la production confirme'],
  [52.1, 'Le budget', 'La cliente donne son enveloppe, environ 200 000 €'],
  [64.7, 'La suite', 'Budget et storyboard envoyés dans la journée']
];
let FACTS = [['sortie', 'Sortie le 4 mars', 25.7], ['duree', 'Un film de 45 secondes', 25.7], ['objet', 'Un objet : le miroir', 29.6], ['support', 'Pellicule 16 mm', 45.2], ['budget', 'Enveloppe : environ 200 000 €', 60.1]];
let NOTES = [[45.2, 'Claire hésite sur la pellicule. Prévoir des essais caméra.'], [60.1, "Budget sensible : la prévenir avant tout dépassement de l'enveloppe."]];
/* Ce qui se construit pendant l'appel : [seconde, plans du storyboard, postes du budget] */
let BUILD = [[25.7, [], []], [29.6, [1, 6], []], [35.4, [2], []], [45.2, [3, 10, 12], ['pellicule']], [51.6, [8], ['materiel']], [60.1, [9], ['equipe', 'decors', 'casting', 'regie']], [64.1, [4, 5, 7], ['post', 'real']], [71.5, [11], []]];

/* ================= État ================= */
let S;
const fresh = () => ({done: new Set(), reach: 0, bud: {}, sbTxt: {}, fix: {}, val: {}, sent: 0, claire: 0, plan: 0, crewSent: {}, crewOk: {ines: 1}, mails: 0, loueur: '', shot: {}, tickets: [], take: {}, monteur: 0, v1: 0, cm: [], fmt: {'16:9': 1, '9:16': 1}, liv: 0, compta: 0, film: 'miroir', todo: [],
  journal: [['Lun. 09:02', 'Encore', 'Projet « Le Miroir » ouvert à partir du mail de Maison Valcourt', 'Gmail'], ['Lun. 09:15', 'Léa Marchand', 'Appel de brief planifié avec Claire Dumont', 'Agenda'], ['Lun. 09:16', 'Encore', "L'enregistrement est annoncé aux participants", 'Règle']]});
const ST = {}; S = ST.miroir = fresh();
function log(w, a, s) { S.journal.unshift([now(), w, a, s || '']); }
const cur = () => STAGES.find(s => !S.done.has(s.id)) || STAGES[STAGES.length - 1];
const DEMO = ['miroir', 'assort'];
const fp = id => '#/' + S.film + (id ? '/' + id : '');
const filmDone = f => DEMO.includes(f.id) ? (ST[f.id] ? ST[f.id].done.size : 0) : f.n;
function finish(id) { if (S.done.has(id)) return; S.done.add(id); navStages(); stageFooter(); }
const budAmt = c => S.bud[c.id] != null ? S.bud[c.id] : c.base;
const budHT = () => BUD.reduce((a, c) => a + budAmt(c), 0);
const budTot = () => Math.round(budHT() + MARGIN(budHT()));

/* ================= Navigation ================= */
let view = '', open = '';
const FULL = {outils: 'tools', valider: 'queue', vue: 'cspace', compta: 'finance'};
function route() {
  const p = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const RED = {client: 'espace', agent: 'slack', journal: 'historique'};
  if (RED[p[0]]) { location.replace('#/' + (DEMO.includes(S.film) ? S.film : 'assort') + '/' + RED[p[0]]); return; }
  const NAV = {outils: 'o', valider: 'v', compta: 'f'};
  $$('nav.top a').forEach(a => a.classList.toggle('on', a.dataset.n === (NAV[p[0]] || 'g')));
  Object.entries(FULL).forEach(([k, id]) => $('#' + id).classList.toggle('on', p[0] === k));
  if (window.speechSynthesis) speechSynthesis.cancel();
  if (micOn && micEnd) { micEnd(); endCall(); }
  if (audio && !(DEMO.includes(p[0]) && p[1] === 'appel')) audio.pause();
  closeModal();
  const film = FILMS.find(f => f.id === p[0]);
  $('#crm').classList.toggle('on', !FULL[p[0]] && !film);
  $('#proj').classList.toggle('on', !!film);
  open = '';
  document.body.classList.toggle('cmode', p[0] === 'vue');
  if (p[0] === 'outils') buildTools(); else if (p[0] === 'valider') buildQueue(); else if (p[0] === 'compta') buildFinance(); else if (p[0] === 'vue') { const of = FILMS.find(f => f.id === p[1]); window.cOther = of && !DEMO.includes(of.id) ? of.id : ''; if (window.cOther) { loadFilm(DEMO.find(d => FILMS.find(f => f.id === d).c === of.c) || 'miroir'); buildClientOther(of); } else { loadFilm(DEMO.includes(p[1]) ? p[1] : 'assort'); buildClient(); } }
  else if (film) { loadFilm(film.id); view = 'film'; buildProject(p[1]); }
  else { view = ''; buildCRM(p[0] === 'c' ? p[1] : ''); }
  if (!film) view = '';
  setSugg(open || (film ? 'film' : 'crm'));
  scrollTo(0, 0);
}
const go = h => { location.hash = h; };
{ const d = new URLSearchParams(location.search).get('da'); if (d) localStorage.setItem('enc-da2', d); const v = localStorage.getItem('enc-da2') || 'm'; if (v !== 'x') document.body.classList.add('da-' + v); }
addEventListener('hashchange', route);
addEventListener('keydown', e => { if (e.key === 'Escape') { if ($('#modal').classList.contains('on')) closeModal(); else if ($('#chat').classList.contains('on')) toggleChat(); } });

/* ================= CRM, façon Notion ================= */
let crmView = 'galerie', crmQ = '';
const STL = {live: ['live', 'A besoin de vous'], run: ['run', 'En cours'], done: ['done', 'Terminé']};
const fb = f => f.id === S.film && DEMO.includes(f.id) ? budTot() : f.b;
const stOf = f => DEMO.includes(f.id) ? (filmDone(f) >= 13 ? 'done' : 'live') : f.st;
function buildCRM(ck) {
  const el = $('#crm');
  if (ck && CLIENTS[ck]) { el.innerHTML = clientPage(ck); return; }
  const q = crmQ.toLowerCase();
  const cl = Object.entries(CLIENTS).filter(([k, c]) => !q || (c.n + c.k + c.who).toLowerCase().includes(q));
  const fl = FILMS.filter(f => !q || (f.t + CLIENTS[f.c].n + f.k).toLowerCase().includes(q));
  const live = FILMS.filter(f => stOf(f) === 'live');
  const first = !el.dataset.done; el.dataset.done = 1;
  el.innerHTML = `<div class="page crm">
    <div class="ph1 hk"><div><h1>Clients et projets</h1><p class="mute">Vos clients, leurs films et où en est chacun.</p><button class="btn mt" onclick="newClient()">+ Nouveau client</button></div>${heroKpis()}</div>
    ${studioBand()}
    ${live.length ? `<div class="kick mt">À vous de jouer</div><div class="hero2 ${first ? 'anim' : ''}">${live.map((f, i) => `<a class="hcard" style="--i:${i}" href="#/${f.id}/appel"><span class="hbg" style="background-image:url(${COVER(f, 1400)})"></span><span class="hshade"></span><span class="htop"><span class="dot live"></span>${CLIENTS[f.c].n}</span><span class="hbody"><b class="serif">${f.t}</b><span>${f.k}. ${f.step}.</span><span class="hgo">Ouvrir l'appel <i>→</i></span></span></a>`).join('')}</div>` : ''}
    ${upcoming()}
    <div class="dbbar"><div class="views">${[['galerie', 'Galerie'], ['clients', 'Liste des clients'], ['projets', 'Tous les projets'], ['tableau', 'Par étape']].map(v => `<button class="${crmView === v[0] ? 'on' : ''}" onclick="crmView='${v[0]}';buildCRM()">${v[1]}</button>`).join('')}</div><input class="search" placeholder="Rechercher" value="${esc(crmQ)}" oninput="crmQ=this.value;buildCRM();const s=document.querySelector('.search');s.focus();s.setSelectionRange(s.value.length,s.value.length)"></div>
    ${crmView === 'galerie' ? gallery(cl) : crmView === 'clients' ? `<div class="dbw"><table class="db"><thead><tr><th>Client</th><th>Secteur</th><th>Contact</th><th class="n">Projets</th><th>Statut</th><th class="n">Budget engagé</th></tr></thead><tbody>${cl.map(([k, c]) => { const fs = FILMS.filter(f => f.c === k), lv = fs.some(f => stOf(f) === 'live'), run = fs.filter(f => stOf(f) !== 'done').length; return `<tr style="--c:${c.col}" onclick="go('#/c/${k}')"><td><span class="cdot" style="background:${c.col}">${c.n[0]}</span><b>${c.n}</b></td><td class="mute">${c.k}</td><td>${c.who}</td><td class="n">${fs.length}</td><td>${lv ? '<span class="pill live">A besoin de vous</span>' : run ? `<span class="pill run">${run} en cours</span>` : '<span class="pill done">À jour</span>'}</td><td class="n">${eur(fs.reduce((a, f) => a + fb(f), 0), k === 'assort' ? '$' : '€')}</td></tr>`; }).join('')}</tbody></table></div>`
      : crmView === 'projets' ? projTable(fl, true)
      : `<div class="kanban">${[['live', 'A besoin de vous'], ['run', 'En cours'], ['done', 'Terminé']].map(([s, l]) => `<div class="kcol"><div class="kh"><span class="pill ${s}">${l}</span><span class="mute">${fl.filter(f => stOf(f) === s).length}</span></div>${fl.filter(f => stOf(f) === s).map(f => `<a class="kcard" href="#/${f.id}"><div class="kimg" style="background-image:url(${COVER(f, 600)})"></div><b>${f.t}</b><span class="mute sm"><i class="cdot sm" style="background:${CLIENTS[f.c].col}"></i>${CLIENTS[f.c].n}</span><span class="sm">${f.id === 'miroir' ? cur().t : f.step}</span></a>`).join('')}</div>`).join('')}</div>`}
  </div>`;
  if (first) countUp(el);
  tickStart();
}
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const dueKey = d => { const m = MOIS.findIndex(x => d.includes(x)); const j = parseInt(d, 10) || 1; return m < 0 ? 999 : ((m + 12 - 1) % 12) * 31 + j; };
function studioBand() {
  const run = FILMS.filter(f => stOf(f) !== 'done');
  const eu = run.filter(f => f.c !== 'assort').reduce((a, f) => a + fb(f), 0), us = run.filter(f => f.c === 'assort').reduce((a, f) => a + fb(f), 0);
  const live = FILMS.filter(f => stOf(f) === 'live');
  const tiles = [[Math.round((eu + us * FX) / 1000), ' k€', 'Budgets en production', `${run.length} films, Assort converti en euros`, "go('#/compta')", '#2f8a57', `<span class="mv"><span class="mvb"><i style="width:30%;background:var(--red)"></i></span><small>30 % dépensé</small></span>`, 'Ouvrir la comptabilité'], [1, '', 'Tournage à venir', 'Healthcare that remembers, du 14 au 16 juillet à San Francisco', "document.querySelector('.upc')&&document.querySelector('.upc').scrollIntoView({behavior:'smooth',block:'center'})", '#3f63b0', `<span class="mv"><span class="chipd">14 juil.</span><span class="chipd">3 jours</span></span>`, 'Voir les dates'], [live.length, '', 'Projets attendent votre feu vert', live.map(f => f.t).join(' et '), "go('#/valider')", '#a3121e', `<span class="mv">${live.map(f => `<span class="mth" style="background-image:url(${COVER(f, 200)})"></span>`).join('')}</span>`, 'Ouvrir À valider']];
  return `<div class="studio"><div class="stiles">${tiles.map(t => `<button class="stl" onclick="${t[4]}" style="--tc:${t[5]}"><b><span class="cnt" data-to="${t[0]}">${num(t[0])}</span>${t[1]}</b><span class="stx2"><strong>${t[2]}</strong><small>${t[3]}</small>${t[6]}<em>${t[7]} →</em></span></button>`).join('')}</div>
    <button class="tick" onclick="go(TICKS[tickI][1])"><span class="tdot"></span><span class="tlab">En direct</span><span id="tickTx">${TICKS[0][0]}</span><span class="tgo">Voir →</span></button></div>`;
}
const TICKS = [['Encore a rattaché un ticket de taxi à la ligne « Régie » de Nuit blanche.', '#/miroir/tickets'], ['Le loueur de Ligne 9 a répondu : devis 6 % moins cher que prévu.', '#/miroir/loueurs'], ['Sarah Lévy a validé le storyboard du Salon.', '#/salon'], ['La V2 d’Origines est prête pour la revue de Julien Coste.', '#/miroir/retours'], ['Météo de demain pour Nuit blanche : ciel dégagé, lever du soleil à 8 h 32.', '#/miroir/plateau'], ['Encore a préparé les feuilles de service du tournage de Nuit blanche.', '#/miroir/plateau']];
function budModal() {
  const run = FILMS.filter(f => stOf(f) !== 'done');
  modal(`<div class="kick">Budgets en production</div><h3 class="serif">${run.length} films en cours</h3><p class="mute sm">Montants hors taxes, marge incluse. Les dépenses arrivent de Qonto et sont rangées par Encore dans la ligne de budget de chaque film.</p>
  <table class="bt mt2">${run.map(f => `<tr onclick="closeModal();go('#/${f.id}')"><td><b>${f.t}</b><small class="mute" style="display:block">${CLIENTS[f.c].n}</small></td><td class="n">${eur(fb(f), f.c === 'assort' ? '$' : '€')}</td><td class="go">›</td></tr>`).join('')}</table>
  <div class="row mt"><button class="btn red" onclick="closeModal();go('#/miroir/compta')">Ouvrir la clôture comptable</button><button class="btn ghost" onclick="closeModal();go('#/compta')">Ouvrir la comptabilité</button></div>`);
}
let tickI = 0, tickT = null;
function tickStart() { clearInterval(tickT); tickT = setInterval(() => { const t = $('#tickTx'); if (!t) return clearInterval(tickT); t.classList.remove('in'); void t.offsetWidth; tickI = (tickI + 1) % TICKS.length; t.textContent = TICKS[tickI][0]; t.classList.add('in'); }, 7500); }
function countUp(root) { root.querySelectorAll('.cnt').forEach(e => { const to = +e.dataset.to, t0 = performance.now(), d = 1100; const step = t => { const p = Math.min(1, (t - t0) / d), v = to * (1 - Math.pow(1 - p, 3)); e.textContent = num(v); if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }); }
function crmJump(v) { crmView = v; buildCRM(); const d = document.querySelector('.dbbar'); if (d) d.scrollIntoView({behavior: 'smooth', block: 'start'}); }
const CTI = {tel: '<svg viewBox="0 0 20 20" width="15" height="15"><path d="M5 2.5h2.5l1.5 4-2 1.2a9 9 0 0 0 5.3 5.3l1.2-2 4 1.5V15a2 2 0 0 1-2 2A13 13 0 0 1 3 4.5a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>', wa: '<svg viewBox="0 0 20 20" width="15" height="15"><path d="M3.5 16.5l1-3.4A7 7 0 1 1 7 15.6z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M7.5 7.5c0 2.5 2.5 5 5 5l1-1.2-1.6-.8-.7.7c-.9-.4-1.9-1.4-2.3-2.3l.7-.7-.8-1.6z" fill="currentColor"/></svg>', mail: '<svg viewBox="0 0 20 20" width="15" height="15"><rect x="2.5" y="4.5" width="15" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 5.5l7 5.5 7-5.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>', visio: '<svg viewBox="0 0 20 20" width="15" height="15"><rect x="2.5" y="5" width="10.5" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M13 9l4.5-2.5v7L13 11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>', slack: '<svg viewBox="0 0 20 20" width="15" height="15"><path d="M7 3v14M13 3v14M3 7h14M3 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'};
const CTA = [['tel', 'Appeler', CTI.tel], ['wa', 'WhatsApp', CTI.wa], ['mail', 'Écrire un mail', CTI.mail], ['visio', 'Lancer une visio', CTI.visio], ['slack', 'Message Slack', CTI.slack]];
const ctInfo = k => { const c = CLIENTS[k], f = c.who.split(' ')[0].toLowerCase().normalize('NFD').replace(/[^a-z]/g, ''), d = c.n.toLowerCase().normalize('NFD').replace(/[^a-z]/g, ''); return {c, tel: k === 'assort' ? '+1 415 555 0142' : '06 ' + ['12 48 30 77', '41 09 62 18', '73 25 84 09', '58 66 13 40'][Object.keys(CLIENTS).indexOf(k) % 4], mail: f + '@' + d + (k === 'assort' ? '.com' : '.fr')}; };
function ctDo(k, a) { const {c, tel, mail} = ctInfo(k), n = c.who.split(' ')[0];
  const M = {tel: `Appel vers ${c.who}, ${tel}. Encore prendra les notes si vous activez l'enregistrement.`, wa: `Conversation WhatsApp ouverte avec ${n}.`, mail: `Nouveau mail à ${mail}, prérempli par Encore avec l'état du projet.`, visio: `Visio créée et invitation envoyée à ${n}. Encore rejoint l'appel pour les notes.`, slack: `Message privé ouvert avec ${n} dans votre Slack partagé.`};
  closeModal && document.querySelector('#modal.on') && closeModal(); toast(M[a]); log('Vous', `Contact avec ${c.who} (${({tel: 'appel', wa: 'WhatsApp', mail: 'mail', visio: 'visio', slack: 'Slack'})[a]})`, ({tel: 'Téléphone', wa: 'WhatsApp', mail: 'Gmail', visio: 'Agenda', slack: 'Slack'})[a]); }
function ctCard(k) { const {c, tel, mail} = ctInfo(k);
  modal(`<div class="ctm"><span class="ctav" style="background:${c.col}">${c.who.split(' ').map(w => w[0]).join('')}</span><div><h3 class="serif">${c.who}</h3><p class="mute sm">${c.role}, ${c.n}</p></div></div>
  <div class="ctl mt2"><div><span class="mute sm">Téléphone</span><b>${tel}</b></div><div><span class="mute sm">E-mail</span><b>${mail}</b></div><div><span class="mute sm">Client depuis</span><b>${c.since}</b></div></div>
  <div class="ctbig mt2">${CTA.map(a => `<button class="btn" onclick="ctDo('${k}','${a[0]}')">${a[2]}<span>${a[1]}</span></button>`).join('')}</div>`); }
function alignCols(root) {
  (root || document).querySelectorAll('table').forEach(t => { const hr = t.querySelector('thead tr') || t.querySelector('tr.th'); if (!hr) return;
    [...hr.children].forEach((th, i) => { const cells = [...t.querySelectorAll('tbody tr, tr:not(.th)')].filter(r => r !== hr).map(r => r.children[i]).filter(Boolean);
      if (cells.length && cells.every(c => c.classList.contains('n') || /^[\s\d  ,.]+\s?(€|\$|%|k€)?$/.test(c.textContent.trim()) && c.textContent.trim())) { th.classList.add('n'); cells.forEach(c => c.classList.add('n')); } }); });
}
new MutationObserver(() => { clearTimeout(window.__ac); window.__ac = setTimeout(() => alignCols(), 60); }).observe(document.documentElement, {childList: true, subtree: true});
function heroKpis() {
  const cl = Object.entries(CLIENTS), run = FILMS.filter(f => stOf(f) !== 'done').length, done = FILMS.length - run, live = FILMS.filter(f => stOf(f) === 'live').length;
  const R = 26, C = 2 * Math.PI * R, pct = run / FILMS.length;
  return `<div class="hkpi">
    <div class="hk1 hkc" onclick="if(!event.target.closest('a'))crmJump('clients')"><span class="hkn">${cl.length}</span><span class="hkl">clients</span><span class="hkvis hkav">${cl.map(([k, c]) => `<a href="#/c/${k}" style="background:${c.col}" data-n="${c.n}">${c.n.split(' ').map(w => w[0]).join('').slice(0, 2)}</a>`).join('')}</span><span class="hkleg1">Un clic ouvre le compte du client</span><span class="hkgo">Voir tous les clients ↓</span></div>
    <div class="hk1" onclick="crmJump('projets')"><span class="hkn">${FILMS.length}</span><span class="hkl">projets</span><span class="hkvis"><span class="hkbar">${[...FILMS].sort((a, b) => "rld".indexOf(stOf(a) === "done" ? "d" : stOf(a) === "live" ? "l" : "r") - "rld".indexOf(stOf(b) === "done" ? "d" : stOf(b) === "live" ? "l" : "r")).map(f => `<i class="${stOf(f) === "done" ? "d" : stOf(f) === "live" ? "l" : "r"}" title="${f.t}"></i>`).join("")}</span></span><span class="hkleg"><span><b class="r"></b><em>${run - live}</em> en prépa</span><span><b class="l"></b><em>${live}</em> en tournage</span><span><b class="d"></b><em>${done}</em> livrés</span></span><span class="hkgo">Voir tous les projets ↓</span></div>
    <a class="hk1" href="javascript:void 0" onclick="crmJump('tableau')"><span class="hkn">${run}</span><span class="hkl">en cours, sur ${FILMS.length}</span><span class="hkvis hkring"><svg viewBox="0 0 64 64" width="34" height="34"><circle cx="32" cy="32" r="${R}" fill="none" stroke="rgba(31,27,23,.1)" stroke-width="8"/><circle cx="32" cy="32" r="${R}" fill="none" stroke="var(--red)" stroke-width="8" stroke-linecap="round" stroke-dasharray="${C * pct} ${C}" transform="rotate(-90 32 32)"/></svg><b>${Math.round(pct * 100)} %</b></span><span class="hkleg1">des projets sont actifs</span><span class="hkgo">Voir par étape ↓</span></a>
  </div>`;
}
function upcoming() {
  const list = FILMS.filter(f => stOf(f) === 'run').sort((a, b) => dueKey(a.due) - dueKey(b.due)).slice(0, 8);
  return `<div class="row sp mt"><div class="kick">Ce qui arrive</div><span class="sm mute">Livraisons à venir</span></div><div class="upc">${list.map((f, i) => { const n = filmDone(f); return `<a style="--i:${i}" href="#/${f.id}"><span class="ud"><b>${parseInt(f.due, 10) || ''}</b><small>${(f.due.split(' ')[1] || f.due).slice(0, 4)}.</small></span><span class="ui"><b>${f.t}</b><small><i class="cdot sm" style="background:${CLIENTS[f.c].col}"></i>${CLIENTS[f.c].n}</small><small class="mute">${f.step}</small><span class="bar"><i style="width:${n / 13 * 100}%"></i></span></span></a>`; }).join('')}</div>`;
}
function gallery(cl) {
  return `<div class="gal">${cl.map(([k, c], i) => { const fs = FILMS.filter(f => f.c === k), lv = fs.some(f => stOf(f) === 'live'), run = fs.filter(f => stOf(f) !== 'done').length; const imgs = fs.slice(0, 3).map(f => COVER(f, 700)); if (k === 'assort') imgs.push(UNS(PH.assort2, 500), UNS(PH.assort3, 500)); imgs.splice(3); return `<a class="gcard" style="--i:${i};--c:${c.col}" href="#/c/${k}"><span class="gimgs n${imgs.length}">${imgs.map(u => `<span style="${u ? `background-image:url(${u})` : ''}"></span>`).join('')}</span><span class="gbody"><span class="row sp"><span class="cdot" style="background:${c.col}">${c.n[0]}</span>${lv ? '<span class="pill live">A besoin de vous</span>' : run ? `<span class="pill run">${run} en cours</span>` : '<span class="pill done">À jour</span>'}</span><b class="serif">${c.n}</b><small class="mute">${c.k}, ${c.who}</small><span class="gfoot"><span>${fs.length} projet${fs.length > 1 ? 's' : ''}</span><b>${eur(fs.reduce((a, f) => a + fb(f), 0), k === 'assort' ? '$' : '€')}</b></span></span></a>`; }).join('')}<a class="gcard gnew" style="--i:${cl.length}" onclick="newClient()"><span>+</span>Nouveau client</a></div>`;
}
function projTable(list, showClient) {
  return `<div class="dbw"><table class="db"><thead><tr><th>Projet</th>${showClient ? '<th>Client</th>' : ''}<th>Type</th><th>Étape</th><th>Avancement</th><th>Statut</th><th class="n">Budget</th><th>Livraison</th></tr></thead><tbody>${list.map(f => { const n = filmDone(f), s = STL[stOf(f)]; return `<tr style="--c:${CLIENTS[f.c].col}" onclick="go('#/${f.id}')"><td><span class="thumb" style="background-image:url(${COVER(f, 200)})"></span><b>${f.t}</b></td>${showClient ? `<td><i class="cdot sm" style="background:${CLIENTS[f.c].col}"></i>${CLIENTS[f.c].n}</td>` : ''}<td class="mute">${f.k}</td><td>${window.spCount ? spNextT(f) : f.id === 'miroir' ? cur().t : f.step}</td><td>${(q => `<span class="bar"><i style="width:${q[0] / q[1] * 100}%"></i></span><span class="sm mute">${q[0]}/${q[1]} espaces</span>`)(window.spCount ? spCount(f) : [n, 13])}</td><td><span class="pill ${s[0]}">${s[1]}</span></td><td class="n">${eur(fb(f), f.id === 'assort' ? '$' : '€')}</td><td class="mute">${f.due}</td></tr>`; }).join('')}</tbody></table></div>`;
}
function clientPage(k) {
  const c = CLIENTS[k], fs = FILMS.filter(f => f.c === k);
  return `<div class="page"><div class="crumbs"><a href="#/">Clients</a><i>/</i><span>${c.n}</span></div>
    <div class="chead"><span class="cdot xl" style="background:${c.col}">${c.n[0]}</span><div><h1>${c.n}</h1><p class="mute">${c.k}</p></div></div>
    <div class="props"><div class="pct" onclick="ctCard('${k}')"><span>Contact</span><b>${c.who}</b><span class="ctb">${CTA.map(a => `<button title="${a[1]}" onclick="event.stopPropagation();ctDo('${k}','${a[0]}')">${a[2]}</button>`).join('')}</span></div>${[['Fonction', c.role], ['Client depuis', c.since], ['Projets', fs.length]].map(p => `<div><span>${p[0]}</span><b>${p[1]}</b></div>`).join('')}</div>
    <div class="row sp h3"><h3>Projets</h3><button class="btn sm" onclick="newProject('${k}')">+ Nouveau projet</button></div>${fs.length ? projTable(fs, false) : '<p class="mute">Aucun projet pour l\'instant.</p>'}
    ${k === 'assort' ? '<p class="sm mute mt">Budget signé en dollars, affiché en euros : 300 000 $ de production, soit environ 258 000 €, plus 55 000 $ de marge (47 300 €).</p>' : ''}</div>`;
}

/* ================= Vue projet : étapes à gauche, module à droite ================= */
const PTABS = [['', 'Étapes'], ['slack', 'Slack ou Teams'], ['espace', 'Espace client'], ['historique', 'Historique']];
let PT = '';
function buildProject(sid) {
  const f = FILMS.find(x => x.id === S.film), c = CLIENTS[f.c];
  $('#proj').innerHTML = `<div class="pgrid"><aside class="snav" id="steps"></aside><main class="stage" id="stage"></main></div>`;
  $('#proj').dataset.f = f.id;
  open = sid && STAGES.some(s => s.id === sid) ? sid : '';
  PT = PTABS.some(t => t[0] && t[0] === sid) ? sid : '';
  navStages();
  const crumbs = `<div class="crumbs"><a href="#/">Clients</a><i>/</i><a href="#/c/${f.c}">${c.n}</a><i>/</i>${open ? `<a href="#/${f.id}">${f.t}</a><i>/</i><span>${STAGES.find(s => s.id === open).t}</span>` : `<span>${f.t}</span>`}</div>`;
  if (!DEMO.includes(f.id)) { $('#stage').innerHTML = crumbs + otherProject(f); return; }
  if (PT) { $('#stage').innerHTML = crumbs + '<div id="ptab"></div>'; ({slack: buildAgent, espace: buildClient, historique: buildJournal})[PT](); const c = $('#stage .crumbs span:last-child'); if (c) c.insertAdjacentHTML('afterend', `<i>/</i><span>${PTABS.find(t => t[0] === PT)[1]}</span>`); return; }
  if (!open) { $('#stage').innerHTML = crumbs + overview(f); return; }
  const s = STAGES.find(x => x.id === open), i = STAGES.indexOf(s);
  $('#stage').innerHTML = crumbs + `<div class="shead step"><span class="snum">${String(i + 1).padStart(2, '0')}</span><div class="stx"><div class="kick">${ACTS[s.a]}, étape ${i + 1} sur 13</div><h2>${s.t}</h2></div><span class="mod">${s.mod}</span></div><div id="pb">${(SCENES[open] || (() => ''))()}</div><div class="pf" id="pf"></div>`;
  stageFooter();
  (AFTER[open] || (() => {}))();
}
function navStages() {
  const el = $('#steps'); if (!el) return;
  const f = FILMS.find(x => x.id === S.film), n = filmDone(f), mir = DEMO.includes(f.id);
  const st = (s, i) => mir ? (S.done.has(s.id) ? 'done' : cur().id === s.id ? 'now' : 'todo') : (i < n ? 'done' : i === n ? 'now' : 'todo');
  el.innerHTML = `<a class="ptitle" href="#/${f.id}"><span class="thumb" style="background-image:url(${COVER(f, 600)})"></span><span><b>${f.t}</b><small>${CLIENTS[f.c].n}</small></span></a><div class="prog"><span class="bar"><i style="width:${n / 13 * 100}%"></i></span><small>${n} étape${n > 1 ? 's' : ''} sur 13</small></div>${mir ? `<div class="ptabs">${PTABS.map(t => `<a class="${PT === t[0] ? 'on' : ''}" href="#/${f.id}${t[0] ? '/' + t[0] : ''}">${t[1]}</a>`).join('')}</div>` : ''}` +
    ACTS.map((a, k) => `<div class="act">${a}</div>` + STAGES.filter(s => s.a === k).map(s => { const i = STAGES.indexOf(s), t = st(s, i); return `<a class="si ${t} ${open === s.id ? 'sel' : ''}" href="#/${f.id}/${s.id}"><span class="sd">${t === 'done' ? '✓' : i + 1}</span><span>${s.t}</span></a>`; }).join('')).join('');
  el.classList.toggle('pdone', n >= 13);
  const sel = el.querySelector('.sel'); if (sel && innerWidth < 900) el.scrollLeft = sel.offsetLeft - 20;
}
function overview(f) {
  const nx = cur();
  return `<div class="shead"><h2>${f.t}</h2><p class="mute">Maison Valcourt. Un film publicitaire de 45 secondes autour d'un miroir, sortie le 4 mars.</p></div>
  <div class="props">${[['Cliente', 'Claire Dumont'], ['Réalisateur', 'Hugo Berthier'], ['Productrice', 'Léa Marchand'], ['Budget', eur(budTot()) + ' HT'], ['Tournage', '21 et 22 janvier'], ['Livraison', '4 mars']].map(p => `<div><span>${p[0]}</span><b>${p[1]}</b></div>`).join('')}</div>
  <div class="card next"><div><div class="kick">Prochaine étape</div><b class="serif">${nx.t}</b><p class="mute sm">${nx.d}</p></div><button class="btn red" onclick="go(fp('${nx.id}'))">Ouvrir →</button></div>
  <h3 class="h3">Les modules de ce projet</h3><div class="mods">${STAGES.map((s, i) => `<a href="#/${S.film}/${s.id}" class="${S.done.has(s.id) ? 'ok' : ''}"><span class="sm mute">${i + 1}. ${s.t}</span><b>${s.mod}</b></a>`).join('')}</div>`;
}
function otherProject(f) {
  const c = CLIENTS[f.c], r = finRow(f), done = f.st === 'done', n = done ? 13 : (f.n || 0), m = r.m;
  if (open) { const st = STAGES.find(x => x.id === open), i = STAGES.indexOf(st), ok = i < n;
    return `<div class="shead step"><span class="snum">${String(i + 1).padStart(2, '0')}</span><div class="stx"><div class="kick">${ACTS[st.a]}, étape ${i + 1} sur 13</div><h2>${st.t}</h2></div><span class="mod">${st.mod}</span></div>
    <div class="card"><b>${ok ? 'Étape terminée' : i === n ? 'Étape en cours' : 'Étape à venir'}</b><p class="mute sm">${ok ? `Tout ce qui a été produit à cette étape pour ${f.t} est archivé ici et dans l'historique : documents, validations et messages.` : i === n ? `${f.t} en est à cette étape. Encore prépare le travail et prévient l'équipe quand il faut valider.` : `Cette étape s'ouvrira une fois la précédente validée.`}</p>
    <div class="row mt2">${i > 0 ? `<button class="btn" onclick="go('#/${f.id}/${STAGES[i - 1].id}')">← ${STAGES[i - 1].t}</button>` : ''}${i < 12 ? `<button class="btn ${ok ? '' : 'dark'}" onclick="go('#/${f.id}/${STAGES[i + 1].id}')">${STAGES[i + 1].t} →</button>` : ''}</div></div>`; }
  const head = `<div class="shead"><h2>${f.t}</h2><p class="mute">${c.n}. ${f.k}.</p></div>
  <div class="props">${[['Contact', c.who], ['Étape', done ? 'Livré et clôturé' : f.step], ['Budget', f.bt || m(r.b) + ' HT'], ['Livraison', done ? 'Livré' : f.due]].map(p => `<div><span>${p[0]}</span><b>${p[1]}</b></div>`).join('')}</div>`;
  const body = done ? `<div class="card odone"><div class="row sp"><div><div class="kick">Projet terminé</div><b class="serif" style="font-size:24px">Livré et clôturé</b><p class="mute sm">Les 13 étapes sont validées. Le budget est soldé et toutes les factures sont payées.</p></div><span class="qk k-valid">13 étapes sur 13</span></div>
    <div class="fkpi mini mt2">${[['Budget', m(r.b)], ['Dépensé', m(Math.round(r.b * .84))], ['Marge réalisée', m(Math.round(r.b * .16))], ['Facturé et payé', m(r.b)]].map(k => `<div><span class="hkl">${k[0]}</span><b>${k[1]}</b></div>`).join('')}</div></div>
    <div class="card mt"><b>Fichiers livrés</b><table class="bt mt2">${[['Version finale, 16:9, 4K', 'ProRes, 2,1 Go'], ['Version réseaux, 9:16', 'MP4, 180 Mo'], ['Version réseaux, 1:1', 'MP4, 160 Mo'], ['Sous-titres français et anglais', 'SRT']].map(x => `<tr onclick="toast('Téléchargement lancé : ${x[0]}.')" style="cursor:pointer"><td>${x[0]}</td><td class="mute">${x[1]}</td><td class="n go">Télécharger</td></tr>`).join('')}</table></div>`
  : `<div class="card next mt"><div><div class="kick">Étape en cours</div><b class="serif">${STAGES[n] ? STAGES[n].t : f.step}</b><p class="mute sm">${f.step}. ${n} étape${n > 1 ? 's' : ''} sur 13 validées.</p></div><button class="btn red" onclick="go('#/${f.id}/${(STAGES[n] || STAGES[12]).id}')">Ouvrir →</button></div>`;
  return head + body + `<div class="row mt"><button class="btn" onclick="finFilm('${f.id}')">Voir la comptabilité du film</button><button class="btn" onclick="go('#/vue/${f.id}')">Ce que voit le client</button></div>`;
}
function stageFooter() {
  const pf = $('#pf'); if (!pf || !open) return;
  const i = STAGES.findIndex(x => x.id === open), nx = STAGES[i + 1], pv = STAGES[i - 1];
  pf.innerHTML = `${pv ? `<button class="btn ghost" onclick="go(fp('${pv.id}'))">← ${pv.t}</button>` : '<span></span>'}${nx ? `<button class="btn ${S.done.has(open) ? 'red' : ''}" onclick="go(fp('${nx.id}'))">Étape suivante : ${nx.t} →</button>` : `<button class="btn" onclick="go('#/')">Tous les clients</button>`}`;
}
const rerender = () => { if (open && $('#pb')) { const y = scrollY; $('#pb').innerHTML = SCENES[open](); (AFTER[open] || (() => {}))(); scrollTo(0, y); } };
const lock = (msg, id) => { const s = STAGES.find(x => x.id === id), k = STAGES.indexOf(s); return `<div class="lock2"><span class="lk-n">${String(k + 1).padStart(2, '0')}</span><div><b>Cette étape attend : ${s.t.toLowerCase()}</b><p>${msg}</p></div><button class="btn red" onclick="go(fp('${id}'))">Ouvrir ${s.t.toLowerCase()} →</button></div>`; };

/* ================= Les scènes ================= */
const SCENES = {}, AFTER = {};
const FULLN = {Claire: 'Claire Dumont', Jordan: 'Jordan Lee', Hugo: 'Hugo Berthier', 'Léa': 'Léa Marchand'};
let AV = {Claire: ['CD', '#c99a4b'], Hugo: ['HB', '#4f78c4'], 'Léa': ['LM', '#a3121e'], Vous: ['V', '#555']};

/* ---------- 1. Appel ---------- */
let audio = null, raf = 0;
SCENES.appel = () => `<p class="lede">Claire Dumont, de Maison Valcourt, appelle pour un nouveau film, avec Hugo à la réalisation et Léa à la production. Pendant qu'ils parlent, Encore transcrit, note ce qui compte et commence le storyboard et le budget.</p>
  <div class="modes2"><button class="mode2 on" id="demoBtn" onclick="demoMode()"><span class="mi">▶</span><span><b>Écouter l'appel de démonstration</b><small>Un appel enregistré entre l'équipe et la cliente, qu'Encore transcrit en prenant ses notes.</small></span></button><button class="mode2" id="micBtn" onclick="micLive()"><span class="mi"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></span><span><b id="micT">Simuler l'appel vous-même</b><small id="micS">Vous jouez la cliente au micro et Encore remplit le récap, le storyboard et le budget pendant que vous parlez.</small></span></button>${(typeof DATA !== 'undefined' && DATA[S.film] && DATA[S.film].LANGS) ? `<div class="lang"><span class="sm mute">Langue de l'appel</span><div class="seg">${[['en', 'English'], ['fr', 'Français']].map(l => `<button class="${DATA[S.film].LANG === l[0] ? 'on' : ''}" onclick="setLang('${l[0]}')">${l[1]}</button>`).join('')}</div></div>` : ''}</div>
  <div class="callgrid">
    <div>
      <div class="visio" id="visio"><div class="tiles">${Object.keys(AV).filter(n => n !== 'Vous').map(n => `<div class="tile" data-v="${n}"><span class="av" style="background:${AV[n][1]}">${AV[n][0]}</span><b>${FULLN[n] || n}</b><small>${n === 'Hugo' ? 'Réalisateur' : n === 'Léa' ? 'Productrice' : 'Maison Valcourt'}</small></div>`).join('')}</div><span class="rec"><i></i>Enregistré, annoncé à tous</span><span class="enc">Encore écoute</span></div>
      <div class="player2"><button class="play" id="play" onclick="togglePlay()" aria-label="Lecture">▶</button><span class="time" id="ptime">00:00</span>
        <div class="tl" id="tl">${CHAPS.map((c, i) => { const e = (CHAPS[i + 1] || [CALLDUR])[0]; return `<span class="chap" style="left:${c[0] / CALLDUR * 100}%;width:calc(${(e - c[0]) / CALLDUR * 100}% - 3px)" data-i="${i}"><i class="fill"></i></span>`; }).join('')}<span class="head" id="phead"></span><div class="tip" id="tip"></div></div>
        <span class="time mute">${tc(CALLDUR)}</span></div>
      <div class="chaps">${CHAPS.map((c, i) => `<button onclick="seek(${c[0] + .01})" data-i="${i}"><span>${tc(c[0])}</span>${c[1]}</button>`).join('')}</div>
      <div class="card"><div class="row sp"><b>Transcription</b><span class="sm mute">Whisper${typeof DATA !== 'undefined' && DATA[S.film] && DATA[S.film].LANG === 'en' ? ', en anglais. Notes en français' : ', en français'}. Cliquez une phrase pour y aller.</span></div><div class="tr" id="tr"></div></div>
    </div>
    <div class="live">
      <div class="card"><div class="row sp"><b>Ce qu'Encore a compris</b><span class="sm mute">en direct</span></div><ul class="chk" id="facts">${FACTS.map(f => `<li data-k="${f[0]}"><i>✓</i>${f[1]}</li>`).join('')}</ul><div id="notes"></div></div>
      <div class="card"><div class="row sp"><b>Storyboard</b><span class="sm mute" id="sbn">0 plan sur 12</span></div><div class="sbl" id="sbl">${SHOTS.map((s, i) => `<div class="sbc" data-i="${i + 1}" onclick="openShot(${i})"><span class="n">${i + 1}</span></div>`).join('')}</div><p class="sm mute mt2">Cliquez un plan pour modifier sa description ou le régénérer.</p></div>
      <div class="card"><div class="row sp"><b>Budget</b><span class="sm mute">montants modifiables</span></div><div id="bl"></div><div class="btot"><span>Total HT, marge incluse</span><b id="btot">0 €</b></div></div>
    </div>
  </div>`;
AFTER.appel = () => {
  if (!audio) { audio = new Audio(); audio.preload = 'auto'; fetch(AUDIO_SRC).then(r => r.blob()).then(b => { const t = audio.currentTime, pl = !audio.paused; audio.src = URL.createObjectURL(b); audio.currentTime = t; if (pl) audio.play(); }).catch(() => { audio.src = AUDIO_SRC; }); AUD[S.film] = audio; audio.addEventListener('ended', () => { S.reach = CALLDUR; tick(); $('#play') && ($('#play').textContent = '↺'); endCall(); }); audio.addEventListener('play', () => { cancelAnimationFrame(raf); loop(); }); audio.addEventListener('pause', () => { cancelAnimationFrame(raf); if ($('#play')) $('#play').textContent = '▶'; }); }
  const tl = $('#tl'), tip = $('#tip');
  const tAt = e => { const r = tl.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * CALLDUR; };
  tl.addEventListener('pointermove', e => { const t = tAt(e), c = [...CHAPS].reverse().find(x => x[0] <= t) || CHAPS[0]; tip.innerHTML = `<b>${c[1]}</b>${c[2]}<span>${tc(t)}</span>`; tip.style.left = Math.max(110, Math.min(tl.offsetWidth - 110, e.clientX - tl.getBoundingClientRect().left)) + 'px'; tip.classList.add('on'); });
  tl.addEventListener('pointerleave', () => tip.classList.remove('on'));
  tl.addEventListener('click', e => seek(tAt(e)));
  tick(true);
};
let micOn = 0, micStop = null, micEnd = null;
function demoMode() { if (micOn && micStop) micStop(); if (!audio || audio.paused) togglePlay(); }
function togglePlay() { if (!audio) return; if (micOn) { toast("Vous êtes en train de simuler l'appel. Cliquez sur Terminer l'appel, ou sur Écouter l'appel de démonstration pour revenir à la démo."); return; } if (audio.paused) { if (audio.ended || audio.currentTime >= CALLDUR - .2) audio.currentTime = 0; audio.play().catch(() => toast("Le navigateur bloque le son. Cliquez à nouveau sur lecture.")); $('#play').textContent = '❚❚'; if (!S.started) { S.started = 1; log('Encore', "Début de l'appel avec Claire Dumont, transcription en cours", 'Whisper'); } } else audio.pause(); }
function seek(t) { if (!audio || micOn) return; audio.currentTime = t; S.reach = Math.max(S.reach, t); tick(); if (audio.paused) togglePlay(); }
function loop() { tick(); raf = requestAnimationFrame(loop); }
let lastLine = -2;
function tick(full) {
  if (!$('#tl')) return;
  const t = audio ? audio.currentTime : 0; S.reach = Math.max(S.reach, t);
  const R = S.reach;
  $('#phead').style.left = (t / CALLDUR * 100) + '%'; $('#ptime').textContent = tc(t);
  CHAPS.forEach((c, i) => { const e = (CHAPS[i + 1] || [CALLDUR])[0], fl = $(`.chap[data-i="${i}"] .fill`); fl.style.width = Math.max(0, Math.min(1, (t - c[0]) / (e - c[0]))) * 100 + '%'; $(`.chaps button[data-i="${i}"]`).classList.toggle('on', t >= c[0] && t < e && t > 0); });
  const li = CALL.findIndex(l => t >= l[1] && t < l[1] + l[2] + .5);
  $$('.tile').forEach(x => x.classList.toggle('speak', li >= 0 && CALL[li][0] === x.dataset.v && audio && !audio.paused));
  const shown = CALL.filter(l => l[1] <= R);
  const tr = $('#tr');
  if (!micOn && (full || tr.children.length !== shown.length || lastLine !== li)) {
    tr.innerHTML = shown.length ? shown.map((l, i) => `<p class="${i === li ? 'on' : ''}" onclick="seek(${l[1]})"><span class="ts">${tc(l[1])}</span><b>${l[0]}</b>${l[3]}</p>`).join('') : '<p class="mute ph">Lancez l\'appel : la transcription s\'écrit pendant que la cliente parle.</p>';
    const on = tr.querySelector('p.on'); if (on && audio && !audio.paused) tr.scrollTop = on.offsetTop - tr.offsetTop - 40;
    lastLine = li;
  }
  FACTS.forEach(f => $(`#facts li[data-k="${f[0]}"]`).classList.toggle('on', R >= f[2] || S.done.has('appel')));
  const nt = NOTES.filter(n => R >= n[0] || S.done.has('appel'));
  if ($('#notes').children.length !== nt.length) $('#notes').innerHTML = nt.map(n => `<div class="note">Note privée : ${n[1]}</div>`).join('');
  const all = S.done.has('appel') ? 1e9 : R;
  const sb = new Set(BUILD.filter(b => b[0] <= all).flatMap(b => b[1]));
  $$('#sbl .sbc').forEach(c => { const i = +c.dataset.i; if (sb.has(i) && !c.classList.contains('on')) { const s = SHOTS[i - 1]; c.classList.add('on'); c.insertAdjacentHTML('afterbegin', `<span class="im" style="background-image:url(${IMG(s[0])});${s[3] || ''}"></span>`); } });
  $('#sbn').textContent = `${sb.size} plan${sb.size > 1 ? 's' : ''} sur 12`;
  const bc = new Set(BUILD.filter(b => b[0] <= all).flatMap(b => b[2]));
  if ($('#bl').children.length !== bc.size) {
    $('#bl').innerHTML = BUD.filter(c => bc.has(c.id)).map(c => `<div class="bli"><span>${c.n}</span><input value="${num(budAmt(c))}" inputmode="numeric" onchange="editBud('${c.id}',this)" aria-label="${c.n}"><em>€</em></div>`).join('') || '<p class="sm mute">Les postes se chiffrent dès que la cliente en parle.</p>';
  }
  const ht = BUD.filter(c => bc.has(c.id)).reduce((a, c) => a + budAmt(c), 0); $('#btot').textContent = eur(ht + (ht ? MARGIN(ht) : 0));
}
function editBud(id, inp) { const v = parseInt(inp.value.replace(/\D/g, ''), 10); if (isNaN(v)) return; S.bud[id] = v; inp.value = num(v); log('Léa Marchand', `Poste « ${BUD.find(c => c.id === id).n} » modifié à ${eur(v)}`, 'Budget'); toast('Montant modifié. Le total se met à jour.'); if ($('#btot')) tick(true); if (open === 'paquet') rerender(); }
function endCall() {
  if (S.done.has('appel')) return;
  log('Encore', 'Appel terminé : cinq informations retrouvées, storyboard et budget commencés', 'Whisper'); finish('appel'); tick(true);
  say("L'appel est terminé. Le récap, le storyboard et le budget sont prêts. Il manque deux informations : je vous les signale à l'étape suivante.", ['Voir le storyboard et le budget', "go(fp('paquet'))"]);
}
const RELAIS = 'https://encore-relais.einat-guedj.workers.dev';
/* Simulation au micro : trois personnes, une seule voix réelle. On clique sur la personne qui parle (ou touches 1, 2, 3) */
let micWho = 0;
function micSpeak(i) {
  if (!micOn) return; const tiles = $$('.tile'); if (!tiles[i]) return; micWho = i;
  tiles.forEach((t, k) => t.classList.toggle('speak', k === i));
  const l = $('#live'); if (l) l.querySelector('b').textContent = tiles[i].dataset.v;
}
/* L'équipe répond à la cliente : Léa et Hugo parlent à voix haute, Encore coche ce qu'il comprend */
let aiTalk = 0, aiFacts = new Set(), aiTurn = 0;
const AIRX = {objet: /miroir|objet|produit|parfum|sac|montre|bijou/i, duree: /seconde|minute|\d+\s*s\b|dur[ée]e|second|minute/i, support: /pellicule|16\s?mm|35\s?mm|argentique|num[ée]rique|film(?:é)? en|16 mm|seize/i, budget: /budget|euro|€|mille|k€|\d{2,3}\s?\d{3}|enveloppe|dollar|\$/i, sortie: /mars|sortie|livr|date|janvier|f[ée]vrier|avril|mai|juin|release|launch/i};
const AIFR = {
  hello: [2, "Bonjour Claire, merci d'être là. Je suis Léa, la productrice, et Hugo réalisera le film. Racontez-nous votre projet."],
  objet: [1, "Un miroir, j'adore l'idée. On peut jouer sur les reflets, une femme qui s'y regarde et voit passer les générations."],
  duree: [1, "Cette durée laisse le temps d'installer une vraie ambiance, sans longueur."],
  support: [1, "Le 16 millimètres donnera ce grain chaud, un peu intime. Je le note pour le matériel."],
  budget: [2, "C'est une enveloppe réaliste : deux jours de tournage à Paris, une équipe complète et la post-production. Encore prépare déjà un budget détaillé."],
  sortie: [2, "Pour tenir cette date, on tourne fin janvier et on garde dix jours de marge pour le montage."],
  q_objet: [1, "Qu'est-ce qui doit être au centre de l'image ? Un objet, un lieu, une personne ?"],
  q_duree: [1, "Quelle durée imaginez-vous pour le film ?"],
  q_support: [1, "Vous le voyez plutôt en numérique, ou en pellicule ?"],
  q_budget: [2, "Avez-vous une enveloppe en tête pour le projet ?"],
  q_sortie: [2, "Et pour quand avez-vous besoin du film ?"],
  done: [2, "Parfait, on a tout ce qu'il faut. Vous recevrez le storyboard et le budget juste après l'appel. Vous pouvez terminer l'appel quand vous voulez."],
  other: [2, "Très bien, c'est noté."]
};
const AIEN = {
  hello: [2, "Hi Jordan, thanks for joining. I'm Léa, the producer, and Hugo will direct. Tell us about the project."],
  objet: [1, "Love it. We can build the film around that, with close and intimate framing."], duree: [1, "That length gives us room for a real mood."], support: [1, "Great, I'll note the format for the camera package."],
  budget: [2, "That budget works: three shooting days, a full crew and post. Encore is already drafting the detailed budget."], sortie: [2, "To hit that date we'll shoot in July and keep a buffer for the edit."],
  q_objet: [1, "What should be at the heart of the image?"], q_duree: [1, "How long do you see the film?"], q_support: [1, "Do you picture it digital or on film?"], q_budget: [2, "Do you have a budget in mind?"], q_sortie: [2, "And when do you need the film?"],
  done: [2, "Perfect, we have everything. You'll get the storyboard and budget right after the call."], other: [2, "Got it, noted."]
};
const aiEN = () => typeof DATA !== 'undefined' && DATA[S.film] && DATA[S.film].LANG === 'en';
const aiLine = k => (aiEN() ? AIEN : AIFR)[k];
function aiHear(txt, names, lineHTML, sr) {
  const got = Object.keys(AIRX).filter(k => AIRX[k].test(txt) && !aiFacts.has(k));
  got.forEach(k => { aiFacts.add(k); const f = FACTS.find(x => x[0] === k); if (f) { S.reach = Math.max(S.reach, f[2] + .1); } });
  if (got.length) { try { tick(true); } catch (e) {} }
  const order = ['objet', 'duree', 'support', 'budget', 'sortie'], miss = order.find(k => !aiFacts.has(k));
  const seq = got.slice(0, 2).map(aiLine); seq.push(miss ? aiLine('q_' + miss) : aiLine('done'));
  if (!got.length && aiTurn > 0 && miss) seq.unshift(aiLine('other'));
  aiTurn++; aiQueue(seq, names, lineHTML, sr);
}
async function aiQueue(seq, names, lineHTML, sr) { for (const x of seq) { if (!micOn) return; await aiSay(x[0], x[1], names, lineHTML, sr); } }
function aiSay(who, text, names, lineHTML, sr) {
  return new Promise(res => {
    if (!micOn) return res(); aiTalk = 1; const l = $('#live');
    if (l) l.insertAdjacentHTML('beforebegin', lineHTML(names[who], esc(text), 'ai'));
    const tr = $('#tr'); if (tr) tr.scrollTop = tr.scrollHeight;
    $$('.tile').forEach((t, k) => t.classList.toggle('speak', k === who));
    try { sr && sr.stop(); } catch (e) {}
    const done = () => { aiTalk = 0; $$('.tile').forEach((t, k) => t.classList.toggle('speak', k === 0)); if (micOn && sr) try { sr.start(); } catch (e) {} setTimeout(res, 250); };
    if (!window.speechSynthesis) { setTimeout(done, 400 + text.length * 45); return; }
    const u = new SpeechSynthesisUtterance(text), lang = aiEN() ? 'en' : 'fr', vs = speechSynthesis.getVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith(lang));
    const pick = who === 1 ? (vs.find(v => /thomas|daniel|male|homme|paul|nicolas|google.*fr/i.test(v.name)) || vs[1] || vs[0]) : (vs.find(v => /am[ée]lie|audrey|marie|virginie|samantha|female|femme|google/i.test(v.name)) || vs[0]);
    if (pick) u.voice = pick; u.lang = aiEN() ? 'en-US' : 'fr-FR'; u.rate = 1.03; u.pitch = who === 1 ? .85 : 1.08;
    u.onend = done; u.onerror = done; speechSynthesis.speak(u);
    setTimeout(() => { if (aiTalk) { try { speechSynthesis.cancel(); } catch (e) {} } }, 4000 + text.length * 90);
  });
}
async function micLive() {
  if (!navigator.mediaDevices || !window.MediaRecorder) { toast("Ce navigateur ne permet pas d'ouvrir le micro."); return; }
  let stream; try { stream = await navigator.mediaDevices.getUserMedia({audio: true}); } catch (e) { toast("Le micro n'est pas autorisé."); return; }
  if (audio) audio.pause(); micOn = 1; micWho = 0; const cg = $('.callgrid'); if (cg) cg.classList.add('sim');
  const b = $('#micBtn'), mT = $('#micT'), mS = $('#micS'), dB = $('#demoBtn'), tr = $('#tr'), t0 = Date.now(), names = $$('.tile').map(t => t.dataset.v);
  const now = () => tc((Date.now() - t0) / 1000);
  const lineHTML = (who, txt, cls) => `<p class="${cls || ''}"><span class="ts">${now()}</span><b>${esc(who)}</b><span>${txt}</span></p>`;
  tr.innerHTML = `<p class="ph">Vous êtes ${esc(names[0])}, la cliente. Parlez de votre projet : ${esc(names[1])} et ${esc(names[2])} vous répondent, et Encore remplit le récap, le storyboard et le budget.</p>` + lineHTML(names[0], '<i class="mute">À l\'écoute…</i>', 'cur2" id="live');
  dB.classList.toggle('on', false); b.classList.add('on', 'rec'); mT.textContent = "Terminer l'appel"; mS.textContent = "Parlez normalement, l'équipe vous répond.";
  $$('.tile').forEach((t, k) => { t.classList.toggle('speak', k === 0); t.onclick = null; });
  const pl = $('.player2'); if (pl) pl.insertAdjacentHTML('beforebegin', `<div class="simbar" id="simbar"><button class="stopb" onclick="$('#micBtn').click()"><i></i>Terminer l'appel</button><span class="simt" id="simt">00:00</span><span class="sm mute">Vous parlez au nom de la cliente, l'équipe vous répond à voix haute</span><button class="btn ghost sm" onclick="demoMode()">Revenir à la démo</button></div>`);
  const simT = setInterval(() => { const e = $('#simt'); if (!e || !micOn) return clearInterval(simT); e.textContent = now(); }, 500);
  const keys = e => { if (/^[123]$/.test(e.key) && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) micSpeak(+e.key - 1); };
  document.addEventListener('keydown', keys);
  const chunks = [], rec = new MediaRecorder(stream); rec.ondataavailable = e => e.data.size && chunks.push(e.data); rec.start();
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; let sr = null, lines = 0;
  if (SR) { sr = new SR(); sr.lang = (typeof DATA !== 'undefined' && DATA[S.film] && DATA[S.film].LANG === 'en') ? 'en-US' : 'fr-FR'; sr.continuous = true; sr.interimResults = true;
    sr.onresult = e => { let it = ''; const l = $('#live'); if (!l || aiTalk) return;
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) { const txt = e.results[i][0].transcript.trim(); if (!txt || aiTalk) continue; lines++;
          l.insertAdjacentHTML('beforebegin', lineHTML(names[0], esc(txt.charAt(0).toUpperCase() + txt.slice(1)))); aiHear(txt, names, lineHTML, sr); }
        else it += e.results[i][0].transcript; }
      l.querySelector('span:last-child').innerHTML = `<i class="mute">${esc(it) || 'À l\'écoute…'}</i>`; };
    sr.onend = () => { if (micOn) try { sr.start(); } catch (e) {} };
    try { sr.start(); } catch (e) {} }
  aiFacts = new Set(); aiTurn = 0; setTimeout(() => { if (micOn) aiSay(...aiLine('hello'), names, lineHTML, sr); }, 900);
  let cancel = 0;
  const off = () => { aiTalk = 0; try { speechSynthesis.cancel(); } catch (e) {} micOn = 0; micStop = null; micEnd = null; document.removeEventListener('keydown', keys); $$('.tile').forEach(t => { t.onclick = null; t.classList.toggle('speak', false); }); if (sr) try { sr.stop(); } catch (e) {} };
  micStop = () => { cancel = 1; off(); try { rec.stop(); } catch (e) {} };
  micEnd = () => { off(); try { rec.stop(); } catch (e) {} };
  b.onclick = () => { b.disabled = true; mT.textContent = 'Whisper relit votre appel'; off(); rec.stop(); };
  rec.onstop = async () => {
    stream.getTracks().forEach(t => t.stop()); const sb = $('#simbar'); if (sb) sb.remove(); const cg = $('.callgrid'); if (cg) cg.classList.toggle('sim', false);
    const l = $('#live'); if (l) l.remove();
    if (cancel) { b.classList.toggle('rec', false); b.classList.toggle('on', false); dB.classList.add('on'); mT.textContent = "Simuler l'appel vous-même"; mS.textContent = 'Vous jouez la cliente au micro et Encore remplit le récap, le storyboard et le budget pendant que vous parlez.'; b.onclick = () => micLive(); tr.innerHTML = ''; tick(); return; }
    const ph = tr.querySelector('.ph'); if (ph) ph.remove();
    if (!lines) {
      try {
        const f = new FormData(); f.append('file', new Blob(chunks, {type: rec.mimeType || 'audio/webm'}), 'appel.webm');
        const r = await fetch(RELAIS + '/transcrire', {method: 'POST', body: f}); const d = await r.json();
        if (!r.ok || !d.texte) throw new Error(d.erreur || 'vide');
        tr.innerHTML = `<p><span class="ts">00:00</span><b>${esc(names[0])}</b><span>${esc(d.texte)}</span></p>`;
      } catch (e) { toast("La transcription n'a pas abouti. Écoutez l'appel de démonstration."); }
    }
    b.classList.toggle('rec', false); b.disabled = false; mT.textContent = 'Appel transcrit'; mS.textContent = 'Storyboard, budget et notes sont prêts.'; b.onclick = () => micLive();
    endCall();
  };
}

/* Plan du storyboard en grand : description modifiable, régénération */
let zIdx = 0;
function openShot(i) {
  zIdx = i; const s = SHOTS[i], sl = SHOTLIST[i + 1] || [];
  const day = PDT.flatMap(d => d.rows.map(r => [d.j, r])).find(x => Array.isArray(x[1][2]) && x[1][2].includes(i + 1));
  modal(`<div class="shotm"><div class="zimg" id="zimg"><div class="zi" style="background-image:url(${IMG(s[0])});${s[3] || ''}"></div><span class="pv">Prévisualisation IA</span></div>
    <div><div class="kick">Plan ${i + 1} sur 12</div><h3 class="serif">${s[1]}</h3><label class="sm mute">Description, modifiable</label><textarea id="sbt" rows="3" onchange="S.sbTxt[${i}]=this.value;log('Hugo Berthier','Description du plan ${i + 1} modifiée','Storyboard')">${esc(S.sbTxt[i] || s[2])}</textarea>
    <div class="row mt2"><button class="btn red" id="regen" onclick="regenZoom()">Régénérer ce plan</button>${i > 0 ? `<button class="btn ghost" onclick="openShot(${i - 1})">←</button>` : ''}${i < 11 ? `<button class="btn ghost" onclick="openShot(${i + 1})">→</button>` : ''}</div>
    ${sl.length ? `<div class="mt"><b class="sm">Au tournage, ce plan devient ${sl.length} plan${sl.length > 1 ? 's' : ''}</b>${sl.map(x => `<div class="slr"><b>${i + 1}${x[0]}</b><span>${x[1]}</span><span class="mute">${x[2]}</span></div>`).join('')}${day ? `<p class="sm mute mt2">${day[0]}, ${day[1][0]}, ${day[1][1].toLowerCase()}.</p>` : ''}</div>` : ''}</div></div>`, 'wide');
}
async function regenZoom() {
  const im = $('#zimg'), sh = SHOTS[zIdx], btn = $('#regen'); im.classList.add('gen'); btn.disabled = true; btn.textContent = 'Génération en cours';
  let ok = false;
  try {
    const r = await fetch(RELAIS + '/image', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({prompt: `Grey 3D clay render, smooth faceless mannequin figure, untextured matte grey materials, minimalist previz set, soft studio light. Storyboard shot ${zIdx + 1} of a commercial: ${sh[4] || $('#sbt').value}, ${PROMPT}`})});
    const d = await r.json(); if (r.ok && d.image) { await new Promise(res => { const p = new Image(); p.onload = res; p.onerror = res; p.src = d.image; }); const zi = im.querySelector('.zi'); zi.style.backgroundImage = `url(${d.image})`; zi.style.transform = 'none'; zi.style.backgroundSize = 'cover'; ok = true; }
  } catch (e) {}
  if (!ok) await sleep(1200);
  im.classList.remove('gen'); btn.disabled = false; btn.textContent = 'Régénérer ce plan';
  log('Encore', `Plan ${zIdx + 1} régénéré dans le même style`, ok ? 'FLUX' : 'Générateur d’images');
  toast(ok ? `Le plan ${zIdx + 1} vient d'être généré par l'IA. L'ancienne version reste dans l'historique.` : `Le générateur ne répond pas. Le plan ${zIdx + 1} garde sa version actuelle.`);
}

/* ---------- 2. Storyboard et budget ---------- */
let LIGHTS = [
  ['recap', 'Récap', null],
  ['scenario', 'Scénario', ['Le lieu de tournage n’a pas été évoqué pendant l’appel.', 'Encore propose un hôtel particulier à Paris, avec salon lambrissé et escalier au vitrail.', 'Valider la proposition']],
  ['story', 'Storyboard', null],
  ['budget', 'Budget', ['Le nombre de jours de tournage n’a pas été donné.', 'Encore a compté deux jours, d’après les 12 plans et les trois décors.', 'Valider deux jours']]
];
const lightOk = k => { const l = LIGHTS.find(x => x[0] === k); return !l[2] || S.fix[k]; };
SCENES.paquet = () => {
  if (!S.done.has('appel')) return lock("Le storyboard et le budget se construisent pendant l'appel avec la cliente.", 'appel');
  return `<p class="lede">Tout ce qui a été préparé pendant l'appel. Un voyant vert : c'est prêt. Orange : il manque une information de l'appel, Encore propose quelque chose et attend votre réponse.</p>
  <div class="lights">${LIGHTS.map(l => { const ok = lightOk(l[0]); return `<button class="light ${ok ? 'ok' : 'warn'}" onclick="openDoc('${l[0]}')"><i></i><b>${l[1]}</b><small>${ok ? (l[2] && S.fix[l[0]] ? 'Complété' : 'Prêt') : 'Action requise'}</small></button>`; }).join('')}</div>
  ${LIGHTS.filter(l => !lightOk(l[0])).map(l => `<div class="warnc"><i></i><div><b>${l[1]} : ${l[2][0]}</b><p class="sm">${l[2][1]}${/bud/i.test(l[0]) ? ` Budget actuel : <b>${eur(budTot())} HT</b>, marge incluse. <a href="javascript:void 0" onclick="document.querySelector('.pkb').scrollIntoView({behavior:'smooth',block:'center'})">Voir le détail ↓</a>` : ''}</p><div class="row mt2"><button class="btn dark sm" onclick="fixL('${l[0]}',1)">${l[2][2]}</button><button class="btn sm" onclick="fixL('${l[0]}',2)">Demander à Claire</button></div></div></div>`).join('')}
  <div class="pkg mt">  <div class="card pkb"><div class="row sp"><b>Budget</b><span class="sm mute">${BUD.reduce((a, c) => a + c.l.length, 0)} lignes, chaque ligne avec sa source. Cliquez un poste.</span></div>
  <table class="bt mt2">${BUD.map(c => `<tr onclick="budDetail('${c.id}')"><td>${c.n}<small>${c.l.length} lignes</small></td><td class="n">${eur(budAmt(c))}</td><td class="go">›</td></tr>`).join('')}
  <tr class="sub"><td>Sous-total</td><td class="n">${eur(budHT())}</td><td></td></tr><tr class="sub"><td>Marge de production</td><td class="n">${eur(MARGIN(budHT()))}</td><td></td></tr><tr class="tot"><td>Total HT</td><td class="n">${eur(budTot())}</td><td></td></tr></table>
  <p class="sm mute mt2">${BUDNOTE()}</p></div>  <div class="card pks"><div class="row sp"><b>Storyboard, 12 plans</b><span class="sm mute">Cliquez un plan pour le détail</span></div>
  <div class="sb mt2">${SHOTS.map((s, i) => `<button class="sbi" onclick="openShot(${i})"><span class="im" style="background-image:url(${IMG(s[0])});${s[3] || ''}"></span><span class="cap"><b>${i + 1}</b>${s[1]}</span></button>`).join('')}</div></div>
</div>`;
};
AFTER.paquet = () => { if (S.done.has('appel') && LIGHTS.every(l => lightOk(l[0]))) finishPaquet(); };
function finishPaquet() { if (S.done.has('paquet')) return; log('Encore', `Récap, scénario, storyboard de 12 plans et budget de ${eur(budTot())} HT prêts`, 'Prompts cachés'); finish('paquet'); say("Les quatre éléments sont prêts, mais rien n'est parti chez Claire : Hugo et Léa doivent d'abord donner leur accord.", ['Demander leur accord', "go(fp('accord'))"]); }
async function fixL(k, how) {
  if (how === 2) { toast('Question envoyée à Claire par mail.'); log('Encore', `Question envoyée à Claire : ${k === 'scenario' ? 'lieu de tournage' : 'jours de tournage'}`, 'Gmail'); await sleep(1600); toast('Claire a répondu : la proposition d’Encore lui convient.'); }
  else log('Léa Marchand', k === 'scenario' ? 'Lieux proposés par Encore validés' : 'Jours de tournage validés', 'Budget');
  S.fix[k] = 1; rerender(); AFTER.paquet();
}
function openDoc(k) {
  if (k === 'story') { openShot(0); return; }
  if (k === 'budget') { budDetail('equipe'); return; }
  const txt = k === 'recap' ? `<h3 class="serif">Récap de l'appel</h3><ul class="doc">${RECAP.map(x => `<li>${x}</li>`).join('')}</ul>`
    : `<h3 class="serif">Scénario</h3><p class="doc">${SCEN}</p>${S.fix.scenario ? '' : `<div class="warnc mt"><i></i><div><b>${LIGHTS[1][2][0]}</b><p class="sm">${LIGHTS[1][2][1]}</p></div></div>`}`;
  modal(txt);
}
function budDetail(id) {
  const i = BUD.findIndex(c => c.id === id), c = BUD[i];
  modal(`<div class="kick">Budget, poste ${i + 1} sur ${BUD.length}</div><h3 class="serif">${c.n}</h3><p class="sm mute">Source : ${c.src}</p>
  <table class="bt det mt2"><tr class="th"><td>Ligne</td><td class="n">Qté</td><td class="n">Prix</td><td class="n">Montant</td></tr>${c.l.map(l => `<tr><td>${l[0]}</td><td class="n">${num(l[1])}</td><td class="n">${l[2] < 1 ? l[2].toFixed(2).replace('.', ',') + ' €' : eur(l[2])}</td><td class="n">${eur(l[1] * l[2])}</td></tr>`).join('')}<tr class="tot"><td>Total du poste</td><td></td><td></td><td class="n">${eur(c.base)}</td></tr></table>
  ${S.bud[id] != null && S.bud[id] !== c.base ? `<p class="sm mt2">Montant ajusté à la main par l'équipe : <b>${eur(S.bud[id])}</b>.</p>` : ''}
  <div class="row sp mt">${i > 0 ? `<button class="btn ghost" onclick="budDetail('${BUD[i - 1].id}')">← ${BUD[i - 1].n}</button>` : '<span></span>'}${i < BUD.length - 1 ? `<button class="btn ghost" onclick="budDetail('${BUD[i + 1].id}')">${BUD[i + 1].n} →</button>` : ''}</div>`, 'wide');
}

/* ---------- 3. Accord de l'équipe ---------- */
const TODO = () => [
  [S.done.has('appel'), 'Appel transcrit et résumé', 'Encore'],
  [S.done.has('paquet'), 'Storyboard et budget prêts, voyants au vert', 'Encore'],
  [!!S.val.h, S.val.h ? `Accord de Hugo, à ${S.val.h}` : 'Accord de Hugo, réalisateur', 'Hugo'],
  [!!S.val.l, S.val.l ? `Accord de Léa, à ${S.val.l}` : 'Accord de Léa, productrice', 'Léa'],
  [!!S.sent, S.sent ? `Envoyé à Claire, à ${S.sent}` : 'Envoi à Claire', 'Léa'],
  [!!S.claire, S.sent ? 'Relance automatique si Claire ne répond pas sous 48 h' : 'Relance automatique sous 48 h', 'Encore']
];
SCENES.accord = () => {
  if (!S.done.has('paquet')) return lock("L'équipe valide une fois le storyboard et le budget au vert.", 'paquet');
  const both = S.val.h && S.val.l;
  const sig = (k, n, r) => `<div class="sig"><span class="av" style="background:${AV[n.split(' ')[0]][1]}">${AV[n.split(' ')[0]][0]}</span><div class="who"><b>${n}</b><small>${r}</small></div>${S.val[k] ? `<span class="chip ok">✓ Confirmé à ${S.val[k]}</span>` : `<button class="btn red" onclick="sign('${k}')">Confirmer</button>`}</div>`;
  return `<p class="lede">Rien ne part chez Claire sans l'accord du réalisateur et de la productrice, et chaque accord est horodaté dans l'historique du projet.</p>
  <div class="cols2"><div class="card"><b class="serif big2">Envoyer à Claire Dumont ?</b><p class="sm mute">Storyboard de 12 plans et budget de ${eur(budTot())} HT.</p><div class="mt2">${sig('h', 'Hugo Berthier', 'Réalisateur')}${sig('l', 'Léa Marchand', 'Productrice')}</div>
    ${S.sent ? `<div class="linkbox mt"><span class="sm mute">Lien de Claire, sans compte à créer</span><div class="row"><input readonly value="${clientLink()}"><button class="btn dark" onclick="copyLink()">Copier le lien</button></div></div>` : `<button class="btn red mt" onclick="send()" ${both ? '' : 'disabled'}>Envoyer à Claire</button>${both ? '' : '<p class="sm mute mt2">Le bouton s’active après les deux accords.</p>'}`}</div>
  <div class="card"><b>Historique et actions</b><ul class="todo mt2">${TODO().map(t => `<li class="${t[0] ? 'on' : ''}"><i>${t[0] ? '✓' : ''}</i><span>${t[1]}</span><small>${t[2]}</small></li>`).join('')}</ul></div></div>`;
};
const clientLink = () => location.href.split('#')[0] + '#/vue/' + S.film;
function copyLink() { const v = clientLink(); (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(() => toast('Lien copié. Vous pouvez le coller dans un mail ou un message.'), () => toast('Lien : ' + v)); }
function sign(k) { S.val[k] = now(); log(k === 'h' ? 'Hugo Berthier' : 'Léa Marchand', 'Accord donné sur le storyboard et le budget', 'Double accord'); rerender(); }
function send() { S.sent = now(); log('Léa Marchand', 'Storyboard et budget envoyés à Claire Dumont', 'Gmail'); finish('accord'); rerender(); toast('Envoyé à Claire Dumont.'); say("C'est parti chez Claire. Le lien de sa page est prêt à copier. À l'étape suivante, vous voyez exactement ce qu'elle reçoit.", ['Validation cliente', "go(fp('claire'))"]); }

/* ---------- 4. Validation cliente ---------- */
SCENES.claire = () => {
  if (!S.sent) return lock("Claire reçoit sa page après l'accord de l'équipe.", 'accord');
  return `<p class="lede">Claire a reçu un mail avec un lien vers sa page, et vous suivez sa réponse ici. Pour voir ce qu'elle voit, ouvrez la prévisualisation.</p>
  <div class="cols2"><div class="card"><div class="row sp"><b>Statut</b>${S.claire ? '<span class="chip ok">✓ Validé par Claire</span>' : '<span class="chip warn">En attente de Claire</span>'}</div>
    <ul class="todo mt2"><li class="on"><i>✓</i><span>Mail envoyé à ${S.sent}</span><small>Gmail</small></li><li class="on"><i>✓</i><span>Page ouverte par Claire</span><small>il y a 2 min</small></li><li class="${S.claire ? 'on' : ''}"><i>${S.claire ? '✓' : ''}</i><span>${S.claire ? 'Film validé' : 'Validation du film'}</span><small>Claire</small></li></ul>
    <div class="row mt"><button class="btn red" onclick="previewMail()">Ce que voit mon client</button><button class="btn" onclick="copyLink()">Copier son lien</button></div></div>
  <div class="card"><b>Les actions possibles pour Claire</b><ul class="doc sm mt2"><li><b>Valider</b> le film, ou plan par plan.</li><li><b>Poser une question</b> : elle arrive chez Léa, avec le plan concerné.</li><li><b>Parler à quelqu'un</b> : Léa est prévenue et la rappelle.</li></ul></div></div>`;
};
function previewMail() {
  modal(`<div class="prevbar">Prévisualisation : ce que voit Claire Dumont</div>
  <div class="mail"><div class="mh"><b>Le Miroir : votre storyboard et votre budget</b><small>De : Léa Marchand, via encore.ai. À : Claire Dumont</small></div><p>Bonjour Claire,</p><p>Comme promis, voici le storyboard en 12 plans et le budget détaillé du Miroir. Tout est sur votre page, sans compte à créer.</p><p><button class="btn dark" onclick="clientPreview()">Ouvrir ma page</button></p><p>Belle journée,<br>Léa</p></div>`, 'wide');
}
function clientPreview() {
  modal(`<div class="prevbar">Prévisualisation : la page de Claire. Les boutons ci-dessous sont ses actions à elle.</div>
  <div class="client"><div class="row sp sm mute"><span>Maison Valcourt</span><span>Page ouverte par lien</span></div><h3 class="serif">Le Miroir, ce que nous avons compris</h3>
  <ul class="doc sm"><li>Un film de 45 secondes, sortie le 4 mars</li><li>Un objet, le miroir, tourné en pellicule 16 mm</li></ul>
  <div class="strip6">${SHOTS.map(s => `<div style="background-image:url(${IMG(s[0])});${s[3] || ''}"></div>`).join('')}</div>
  <div class="row sp cbud"><span><span class="sm mute">Budget</span><br><b>${eur(budTot())} HT</b></span>${S.claire ? '<span class="chip ok">✓ Validé</span>' : '<button class="btn dark" onclick="claireOk()">Valider</button>'}</div>
  ${S.claire ? '' : `<div class="row mt"><button class="btn" onclick="toast('Action de Claire : sa question part chez Léa.')">Poser une question</button><button class="btn" onclick="toast('Action de Claire : Léa est prévenue et la rappelle.')">Parler à quelqu'un</button></div>`}</div>`, 'wide');
}
function claireOk() { S.claire = 1; log('Claire Dumont', 'Film validé', 'Page de Claire'); finish('claire'); closeModal(); confetti(); rerender(); say('Claire a validé. Je transforme la shot list en plan de travail pour Léa.', ['Voir le plan de travail', "go(fp('plan'))"]); }

/* ---------- 5. Plan de travail ---------- */
let pdtHi = 0;
const stripK = r => { const s = (r[1] + ' ' + (r[3] || '')).toLowerCase(), e = /cour|rue|ext|parc|jardin|street|outside|parking|toit/.test(s), n = /nuit|night|soir/.test(s); return (n ? 'n' : 'j') + (e ? 'e' : 'i'); };
SCENES.plan = () => {
  if (!S.claire) return lock('Le plan de travail se prépare une fois le film validé par Claire.', 'claire');
  return `<p class="lede">Chaque image du storyboard devient un ou plusieurs plans de tournage, avec leur valeur et leur axe. Encore les regroupe par décor et par heure, même quand ils ne se suivent pas dans le film, et tient compte de la lumière.</p>
  <div class="card pdth"><div class="props sm">${[['Production', 'Facteur Humain'], ['Réalisateur', 'Hugo Berthier'], ['Lieu', 'Hôtel particulier, Paris 7e'], ['Lever du soleil', '8 h 41'], ['Coucher', '17 h 28'], ['Plans', `${Object.values(SHOTLIST).flat().length} plans, ${PDT.length} jours`]].map(p => `<div><span>${p[0]}</span><b>${p[1]}</b></div>`).join('')}</div></div>
  <div class="sbpick"><span class="sm mute">Storyboard : cliquez une image pour voir ses plans</span><div>${SHOTS.map((s, i) => `<button class="${pdtHi === i + 1 ? 'on' : ''}" onclick="pdtHi=pdtHi===${i + 1}?0:${i + 1};rerender();const r=document.querySelector('.pdt tr.hi');r&&r.scrollIntoView({block:'center',behavior:'smooth'})" ><span class="im" style="background-image:url(${IMG(s[0])});${s[3] || ''}"></span><b>${i + 1}</b></button>`).join('')}</div></div>
  <div class="strl sm"><span class="st-ji">Jour, intérieur</span><span class="st-je">Jour, extérieur</span><span class="st-ni">Nuit, intérieur</span><span class="st-ne">Nuit, extérieur</span></div>
  ${PDT.map(d => `<div class="dayh">${d.j}</div><div class="dbw"><table class="db pdt"><thead><tr><th>Heure</th><th>Décor</th><th>Plan</th><th>Valeur</th><th>Axe et optique</th><th>Action</th><th>Story</th></tr></thead><tbody>${d.rows.map(r => Array.isArray(r[2]) ? r[2].flatMap(n => (SHOTLIST[n] || []).map((x, j) => `<tr class="${pdtHi === n ? 'hi' : ''} st-${stripK(r)}"><td>${j === 0 && n === r[2][0] ? `<b>${r[0]}</b>` : ''}</td><td>${j === 0 && n === r[2][0] ? `${r[1]}<small>${r[3] || ''}</small>` : ''}</td><td><b>${n}${x[0]}</b></td><td>${x[1]}</td><td class="mute">${x[2]}</td><td>${x[3]}</td><td><button class="sbt" onclick="openShot(${n - 1})" style="background-image:url(${IMG(SHOTS[n - 1][0])});${SHOTS[n - 1][3] || ''}" aria-label="Plan ${n}"></button></td></tr>`)).join('') : `<tr class="brk"><td><b>${r[0]}</b></td><td colspan="6">${r[1]}</td></tr>`).join('')}</tbody></table></div>`).join('')}
  <div class="row mt"><button class="btn red" onclick="planOk()" ${S.plan ? 'disabled' : ''}>${S.plan ? "✓ Envoyé à toute l'équipe" : "Envoyer le plan de travail à l'équipe"}</button><button class="btn" onclick="toast('Export PDF du plan de travail prêt.')">Exporter en PDF</button></div>`;
};
function planOk() { S.plan = 1; log('Léa Marchand', "Plan de travail des deux jours envoyé à l'équipe", 'Gmail'); finish('plan'); rerender(); toast("Le plan de travail est parti chez toute l'équipe."); }

/* ---------- 6. Besoins des équipes ---------- */
let CREW = [
  ['ines', 'Inès Kader', 'Cheffe opératrice', '#4f78c4', [['8 h 30', 'Salon', 'Caméra 16 mm, optiques 32, 50 et 85 mm'], ['13 h 30', 'Galerie', 'Dolly, 32 mm, moniteur client'], ['16 h 30', 'Escalier', 'Optique 100 mm macro, filtres ND']], 1],
  ['tom', 'Tom Leroy', 'Chef machiniste', '#4f9a72', [['7 h 30', 'Salon', 'Pose des cubes et du pied haut'], ['12 h 30', 'Galerie', 'Pose de 12 m de rails pendant le déjeuner'], ['16 h 30', 'Escalier', 'Steadicam, gilet et bras']], 0],
  ['sami', 'Sami Chérif', 'Chef électricien', '#d06a3c', [['7 h 30', 'Salon', '2 HMI 4K derrière les fenêtres est'], ['15 h 45', 'Cour', 'Réflecteurs, pas de projecteur'], ['16 h 30', 'Escalier', '4 panneaux LED, gélatines chaudes']], 0],
  ['marion', 'Marion Petit', 'Cheffe décoratrice', '#c99a4b', [['7 h 00', 'Salon', 'Miroir ancien en place, mobilier déplacé'], ['13 h 00', 'Galerie', 'Sol protégé sous les rails']], 0],
  ['julie', 'Julie Morel', 'Costumière', '#8a63c9', [['7 h 30', 'Loges', 'Tenue 1, robe claire, deux exemplaires']], 0],
  ['nadia', 'Nadia Benali', 'Coiffure et maquillage', '#b04a7a', [['7 h 30', 'Loges', 'Maquillage naturel, retouches avant la cour']], 0]
];
let crewSel = 'ines';
SCENES.chefs = () => {
  if (!S.plan) return lock("Chaque chef de poste reçoit sa partie une fois le plan de travail envoyé.", 'plan');
  const c = CREW.find(x => x[0] === crewSel), ok = S.crewOk[c[0]], sent = S.crewSent[c[0]];
  return `<p class="lede">Chaque chef de poste reçoit le plan de travail, filtré pour lui : ce dont il a besoin et à quelle heure. Encore pré-remplit des suggestions d'après le storyboard, que chacun confirme ou corrige.</p>
  <div class="crewg"><div class="crewl">${CREW.map(x => { const o = S.crewOk[x[0]]; return `<button class="${crewSel === x[0] ? 'on' : ''}" onclick="crewSel='${x[0]}';rerender()"><span class="av" style="background:${x[3]}">${x[1].split(' ').map(w => w[0]).join('')}</span><span><b>${x[1]}</b><small>${x[2]}</small></span><span class="pill ${o ? 'done' : S.crewSent[x[0]] ? 'run' : 'todo'}">${o ? 'Confirmé' : S.crewSent[x[0]] ? 'Envoyé' : 'À envoyer'}</span></button>`; }).join('')}</div>
  <div class="card crewd"><div class="row sp"><span><b>${c[1]}</b><br><span class="sm mute">${c[2]}</span></span>${ok ? '<span class="chip ok">✓ Confirmé par ' + c[1].split(' ')[0] + '</span>' : '<span class="chip ia">Suggestions d’Encore, d’après le storyboard</span>'}</div>
    <table class="db mt2"><thead><tr><th>Heure</th><th>Décor</th><th>Besoin</th></tr></thead><tbody>${c[4].map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}${ok ? '' : ' <span class="ia-t">IA</span>'}</td></tr>`).join('')}</tbody></table>
    <div class="row mt">${ok ? '' : sent ? `<span class="sm mute">Envoyé à ${c[1].split(' ')[0]}, en attente de sa réponse.</span><button class="btn sm" onclick="crewAns('${c[0]}')">Simuler sa réponse</button>` : `<button class="btn red" onclick="crewSend('${c[0]}')">Envoyer à ${c[1].split(' ')[0]} pour confirmation</button>`}</div></div></div>
  ${CREW.every(x => S.crewOk[x[0]] || S.crewSent[x[0]]) ? '' : '<button class="btn mt" onclick="crewAll()">Envoyer à tous les chefs de poste</button>'}`;
};
function crewSend(k) { S.crewSent[k] = 1; log('Encore', `Besoins envoyés à ${CREW.find(x => x[0] === k)[1]} pour confirmation`, 'WhatsApp'); rerender(); }
async function crewAll() { CREW.forEach(x => { if (!S.crewOk[x[0]]) S.crewSent[x[0]] = 1; }); log('Encore', 'Besoins envoyés à tous les chefs de poste', 'WhatsApp'); rerender(); for (const x of CREW) { if (S.crewOk[x[0]]) continue; await sleep(800); S.crewOk[x[0]] = 1; if (open === 'chefs') rerender(); } crewCheck(); }
function crewAns(k) { S.crewOk[k] = 1; log(CREW.find(x => x[0] === k)[1], 'Besoins confirmés', 'WhatsApp'); rerender(); crewCheck(); }
function crewCheck() { if (CREW.every(x => S.crewOk[x[0]]) && !S.done.has('chefs')) { log('Encore', 'Les six chefs de poste ont confirmé, liste technique prête', 'WhatsApp'); finish('chefs'); say('Toutes les équipes ont confirmé. La liste technique est prête pour les loueurs.', ['Voir les loueurs', "go(fp('loueurs'))"]); } }

/* ---------- 7. Devis des loueurs ---------- */
let LOUEURS = [['A', 'Khaled', 'Paris 18e', 4600, 'Essais caméra sur place'], ['B', 'Sophie', 'Saint-Denis', 3100, 'Livraison incluse'], ['C', 'Marc', 'Lyon', 3700, 'Transport en plus']];
let MAT = BUD.find(c => c.id === 'materiel');
let mailTxt = l => `Bonjour ${l[1]},\n\nFacteur Humain prépare « Le Miroir », un film publicitaire de 45 secondes pour Maison Valcourt, réalisé par Hugo Berthier.\nTournage les jeudi 21 et vendredi 22 janvier à Paris 7e. Enlèvement le 20 janvier au soir, retour le 23 janvier au matin.\n\nVous trouverez la liste technique ci-dessous. Pourriez-vous nous envoyer votre meilleur devis d'ici vendredi ?\n\n${MAT.l.map(x => `- ${x[0]}, ${x[1]} jour${x[1] > 1 ? 's' : ''}`).join('\n')}\n\nMerci beaucoup,\nLéa Marchand, productrice`;
SCENES.loueurs = () => {
  if (!S.done.has('chefs')) return lock('La liste technique part chez les loueurs une fois les besoins confirmés.', 'chefs');
  return `<p class="lede">Encore prépare un mail personnalisé pour chaque loueur, avec le projet, le réalisateur, les dates de tournage et de retour. Les devis reçus se comparent ligne par ligne.</p>
  <details class="card"><summary><b>Liste technique</b><span class="sm mute">${MAT.l.length} lignes, d'après les chefs de poste</span></summary><table class="bt mt2">${MAT.l.map(x => `<tr><td>${x[0]}</td><td class="n">${x[1]} j</td></tr>`).join('')}</table></details>
  <div class="dbw"><table class="db"><thead><tr><th>Loueur</th><th>Contact</th><th>Mail</th><th>Devis</th><th class="n">Prix public</th><th class="n">Après négociation</th><th></th></tr></thead><tbody>${LOUEURS.map(l => `<tr class="${S.loueur === l[0] ? 'win' : ''}"><td><b>Loueur ${l[0]}</b><small>${l[2]}</small></td><td>${l[1]}</td><td>${S.mails ? '<span class="pill done">Envoyé</span>' : `<button class="btn sm" onclick="mailDraft('${l[0]}')">Voir le brouillon</button>`}</td><td>${S.mails ? `<button class="btn sm" onclick="devis('${l[0]}')">Voir le devis</button>` : '<span class="mute sm">en attente</span>'}</td><td class="n mute">${S.mails ? eur(MAT.base) : ''}</td><td class="n"><b>${S.mails ? eur(MAT.base - l[3]) : ''}</b></td><td>${S.loueur === l[0] ? '<span class="chip ok">✓ Retenu</span>' : ''}</td></tr>`).join('')}</tbody></table></div>
  ${S.mails ? (S.loueur ? `<p class="mt sm">Loueur ${S.loueur} confirmé par Léa. ${eur(LOUEURS.find(x => x[0] === S.loueur)[3])} économisés sur le prix public.</p>` : '<div class="lock mt">Rien ne part sans votre accord. Ouvrez un devis pour le comparer et le confirmer.</div>') : '<button class="btn red mt" onclick="sendMails()">Envoyer les trois mails</button><p class="sm mute mt2">Ou ouvrez un brouillon pour le relire dans Gmail avant l’envoi.</p>'}`;
};
function mailDraft(k) {
  const l = LOUEURS.find(x => x[0] === k), t = mailTxt(l);
  modal(`<div class="mail"><div class="mh"><b>${MAILSUBJ}</b><small>De : Léa Marchand. À : ${l[1]}, Loueur ${l[0]}</small></div><pre>${esc(t)}</pre></div>
  <div class="row mt"><a class="btn dark" href="mailto:?subject=${encodeURIComponent(MAILSUBJ)}&body=${encodeURIComponent(t)}">Ouvrir comme brouillon dans ma messagerie</a><button class="btn" onclick="closeModal()">Fermer</button></div>`, 'wide');
}
async function sendMails() { S.mails = 1; log('Encore', 'Mails personnalisés envoyés à Khaled, Sophie et Marc', 'Gmail'); rerender(); toast('Les trois mails sont partis, les devis arriveront ici.'); }
function devis(k) {
  const l = LOUEURS.find(x => x[0] === k), r = 1 - l[3] / MAT.base;
  modal(`<div class="kick">Devis reçu</div><h3 class="serif">Loueur ${l[0]}, ${l[2]}</h3><p class="sm mute">${l[1]}. ${l[4]}.</p>
  <table class="bt det mt2"><tr class="th"><td>Article</td><td class="n">Jours</td><td class="n">Prix public</td><td class="n">Négocié</td></tr>${MAT.l.map(x => `<tr><td>${x[0]}</td><td class="n">${x[1]}</td><td class="n mute">${eur(x[1] * x[2])}</td><td class="n">${eur(x[1] * x[2] * r)}</td></tr>`).join('')}<tr class="tot"><td>Total HT</td><td></td><td class="n mute"><s>${eur(MAT.base)}</s></td><td class="n">${eur(MAT.base - l[3])}</td></tr></table>
  <p class="sm mt2">Encore a demandé un geste dans la limite de 15 % fixée par Léa : ${eur(l[3])} de remise.</p>
  <div class="row mt">${S.loueur === k ? '<span class="chip ok">✓ Retenu</span>' : `<button class="btn red" onclick="loueurOk('${k}')">Retenir le loueur ${k}</button>`}<button class="btn" onclick="toast('Contre-proposition envoyée à ${l[1]}.')">Négocier encore</button></div>`, 'wide');
}
function loueurOk(k) { S.loueur = k; const l = LOUEURS.find(x => x[0] === k); log('Léa Marchand', `Loueur ${k} confirmé à ${eur(MAT.base - l[3])}`, 'Devis loueur'); finish('loueurs'); closeModal(); rerender(); toast(`Loueur ${k} retenu. ${eur(l[3])} économisés.`); say('Tout est prêt pour le tournage. La scripte remplit le tableau de suivi depuis le plateau.', ['Suivi du tournage', "go(fp('plateau'))"]); }

/* ---------- 8. Suivi du tournage ---------- */
let DAY1 = PDT[0].rows.filter(r => Array.isArray(r[2])).flatMap(r => r[2].flatMap(n => (SHOTLIST[n] || []).map(x => ({id: n + x[0], n, dec: r[1], h: r[0], v: x[1]}))));
const takes = id => TAKES[id] || 3 + (id.charCodeAt(0) * 7 + id.length * 3) % 9;
let TAKES = {'1A': 6, '1B': 9, '1C': 4, '2A': 5, '2B': 7, '6A': 8, '6B': 5, '9A': 12, '9B': 4, '12A': 3, '12B': 6, '3A': 4, '3B': 10, '10A': 5, '10B': 7, '10C': 3};
SCENES.plateau = () => {
  const done = DAY1.filter(s => S.shot[s.id]).length;
  return `<p class="lede">La scripte remplit le tableau depuis son téléphone. Tout le monde voit où en est la journée, plan par plan.</p>
  <div class="row sp"><b>${PDT[0].j}</b><span class="sm"><span class="bar"><i style="width:${done / DAY1.length * 100}%"></i></span> ${done} plans tournés sur ${DAY1.length}</span></div>
  <div class="dbw mt2"><table class="sheet"><thead><tr><th></th><th>Plan</th><th>Décor</th><th>Prévu</th><th>Valeur</th><th>Tourné à</th><th class="n">Prises</th><th>Bonne</th><th>Statut</th></tr></thead><tbody>${DAY1.map((s, i) => { const d = S.shot[s.id]; return `<tr class="${d ? 'ok' : ''}"><td class="rn">${i + 1}</td><td><b>${s.id}</b></td><td>${s.dec}</td><td>${s.h}</td><td>${s.v}</td><td>${d || ''}</td><td class="n">${d ? takes(s.id) : ''}</td><td>${d ? 'P' + Math.max(1, takes(s.id) - 1) : ''}</td><td>${d ? '<span class="pill done">Tourné</span>' : `<button class="btn sm" onclick="shotOk('${s.id}')">Cocher</button>`}</td></tr>`; }).join('')}</tbody></table></div>
  ${done < DAY1.length ? '<button class="btn mt" onclick="shotAll()">Remplir la journée</button>' : ''}`;
};
let shotClock = 8 * 60 + 40;
function shotOk(id) { shotClock += 22; S.shot[id] = `${Math.floor(shotClock / 60)} h ${String(shotClock % 60).padStart(2, '0')}`; log('Scripte', `Plan ${id} tourné, ${takes(id)} prises`, 'Tableau de suivi'); rerender(); if (DAY1.every(s => S.shot[s.id]) && !S.done.has('plateau')) { finish('plateau'); toast('La journée 1 est dans la boîte.'); } }
async function shotAll() { for (const s of DAY1) { if (S.shot[s.id]) continue; shotOk(s.id); await sleep(120); if (open !== 'plateau') return; } }

/* ---------- 9. Notes de frais ---------- */
SCENES.tickets = () => {
  const regie = BUD.find(c => c.id === 'regie'), spentR = 3412 + S.tickets.reduce((a, t) => a + t.m, 0);
  return `<p class="lede">Chaque personne qui paie avec la carte de la production reçoit un lien de dépôt. Elle y glisse la photo de son ticket, Encore le lit et le range dans la bonne ligne du budget.</p>
  <div class="cols2"><div><div class="drop" id="drop" onclick="document.getElementById('tf').click()"><input type="file" id="tf" accept="image/*,application/pdf" hidden onchange="ticketFile(this.files[0])"><b>Déposez votre note de frais ici</b><span class="sm mute">Glissez une photo ou un PDF, Encore lit le montant, la date et le type de dépense.</span><span class="drow"><button class="btn sm dark" onclick="event.stopPropagation();document.getElementById('tf').click()">Choisir un fichier</button><button class="btn sm" onclick="event.stopPropagation();ticketDemo()">Essayer avec un ticket d'exemple</button></span></div>
    <div class="card mt" id="tkl"><b>Tickets reçus</b><table class="bt mt2 tkt">${S.tickets.length ? S.tickets.map((t, i) => `<tr class="${i === S.tickets.length - 1 && window.tkNew ? 'new' : ''}"><td>${t.n}<small>${t.who}, ${t.d}</small></td><td>${t.cat}</td><td class="n">${(t.m * (CUR === '$' ? FX : 1)).toFixed(2).replace('.', ',')} €</td></tr>`).join('') : '<tr><td class="mute">Aucun ticket pour l’instant.</td></tr>'}</table></div></div>
  <div class="tkr"><div class="card"><b>Lien de dépôt</b><p class="sm mute">Envoyé aux porteurs de la carte de la production.</p><ul class="todo mt2">${['Léa Marchand', 'Karim, régisseur', 'Inès Kader'].map(n => `<li class="on"><i>✓</i><span>${n}</span><small>lien envoyé</small></li>`).join('')}</ul><button class="btn sm mt2" onclick="copyLink()">Copier le lien de dépôt</button></div>
    <div class="card"><b>Suivi du budget, régie</b><div class="row sp mt2 sm"><span>Prévu</span><b>${eur(regie.base)}</b></div><div class="row sp sm"><span>Dépensé</span><b>${eur(spentR)}</b></div><span class="bar wide"><i style="width:${spentR / regie.base * 100}%"></i></span><div class="row sp sm"><span>Restant</span><b>${eur(regie.base - spentR)}</b></div></div></div></div>`;
};
document.addEventListener('dragover', e => { const d = e.target.closest && e.target.closest('#drop'); if (d) { e.preventDefault(); d.classList.add('over'); } });
document.addEventListener('dragleave', e => { const d = e.target.closest && e.target.closest('#drop'); if (d) d.classList.remove('over'); });
document.addEventListener('drop', e => { const d = e.target.closest && e.target.closest('#drop'); if (d) { e.preventDefault(); d.classList.remove('over'); ticketFile(e.dataTransfer.files[0]); } });
async function ticketFile(f) {
  if (!f) return; const d = $('#drop'); d.classList.add('scan'); d.querySelector('b').textContent = 'Encore lit le ticket';
  await sleep(1800); addTicket({n: f.name.replace(/\.[^.]+$/, '').slice(0, 28) || 'Ticket', who: 'Vous', d: 'aujourd’hui', cat: 'Régie', m: 24.5});
}
async function ticketDemo() { const d = $('#drop'); d.classList.add('scan'); d.querySelector('b').textContent = 'Encore lit le ticket'; await sleep(1600); addTicket({...TICKET}); }
function addTicket(t) { S.tickets.push(t); log('Encore', `Ticket « ${t.n} » de ${(t.m * (CUR === '$' ? FX : 1)).toFixed(2).replace('.', ',')} € rattaché à la ligne Régie`, 'Pièce jointe'); finish('tickets'); window.tkNew = 1; rerender(); setTimeout(() => { const r = document.querySelector('#tkl tr.new'); if (r) r.scrollIntoView({behavior: 'smooth', block: 'center'}); window.tkNew = 0; }, 80); toast('Ticket lu et rangé dans la ligne Régie, il apparaît dans les tickets reçus.'); }

/* ---------- 10. Tri des rushes ---------- */
let RUSH = [[1, 'Le miroir', 'rush-miroir', 15, 11], [3, "L'escalier", 'rush-escalier', 10, 7], [4, 'Le sac', 'rush-sac', 8, 6]];
const NOTE = (k, n) => k === n ? 'Bonne, choisie' : k % 4 === 0 ? 'Flou de point' : k % 3 === 0 ? 'Regard caméra' : k % 5 === 0 ? 'Reflet de l’équipe' : 'Correcte';
SCENES.rushes = () => `<p class="lede">Le dérush, c'est trier les prises. Chaque plan a été tourné plusieurs fois. Encore range chaque prise sous son plan avec les notes de la scripte, propose la meilleure, puis le monteur assemble les bonnes prises dans l'ordre du storyboard.</p>
  ${RUSH.map(r => { const best = S.take[r[0]] || r[4]; return `<div class="card"><div class="row sp"><span><b>Plan ${r[0]}, ${r[1]}</b><span class="sm mute"> : ${r[3]} prises</span></span><span class="sm">Prise retenue : <b>P${best}</b></span></div><div class="takes mt2">${Array.from({length: r[3]}, (_, k) => k + 1).map(k => `<button class="tk ${k === best ? 'best' : ''} ${NOTE(k, r[4]) !== 'Correcte' && k !== best ? 'ng' : ''}" onclick="S.take[${r[0]}]=${k};rerender()" title="Prise ${k}"><span class="im" style="background-image:url(${IMG(r[2])});background-position:${(k * 37) % 100}% ${(k * 23) % 100}%"></span><b>P${k}</b><small>${k === best ? 'Retenue' : NOTE(k, r[4])}</small></button>`).join('')}</div></div>`; }).join('')}
  <div class="card"><b>Assemblage pour le monteur, dans l'ordre du storyboard</b><div class="asm mt2">${RUSH.map(r => `<div><span style="background-image:url(${IMG(SHOTS[r[0] - 1][0])})"></span><span style="background-image:url(${IMG(r[2])})"></span><small>Plan ${r[0]}, P${S.take[r[0]] || r[4]}</small></div>`).join('')}</div>
  ${S.monteur ? '<span class="chip ok mt">✓ Envoyé au monteur</span>' : '<button class="btn red mt" onclick="monteur()">Envoyer la sélection au monteur</button>'}</div>`;
function monteur() { S.monteur = 1; log('Encore', 'Sélection des prises envoyée au monteur', 'Premiere Pro'); finish('rushes'); rerender(); toast('La sélection est dans le projet de montage.'); }

/* ---------- 11. Retours de la cliente, façon Frame.io ---------- */
let V1DUR = 45;
let DEMO_CM = [{t: 2, txt: 'Raccourcis le début.', z: null}, {t: 31, txt: 'Calme le vitrail.', z: {x: 2, y: 20, w: 22, h: 76}}];
function review(ctx) {
  const t = S.vt || 0;
  return `<div class="rv"><div class="rvp" id="rvp-${ctx}" onpointerdown="zoneStart(event,'${ctx}')"><img src="${IMG(V1IMG)}" alt="" draggable="false">${S.cm.filter(c => c.z).map(c => `<span class="zone ${c.prev ? 'calm' : ''}" style="left:${c.z.x}%;top:${c.z.y}%;width:${c.z.w}%;height:${c.z.h}%">${c.prev ? '<em>Prévisualisation IA</em>' : ''}</span>`).join('')}<span class="zone draw" id="zd-${ctx}" hidden></span>${S.cm.some(c => c.short) ? '<span class="pv">Début raccourci : 9 s ramenées à 5 s</span>' : ''}</div>
    <div class="rvtl" onclick="vSeek(event,'${ctx}')"><span class="fill" style="width:${t / V1DUR * 100}%"></span>${S.cm.map((c, i) => `<span class="mk" style="left:${c.t / V1DUR * 100}%" title="${tc(c.t)}">${i + 1}</span>`).join('')}</div>
    <div class="row sp sm"><span>${tc(t)} / ${tc(V1DUR)}</span><span class="mute">Glissez sur l'image pour entourer une zone</span></div>
    <div class="rvin"><span class="ts">${tc(t)}</span><input id="cin-${ctx}" placeholder="Votre commentaire à ${tc(t)}" onkeydown="if(event.key==='Enter')addCm('${ctx}')"><button class="btn dark sm" onclick="addCm('${ctx}')">Commenter</button></div>
    <div class="cms">${S.cm.map((c, i) => `<div class="cm"><span class="mk2">${i + 1}</span><span class="ts">${tc(c.t)}</span><span><b>${c.who || 'Claire'}</b> ${esc(c.txt)}${c.z ? ' <span class="sm mute">(zone entourée)</span>' : ''}${c.prev ? '<br><span class="sm ok-t">Encore : prévisualisation prête, transmise au monteur.</span>' : '<br><span class="sm mute">Encore prépare une prévisualisation…</span>'}</span></div>`).join('')}</div></div>`;
}
let zD = null, pendingZ = null;
function zoneStart(e, ctx) {
  const box = $('#rvp-' + ctx), r = box.getBoundingClientRect(), d = $('#zd-' + ctx);
  const p = ev => ({x: (ev.clientX - r.left) / r.width * 100, y: (ev.clientY - r.top) / r.height * 100});
  zD = p(e); d.hidden = false; box.setPointerCapture(e.pointerId);
  const mv = ev => { const q = p(ev); Object.assign(d.style, {left: Math.min(zD.x, q.x) + '%', top: Math.min(zD.y, q.y) + '%', width: Math.abs(q.x - zD.x) + '%', height: Math.abs(q.y - zD.y) + '%'}); pendingZ = {x: Math.min(zD.x, q.x), y: Math.min(zD.y, q.y), w: Math.abs(q.x - zD.x), h: Math.abs(q.y - zD.y)}; };
  const up = () => { box.removeEventListener('pointermove', mv); box.removeEventListener('pointerup', up); if (!pendingZ || pendingZ.w < 3) { d.hidden = true; pendingZ = null; } else { const i = $('#cin-' + ctx); i.placeholder = 'Que voulez-vous changer dans cette zone ?'; i.focus(); } };
  box.addEventListener('pointermove', mv); box.addEventListener('pointerup', up);
}
function vSeek(e, ctx) { const r = e.currentTarget.getBoundingClientRect(); S.vt = Math.round((e.clientX - r.left) / r.width * V1DUR); reRev(ctx); }
async function addCm(ctx, preset) {
  const inp = $('#cin-' + ctx); const txt = preset ? preset.txt : inp.value.trim(); if (!txt) { toast('Écrivez votre commentaire, ou entourez une zone puis écrivez.'); return; }
  const c = preset ? {...preset} : {t: S.vt || 0, txt, z: pendingZ};
  c.short = /raccourc|shorten/i.test(c.txt); pendingZ = null; S.cm.push(c); log('Claire Dumont', `Commentaire à ${tc(c.t)} : ${c.txt}`, 'Revue vidéo'); reRev(ctx);
  await sleep(1400); c.prev = 1; log('Encore', `Prévisualisation du retour à ${tc(c.t)} transmise au monteur`, 'Premiere Pro'); reRev(ctx);
  if (S.cm.length >= 2 && !S.done.has('retours')) { finish('retours'); say('Les retours de Claire sont prévisualisés et transmis au monteur avec leur timecode.', ['Livraison', "go(fp('livraison'))"]); }
}
function reRev(ctx) { if (ctx === 'team') rerender(); else buildClient(); }
async function demoCm(ctx) { for (const c of DEMO_CM) { S.vt = c.t; await addCm(ctx, c); } }
SCENES.retours = () => {
  if (!S.monteur) return lock('La première version part chez Claire une fois les prises montées.', 'rushes');
  if (!S.v1) return `<p class="lede">Le monteur a terminé une première version. Envoyez-la à Claire : elle la regarde sur sa page et commente directement sur l'image, à la seconde près.</p>
    <div class="card v1"><div class="v1i" style="background-image:url(${IMG(V1IMG)})"></div><div><b>Montage V1, ${tc(V1DUR)}</b><p class="sm mute">Monté à partir des prises retenues.</p><button class="btn red mt" onclick="S.v1=now();log('Léa Marchand','Première version envoyée à Claire','Gmail');rerender()">Envoyer à la cliente une première version</button></div></div>`;
  return `<p class="lede">Ci-dessous, la page de revue telle que Claire la voit. Elle commente à un moment précis ou entoure une zone de l'image. Encore en fait aussitôt une prévisualisation, puis la transmet au monteur.</p>
  <div class="row"><span class="chip ok">V1 envoyée à ${S.v1}</span><button class="btn sm" onclick="copyLink()">Copier le lien de Claire</button>${S.cm.length ? '' : '<button class="btn sm dark" onclick="demoCm(\'team\')">Voir les retours de Claire</button>'}</div>
  <div class="prevbar mt">Vue de Claire</div>${review('team')}`;
};

/* ---------- 12. Livraison ---------- */
let FMTS = [['16:9', 'Film principal', 'video-v1'], ['9:16', 'Stories et Reels', 'rush-escalier'], ['1:1', 'Fil Instagram', 'rush-sac'], ['4:5', 'Publicité réseaux', 'rush-miroir']];
SCENES.livraison = () => `<p class="lede">Le film validé part chez Claire dans tous les formats demandés. Encore recadre chaque déclinaison à partir du montage final.</p>
  <div class="fmts mt">${FMTS.map(f => { const [w, h] = f[0].split(':'); return `<label class="fmt ${S.fmt[f[0]] ? 'on' : ''}"><input type="checkbox" ${S.fmt[f[0]] ? 'checked' : ''} ${S.liv ? 'disabled' : ''} onchange="S.fmt['${f[0]}']=this.checked;rerender()"><span class="fi" style="aspect-ratio:${w}/${h};background-image:url(${IMG(f[2])})"></span><b>${f[0]}</b><small>${f[1]}</small></label>`; }).join('')}</div>
  <div class="mt">${S.liv ? `<span class="chip ok">✓ Livré à Claire Dumont, ${Object.values(S.fmt).filter(Boolean).length} formats</span>` : '<button class="btn red" onclick="livrer()">Livrer à Claire</button>'}</div>`;
function livrer() { S.liv = 1; log('Léa Marchand', `Film livré à Claire Dumont en ${Object.keys(S.fmt).filter(k => S.fmt[k]).join(', ')}`, 'Frame.io'); finish('livraison'); confetti(); rerender(); }

/* ---------- 13. Clôture comptable ---------- */
let SPENT = {materiel: -4600, decors: -250, regie: -1390};
const STEPS = [['Justificatifs', '118 pièces rattachées au budget'], ['Banque', 'Qonto rapproché, ligne par ligne'], ['Virements', '42 virements préparés, signés par Léa'], ['Dossier comptable', "Envoyé à l'expert-comptable"], ['Marge réelle', 'Calculée et validée']];
SCENES.compta = () => {
  const rows = BUD.map(c => [c.n, budAmt(c), budAmt(c) + (SPENT[c.id] || 0)]), b = rows.reduce((a, r) => a + r[1], 0), s = rows.reduce((a, r) => a + r[2], 0), tot = budTot();
  return `<p class="lede">Poste par poste : ce qui était prévu, ce qui a été dépensé, ce qui reste. Puis Encore boucle la comptabilité. Les virements attendent la signature de Léa.</p>
  <div class="dbw"><table class="db"><thead><tr><th>Poste</th><th class="n">Prévu</th><th class="n">Dépensé</th><th class="n">Restant</th><th></th></tr></thead><tbody>${rows.map(r => `<tr><td>${r[0]}</td><td class="n">${eur(r[1])}</td><td class="n">${eur(r[2])}</td><td class="n ${r[1] - r[2] > 0 ? 'ok-t' : 'mute'}">${eur(r[1] - r[2])}</td><td><span class="bar"><i style="width:${r[2] / r[1] * 100}%"></i></span></td></tr>`).join('')}<tr class="tot"><td>Total</td><td class="n">${eur(b)}</td><td class="n">${eur(s)}</td><td class="n ok-t">${eur(b - s)}</td><td></td></tr></tbody></table></div>
  <div class="cols2 mt"><div class="card"><ul class="steps">${STEPS.map((x, i) => `<li class="${i < S.compta ? 'on' : ''}"><i>✓</i><b>${x[0]}</b><span class="mute">${x[1]}</span></li>`).join('')}</ul>${S.compta >= 5 ? '' : '<button class="btn red mt" onclick="compta()">Clôturer le film</button>'}</div>
  <div class="card kpi"><div class="kick">Marge</div><div class="row sp mt2"><span>Prévue</span><b>${eur(tot - b)}</b></div><div class="row sp"><span>Réelle</span><b class="big3">${eur(tot - s)}</b></div><p class="sm mute">${eur(b - s)} de plus que prévu, surtout grâce au loueur.</p></div></div>`;
};
async function compta() { for (let i = 1; i <= 5; i++) { await sleep(500); S.compta = i; const li = $$('.steps li')[i - 1]; if (li) li.classList.add('on'); } log('Léa Marchand', 'Film clôturé, marge réelle validée', 'Qonto'); finish('compta'); confetti(); if (open === 'compta') rerender(); say('Le film est clôturé et les treize étapes sont faites.'); }

/* ================= Outils connectés ================= */
const TOOLS = [
  ['Appels', 'Encore écoute vos appels et en tire le récap.', [['Zoom', 1], ['Google Meet', 1], ['Microsoft Teams', 0]]],
  ['Messages', 'Encore écrit à vos équipes là où elles sont déjà.', [['Slack', 1], ['WhatsApp', 1], ['Gmail', 1]]],
  ['Fichiers et revue', 'Les rushes, les montages et les retours au même endroit.', [['Google Drive', 1], ['Frame.io', 1]]],
  ['Montage', 'La sélection des prises arrive dans le projet du monteur.', [['Premiere Pro', 1], ['DaVinci Resolve', 0]]],
  ['Finance', 'Les tickets, la banque et la clôture se rapprochent seuls.', [['Qonto', 1], ['Pennylane', 0]]],
  ['IA', 'Les modèles qui transcrivent, dessinent et rédigent.', [['Whisper', 1], ['FLUX', 1], ['Claude', 1]]]
];
function buildTools() {
  $('#tools').innerHTML = `<div class="page"><div class="ph1"><div><h1><span class="wm">encore<span>.ai</span></span> se branche à vos outils</h1><p class="mute">Vos équipes gardent les outils qu'elles connaissent, Encore lit et écrit dans les outils que vous utilisez déjà, pour que rien ne soit ressaisi deux fois et que chaque information reste à sa place.</p></div><button class="btn red" onclick="needTool()">Besoin d'autres outils ?</button></div>
  <div class="tgrid">${TOOLS.map((g, gi) => `<div class="card tg"><b>${g[0]}</b><p class="sm mute">${g[1]}</p>${g[2].map((t, ti) => `<label class="tool"><span class="tl0">${t[0][0]}</span><span>${t[0]}</span><input type="checkbox" ${t[1] ? 'checked' : ''} onchange="TOOLS[${gi}][2][${ti}][1]=this.checked;toast('${t[0].replace(/'/g, "\\'")} '+(this.checked?'est branché.':'est débranché.'))"><i class="sw"></i></label>`).join('')}</div>`).join('')}</div></div>`;
}
function needTool() { if (!$('#chat').classList.contains('on')) toggleChat(); S.wantTool = 1; say("Quel outil voulez-vous brancher ? Écrivez son nom, par exemple Notion, Dropbox ou Pennylane. Je crée la demande et j'installe la connexion."); setTimeout(() => $('#q').focus(), 300); }
async function installTool(name) {
  S.wantTool = 0; say(`Demande créée pour ${name}. Je vérifie son API et j'installe la connexion.`);
  await sleep(2200); let g = TOOLS.find(x => x[0] === 'Autres'); if (!g) { g = ['Autres', 'Ajoutés à votre demande.', []]; TOOLS.push(g); }
  g[2].push([name, 1]); log('Encore', `Outil ${name} branché à la demande de l'équipe`, 'API'); if (location.hash.includes('outils')) buildTools();
  say(`${name} est branché. Il apparaît maintenant dans vos outils connectés.`, ['Voir les outils', "go('#/outils')"]);
}

/* ================= Historique ================= */
const host = sec => ($('#proj').classList.contains('on') && $('#ptab')) || $('#' + sec);
function buildJournal() { host('journal').innerHTML = `<div class="page"><h1>Historique</h1><p class="mute">Qui a fait quoi sur ce projet, quand, et à partir de quoi. Si le client conteste un montant ou une décision, la preuve est ici : cliquez sur une source pour retrouver le mail, la pièce jointe ou le message d'origine.</p><div class="jl mt">${S.journal.map((j, i) => `<div class="jr" onclick="jSrc(${i})"><span class="mute">${j[0]}</span><b>${j[1]}</b><span>${j[2]}</span><span class="pill jsrc">${j[3]}<i>↗</i></span></div>`).join('')}</div></div>`; }
const JGO = {'Tableau de suivi': 'tournage', 'Budget': 'paquet', 'Devis loueur': 'loueurs', 'Double accord': 'accord', 'Revue vidéo': 'retours', 'Frame.io': 'retours', 'Premiere Pro': 'rushes', 'Whisper': 'appel', 'Espace client': 'espace', 'Page de Claire': 'espace', 'Slack': 'slack', 'Qonto': 'cloture'};
function jSrc(i) {
  const j = S.journal[i], [t, who, what, src] = j, F = FILMS.find(f => f.id === S.film) || {t: 'Le Miroir', c: 'valcourt'}, cl = CLIENTS[F.c] || {n: 'Maison Valcourt', who: "Claire Dumont"};
  const foot = (lbl, go) => `<div class="row mt2" style="justify-content:flex-end"><button class="btn sm" onclick="closeModal()">Fermer</button>${go ? `<button class="btn sm dark" onclick="closeModal();go(fp('${go}'))">${lbl}</button>` : ''}</div>`;
  const head = `<div class="kick">Source : ${src}</div><p class="sm mute" style="margin:2px 0 14px">${t}, ${who}. ${what}.</p>`;
  if (src === 'Pièce jointe') {
    const m = (what.match(/([\d ]+,\d\d)/) || [, '38,00'])[1], n = (what.match(/« (.+?) »/) || [, 'Ticket'])[1];
    return modal(head + `<div class="jatt"><div class="rcpt"><b>${n.toUpperCase()}</b><span>21/01 07:12</span><hr><span class="rl"><em>Course</em><em>${m} €</em></span><span class="rl"><em>dont TVA 10 %</em><em>${(parseFloat(m.replace(/\s/g, '').replace(',', '.')) / 11).toFixed(2).replace('.', ',')} €</em></span><hr><span class="rl"><b>TOTAL</b><b>${m} €</b></span><small>Payé par carte **** 4821</small></div>
    <div class="jread"><b>Ce qu'Encore a lu</b>${[['Fournisseur', n], ['Date', '21 janvier, 7 h 12'], ['Montant TTC', m + ' €'], ['Payé par', 'Karim, carte de la production'], ['Rangé dans', 'Régie, transports']].map(r => `<div class="row sp sm"><span class="mute">${r[0]}</span><span>${r[1]}</span></div>`).join('')}<button class="btn sm mt2" onclick="toast('Pièce jointe téléchargée : ticket-${n.toLowerCase().replace(/\s/g, '-')}.jpg')">Télécharger la pièce jointe</button></div></div>` + foot('Voir les notes de frais', 'tickets'), 'wide');
  }
  if (src === 'Gmail') return modal(head + `<div class="jmail"><div class="jmh"><b>${/ouvert/.test(what) ? `Votre prochain film, ${F.t}` : what}</b><div class="sm"><span class="mute">De</span> ${/ouvert/.test(what) ? cl.who + ' &lt;' + cl.who.split(' ')[0].toLowerCase() + '@' + cl.n.toLowerCase().replace(/[^a-z]/g, '') + '.com&gt;' : 'Encore pour Facteur Humain &lt;prod@facteurhumain.fr&gt;'}</div><div class="sm"><span class="mute">À</span> ${/ouvert/.test(what) ? 'Léa Marchand' : cl.who}</div><div class="sm mute">${t}</div></div>
    <div class="jmb">${/ouvert/.test(what) ? `<p>Bonjour Léa,</p><p>Nous préparons un film de 45 secondes pour le lancement de notre nouvelle collection. L'idée : un miroir ancien dans un appartement parisien, une femme qui s'y regarde et voit défiler les générations. Sortie souhaitée le 4 mars.</p><p>Pouvons-nous en parler cette semaine ? Je joins notre brief.</p><p>Bien à vous,<br>${cl.who}</p><span class="jpj">📎 Brief-${F.t.replace(/\s/g, '-')}.pdf</span>` : `<p>Bonjour,</p><p>${what}. Vous trouverez le détail dans votre espace, et je reste disponible pour toute question.</p><p>Léa Marchand, Facteur Humain</p>`}</div></div>` + foot('Ouvrir le projet', ''), 'wide');
  if (src === 'Agenda') return modal(head + `<div class="jcal"><span class="jd"><em>LUN.</em><b>12</b></span><div><b>Appel de lancement, ${F.t}</b><p class="sm mute">10:00 à 10:30, Google Meet</p><p class="sm">Invités : ${cl.who}, Léa Marchand, Hugo Ferrand, Encore (prise de notes)</p></div></div>` + foot("Ouvrir l'appel", 'appel'));
  if (src === 'WhatsApp') return modal(head + `<div class="jwa"><div class="b in">${what}</div><small class="mute">Message reçu sur le groupe WhatsApp de l'équipe, lu par Encore</small></div>` + foot('', ''));
  return modal(head + `<div class="card"><p class="sm">Cette ligne vient de <b>${src}</b>. Encore garde la trace de l'action, de la personne et de l'heure, pour que chacun puisse vérifier.</p></div>` + foot(JGO[src] ? "Ouvrir l'étape" : '', JGO[src]));
}

/* ================= À valider : tout ce qui attend une personne ================= */
const WHO = {appel: 'Léa, avec la cliente', paquet: 'Léa', accord: 'Hugo et Léa', claire: 'La cliente', plan: 'Léa', chefs: 'Chefs de poste', loueurs: 'Léa', plateau: 'Régie', tickets: 'Équipe', rushes: 'Hugo', retours: 'La cliente', livraison: 'Hugo et Léa', compta: 'Léa'};
/* Tâches créées pendant la démo : gardées le temps de l'onglet (sessionStorage), jamais enregistrées en dur */
let XT = []; try { XT = JSON.parse(sessionStorage.getItem('enc-xt') || '[]'); } catch (e) {}
function addTask(t) {
  t.id = Date.now(); t.at = now(); XT.unshift(t); try { sessionStorage.setItem('enc-xt', JSON.stringify(XT)); } catch (e) {}
  log('Encore', `Tâche attribuée à ${t.who[0]} : ${t.what}`, 'À valider'); navBadge(); if (view === 'queue' || location.hash.startsWith('#/valider')) buildQueue();
  toast(`${t.toast} Tâche attribuée à @${t.who[0]}, visible dans À valider.`);
}
function doneTask(id) { XT = XT.filter(t => t.id !== id); try { sessionStorage.setItem('enc-xt', JSON.stringify(XT)); } catch (e) {} navBadge(); buildQueue(); toast('Tâche terminée.'); }
function navBadge() { const put = (n, v) => { const a = document.querySelector(`nav.top a[data-n="${n}"]`); if (!a) return; let b = a.querySelector('.nb'); if (!v) { if (b) b.remove(); return; } if (!b) { b = document.createElement('span'); b.className = 'nb'; a.appendChild(b); } b.textContent = v; }; put('v', FILMS.filter(f => f.st !== 'done').length + XT.length); put('f', 2); }
setTimeout(navBadge, 0);

/* Comptabilité, en mode démo : ce que l'outil compta du studio afficherait */
function finRow(f) {
  const st = DEMO.includes(f.id) && ST[f.id] ? ST[f.id] : null, n = st ? st.done.size : (f.st === 'done' ? 13 : (f.n || 0));
  const b = Math.round(fb(f) * (f.c === 'assort' ? FX : 1)), eng = Math.round(b * Math.min(1, n / 13 * 1.04) / 10) * 10, fac = Math.round(b * (n >= 12 ? 1 : n >= 4 ? .5 : n >= 1 ? .3 : 0)), mg = Math.round(b * .16);
  const cur = '€', m = v => eur(v, '€');
  const stat = f.st === 'done' ? ['Clôturé', 'k-done'] : fac > eng ? ['En avance de trésorerie', 'k-valid'] : eng - fac > b * .25 ? ['Facture à émettre', 'k-dec'] : ['À jour', 'k-action'];
  return {f, n, b, eng, fac, mg, m, stat, cur};
}
let finP = 6, finHide = {};
const FIN = {M: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'], IN: [70, 84, 102, 66, 95, 110, 92, 118, 76, 140, 165, 128], OUT: [78, 72, 90, 81, 88, 97, 81, 96, 88, 112, 131, 104]};
function finChart() { const eur = v => EUR(v);
  const n = finP, o = 12 - n, M = FIN.M.slice(o), IN = FIN.IN.slice(o), OUT = FIN.OUT.slice(o);
  let cash = 150 + FIN.IN.slice(0, o).reduce((a, b) => a + b, 0) - FIN.OUT.slice(0, o).reduce((a, b) => a + b, 0) + (o ? 0 : 0);
  const T = IN.map((v, i) => (cash += v - OUT[i]));
  const W = 640, H = 190, pl = 34, pr = 40, pb = 26, pt = 14, max = 180, tmax = Math.max(340, Math.ceil(Math.max(...T) / 100) * 100);
  const step = (W - pl - pr) / n, x = i => pl + step * (i + .5), y = v => pt + (H - pt - pb) * (1 - v / max), yt = v => pt + (H - pt - pb) * (1 - v / tmax);
  const bw = Math.min(8, step / 5);
  const grid = [0, 60, 120, 180].map(v => `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" class="gl"/><text x="${pl - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('');
  const rax = [0, tmax / 3, tmax * 2 / 3, tmax].map(v => `<text x="${W - pr + 8}" y="${yt(v) + 4}" class="ra">${Math.round(v)}</text>`).join('');
  const bars = M.map((m, i) => `<g class="fcol" data-i="${i}"><rect class="hit" x="${x(i) - step / 2}" y="${pt}" width="${step}" height="${H - pt - pb}"/>${finHide.i ? '' : `<rect x="${x(i) - bw - 1}" y="${y(IN[i])}" width="${bw}" height="${y(0) - y(IN[i])}" rx="2" class="bi"/>`}${finHide.o ? '' : `<rect x="${x(i) + 1}" y="${y(OUT[i])}" width="${bw}" height="${y(0) - y(OUT[i])}" rx="2" class="bo"/>`}<text x="${x(i)}" y="${H - 7}" text-anchor="middle">${m}</text></g>`).join('');
  const line = finHide.t ? '' : `<path d="${T.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${yt(v)}`).join(' ')}" class="tl"/>` + T.map((v, i) => `<circle cx="${x(i)}" cy="${yt(v)}" r="${i === n - 1 ? 4.5 : 2.5}" class="td"/>`).join('');
  const mIn = IN.reduce((a, b) => a + b), mOut = OUT.reduce((a, b) => a + b), last = T[n - 1];
  window.finData = {M, IN, OUT, T, x, step};
  return `<div class="fchart"><div class="row sp"><div><span class="hkl">État de santé financière</span><b class="serif fh">Bonne santé, ${String(Math.round(last / (mOut / n) * 10) / 10).replace('.', ',')} mois de trésorerie</b>${(() => { const mo = last / (mOut / n), pc = Math.min(100, mo / 4 * 100); return `<span class="fhealth" title="Moins d'un mois : danger. Entre 1 et 2 mois : vigilance. Plus de 2 mois : bonne santé."><span class="fhb"><i class="r"></i><i class="o"></i><i class="g"></i><b style="left:${pc}%"></b></span><span class="fhl"><em>Danger</em><em>Vigilance</em><em class="on">Bonne santé</em></span></span>`; })()}</div>
  <div class="fper">${[3, 6, 12].map(k => `<button class="${k === n ? 'on' : ''}" onclick="finP=${k};finRedraw()">${k} mois</button>`).join('')}</div></div>
  <p class="sm mute">Sur ${n} mois, ${mIn} k€ encaissés pour ${mOut} k€ dépensés. Survolez un mois pour le détail, cliquez sur la légende pour masquer une courbe.</p>
  <div class="fwrap"><svg viewBox="0 0 ${W} ${H}" class="fsvg" role="img" aria-label="Encaissements, dépenses et trésorerie">${grid}${rax}${bars}${line}<line class="fcross" y1="${pt}" y2="${H - pb}" x1="-9" x2="-9"/></svg><div class="ftip"></div></div>
  <div class="fleg">${[['i', 'bi', 'Encaissé'], ['o', 'bo', 'Dépensé'], ['t', 'tl', 'Trésorerie']].map(l => `<button class="${finHide[l[0]] ? 'off' : ''}" onclick="finHide.${l[0]}=!finHide.${l[0]};finRedraw()"><i class="${l[1]}"></i>${l[2]}</button>`).join('')}<span class="mute">en milliers d'euros, trésorerie à droite</span></div></div>`;
}
const FCHK = {e: [0, 0, 0, 0, 'SIRET du fournisseur absent de la facture'], i: [0, 0, 0, 0]};
function finDoc(t, i) { const eur = v => EUR(v);
  const isE = t === 'e', d = isE ? FEXP[i] : FINV[i], amt = isE ? d[4] : d[3], ht = Math.round(amt / 1.2 * 100) / 100, tva = Math.round((amt - ht) * 100) / 100, bad = FCHK[t][i];
  const sup = isE ? ({0: 'G7 Taxis', 1: 'Loca Images Paris', 2: 'Le Comptoir du Plateau', 3: 'Kodak Cinéma France', 4: 'Atelier Brun, accessoiriste'})[i] : 'Facteur Humain', to = isE ? 'Facteur Humain' : d[1];
  const ref = isE ? 'F-' + (2400 + i * 37) : d[0], e2 = v => v.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' €';
  const checks = [['Mentions obligatoires', 1], ['Numéro de TVA intracommunautaire', 1], ['SIRET du fournisseur', !bad], ['Calcul de la TVA, 20 %', 1], [isE ? 'Montant conforme au devis' : 'Montant conforme au budget validé', 1], ['Pas de doublon dans la comptabilité', 1]];
  modal(`<div class="kick">${isE ? 'Pièce jointe de la dépense' : 'Facture client'}</div><h3 class="serif">${isE ? d[1] : d[1] + ', ' + d[2]}</h3>
  <div class="fdoc mt2"><div class="inv"><div class="row sp"><b>${sup.toUpperCase()}</b><span class="mono sm">FACTURE ${ref}</span></div><small class="mute">${isE ? '12 rue des Fournisseurs, 75011 Paris' : '18 rue de Paradis, 75010 Paris'}${bad ? '' : '<br>SIRET 812 445 908 00021, TVA FR 32 812445908'}</small>
    <div class="ito"><small class="mute">Facturé à</small><br>${to}</div>
    <table><tr><td>${isE ? d[1] : d[2]}</td><td class="n">${e2(ht)}</td></tr><tr class="mute"><td>TVA 20 %</td><td class="n">${e2(tva)}</td></tr><tr class="tot"><td>Total TTC</td><td class="n">${e2(amt)}</td></tr></table>
    <small class="mute">Échéance à 30 jours. Pénalités de retard au taux légal, indemnité forfaitaire de 40 €.</small></div>
    <div class="fchk"><b>Contrôle Encore</b>${checks.map(c => `<div class="${c[1] ? 'ok' : 'ko'}"><i>${c[1] ? '✓' : '!'}</i>${c[0]}</div>`).join('')}
    ${bad ? `<p class="sm ko2">${bad}. Encore a préparé un mail au fournisseur pour demander une facture corrigée.</p><button class="btn sm dark" onclick="closeModal();addTask({who:['Léa','prod'],kind:'valid',what:'Envoyer la demande de facture corrigée à ${sup}',film:'${d[2] || ''}',client:'Fournisseur',href:'#/compta',toast:'Demande de facture corrigée préparée pour Léa.'})">Demander une facture corrigée</button>` : `<p class="sm ok2">Pièce conforme, prête pour l'expert-comptable.</p>`}
    <button class="btn sm mt2" onclick="toast('Pièce jointe téléchargée : ${ref}.pdf')">Télécharger le PDF</button></div></div>`, 'wide');
}
function finZoom() { const eur = v => EUR(v);
  const rows = FILMS.map(finRow).filter(r => r.cur === '€' && r.f.st !== 'done');
  modal(`<div class="kick">Encaissement des budgets</div><h3 class="serif">Où en est l'argent, film par film</h3><p class="mute sm">Ce qui est encaissé, ce qui est facturé et attend son paiement, et ce qui reste à facturer.</p>
  <div class="fzl mt2">${rows.map(r => { const paid = Math.round(r.fac * .72), wait = r.fac - paid, todo = r.b - r.fac; return `<div class="fzr" onclick="finFilm('${r.f.id}')"><span><b>${r.f.t}</b><small>${CLIENTS[r.f.c].n}</small></span><span class="fsplit sm">${[[paid, 's-ok'], [wait, 's-wait'], [todo, 's-todo']].map(g => `<i class="${g[1]}" style="flex:${g[0] || .0001}"></i>`).join('')}</span><span class="n">${eur(paid)}</span><span class="n wait">${eur(wait)}</span><span class="n todo">${eur(todo)}</span></div>`; }).join('')}</div>
  <div class="fzh"><span></span><span></span><span><i class="s-ok"></i>Encaissé</span><span><i class="s-wait"></i>En attente</span><span><i class="s-todo"></i>À facturer</span></div>`, 'wide');
}
function finRedraw() { const c = $('#finance .fchart'); if (!c) return; c.outerHTML = finChart(); finWire(); }
function finWire() {
  const sv = $('#finance .fsvg'), tip = $('#finance .ftip'); if (!sv) return;
  sv.querySelectorAll('.fcol').forEach(g => {
    g.onmouseenter = () => { const i = +g.dataset.i, d = finData, r = sv.getBoundingClientRect(), k = r.width / 640;
      sv.querySelectorAll('.fcol').forEach(o => o.classList.toggle('dim', o !== g));
      const cr = sv.querySelector('.fcross'); cr.setAttribute('x1', d.x(i)); cr.setAttribute('x2', d.x(i));
      tip.innerHTML = `<b>${d.M[i]}</b><span><i class="bi"></i>Encaissé<em>${d.IN[i]} k€</em></span><span><i class="bo"></i>Dépensé<em>${d.OUT[i]} k€</em></span><span><i class="tl"></i>Trésorerie<em>${d.T[i]} k€</em></span><small>${d.IN[i] >= d.OUT[i] ? 'Mois positif, +' + (d.IN[i] - d.OUT[i]) : 'Mois négatif, ' + (d.IN[i] - d.OUT[i])} k€</small>`;
      const left = d.x(i) * k; tip.style.left = (left > r.width * .6 ? left - 172 : left + 14) + 'px'; tip.classList.add('on'); };
  });
  sv.onmouseleave = () => { tip.classList.remove('on'); sv.querySelectorAll('.fcol').forEach(o => o.classList.remove('dim')); const cr = sv.querySelector('.fcross'); cr.setAttribute('x1', -9); cr.setAttribute('x2', -9); };
}
function buildFinance() { const eur = v => EUR(v);
  const rows = FILMS.map(finRow), eu = rows.filter(r => r.cur === '€'), sum = (a, k) => a.reduce((x, r) => x + r[k], 0);
  const run = eu.filter(r => r.f.st !== 'done');
  const kp = [['Budgets signés', eur(sum(run, 'b')), `${run.length} films en cours, Assort converti en euros`], ['Dépenses engagées', eur(sum(run, 'eng')), `${Math.round(sum(run, 'eng') / sum(run, 'b') * 100)} % des budgets`], ['Facturé aux clients', eur(sum(run, 'fac')), `Reste ${eur(sum(run, 'b') - sum(run, 'fac'))} à facturer`], ['Marge prévue', eur(sum(run, 'mg')), '16 % en moyenne']];
  const EXP = window.FEXP = [['Aujourd’hui 08:12', 'Taxi G7, retour de plateau', 'Nuit blanche', 'Régie', 38.4], ['Hier 19:40', 'Location caméra Alexa Mini, 2 jours', 'Le Vitrail', 'Matériel', 2680], ['Hier 13:05', 'Repas équipe, 14 couverts', 'Nuit blanche', 'Régie', 312], ['Lun. 10:22', 'Pellicule Kodak 16 mm, 12 bobines', 'Le Miroir', 'Pellicule', 1940], ['Lun. 09:10', 'Accessoiriste, acompte', 'Le Salon', 'Décors', 900]];
  const INV = window.FINV = [['FH-2026-118', 'Brasserie Coste', 'Origines, solde', 32000, 'Payée', 'k-valid'], ['FH-2026-121', 'Atelier Sorel', 'Nuit blanche, acompte 2', 46500, 'En attente', 'k-action'], ['FH-2026-109', 'Agence Tandem', 'Ligne 9, acompte 1', 23400, 'En retard de 12 jours', 'k-dec'], ['FH-2026-124', 'Maison Valcourt', 'Le Miroir, acompte 1', 66378, 'À émettre après accord', 'k-action']];
  const SB = sum(run, 'b'), SF = sum(run, 'fac'), PAID = Math.round(SF * .72);
  const SEG = [['encaissé', PAID, 's-ok'], ['facturé, pas encore payé', SF - PAID, 's-wait'], ['reste à facturer', SB - SF, 's-todo']];
  $('#finance').innerHTML = `<div class="page"><div class="ph1"><div><h1>Comptabilité</h1><p class="mute">Le budget de chaque film, ce qui est dépensé et ce qui est facturé, au même endroit. Encore range chaque dépense dans la bonne ligne et prépare les factures. Vos chiffres partent ensuite dans l'outil de votre expert-comptable.</p></div><div class="row"><span class="demo-chip">Mode démo, relié à Qonto et Pennylane</span><button class="btn" onclick="finCsv()">Exporter pour l'expert-comptable</button></div></div>
  <div class="fhero"><div class="fklist">
  <div class="fk1"><span class="hkl">Budgets signés</span><b>${eur(SB)}</b><small>${run.length} films en cours, Assort converti en euros.</small><div class="fmg"><span class="fmi"><svg viewBox="0 0 20 20" width="14" height="14"><path d="M3 14l5-5 3 3 6-6M12 6h5v5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span>Marge prévue <b>${eur(sum(run, 'mg'))}</b></span><em class="ok" title="La règle de la maison fixe une marge d'au moins 15 %">16 %, règle des 15 % respectée</em></div></div>
  <div class="fk2" onclick="finZoom()"><div class="row sp"><b class="fk2t">Encaissement des budgets</b><span class="fk2go">Détail par film →</span></div>
  <div class="fsplit">${SEG.map(g => `<i class="${g[2]}" style="flex:${g[1]}"></i>`).join('')}</div>
  <div class="fsl">${SEG.map(g => `<span class="${g[2]}"><b></b><small>${g[0]}</small><em>${eur(g[1])}</em></span>`).join('')}</div>
  <div class="fk2a" onclick="event.stopPropagation();document.querySelector('.finv').scrollIntoView({behavior:'smooth',block:'center'})"><span class="fdot"></span>${eur(23400)} en retard, Tandem<em>Relancer ↓</em></div></div>
  </div>${finChart()}</div>
  <h3 class="h3 mt">Budgets par film</h3>
  <div class="qlist ftab"><div class="fhead"><span>Film</span><span>Budget</span><span>Engagé</span><span>Facturé</span><span>Marge prévue</span><span>Statut</span></div>
  ${rows.map(r => `<a class="frow" href="javascript:void 0" onclick="finFilm('${r.f.id}')"><span class="qp"><span class="thumb" style="background-image:url(${COVER(r.f, 300)})"></span><span><b>${r.f.t}</b><small>${CLIENTS[r.f.c].n}</small></span></span><span class="fc"><b>${r.m(r.b)}</b><small>signé</small></span><span class="fc fbar2"><b>${r.m(r.eng)}</b><span class="fb2"><i style="width:${Math.min(100, r.eng / r.b * 100)}%"></i></span><small>${Math.round(r.eng / r.b * 100)} % du budget</small></span><span class="fc fbar2 g"><b>${r.m(r.fac)}</b><span class="fb2"><i style="width:${r.fac / r.b * 100}%"></i></span><small>${Math.round(r.fac / r.b * 100)} % facturé${r.b - r.fac > 0 ? `, <em>reste ${r.m(r.b - r.fac)}</em>` : ''}</small></span><span class="fc"><b>${r.m(r.mg)}</b><small>16 % du budget</small></span><span><span class="qk ${r.stat[1]}">${r.stat[0]}</span></span></a>`).join('')}</div>
  <div class="fconf mt"><div class="fci"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.5 12l2.5 2.5 4.5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div><b>Contrôle des factures et des pièces</b><p class="sm mute">Encore vérifie chaque pièce avant qu'elle parte chez l'expert-comptable : mentions obligatoires, numéro de TVA et SIRET du fournisseur, calcul de la TVA, montant comparé au devis, doublons.</p></div><div class="fcs"><span><b>${EXP.length + INV.length - 1}</b>conformes</span><span class="bad" onclick="finDoc('e',4)"><b>1</b>à vérifier</span></div></div>
  <div class="fcols mt"><div><h3 class="h3">Dernières dépenses, rangées par Encore</h3><div class="qlist">${EXP.map((e, i) => `<div class="fexp" onclick="finDoc('e',${i})"><span><b>${e[1]}</b><small>${e[0]}, ${e[2]}, ligne « ${e[3]} »</small></span><span class="n">${eur(e[4])}</span><span class="fst">${FCHK.e[i] ? `<span class="qk k-dec">À vérifier</span>` : `<span class="qk k-valid">Conforme</span>`}<span class="fpj" title="Voir la pièce jointe">📎</span></span></div>`).join('')}</div></div>
  <div><h3 class="h3">Factures clients</h3><div class="qlist finv">${INV.map((i, k) => `<div class="fexp" onclick="finDoc('i',${k})"><span><b>${i[1]}</b><small><span class="mono">${i[0]}</span>, ${i[2]}</small></span><span class="n">${eur(i[3])}</span><span class="fst"><span class="qk ${i[5]}">${i[4]}</span>${/retard/.test(i[4]) ? `<button class="btn sm" onclick="event.stopPropagation();addTask({who:['Léa','prod'],kind:'valid',what:'Relire la relance de la facture ${i[0]}',film:'Ligne 9',client:'${i[1]}',href:'#/compta',toast:'Encore a préparé une relance polie pour ${i[1]}.'})">Relancer</button>` : ''}</span></div>`).join('')}</div></div></div></div>`;
  finWire();
}
function finFilm(id) { const eur = v => EUR(v);
  const f = FILMS.find(x => x.id === id), r = finRow(f), m = r.m;
  const L = [['Équipe technique', .2], ['Matériel caméra, machinerie, lumière', .15], ['Décors et accessoires', .08], ['Casting et comédiens', .1], ['Régie, transports, repas', .05], ['Post-production', .14], ['Réalisation et production', .12], ['Marge', .16]];
  const ratio = r.eng / r.b;
  const lines = L.map(([n, k], i) => { const bud = Math.round(r.b * k / 10) * 10; const e = n === 'Marge' ? 0 : Math.round(bud * Math.min(1, ratio * (1.25 - i * .07)) / 10) * 10; return [n, bud, e]; });
  const inv = [['Acompte 1, 30 %', .3, 1], ['Acompte 2, 20 %', .2, 4], ['Solde, 50 %', .5, 12]].map((x, i) => { const amt = Math.round(r.b * x[1]); const st = r.n >= x[2] + 1 ? ['Payée', 'k-valid'] : r.n >= x[2] ? ['Envoyée, en attente', 'k-action'] : ['À émettre', 'k-dec']; return [`FH-2026-${(100 + FILMS.indexOf(f) * 3 + i)}`, x[0], amt, st]; });
  const exp = r.eng ? [['Location caméra et optiques', 'Matériel', .09], ['Repas et transports équipe', 'Régie', .03], ['Cachets techniciens, semaine 1', 'Équipe technique', .12]].map(x => [x[0], x[1], Math.round(r.b * x[2] * Math.min(1, ratio * 2))]) : [];
  modal(`<div class="kick">Comptabilité du film</div><h3 class="serif">${f.t}</h3><p class="mute sm">${CLIENTS[f.c].n}. Budget ${m(r.b)} HT, marge incluse. ${r.n} étape${r.n > 1 ? 's' : ''} sur 13.</p>
  <div class="fkpi mini mt2">${[['Budget', m(r.b)], ['Engagé', m(r.eng)], ['Facturé', m(r.fac)], ['Reste à facturer', m(r.b - r.fac)]].map(k => `<div><span class="hkl">${k[0]}</span><b>${k[1]}</b></div>`).join('')}</div>
  <h4 class="h3 mt">Lignes de budget</h4><table class="bt ftl"><tr class="th"><td>Ligne</td><td class="n">Budget</td><td class="n">Engagé</td><td></td></tr>${lines.map(l => `<tr><td>${l[0]}</td><td class="n">${m(l[1])}</td><td class="n">${l[0] === 'Marge' ? '<span class="mute">non dépensée</span>' : m(l[2])}</td><td class="fbar"><span><i style="width:${l[1] ? Math.min(100, l[2] / l[1] * 100) : 0}%"></i></span></td></tr>`).join('')}</table>
  <h4 class="h3 mt">Factures</h4><table class="bt">${inv.map(i => `<tr><td class="mono sm">${i[0]}</td><td>${i[1]}</td><td class="n">${m(i[2])}</td><td class="n"><span class="qk ${i[3][1]}">${i[3][0]}</span></td></tr>`).join('')}</table>
  ${exp.length ? `<h4 class="h3 mt">Dernières dépenses</h4><table class="bt">${exp.map(e => `<tr><td>${e[0]}</td><td class="mute">Ligne « ${e[1]} »</td><td class="n">${m(e[2])}</td></tr>`).join('')}</table>` : '<p class="mute sm mt">Aucune dépense engagée pour le moment.</p>'}
  <div class="row mt"><button class="btn red" onclick="closeModal();go('${DEMO.includes(f.id) ? `#/${f.id}/compta` : `#/${f.id}`}')">Ouvrir le projet</button>${inv.find(i => i[3][0] === 'À émettre') ? `<button class="btn ghost" onclick="closeModal();addTask({who:['Léa','prod'],kind:'valid',what:'Relire et envoyer la facture ${inv.find(i => i[3][0] === 'À émettre')[0]}, ${inv.find(i => i[3][0] === 'À émettre')[1].toLowerCase()}',film:'${f.t.replace(/'/g, "\\'")}',client:'${CLIENTS[f.c].n}',href:'#/compta',toast:'Facture préparée par Encore.'})">Préparer la prochaine facture</button>` : '<span class="chip ok">Toutes les factures sont émises</span>'}</div>`, 'wide');
}
function finCsv() { const eur = v => EUR(v);
  const rows = FILMS.map(finRow), csv = ['Film;Client;Devise;Budget;Engagé;Facturé;Marge prévue;Statut', ...rows.map(r => [r.f.t, CLIENTS[r.f.c].n, r.cur === '$' ? 'USD' : 'EUR', r.b, r.eng, r.fac, r.mg, r.stat[0]].join(';'))].join('\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], {type: 'text/csv'})); a.download = 'encore-comptabilite-demo.csv'; a.click();
  toast('Export prêt : un fichier CSV que votre expert-comptable ouvre dans son outil.');
}

/* À valider : qui doit faire quoi, sur tous les projets */
const ROLES = {prod: ['Production', '#a3121e'], real: ['Réalisation', '#3f63b0'], cli: ['Client', '#b9822c'], chef: ['Chefs de poste', '#2f8a57'], reg: ['Régie', '#7a4fa3'], cpt: ['Comptabilité', '#5d6470']};
const KIND = {action: 'Une action', valid: 'Une validation', dec: 'Une décision'};
const WAIT = {appel: ['action', "Mener l'appel de lancement", ['Léa:prod', '@cli']], paquet: ['valid', 'Relire le storyboard et le budget', ['Léa:prod']], accord: ['dec', "Donner l'accord sur le devis", ['Hugo:real', 'Léa:prod']], claire: ['valid', 'Valider le film et le budget', ['@cli']], plan: ['action', 'Envoyer le plan de travail', ['Léa:prod']], chefs: ['valid', 'Confirmer les besoins de chaque poste', ['Chefs de poste:chef']], loueurs: ['dec', 'Choisir parmi les devis des loueurs', ['Léa:prod']], plateau: ['action', 'Suivre la journée de tournage', ['Régie:reg', 'Hugo:real']], tickets: ['valid', 'Valider les notes de frais', ['Compta:cpt']], rushes: ['action', 'Choisir les prises du montage', ['Hugo:real']], retours: ['valid', 'Faire ses retours sur la version 2', ['@cli']], livraison: ['action', 'Livrer les fichiers finaux', ['Hugo:real', 'Léa:prod']], compta: ['valid', 'Clôturer les comptes du film', ['Compta:cpt', 'Léa:prod']]};
const STEPMAP = [[/appel/i, 'appel'], [/tournage/i, 'plateau'], [/loueur/i, 'loueurs'], [/retour/i, 'retours'], [/plan de travail/i, 'plan'], [/validation/i, 'claire'], [/accord/i, 'accord'], [/storyboard/i, 'paquet'], [/rush/i, 'rushes'], [/livr/i, 'livraison']];
let qRole = '';
function buildQueue() {
  const items = FILMS.filter(f => f.st !== 'done').map(f => {
    const demo = DEMO.includes(f.id), st = demo && ST[f.id] ? ST[f.id] : null;
    const sid = demo ? (STAGES.find(x => !(st && st.done.has(x.id))) || STAGES[12]).id : ((STEPMAP.find(m => m[0].test(f.step)) || [0, 'appel'])[1]);
    const n = demo ? (st ? st.done.size : 0) : (f.n || 0), w = WAIT[sid], cl = CLIENTS[f.c];
    const people = w[2].map(x => x === '@cli' ? [(cl.who || 'Client').split(' ')[0], 'cli'] : x.split(':'));
    return {f, sid, n, w, people, step: STAGES.find(x => x.id === sid).t, href: demo ? `#/${f.id}/${sid}` : `#/${f.id}`};
  }).sort((a, b) => DEMO.includes(b.f.id) - DEMO.includes(a.f.id));
  const cnt = r => items.filter(x => x.people.some(p => p[1] === r)).length + XT.filter(t => t.who[1] === r).length;
  const shown = qRole ? items.filter(x => x.people.some(p => p[1] === qRole)) : items;
  const gauge = (n, late) => `<span class="gseg" title="${n} étapes validées sur 13">${STAGES.map((x, i) => `<i class="${i < n ? 'd' : i === n ? (late ? 'l' : 'c') : ''}${i === 7 || i === 9 ? ' gap' : ''}"></i>`).join('')}</span><span class="gtx"><b>${n}/13</b>${n >= 13 ? 'Terminé' : n >= 9 ? 'Après le tournage' : n >= 7 ? 'Pendant le tournage' : 'Avant le tournage'}</span>`;
  const LATE = {vitrail: [3, 'Les devis des loueurs attendent une décision depuis 3 jours. Le matériel risque de ne plus être disponible.'], ligne: [5, 'La cliente n\'a pas validé le film. Le tournage glisse de 5 jours si rien ne bouge cette semaine.']};
  const late = items.filter(x => LATE[x.f.id]);
  $('#queue').innerHTML = `<div class="page"><h1>À valider</h1><p class="mute">Ce que chaque projet attend, de qui, et où il en est. Chaque tâche est attribuée à une personne, comme une mention dans le CRM.</p>
  <div class="qroles"><button class="${qRole ? '' : 'on'}" onclick="qRole='';buildQueue()">Tout <b>${items.length + XT.length}</b></button>${Object.entries(ROLES).filter(([k]) => cnt(k)).map(([k, r]) => `<button class="${qRole === k ? 'on' : ''}" style="--rc:${r[1]}" onclick="qRole='${k}';buildQueue()"><i></i>${r[0]} <b>${cnt(k)}</b></button>`).join('')}</div>
  ${XT.filter(t => !qRole || t.who[1] === qRole).length ? `<h3 class="h3">Nouvelles tâches, créées à l'instant</h3><div class="qlist xt mb">${XT.filter(t => !qRole || t.who[1] === qRole).map(t => `<div class="qrow xrow"><span class="qp"><span class="nw">Nouveau</span><span><b>${t.film}</b><small>${t.client}</small></span></span><span class="qw"><span class="qk k-${t.kind}">${KIND[t.kind]}</span><b>${t.what}</b><small>Créée à ${t.at} par Encore</small></span><span class="qa"><span class="at" style="--rc:${ROLES[t.who[1]][1]}">@${t.who[0]}<small>${ROLES[t.who[1]][0]}</small></span></span><span class="row" style="gap:8px"><button class="btn sm" onclick="go('${t.href}')">Voir</button><button class="btn sm ok" onclick="doneTask(${t.id})">✓ Fait</button></span><span></span></div>`).join('')}</div><h3 class="h3 mt">Étapes des projets</h3>` : ''}
  ${late.length ? `<div class="qalert"><span class="qad"></span><div><b>${late.length} projet${late.length > 1 ? 's' : ''} en retard</b>${late.map(x => `<a href="${x.href}"><strong>${x.f.t}</strong> : ${LATE[x.f.id][1]}</a>`).join('')}</div><button class="btn sm dark" onclick="addTask({who:['Léa','prod'],kind:'dec',what:'Débloquer les projets en retard',film:'${late.map(x => x.f.t).join(' et ')}',client:'Plusieurs clients',href:'#/valider',toast:'Encore a prévenu Léa et préparé les relances.'})">Prévenir Léa et relancer</button></div>` : ''}
  <div class="qlist"><div class="qhead"><span>Projet</span><span>En attente de</span><span>Attribué à</span><span>Avancement</span><span></span></div>
  ${shown.map(x => `<a class="qrow" href="${x.href}"><span class="qp"><span class="thumb" style="background-image:url(${COVER(x.f, 300)})"></span><span><b>${x.f.t}</b><small>${CLIENTS[x.f.c].n}</small></span></span>
    <span class="qw"><span class="row" style="gap:6px"><span class="qk k-${x.w[0]}">${KIND[x.w[0]]}</span>${LATE[x.f.id] ? `<span class="qlate"><i></i>En retard de ${LATE[x.f.id][0]} jours</span>` : ''}</span><b>${x.w[1]}</b><small>Étape : ${x.step}</small></span>
    <span class="qa">${x.people.map(p => `<span class="at" style="--rc:${ROLES[p[1]][1]}" title="${ROLES[p[1]][0]}">@${p[0]}<small>${ROLES[p[1]][0]}</small></span>`).join('')}</span>
    <span class="qg">${gauge(x.n, LATE[x.f.id])}</span><span class="qo">Ouvrir →</span></a>`).join('')}</div></div>`;
}

/* ================= Espace client ================= */
const cNb = () => S.cplan ? Object.values(S.cplan).filter(Boolean).length : 0;
function cPlan(i) {
  const s = SHOTS[i], ok = S.cplan && S.cplan[i];
  modal(`<div class="shotm cpm"><div class="zimg"><div class="zi" style="background-image:url(${IMG(s[0])});${s[3] || ''}"></div>${ok ? '<span class="okb big">✓ Validé</span>' : ''}</div>
    <div><div class="kick">Plan ${i + 1} sur 12</div><h3 class="serif">${s[1]}</h3><p class="mute">${esc(S.sbTxt[i] || s[2])}</p>
    <div class="row mt2"><button class="btn ${ok ? 'ghost' : 'ok'}" onclick="cOk(${i})">${ok ? 'Retirer ma validation' : '✓ Valider ce plan'}</button><button class="btn ghost" onclick="cDl(${i})">Télécharger</button></div>
    <label class="sm mute mt">Une question sur ce plan ? Elle part dans le canal Slack du film, avec le plan joint.</label><textarea id="cq" rows="3" placeholder="Par exemple : peut-on voir ce plan de plus près ?"></textarea>
    <div class="row sp mt2"><button class="btn dark" onclick="cAsk(${i})">Envoyer dans Slack</button><span>${i > 0 ? `<button class="btn ghost" onclick="cPlan(${i - 1})">←</button>` : ''}${i < 11 ? `<button class="btn ghost" onclick="cPlan(${i + 1})">→</button>` : ''}</span></div></div></div>`, 'wide');
}
function cOk(i) { S.cplan = S.cplan || {}; S.cplan[i] = !S.cplan[i]; if (S.cplan[i]) log('Claire Dumont', `Plan ${i + 1} validé`, 'Espace client'); buildClient(); if (S.cplan[i] && i < 11) cPlan(i + 1); else closeModal(); toast(S.cplan[i] ? `Plan ${i + 1} validé.` : `Validation du plan ${i + 1} retirée.`); }
async function cDl(i) { const s = SHOTS[i], u = IMG(s[0]); try { const b = await (await fetch(u)).blob(), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `le-miroir-plan-${i + 1}.${(b.type.split('/')[1] || 'jpg').replace('svg+xml', 'svg').replace('jpeg', 'jpg')}`; a.click(); } catch (e) { window.open(u, '_blank'); } }
let agPend = [];
function cAsk(i) {
  const q = ($('#cq').value || '').trim(); if (!q) { toast('Écrivez votre question avant de l’envoyer.'); return; }
  const s = SHOTS[i], m = [['Claire', `Question sur le plan ${i + 1}, ${s[1].toLowerCase()} : ${q}`, null, 'À l’instant', IMG(s[0])], ['enc', `Bien reçu, Claire. Hugo voit le plan ${i + 1} avec votre question et vous répond ici. Le plan reste en attente de votre validation d'ici là.`, null, 'À l’instant']];
  if (agLog) agLog.push(...m); else agPend.push(...m);
  log('Claire Dumont', `Question sur le plan ${i + 1} envoyée dans Slack`, 'Espace client'); closeModal();
  addTask({who: ['Hugo', 'real'], kind: 'action', what: `Répondre à Claire sur le plan ${i + 1}, ${s[1].toLowerCase()}`, film: FILMS.find(x => x.id === S.film).t, client: CLIENTS[FILMS.find(x => x.id === S.film).c].n, href: `#/${S.film}/slack`, toast: 'Votre question est partie dans le canal Slack du film.'});
}
let cTab = 'valider';
function buildClient() {
  const tabs = [['valider', 'À valider'], ['post', 'Revue du montage'], ['livraisons', 'Livraisons']];
  const body = {
    valider: () => `<div class="cgrid"><div><div class="row sp"><b>Storyboard, 12 plans</b><span class="chip ${cNb() === 12 ? 'ok' : ''}">${cNb()} validé${cNb() > 1 ? 's' : ''} sur 12</span></div><p class="chint mt2"><b>Cliquez sur un plan</b> pour l'agrandir, le valider, le télécharger ou poser une question à l'équipe.</p><div class="sb mt2">${SHOTS.map((s, i) => `<button class="sbi ${S.cplan && S.cplan[i] ? 'ok' : ''}" onclick="cPlan(${i})"><span class="im" style="background-image:url(${IMG(s[0])});${s[3] || ''}"></span>${S.cplan && S.cplan[i] ? '<span class="okb">✓ Validé</span>' : ''}<span class="cap"><b>${i + 1}</b>${s[1]}</span></button>`).join('')}</div>${cNb() < 12 ? `<button class="btn ghost sm mt2" onclick="S.cplan={};SHOTS.forEach((x,i)=>S.cplan[i]=1);log('Claire Dumont','Les 12 plans validés','Espace client');buildClient()">Valider les 12 plans</button>` : ''}</div>
      <div><div class="card"><b>Budget</b><table class="bt mt2">${BUD.map(c => `<tr onclick="budDetail('${c.id}')"><td>${c.n}</td><td class="n">${eur(budAmt(c))}</td><td class="go">›</td></tr>`).join('')}<tr class="tot"><td>Total HT, marge incluse</td><td class="n">${eur(budTot())}</td><td></td></tr></table></div>
      <div class="card"><b>Votre décision</b>${S.claire ? '<p class="mt2"><span class="chip ok">✓ Film validé</span></p>' : `<button class="btn dark mt" style="width:100%" onclick="S.claire=1;log('Claire Dumont','Film validé','Espace client');finish('claire');confetti();buildClient()">Valider le film</button><div class="row mt2"><button class="btn" style="flex:1" onclick="toast('Votre question est partie chez Léa.')">Poser une question</button><button class="btn" style="flex:1" onclick="toast('Léa vous rappelle dans l’heure.')">Parler à quelqu’un</button></div>`}</div></div></div>`,
    post: () => `${S.cm.length ? '' : '<button class="btn sm mb" onclick="demoCm(\'client\')">Exemple : deux retours de Claire</button>'}${review('client')}`,
    livraisons: () => `<div class="fmts">${FMTS.map(f => { const [w, h] = f[0].split(':'); return `<div class="fmt on"><span class="fi" style="aspect-ratio:${w}/${h};background-image:url(${IMG(f[2])})"></span><b>${f[0]}</b><small>${f[1]}</small></div>`; }).join('')}</div>`
  };
  host('cspace').innerHTML = `<div class="page"><div class="prevbar row sp"><span>Espace client pour Maison Valcourt, tel que Claire le voit, sans compte, par un lien</span>${location.hash.startsWith('#/vue') ? `<a class="back" href="#/${S.film}/claire">Retour au projet</a>` : `<a class="back" href="#/vue/${S.film}" target="_blank">Ouvrir comme la cliente ↗</a>`}</div>${location.hash.startsWith('#/vue') ? `<div class="cproj"><span class="sm mute">Vos projets avec Facteur Humain</span>${FILMS.filter(x => x.c === FILMS.find(y => y.id === S.film).c).map(x => `<a class="${x.id === (window.cOther || S.film) ? 'on' : ''}" href="#/vue/${x.id}">${x.t}${DEMO.includes(x.id) ? '' : `<small>${x.st === 'done' ? 'livré' : x.step.toLowerCase()}</small>`}</a>`).join('')}</div>` : ''}<h1 class="mt">${FILMS.find(y => y.id === S.film).t}, votre film</h1>
    <div class="ctabs">${tabs.map(t => `<button class="${cTab === t[0] ? 'on' : ''}" onclick="cTab='${t[0]}';buildClient()">${t[1]}</button>`).join('')}</div><div class="cbody">${body[cTab]()}</div></div>`;
}

function buildClientOther(f) {
  buildClient();
  const pg = $('#cspace .page'); if (!pg) return;
  const h = pg.querySelector('h1'); let n = h.nextSibling; while (n) { const x = n.nextSibling; n.remove(); n = x; }
  h.textContent = f.t + ', votre film';
  const done = f.st === 'done';
  h.insertAdjacentHTML('afterend', `<p class="lede">${f.k}. ${done ? 'Le film est livré et le projet est clôturé. Vos fichiers restent disponibles ici.' : "Le projet démarre. La première étape est l'appel de lancement avec Léa et Hugo."}</p>
  <div class="props mt">${[['Étape', f.step], ['Budget', f.bt || eur(f.b) + ' HT'], ['Livraison', f.due], ['Votre contact', 'Léa Marchand']].map(p => `<div><span>${p[0]}</span><b>${p[1]}</b></div>`).join('')}</div>
  ${done ? `<div class="card mt"><b>Fichiers livrés</b><table class="bt mt2">${[['Version finale, 16:9, 4K', 'ProRes, 2,1 Go'], ['Version réseaux, 9:16', 'MP4, 180 Mo'], ['Version réseaux, 1:1', 'MP4, 160 Mo'], ['Sous-titres français et anglais', 'SRT']].map(x => `<tr onclick="toast('Téléchargement lancé : ${x[0]}.')"><td>${x[0]}</td><td class="n mute">${x[1]}</td><td class="go">Télécharger</td></tr>`).join('')}</table></div>`
  : `<div class="card mt next"><div><div class="kick">Prochaine étape</div><b class="serif">Appel de lancement</b><p class="mute sm">Trente minutes pour parler du film. Encore prend les notes et prépare un premier storyboard.</p></div><button class="btn red" onclick="toast('Léa vous propose trois créneaux par e-mail.')">Choisir un créneau</button></div>`}`);
}

/* ================= Agent dans Slack ou Teams ================= */
let agLog = null;
function buildAgent() {
  if (!agLog) agLog = [
    ['Claire', 'Bonjour à tous ! Petite question : on peut décaler la sortie au 4 mars, comme prévu au départ ?', null, 'Lun. 10:12'],
    ['enc', 'Bonjour Claire. Oui, la sortie reste au 4 mars. Le planning garde dix jours de marge après la livraison du montage.', [['Voir le planning', 'agOpen']], 'Lun. 10:12'],
    ['Hugo', 'Je confirme, on tourne les 21 et 22 janvier. Les repérages sont faits.', null, 'Lun. 11:40'],
    ['Claire', 'Super. Notre équipe juridique demande qui détient les droits des images.', null, 'Mar. 09:05'],
    ['enc', 'Les droits sont cédés à la marque pour 3 ans, monde entier, tous supports numériques. C\'est la ligne « Casting et droits » du budget. Je préviens Léa pour la version signée.', null, 'Mar. 09:05'],
    ['Léa', 'Je vous envoie le contrat signé ce soir.', null, 'Mar. 09:31'],
    ['enc', `Bonjour l'équipe. Le storyboard et le budget du Miroir sont prêts : ${eur(budTot())} HT, 12 plans.`, [['Voir le storyboard', 'agStory'], ['Pourquoi ce montant ?', 'agBud']]]
  ];
  if (agPend.length) { agLog.push(...agPend); agPend = []; }
  host('agentv').innerHTML = `<div class="page"><h1>L'agent dans Slack</h1><p class="mute">Le client n'a pas à ouvrir un nouvel outil. Encore est ajouté au Slack ou au Teams qu'il utilise déjà, dans le canal du film, et répond à ses questions avec les informations du projet : planning, budget, droits, storyboard. Quand une réponse engage la production, il passe la main à Léa. Cliquez sur les boutons sous ses messages ou écrivez-lui en bas.</p><div class="slk mt" id="slk">${agShell()}</div></div>`;
  const l = $('#slog'); l.scrollTop = l.scrollHeight;
}
let agCh = 'prod', agRead = {prod: 1};
const AGC = () => ({
  prod: {n: '# prod-le-miroir', who: 'Claire, Hugo, Léa et Encore', log: agLog},
  mkt: {n: '# marketing', who: 'Claire, Inès et Encore', log: AGX.mkt},
  gen: {n: '# général', who: 'Toute l\'équipe Maison Valcourt', log: AGX.gen},
  lea: {n: 'Léa Marchand', dm: 1, who: 'Productrice, Facteur Humain', log: AGX.lea},
  hugo: {n: 'Hugo Ferrand', dm: 1, who: 'Réalisateur', log: AGX.hugo},
  enc: {n: 'Encore', dm: 1, app: 1, who: 'Votre assistant de production, en message privé', log: AGX.enc}
});
const AGX = {
  mkt: [['Inès', 'On aura les versions 9:16 pour Instagram en même temps que le 16:9 ?', null, 'Lun. 15:02'], ['enc', 'Oui. Les formats 16:9, 9:16, 1:1 et 4:5 sont prévus à la livraison, le 4 mars. Les sous-titres français et anglais aussi.', [['Voir les formats', 'agOpen']], 'Lun. 15:02'], ['Claire', 'Parfait, on cale le plan média là-dessus.', null, 'Lun. 15:20']],
  gen: [['Claire', 'Bienvenue à Encore dans notre Slack. Vous pouvez lui poser vos questions sur le film directement ici ou dans #prod-le-miroir.', null, 'Ven. 09:00'], ['enc', 'Merci Claire. Je réponds avec les informations du projet, et je passe la main à Léa quand une réponse engage la production.', null, 'Ven. 09:01']],
  lea: [['Léa', 'Claire, je vous envoie le contrat de cession de droits ce soir. Dites-moi si votre juridique a des remarques.', null, 'Mar. 09:31'], ['Claire', 'Merci Léa, je le transmets demain matin.', null, 'Mar. 09:40']],
  hugo: [['Hugo', 'Pour le plan 9, je pense garder la lumière basse, c\'est ce qui donne le côté intime. On en parle au prochain point ?', null, 'Mer. 18:12']],
  enc: [['enc', 'Bonjour Claire. Ici vous pouvez me poser vos questions en privé : planning, budget, droits, storyboard. Essayez un des boutons.', [['Où en est le film ?', 'agWhere'], ['Pourquoi ce montant ?', 'agBud'], ['Voir le storyboard', 'agStory']], 'Lun. 09:00']]
};
const AGU = {mkt: 1, lea: 1, hugo: 1};
function agShell() {
  const C = AGC(), c = C[agCh], it = k => { const x = C[k]; return `<div class="chn ${k === agCh ? 'on' : ''} ${AGU[k] && k !== agCh ? 'unr' : ''}" onclick="agGo('${k}')">${x.app ? '<span class="eapp">E</span>' : x.dm ? `<span class="dmav" style="background:${k === 'lea' ? '#a3121e' : '#4f78c4'}">${x.n.slice(0, 1)}</span>` : ''}${x.app || x.dm ? x.n : x.n}${AGU[k] && k !== agCh ? `<em>${AGU[k]}</em>` : ''}</div>`; };
  return `<aside><b class="ws">Maison Valcourt</b><div class="sec">Canaux</div>${['prod', 'mkt', 'gen'].map(it).join('')}<div class="sec">Messages privés</div>${['lea', 'hugo'].map(it).join('')}<div class="sec">Applications</div>${it('enc')}</aside>
    <main><div class="sh">${c.dm ? '' : ''}${c.n} <span class="mute sm">${c.who}</span></div><div class="sm2" id="slog">${c.log.map(agMsg).join('')}</div><div class="sin"><input id="sq" placeholder="Écrire ${c.dm ? 'à ' + c.n : 'dans ' + c.n}" onkeydown="if(event.key==='Enter')agAsk()"></div></main>`;
}
function agGo(k) { agCh = k; delete AGU[k]; const w = $('#slk'); if (!w) return; w.innerHTML = agShell(); const l = $('#slog'); l.scrollTop = l.scrollHeight; $('#sq').focus(); }
async function agWhere() { agPush(['Claire', 'Où en est le film ?']); await sleep(800); agPush(['enc', `Étape en cours : ${cur().t.toLowerCase()}. ${S.done.size} étapes sur 13 sont faites. Le tournage est prévu les 21 et 22 janvier, la livraison le 4 mars.`, [['Ouvrir mon espace', 'agOpen']]]); }
function agMsg(m) {
  const who = m[0] === 'enc' ? '<span class="eapp">E</span><b>Encore</b><span class="app">APP</span>' : `<span class="av" style="background:${({Hugo: "#4f78c4", "Léa": "#a3121e"})[m[0]] || "#c99a4b"}">${m[0].slice(0, 2).toUpperCase()}</span><b>${m[0]}</b>`;
  return `<div class="smsg"><div class="swho">${who}<span class="mute sm">${m[3] || now()}</span></div><div class="stx">${m[1]}</div>${m[2] ? `<div class="row" style="flex-wrap:wrap;margin-top:6px">${m[2].map(b => `<button class="sbtn" onclick="${b[1]}()">${b[0]}</button>`).join('')}</div>` : ''}</div>`;
}
function agPush(m) { m[3] = now(); AGC()[agCh].log.push(m); const l = $('#slog'); if (l) { l.insertAdjacentHTML('beforeend', agMsg(m)); l.scrollTop = l.scrollHeight; } }
async function agStory() { agPush(['Claire', 'Je peux voir le storyboard ?']); await sleep(800); agPush(['enc', `Le voici, 12 plans en prévisualisation.<div class="sbx">${SHOTS.slice(0, 6).map(s => `<div style="background-image:url(${IMG(s[0])});${s[3] || ''}"></div>`).join('')}</div>`, [['Valider dans mon espace', 'agOpen'], ['Demander un changement', 'agChange']]]); }
async function agBud() { agPush(['Claire', 'Pourquoi ce montant ?']); await sleep(800); agPush(['enc', `C'est la somme de ${BUD.reduce((a, c) => a + c.l.length, 0)} lignes et de la marge ${MARGE ? 'de 15 %' : 'de ' + eur(MARGIN(0))}. Les plus gros postes : équipe technique ${eur(budAmt(BUD[0]))}, matériel ${eur(budAmt(BUD[1]))} et post-production ${eur(budAmt(BUD[6]))}, et chaque ligne indique d\'où vient son chiffre.`, [['Voir le détail', 'agOpen']]]); }
async function agChange() { agPush(['Claire', 'Le plan 9 peut être plus lumineux ?']); await sleep(900); agPush(['enc', "C'est noté. J'en prépare une version plus lumineuse et je la soumets à Hugo avant qu'elle vous revienne."]); log('Claire Dumont', 'Demande de changement sur le plan 9', 'Slack'); }
function agOpen() { cTab = 'valider'; go(fp('espace')); }
async function agAsk() { const q = $('#sq').value.trim(); if (!q) return; $('#sq').value = ''; agPush(['Claire', esc(q)]); await sleep(900); const k = agCh;
  if (k === 'lea' || k === 'hugo') { agPush([k === 'lea' ? 'Léa' : 'Hugo', k === 'lea' ? 'Bien reçu, je regarde et je reviens vers vous dans la journée.' : 'Merci, je regarde ça avec l\'équipe image.']); return; }
  if (/budget|montant|prix|co[uû]t/i.test(q)) return agBud();
  if (/storyboard|plan/i.test(q)) return agStory();
  if (/o[uù] en|avance|planning|date|tournage|livr/i.test(q)) { agPush(['enc', `Étape en cours : ${cur().t.toLowerCase()}. Tournage les 21 et 22 janvier, livraison le 4 mars.`, [['Ouvrir mon espace', 'agOpen']]]); return; }
  agPush(['enc', "Bien reçu. Je le transmets à Léa et je vous réponds ici dès qu'elle a validé."]); }

/* ================= Encore, l'agent ================= */
const SUG = {
  crm: [["Qu'est-ce qui demande mon attention ?", 'Healthcare that remembers, pour Assort Health : le premier appel avec Jordan Lee commence. Seconde peau attend son concept.', ['Ouvrir Assort Health', "go('#/assort/concept/appel')"]], ['Brancher un nouvel outil', null, null, 'needTool()']],
  film: [['Où en est ce film ?', () => `Étape en cours : ${cur().t.toLowerCase()}. ${S.done.size} étapes sur 13 sont faites.`, null], ['Par où commencer ?', "Par l'appel avec la cliente, la première étape à gauche. Chaque étape faite ouvre la suivante.", ['Appel avec la cliente', "go(fp('appel'))"]]],
  appel: [["Lance l'appel", null, null, 'togglePlay()'], ["Qu'est-ce qui reste flou ?", "Deux choses n'ont pas été dites : le lieu de tournage et le nombre de jours. Je les signale en orange à l'étape suivante."]],
  paquet: [['Pourquoi ce montant ?', () => `C'est la somme des ${BUD.reduce((a, c) => a + c.l.length, 0)} lignes et de la marge ${MARGE ? 'de 15 %' : 'de ' + eur(MARGIN(0))}. Chaque ligne cite sa source : grille de salaires, tarif du loueur ou devis du labo.`]],
  accord: [['Pourquoi deux accords ?', "C'est la première règle d'Encore : rien ne part chez le client sans l'accord du réalisateur et de la productrice."]],
  loueurs: [['Comment tu as négocié ?', "J'ai envoyé la même liste aux trois loueurs, puis demandé un geste à chacun dans la limite de 15 % fixée par Léa."]],
  retours: [['Des retours contradictoires ?', "Raccourcir le début contredit une demande précédente de Claire, qui voulait garder toute l'arrivée dans l'escalier. Je le signale à Hugo avant le montage."]],
  compta: [['Pourquoi la marge est plus haute ?', 'Surtout grâce au loueur, 4 600 € économisés, et à une journée de régie en moins.']]
};
let sugKey = 'crm';
function setSugg(k) { sugKey = SUG[k] ? k : (view === 'film' ? 'film' : 'crm'); $('#sugg').innerHTML = SUG[sugKey].map((s, i) => `<button onclick="useSug(${i})">${s[0]}</button>`).join(''); }
function useSug(i) { const s = SUG[sugKey][i]; user(s[0]); if (s[3]) { new Function(s[3])(); return; } say(typeof s[1] === 'function' ? s[1]() : s[1], s[2]); }
function user(t) { $('#msgs').insertAdjacentHTML('beforeend', `<div class="m u">${esc(t)}</div>`); $('#msgs').scrollTop = 1e6; }
function say(t, btn) {
  const box = $('#msgs'), ty = document.createElement('div'); ty.className = 'm a typing'; ty.innerHTML = '<i></i><i></i><i></i>'; box.appendChild(ty); box.scrollTop = 1e6;
  if (!$('#chat').classList.contains('on')) $('#eDot').style.display = 'block';
  setTimeout(() => { ty.remove(); box.insertAdjacentHTML('beforeend', `<div class="m a">${t}${btn ? `<br><button class="btn sm" onclick="${btn[1]}">${btn[0]} →</button>` : ''}</div>`); box.scrollTop = 1e6; }, 600 + Math.min(900, t.length * 5));
}
function ask(e) {
  e.preventDefault(); const q = $('#q').value.trim(); if (!q) return; $('#q').value = ''; user(q);
  if (S.wantTool) { installTool(q.replace(/^(je veux |brancher |ajoute[rz]? )/i, '').replace(/^./, c => c.toUpperCase()).slice(0, 30)); return; }
  const n = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  if (/outil|brancher|connect/.test(n(q))) { needTool(); return; }
  if (window.agentSmart) { const r = agentSmart(q, n); if (r) { say(r[0], r[1]); return; } }
  const w = n(q).split(/\W+/).filter(x => x.length > 3); let best = null, sc = 0;
  Object.values(SUG).flat().forEach(s => { const k = w.filter(x => n(s[0]).includes(x)).length; if (k > sc) { sc = k; best = s; } });
  if (best && best[1]) say(typeof best[1] === 'function' ? best[1]() : best[1], best[2]);
  else say("Je m'en occupe et je le range dans le projet. Comme toujours, rien ne part sans l'accord de l'équipe.");
}
function toggleChat() { $('#chat').classList.toggle('on'); $('#eDot').style.display = 'none'; }

/* ================= Petits effets ================= */
let toastT;
function toast(t) { let el = $('#toast'); if (!el) { el = document.createElement('div'); el.id = 'toast'; document.body.appendChild(el); } el.textContent = t; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 3200); }
function modal(html, cls) { const m = $('#modal'); m.querySelector('.box').className = 'box ' + (cls || ''); m.querySelector('.mc').innerHTML = html; m.classList.add('on'); document.body.classList.add('noscroll'); }
function closeModal() { $('#modal').classList.remove('on'); document.body.classList.remove('noscroll'); }
function confetti() { for (let i = 0; i < 70; i++) { const c = document.createElement('div'); c.className = 'conf'; c.style.left = Math.random() * 100 + 'vw'; c.style.background = ['#a3121e', '#c99a4b', '#0b0b0b'][i % 3]; c.style.animationDuration = 2 + Math.random() * 2 + 's'; c.style.animationDelay = Math.random() * .4 + 's'; document.body.appendChild(c); setTimeout(() => c.remove(), 4800); } }


/* ================= Nouveau client, nouveau projet ================= */
const PAL = ['#c99a4b', '#4f9a72', '#d06a3c', '#4f78c4', '#8a63c9', '#b8506a', '#3f8f9a', '#7a7a3a'];
const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'client';
const SAVED = JSON.parse(localStorage.getItem('enc-ajouts') || '{"c":{},"f":[]}');
Object.assign(CLIENTS, SAVED.c); SAVED.f.forEach(x => FILMS.push(x));
const saveAdds = () => localStorage.setItem('enc-ajouts', JSON.stringify(SAVED));
const fld = (id, l, ph, type) => `<label class="fld"><span>${l}</span><input id="${id}" ${type ? `type="${type}"` : ''} placeholder="${ph}"></label>`;
const projFields = () => `<div class="fgrid">${fld('npT', 'Titre du projet', 'Ex. : Campagne de printemps')}${fld('npK', 'Type', 'Ex. : Film publicitaire, 30 s')}${fld('npB', 'Budget (€)', 'Ex. : 120 000')}${fld('npD', 'Livraison', 'Ex. : 15 mai')}</div>`;
function newClient() {
  modal(`<h3 class="serif">Nouveau client</h3><p class="mute sm mt2">Encore crée la fiche et range ses projets. Vous pourrez la compléter plus tard.</p>
    <div class="fgrid mt">${fld('ncN', 'Entreprise', 'Ex. : Maison Lumen')}${fld('ncK', 'Secteur', 'Ex. : Cosmétique')}${fld('ncW', 'Contact', 'Prénom et nom')}${fld('ncR', 'Fonction', 'Ex. : Directrice marketing')}</div>
    <p class="kick mt">Premier projet (facultatif)</p>${projFields()}
    <p class="err sm" id="nErr"></p><div class="row mt"><button class="btn dark" onclick="saveClient()">Créer le client</button><button class="btn" onclick="closeModal()">Annuler</button></div>`, 'form');
  setTimeout(() => $('#ncN').focus(), 50);
}
function addProject(c) {
  const t = $('#npT').value.trim(); if (!t) return null;
  const b = parseInt($('#npB').value.replace(/\D/g, ''), 10) || 0;
  const f = {id: slug(t) + '-' + Date.now().toString(36), t, c, k: $('#npK').value.trim() || 'Film publicitaire', img: 'sb-cour', b, due: $('#npD').value.trim() || 'À définir', st: 'run', n: 0, step: 'Premier appel à planifier'};
  FILMS.push(f); SAVED.f.push(f); return f;
}
function saveClient() {
  const n = $('#ncN').value.trim();
  if (!n) { $('#nErr').textContent = 'Indiquez au moins le nom de l\'entreprise.'; return; }
  let k = slug(n); while (CLIENTS[k]) k += '-2';
  const mois = new Date().toLocaleDateString('fr-FR', {month: 'long', year: 'numeric'});
  CLIENTS[k] = SAVED.c[k] = {n, k: $('#ncK').value.trim() || 'Secteur à préciser', col: PAL[Object.keys(CLIENTS).length % PAL.length], who: $('#ncW').value.trim() || 'Contact à préciser', role: $('#ncR').value.trim() || 'À préciser', since: mois};
  const f = addProject(k); saveAdds(); closeModal();
  log('Vous', `Nouveau client créé : ${n}${f ? `, avec le projet « ${f.t} »` : ''}`, 'Clients');
  go('#/c/' + k); toast(`${n} est ajouté à vos clients.`);
}
function newProject(c) {
  modal(`<h3 class="serif">Nouveau projet pour ${CLIENTS[c].n}</h3>${projFields()}<p class="err sm" id="nErr"></p><div class="row mt"><button class="btn dark" onclick="saveProject('${c}')">Créer le projet</button><button class="btn" onclick="closeModal()">Annuler</button></div>`, 'form');
  setTimeout(() => $('#npT').focus(), 50);
}
function saveProject(c) {
  const f = addProject(c); if (!f) { $('#nErr').textContent = 'Indiquez au moins le titre du projet.'; return; }
  saveAdds(); closeModal(); log('Vous', `Nouveau projet créé : ${f.t}`, CLIENTS[c].n); buildCRM(c); toast(`Projet « ${f.t} » créé.`);
}
