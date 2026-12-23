/* encore.ai : deux projets démo complets, Le Miroir et Healthcare that remembers (Assort Health). */
const VARS = ['SHOTS', 'SHOTLIST', 'PDT', 'BUD', 'CALL', 'CALLDUR', 'CHAPS', 'FACTS', 'NOTES', 'BUILD', 'LIGHTS', 'CREW', 'LOUEURS', 'RUSH', 'DEMO_CM', 'FMTS', 'SPENT', 'V1DUR', 'TAKES', 'AV', 'MARGE', 'MARGIN', 'CUR', 'AUDIO_SRC', 'V1IMG', 'PROMPT', 'MAILSUBJ', 'TICKET', 'RECAP', 'SCEN', 'BUDNOTE', 'mailTxt'];
const DATA = {miroir: {}};
VARS.forEach(k => { DATA.miroir[k] = eval(k); });
DATA.miroir.MAP = [];

const L = (n, c) => [n, c];
const A = {
  CUR: '$', V1IMG: 'as-7', V1DUR: 132, MARGE: 0, MARGIN: ht => 55000,
  PROMPT: 'in a modern American healthcare setting, natural light',
  MAILSUBJ: 'Healthcare that remembers, Facteur Humain : demande de devis matériel',
  TICKET: {n: 'Uber', who: 'Karim', d: '14 juillet, 6 h 40', cat: 'Régie, transports', m: 38},
  AV: {Jordan: ['JL', '#8a63c9'], Hugo: ['HB', '#4f78c4'], 'Léa': ['LM', '#a3121e'], Vous: ['V', '#555']},
  SHOTS: [
    ['as-1', 'La patiente en attente', 'Une jeune femme attend au téléphone près de la fenêtre. La musique d’attente tourne en boucle.', '', 'a young woman with locs on the phone by a window with blinds, waiting on hold'],
    ['as-2', "La musique d'attente", 'Son bureau, le téléphone en haut-parleur, le compteur d’attente qui défile.', '', 'a desk with a laptop and a phone on speaker, seen over the shoulder of a woman'],
    ['as-3', 'Il répète son histoire', 'Un homme âgé raconte son genou pour la troisième fois.', '', 'an older man in a suit talking on a phone, tired'],
    ['as-4', 'Le quartier', 'La rue calme d’un quartier résidentiel.', '', 'a quiet residential street with small houses and parked cars'],
    ['as-5', "L'accueil débordé", 'L’accueillante de la clinique, les papiers, le fax qui ne s’arrête pas.', '', 'an overwhelmed clinic receptionist holding papers at a front desk'],
    ['as-6', 'Les post-it', 'Des dizaines de post-it collés sur les écrans de l’accueil.', '', 'computer monitors covered with sticky notes at a clinic front desk'],
    ['as-7', "La salle d'attente", 'Une femme seule dans la salle d’attente. L’accueil est fermé.', '', 'a woman sitting alone on chairs in an empty waiting room with wood panels'],
    ['as-8', 'La mère inquiète', 'Une mère et sa fille : le rendez-vous chez le pédiatre attend depuis septembre.', '', 'a mother holding her young daughter at home, worried'],
    ['as-9', 'Le rappel', 'Un père et son fils en salle d’attente. Le téléphone sonne enfin.', '', 'an older father and his adult son sitting in a waiting room'],
    ['as-10', 'La joie', 'Un enfant qui rit dans le jardin.', '', 'a laughing toddler outdoors in a garden'],
    ['as-11', 'Le rendez-vous', 'La médecin sourit à sa patiente.', '', 'a doctor smiling at a patient across a desk'],
    ['as-12', "Toute l'équipe", "Toute l'équipe réunie devant le siège. Le logo apparaît : Healthcare that remembers.", '', 'a large group of people standing together in front of an office building']
  ],
  SHOTLIST: {
    1: [['A', 'Plan rapproché', 'Fixe, 50 mm', 'Elle attend au téléphone, près de la fenêtre'], ['B', 'Gros plan', 'Épaule, 85 mm', 'Son regard qui se lasse']],
    2: [['A', 'Plan moyen', 'Fixe, 35 mm', 'Le bureau, le téléphone en haut-parleur'], ['B', 'Insert', 'Fixe, 100 mm macro', 'L’écran : 12 min d’attente']],
    4: [['A', 'Plan large', 'Fixe, 24 mm', 'La rue du quartier, maisons basses']],
    3: [['A', 'Plan rapproché', 'Fixe, 50 mm', 'Il raconte son genou pour la troisième fois'], ['B', 'Insert', 'Fixe, 85 mm', 'La main sur le téléphone']],
    5: [['A', 'Plan moyen', 'Steadicam, 35 mm', 'L’accueillante, les papiers, le fax'], ['B', 'Gros plan', 'Fixe, 85 mm', 'Le fax qui ne s’arrête pas']],
    6: [['A', 'Insert', 'Glissière, 50 mm', 'Les post-it sur les écrans']],
    7: [['A', 'Plan large', 'Fixe, 32 mm', 'Seule dans la salle d’attente vide']],
    9: [['A', 'Plan moyen', 'Fixe, 35 mm', 'Père et fils, le téléphone sonne enfin'], ['B', 'Gros plan', 'Fixe, 85 mm', 'Le sourire du père']],
    8: [['A', 'Plan rapproché', 'Épaule, 50 mm', 'La mère, sa fille dans les bras'], ['B', 'Contrechamp', 'Fixe, 85 mm', 'La fille qui regarde sa mère']],
    11: [['A', 'Champ-contrechamp', 'Fixe, 50 mm', 'La médecin sourit à sa patiente']],
    10: [['A', 'Plan moyen', 'Épaule, 35 mm', 'L’enfant qui rit dans le jardin'], ['B', 'Plan large', 'Fixe, 50 mm', 'La famille en fin d’après-midi']],
    12: [['A', 'Plan large', 'Drone, 24 mm', 'Toute l’équipe devant le siège'], ['B', 'Plan large', 'Fixe, 32 mm', 'Le logo et la phrase de fin']]
  },
  PDT: [
    {j: 'Jour 1, mardi 14 juillet', rows: [['6 h 30', 'Prêt à tourner, café', 0], ['7 h 00', 'Appartement, Mission District', [1, 2], 'Lumière douce du matin par les stores'], ['11 h 00', 'Rue du quartier', [4], 'Autorisation de tournage jusqu’à 13 h'], ['13 h 00', 'Déjeuner', 0], ['14 h 30', 'Maison du patient', [3], 'Intérieur jour'], ['18 h 30', 'Fin de journée', 0]]},
    {j: 'Jour 2, mercredi 15 juillet', rows: [['7 h 00', 'Prêt à tourner', 0], ['7 h 30', 'Clinique, accueil', [5, 6], 'Avant l’ouverture au public'], ['11 h 00', 'Clinique, salle d’attente', [7, 9], '8 vrais patients en figuration'], ['13 h 00', 'Déjeuner', 0], ['14 h 00', 'Clinique, cabinet et domicile', [8, 11], 'Vrais soignants'], ['19 h 00', 'Fin de journée', 0]]},
    {j: 'Jour 3, jeudi 16 juillet', rows: [['8 h 00', 'Prêt à tourner', 0], ['9 h 00', 'Jardin familial', [10], 'Lumière naturelle'], ['13 h 00', 'Déjeuner', 0], ['15 h 00', 'Parvis du siège d’Assort Health', [12], 'Toute l’équipe réunie, 120 personnes'], ['18 h 00', 'Fin de tournage', 0]]}
  ],
  BUD: [
    {id: 'equipe', n: 'Équipe technique, prestataire de San Francisco', src: 'Devis retenu du prestataire de production local, format AICP, sections A et B', l: [['Préparation : directeur de production local', 5, 1100], ['Préparation : 1er assistant réalisateur', 2, 1000], ['Préparation : directeur artistique', 3, 1200], ['Préparation : régisseur général', 2, 1000], ['Préparation : chargé de production', 4, 650], ['Préparation : styliste', 3, 850], ['Préparation : assistants de production', 2, 350], ['Tournage : directeur de production local', 3, 1100], ['Tournage : 1er assistant réalisateur', 3, 1000], ['Tournage : 2e assistant réalisateur', 3, 450], ['Tournage : 1er assistant caméra', 3, 935], ['Tournage : 2e assistant caméra', 3, 806], ['Tournage : DIT', 3, 500], ['Tournage : directeur artistique', 3, 1200], ['Tournage : chef électricien', 3, 914], ['Tournage : chef machiniste', 3, 914], ['Tournage : renforts électro et machino', 3, 2300], ['Tournage : opérateur steadicam', 3, 1900], ['Tournage : maquillage', 3, 1000], ['Tournage : styliste', 3, 850], ['Tournage : ingénieur du son', 3, 850], ['Tournage : assistants de production', 9, 350], ['Charges sociales américaines', 1, 12600], ['Heures supplémentaires, provision', 1, 6600]]},
    {id: 'materiel', n: 'Matériel caméra, machinerie, lumière', src: 'Section I du devis retenu, ramenée à trois jours', l: [['Package Alexa 35, optiques zoom', 3, 4200], ['Lumière', 3, 3300], ['Machinerie', 3, 2000], ['Camion et groupe électrogène', 3, 1050], ['Disques et supports', 1, 150]]},
    {id: 'lieux', n: 'Lieux de tournage et repérages', src: 'Sections C et D du devis retenu', l: [['Repérages, vols et hôtels de la préparation', 1, 3200], ['Lieux, 4 décors', 1, 13500], ['Permis de tournage et sécurité', 1, 3500]]},
    {id: 'casting', n: 'Casting, interprétation, costumes', src: 'Rendu de compte d’un tournage comparable, section E du devis retenu', l: [['Directrice de casting', 1, 3250], ['Rôle principal', 1, 2000], ['Second rôle', 1, 600], ['Voix off', 1, 580], ['Vrais soignants et patients, figuration', 18, 200], ['Accessoires et costumes', 1, 7500]]},
    {id: 'regie', n: 'Régie, voyages, hébergement', src: 'Rendu de compte d’un tournage comparable', l: [['Vols Paris – San Francisco', 8, 700], ['Hôtels, nuits', 30, 230], ['Repas, transports et frais sur place, carte de production', 1, 11450], ['Frais bancaires et de change', 1, 200]]},
    {id: 'post', n: 'Postproduction', src: 'Tarifs des prestataires habituels', l: [['Montage, étalonnage, studio', 1, 20600], ['Enregistrement et mixage de la voix off', 1, 520], ['Musique, droits', 1, 15000], ['Graphisme et logo animé', 1, 5000]]},
    {id: 'decl', n: 'Déclinaisons réseaux', src: 'Tarifs des prestataires habituels', l: [['Versions 60 s, 30 s, 15 s et 6 s', 4, 1500], ['Sous-titres', 1, 1500]]},
    {id: 'real', n: 'Réalisation et production', src: 'Contrat type, assurance et frais du prestataire', l: [['Réalisateur, forfait', 1, 24000], ['Directeur de production France, jours', 10, 1100], ['Frais du directeur de production', 1, 1050], ['Assurance production', 1, 5000], ['Frais du prestataire américain, 10 %', 1, 15400], ['Imprévus', 1, 15793]]}
  ],
  LANG: 'en',
  LIGHTS: [['recap', 'Récap', null], ['scenario', 'Scénario', ['Les lieux de tournage n’ont pas été évoqués pendant l’appel.', 'Encore propose San Francisco : un appartement, une clinique, un jardin et le parvis du siège.', 'Valider la proposition']], ['story', 'Storyboard', null], ['budget', 'Budget', ['Le nombre de jours de tournage n’a pas été donné.', 'Encore a compté trois jours de tournage, d’après les 12 plans et les lieux.', 'Valider trois jours']]],
  RECAP: ['Campagne de marque, lancement le 1er septembre.', 'Un film manifeste de 2 minutes, et des déclinaisons courtes pour les réseaux.', 'Idée : « Healthcare that remembers ». Les patients en attente, les accueils débordés, et l’agent d’Assort qui répond et n’oublie rien.', 'De vrais soignants plutôt que des comédiens. Fin sur toute l’équipe réunie devant le siège.', 'Budget de production d’environ 300 000 $ (258 000 €), notre marge de 55 000 $ (47 300 €) en plus.', 'Storyboard attendu dès demain.'],
  SCEN: 'Une jeune femme attend au téléphone, la même musique d’attente tourne en boucle. Un homme âgé raconte son genou pour la troisième fois. À la clinique, l’accueillante croule sous les papiers, les post-it couvrent les écrans, le fax ne s’arrête pas. Une mère n’a pas pu prendre rendez-vous chez le pédiatre depuis septembre. Puis une voix calme répond : l’agent d’Assort rappelle, se souvient de tout et propose jeudi. Un enfant rit dans un jardin, une médecin sourit à sa patiente. Dernier plan : toute l’équipe d’Assort réunie devant le siège. « Healthcare that remembers. »',
  BUDNOTE: () => 'Budget de production annoncé par Jordan : 300 000 $, soit environ 258 000 €. Notre marge de 55 000 $ (environ 47 300 €) s’ajoute, comme convenu.',
  CREW: [
    ['ines', 'Inès Kader', 'Cheffe opératrice', '#4f78c4', [['7 h 00', 'Appartement', 'Alexa Mini LF, optiques 35, 50 et 85 mm'], ['7 h 30', 'Clinique', 'Steadicam pour l’accueil, moniteur client'], ['15 h 00', 'Siège', 'Drone et 24 mm pour le plan d’équipe']], 1],
    ['tom', 'Tom Leroy', 'Chef machiniste', '#4f9a72', [['6 h 30', 'Appartement', 'Stores occultants, cubes'], ['7 h 30', 'Clinique', 'Steadicam, gilet et bras'], ['15 h 00', 'Siège', 'Praticable pour la hauteur']], 0],
    ['sami', 'Sami Chérif', 'Chef électricien', '#d06a3c', [['6 h 30', 'Appartement', '2 panneaux LED derrière les stores'], ['11 h 00', 'Salle d’attente', 'Néons de la clinique remplacés par des LED'], ['15 h 00', 'Siège', 'Réflecteurs, lumière naturelle']], 0],
    ['marion', 'Marion Petit', 'Cheffe décoratrice', '#c99a4b', [['6 h 00', 'Appartement', 'Bureau, téléphone, plantes'], ['7 h 00', 'Clinique', 'Post-it sur les écrans, dossiers, fax']], 0],
    ['julie', 'Julie Morel', 'Costumière', '#8a63c9', [['6 h 30', 'Loges', 'Tenues des patients, couleurs chaudes']], 0],
    ['nadia', 'Nadia Benali', 'Coiffure et maquillage', '#b04a7a', [['6 h 30', 'Loges', 'Maquillage très naturel pour les vrais soignants']], 0]
  ],
  LOUEURS: [['A', 'Mike', 'San Francisco', 3800, 'Essais caméra sur place'], ['B', 'Jen', 'Oakland', 2400, 'Livraison incluse'], ['C', 'Carlos', 'Los Angeles', 3100, 'Transport en plus']],
  RUSH: [[1, 'La patiente en attente', 'as-1', 12, 9], [5, "L'accueil débordé", 'as-5', 9, 6], [12, "Toute l'équipe", 'as-12', 6, 4]],
  DEMO_CM: [{t: 4, txt: 'Raccourcis la musique d’attente au début.', z: null}, {t: 58, txt: 'Rends la salle d’attente plus chaleureuse.', z: {x: 4, y: 12, w: 46, h: 76}}],
  FMTS: [['16:9', 'Film manifeste, 2 min', 'as-12'], ['9:16', 'Stories et Reels', 'as-1'], ['1:1', 'Fil des réseaux', 'as-10'], ['4:5', 'Publicité réseaux', 'as-7']],
  SPENT: {materiel: -3800, lieux: -1200, regie: -2600},
  TAKES: {},
  mailTxt: l => `Bonjour ${l[1]},\n\nFacteur Humain produit « Healthcare that remembers », un film de marque de 2 minutes pour Assort Health, réalisé par Hugo Berthier.\nNous tournons du mardi 14 au jeudi 16 juillet à San Francisco. Enlèvement le 13 juillet au soir, retour le 17 juillet au matin.\n\nVoici notre liste de matériel. Pourriez-vous nous envoyer votre meilleur devis d'ici vendredi ?\n\n${MAT.l.map(x => `- ${x[0]}, ${x[1]} jour${x[1] > 1 ? 's' : ''}`).join('\n')}\n\nMerci beaucoup,\nLéa Marchand, productrice`
};
A.LANGS = {
  en: {
    CALL: [
      ['Léa', 0.7, 7.75, "Hi Jordan, thanks for making the time. Hugo is with me, he'll direct the film. We're recording this call for our notes, is that okay?"],
      ['Jordan', 9.03, 1.53, 'Sure, no problem at all.'],
      ['Jordan', 10.82, 8.42, "So, we're launching our brand campaign on September first. We want a two minute manifesto film, plus short cutdowns for social."],
      ['Jordan', 19.42, 10.78, 'The idea is simple: healthcare that remembers. Patients stuck on hold, front desks overwhelmed, and our AI agent that finally picks up, and never forgets.'],
      ['Hugo', 30.56, 6.44, 'So real people, real moments, not a product demo. Do you see actors, or real clinic staff?'],
      ['Jordan', 37.37, 6.05, "Real staff, if we can. And we'd love to end on our whole team, all together, outside the office."],
      ['Léa', 43.92, 2.24, 'Love that. What budget do you have in mind?'],
      ['Jordan', 46.56, 3.09, 'Around three hundred thousand dollars for production.'],
      ['Léa', 50.21, 4.2, "We'll send a detailed budget, line by line, with our margin on top."],
      ['Jordan', 54.97, 2.11, 'Perfect. Could we see a storyboard this week?'],
      ['Hugo', 57.77, 1.19, "You'll have it tomorrow."],
      ['Jordan', 59.61, 1.58, 'Amazing, thank you both.']
    ],
    CALLDUR: 61.98,
    CHAPS: [[0.0, 'Présentations', 'Léa présente l’équipe et annonce l’enregistrement'], [10.8, 'Le lancement', 'La cliente donne la date de lancement, le 1er septembre, et le format : un film de 2 minutes'], [19.4, "L'idée", 'Healthcare that remembers : les patients en attente, l’agent qui répond'], [30.6, 'Le casting', 'De vrais soignants, et toute l’équipe à la fin'], [43.9, 'Le budget', 'Environ 300 000 $ de production, soit 258 000 €'], [55.0, 'La suite', 'Storyboard attendu dès demain']],
    FACTS: [['sortie', 'Lancement le 1er septembre', 19.3], ['duree', 'Un film manifeste de 2 minutes, et ses déclinaisons', 19.3], ['objet', 'Idée : « Healthcare that remembers »', 30.2], ['support', 'De vrais soignants, pas de comédiens', 43.4], ['budget', 'Budget : environ 300 000 $, soit 258 000 €', 49.7]],
    NOTES: [[30.2, 'Pas de démo produit : des moments vrais.'], [49.7, 'Ajouter notre marge de 55 000 $ en plus des 300 000 $ (environ 47 300 € et 258 000 €).']],
    BUILD: [[19.3, [], []], [30.2, [1, 2, 5, 7], []], [37.0, [3, 8], ['casting']], [43.4, [12], ['lieux']], [49.7, [4, 6], ['equipe', 'materiel', 'regie']], [54.4, [9, 10], ['post', 'decl', 'real']], [58.4, [11], []]],
  },
  fr: {
    CALL: [
      ['Léa', 0.7, 7.91, "Bonjour Jordan, merci de prendre le temps. Hugo est avec moi, c'est lui qui réalisera le film. On enregistre l'appel pour nos notes, ça vous va ?"],
      ['Jordan', 9.19, 1.77, "Oui, bien sûr, aucun problème."],
      ['Jordan', 11.21, 8.4, "Alors, on lance notre campagne de marque le premier septembre. On voudrait un film manifeste de deux minutes, et des versions courtes pour les réseaux."],
      ['Jordan', 19.8, 9.3, "L'idée est simple : une santé qui se souvient. Des patients en attente au téléphone, des accueils débordés, et notre agent IA qui répond enfin, et qui n'oublie jamais."],
      ['Hugo', 29.46, 7.22, "Donc de vraies personnes, de vrais moments, pas une démo produit. Vous voyez des comédiens, ou de vrais soignants ?"],
      ['Jordan', 37.06, 5.37, "De vrais soignants, si possible. Et on aimerait finir sur toute notre équipe, réunie devant nos bureaux."],
      ['Léa', 42.93, 2.13, "Très bien. Vous avez un budget en tête ?"],
      ['Jordan', 45.45, 2.66, "Environ trois cent mille dollars pour la production."],
      ['Léa', 48.68, 4.11, "On vous envoie un budget détaillé, ligne par ligne, avec notre marge en plus."],
      ['Jordan', 53.34, 2.44, "Parfait. On pourrait voir un storyboard cette semaine ?"],
      ['Hugo', 56.47, 0.99, "Vous l'aurez demain."],
      ['Jordan', 58.11, 1.58, "Super, merci à tous les deux."]
    ],
    CALLDUR: 60.49,
    CHAPS: [[0.0, 'Présentations', 'Léa présente l’équipe et annonce l’enregistrement'], [11.2, 'Le lancement', 'La cliente donne la date de lancement, le 1er septembre, et le format : un film de 2 minutes'], [19.8, "L'idée", 'Healthcare that remembers : les patients en attente, l’agent qui répond'], [29.5, 'Le casting', 'De vrais soignants, et toute l’équipe à la fin'], [42.9, 'Le budget', 'Environ 300 000 $ de production, soit 258 000 €'], [53.3, 'La suite', 'Storyboard attendu dès demain']],
    FACTS: [['sortie', 'Lancement le 1er septembre', 19.6], ['duree', 'Un film manifeste de 2 minutes, et ses déclinaisons', 19.6], ['objet', 'Idée : « Healthcare that remembers »', 29.1], ['support', 'De vrais soignants, pas de comédiens', 42.5], ['budget', 'Budget : environ 300 000 $, soit 258 000 €', 48.2]],
    NOTES: [[29.1, 'Pas de démo produit : des moments vrais.'], [48.2, 'Ajouter notre marge de 55 000 $ en plus des 300 000 $ (environ 47 300 € et 258 000 €).']],
    BUILD: [[19.6, [], []], [29.1, [1, 2, 5, 7], []], [36.7, [3, 8], ['casting']], [42.5, [12], ['lieux']], [48.2, [4, 6], ['equipe', 'materiel', 'regie']], [52.8, [9, 10], ['post', 'decl', 'real']], [57.4, [11], []]],
  }
};
A.LANGS.en.AUDIO_SRC = 'audio/appel-assort-en.mp3'; A.LANGS.fr.AUDIO_SRC = 'audio/appel-assort-fr.mp3';
Object.assign(A, A.LANGS.en);
A.BUD.forEach(c => { c.base = c.l.reduce((a, x) => a + x[1] * x[2], 0); });
A.MAP = [
  ['Un film publicitaire de 45 secondes autour d\'un miroir, sortie le 4 mars.', 'Un film manifeste de 2 minutes et ses déclinaisons, lancement le 1er septembre.'],
  ['Un film de 45 secondes, sortie le 4 mars', 'Un film manifeste de 2 minutes, lancement le 1er septembre'],
  ['Un objet, le miroir, tourné en pellicule 16 mm', 'De vrais soignants, pas de comédiens'],
  ['commence le storyboard et le budget.</p>', 'commence le storyboard et le budget.</p>'],
  ['Claire Dumont', 'Jordan Lee'], ['Claire', 'Jordan'], ['CD</span>', 'JL</span>'], ['>CL</span>', '>JL</span>'], ['data-v="Claire"', 'data-v="Jordan"'],
  ['Maison Valcourt', 'Assort Health'], ['prod-le-miroir', 'prod-assort'], ['#/miroir', '#/assort'],
  ['du Miroir', 'du film'], ['Le Miroir', 'Healthcare that remembers'],
  ['21 et 22 janvier', '14 au 16 juillet'], ['4 mars', '1er septembre'],
  ['Hôtel particulier, Paris 7e', 'San Francisco, 5 lieux'], ['8 h 41', '6 h 02'], ['17 h 28', '20 h 33'],
  ['Directrice de la marque', 'Responsable de la marque'], ['Le plan 9 peut être plus lumineux ?', 'Le plan 7 peut être plus chaleureux ?'], ['sur le plan 9', 'sur le plan 7']
];
DATA.assort = A;
const T = s => { const m = (DATA[S.film] || {}).MAP || []; if (!m.length || typeof s !== 'string') return s; return m.reduce((a, [x, y]) => a.split(x).join(y), s); };

/* Changer de projet */
const AUD = {};
function loadFilm(id) {
  if (S && S.film === id) return;
  if (!DATA[id]) { const f = FILMS.find(x => x.id === id); if (!f) return; if (audio) audio.pause();
    if (!ST[id]) { ST[id] = fresh(); ST[id].film = id; const n = f.st === 'done' ? 13 : (f.n || 0); STAGES.slice(0, n).forEach(st => ST[id].done.add(st.id)); ST[id].journal = []; }
    S = ST[id]; audio = null; agLog = null; return; }
  if (audio) audio.pause();
  VARS.forEach(k => { const v = DATA[id][k]; eval(`${k} = v`); });
  MAT = BUD.find(c => c.id === 'materiel');
  DAY1 = PDT[0].rows.filter(r => Array.isArray(r[2])).flatMap(r => r[2].flatMap(n => (SHOTLIST[n] || []).map(x => ({id: n + x[0], n, dec: r[1], h: r[0], v: x[1]}))));
  if (!ST[id]) { ST[id] = fresh(); ST[id].film = id; if (id === 'assort') ST[id].journal = [['09:02', 'Encore', 'Projet « Healthcare that remembers » ouvert à partir du mail d’Assort Health', 'Gmail'], ['09:15', 'Léa Marchand', 'Appel de brief planifié avec Jordan Lee', 'Agenda'], ['09:16', 'Encore', "L'enregistrement est annoncé aux participants", 'Règle']]; }
  S = ST[id]; audio = AUD[id] || null; agLog = null; crewSel = 'ines'; pdtHi = 0;
  if (id === 'assort') genStoryboard();
}

/* Les textes s'adaptent au projet ouvert */
Object.keys(SCENES).forEach(k => { const f = SCENES[k]; SCENES[k] = () => T(f()); });
['overview', 'modal', 'toast', 'buildClient', 'buildAgent'].forEach(n => {
  const f = window[n];
  if (n === 'overview') window.overview = (...a) => T(f(...a));
  else if (n === 'modal') window.modal = (h, c) => f(T(h), c);
  else if (n === 'toast') window.toast = t => f(T(t));
  else window[n] = (...a) => { f(...a); const el = host(n === 'buildClient' ? 'cspace' : 'agentv'); el.innerHTML = T(el.innerHTML); };
});
{ const f = log; window.log = (w, a, s) => f(T(w), T(a), s); }
{ const f = say; window.sayRaw = f; window.say = (t, b) => f(view === 'film' || /client|agent/.test(location.hash) ? T(t) : t, b && (view === 'film' ? [T(b[0]), T(b[1])] : b)); }
{ const f = buildProject; window.buildProject = sid => { f(sid); const c = $('#stage .crumbs'); if (c) c.innerHTML = T(c.innerHTML); }; }

/* Storyboard Assort : images générées par l'IA, gardées dans le navigateur */
let genOn = false;
async function genStoryboard() {
  for (const s of A.SHOTS) { const k = 'enc1-' + s[0], v = localStorage.getItem(k); if (v && !GEN[s[0]]) setGen(s[0], v); }
  if (genOn) return; genOn = true;
  for (const s of A.SHOTS) {
    if (GEN[s[0]]) continue;
    try {
      const r = await fetch(RELAIS + '/image', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({prompt: `Grey 3D clay render storyboard frame, smooth faceless mannequin figures, untextured matte grey materials, minimalist previz set, soft studio light, wide 16:10 composition: ${s[4]}, ${A.PROMPT}`})});
      const d = await r.json(); if (!r.ok || !d.image) break;
      const small = await shrink(d.image);
      try { localStorage.setItem('enc1-' + s[0], small); } catch (e) {}
      setGen(s[0], small);
    } catch (e) { break; }
  }
  genOn = false;
  if (A.SHOTS.some(s => !GEN[s[0]]) && (genStoryboard.n = (genStoryboard.n || 0) + 1) < 3) setTimeout(genStoryboard, 6000);
}
function shrink(src) { return new Promise(res => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = 480; c.height = 300; const x = c.getContext('2d'); const k = Math.max(480 / im.width, 300 / im.height), w = im.width * k, h = im.height * k; x.filter = 'grayscale(1)'; x.drawImage(im, (480 - w) / 2, (300 - h) / 2, w, h); res(c.toDataURL('image/jpeg', .72)); }; im.onerror = () => res(src); im.src = src; }); }
function setGen(n, data) {
  const old = `img/${n}.svg`; GEN[n] = data;
  $$(`[style*="${old}"]`).forEach(e => { e.style.backgroundImage = `url(${data})`; });
  $$(`img[src="${old}"]`).forEach(e => { e.src = data; });
}

/* Démarrage */
S.film = 'miroir';
for (const s of A.SHOTS) { const v = localStorage.getItem('enc1-' + s[0]); if (v) GEN[s[0]] = v; }
setTimeout(() => genStoryboard(), 2500);
setSugg('crm'); route();
setTimeout(() => { $('#intro').classList.add('gone'); const v = view; view = 'x'; sayRaw('Bonjour. Deux projets ont besoin de vous : Le Miroir pour Maison Valcourt, et Healthcare that remembers pour Assort Health. Le premier appel commence.', ['Ouvrir l’appel Assort Health', "go('#/assort/appel')"]); view = v; }, 1600);

/* Langue de l'appel (Assort : anglais d'origine, version française) */
function setLang(l) {
  const d = DATA[S.film]; if (!d || !d.LANGS || d.LANG === l) return;
  Object.assign(d, d.LANGS[l]); d.LANG = l;
  ['CALL', 'CALLDUR', 'CHAPS', 'FACTS', 'NOTES', 'BUILD', 'AUDIO_SRC'].forEach(k => { const v = d[k]; eval(`${k} = v`); });
  if (audio) audio.pause(); audio = null; AUD[S.film] = null;
  rerender(); toast(l === 'en' ? 'Appel en anglais, la version d’origine.' : 'Appel en français.');
}
