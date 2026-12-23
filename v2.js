/* ================= Encore V2 : des espaces de travail reliés, au lieu de 13 étapes =================
   Réunion du 23/12 avec Ilann et Jonathan : concept, storyboard, budget, production (tournage réel)
   et postproduction. Les validations vivent dans chaque livrable, rien n'est clôturé pour de bon. */

const SPACES = [
  {id: 'concept', t: 'Concept', d: "L'appel, les notes et les vocaux deviennent les textes du film."},
  {id: 'storyboard', t: 'Storyboard', d: 'Les plans du film, à retravailler puis à faire valider.'},
  {id: 'budget', t: 'Budget', d: 'Budget client, budget réel et marge, avec ses versions.'},
  {id: 'production', t: 'Production', d: 'Avant le tournage : plan de travail, équipe, loueurs. Après : rushes, retours et livraison.'}
];
const SUBS = {
  concept: [['textes', 'Les textes du film'], ['entrees', 'Ce qui les nourrit']],
  budget: [['budget', 'Budget'], ['versions', 'Versions'], ['frais', 'Notes de frais'], ['cloture', 'Clôture']],
  production: [['plan', 'Plan de travail'], ['chefs', 'Équipe'], ['loueurs', 'Loueurs'], ['rushes', 'Rushes'], ['retours', 'Versions et retours'], ['livraison', 'Livraison']]
};
/* Les anciennes adresses d'étapes mènent au bon espace */
const OLD = {post: ['production', 'rushes'], appel: ['concept', 'appel'], paquet: ['storyboard'], accord: ['storyboard'], claire: ['storyboard'], plan: ['production', 'plan'], chefs: ['production', 'chefs'], loueurs: ['production', 'loueurs'], plateau: ['production', 'plan'], tickets: ['budget', 'frais'], rushes: ['production', 'rushes'], retours: ['production', 'retours'], livraison: ['production', 'livraison'], compta: ['budget', 'cloture']};
const MODE = f => f.mode || (f.id === 'peau' ? 'gen' : 'real');
const spacesOf = f => SPACES;
const subsOf = k => k === 'production' && MODE(FL()) === 'gen' ? SUBS.production.filter(x => ['retours', 'livraison'].includes(x[0])) : SUBS[k];
const MODES = {real: ['Tournage réel', 'Concept, storyboard, budget, puis la production du tournage à la livraison.'], gen: ['Projet génératif', "Sans tournage : les images et les plans sont générés par l'IA. La production se limite aux versions et à la livraison."]};
let SP = '', SUB = '';

/* État V2 du projet ouvert */
function V() {
  if (!S.v2) {
    const f = FILMS.find(x => x.id === S.film), demo = DEMO.includes(f.id);
    S.v2 = {val: {}, edit: {}, deliv: demo ? ['concept', 'intention', 'deroule', 'vo'] : [], entries: demo ? null : [], shots: null, marge: demo && !MARGE && MARGIN ? (h => MARGIN(h) / h * 100)(BUD.reduce((x, c) => x + c.l.reduce((y, l) => y + l[1] * l[2], 0), 0)) : Math.round((MARGE || .15) * 100), vers: [], q: {}, gen: !demo && !f.n ? 0 : 1};
    if (!demo && f.n) { S.v2.deliv = ['concept', 'intention', 'deroule']; ['concept', 'storyboard', 'budget'].forEach((k, i) => { if (f.n >= [2, 4, 4][i]) S.v2.val[k] = 4; }); if (f.st === 'done') S.v2.val.production = 4; }
    if (demo && f.st === 'done') { SPACES.forEach(x => { S.v2.val[x.id] = 4; }); S.v2.deliv = ['concept', 'intention', 'deroule', 'scenario', 'vo', 'prod']; (DQ[f.id] || []).forEach(q => { S.v2.q[q[0]] = q[2][0]; }); S.v2.vers = [['V2', 'Après négociation avec le loueur B', 221260, 'Validée par Claire le 12 févr.']]; }
  }
  return S.v2;
}
const isDemo = () => DEMO.includes(S.film);
const FL = () => FILMS.find(x => x.id === S.film);
const CLI = () => (CLIENTS[FL().c].who || 'Client').split(' ')[0];

/* ---------- Entrées et textes du concept ---------- */
const ENTRIES = {
  miroir: [
    ['appel', 'Appel avec Claire', 'Visio, 1 min 15, enregistrement annoncé', 'Visio'],
    ['mail', 'Mail de brief de Maison Valcourt', 'Lundi 09:02, une pièce jointe', 'Gmail'],
    ['vocal', 'Vocal de Hugo après l’appel', '0:42, WhatsApp', 'WhatsApp'],
    ['notes', 'Notes de Léa', 'Ajoutées à la main', 'Notes']
  ],
  assort: [
    ['appel', 'Call with Jordan', 'Visio, 1 min 05, enregistrement annoncé', 'Visio'],
    ['mail', 'Mail de brief d’Assort Health', 'Lundi 09:02, la vidéo de référence jointe', 'Gmail'],
    ['vocal', 'Vocal de Hugo après l’appel', '0:38, WhatsApp', 'WhatsApp'],
    ['notes', 'Notes de Léa', 'Ajoutées à la main', 'Notes']
  ]
};
const ENTRYTXT = {
  miroir: {mail: "Bonjour Léa,\n\nPour le centenaire de la collection, nous aimerions un film court autour du miroir de la maison. Sortie le 4 mars, surtout pour les réseaux. Je vous joins le moodboard.\n\nClaire Dumont, Maison Valcourt", vocal: "« Je repense à l'appel. Le miroir doit être filmé comme un personnage, presque un témoin. On commence vide, on finit avec elle dedans. Et je veux du 16 mm, même si c'est plus long à préparer. »", notes: "Claire hésite sur la pellicule, prévoir des essais caméra.\nBudget sensible : la prévenir avant tout dépassement de l'enveloppe de 200 000 €.\nPas de voix off pour l'instant, à confirmer."},
  assort: {mail: "Hi Léa,\n\nWe launch our brand campaign on September 1st. We want a two-minute manifesto and short cutdowns. Real people, no product demo. Reference video attached.\n\nJordan Lee, Assort Health", vocal: "« On tient le sujet : des patients qui attendent, et quelqu'un qui se souvient d'eux. Pas de démo produit, des vrais soignants si possible. Je veux de la lumière naturelle. »", notes: "Budget de production 300 000 $ (258 000 €), marge fixe de 55 000 $ en plus.\nTournage à San Francisco, trois jours en juillet.\nDéclinaisons courtes pour les réseaux."}
};
const DLIST = [['concept', 'Concept'], ['intention', "Note d'intention"], ['deroule', 'Déroulé'], ['scenario', 'Scénario'], ['vo', 'Voix off'], ['prod', 'Note de production']];
function dText(k) {
  const v = V(), f = FL();
  if (v.edit[k] != null) return v.edit[k];
  const shots = v2Shots();
  if (k === 'deroule') return shots.map((s, i) => `${i + 1}. ${s.t}. ${s.d}`).join('\n');
  if (!isDemo()) {
    const b = (v.entries.find(e => e[0] === 'texte') || [])[3] || '';
    const g = MODE(f) === 'gen';
    return {concept: `${f.t}. ${b ? b.split(/[.!?]/)[0] + '.' : f.k + '.'} Un film qui tient sur une idée simple, posée dès le premier plan.`,
      intention: `Je veux un film ${g ? 'entièrement généré, mais' : ''} sensible et précis, où chaque plan sert l'idée de départ. Peu de mouvements, une lumière douce, du temps pour regarder.`,
      scenario: `Ouverture sur le décor, vide. Le sujet entre dans le champ. Le film se resserre sur un détail, puis s'ouvre sur le titre.`,
      vo: `« Certaines choses ne se racontent pas. Elles se regardent. »`,
      prod: g ? "Projet génératif : pas de tournage. Prévoir deux jours de génération d'images et de plans, un jour d'animation et le montage." : "Tournage d'une journée, petite équipe. Lieu à repérer, matériel standard."}[k] || '';
  }
  const A = S.film === 'assort';
  return {
    concept: A ? "Healthcare that remembers. Des patients qui attendent et quelqu'un qui se souvient d'eux. Un manifeste de deux minutes, sans démo produit, avec de vrais soignants." : RECAP.join(' '),
    intention: A ? "Je veux filmer l'attente comme un temps réel, pas comme un décor. Caméra à hauteur de patient, lumière naturelle, des visages qui ne jouent pas. L'agent IA n'apparaît jamais à l'écran : on ne voit que ce qu'il change pour les gens." : "Le miroir est un personnage. Il est là avant tout le monde et il reste après. Je veux le filmer en 16 mm, avec la lumière du matin, comme un témoin qui attend qu'on le regarde. On commence avec un salon vide et on finit avec elle dans le reflet.",
    scenario: SCEN,
    vo: A ? "« Every patient has a story. The best care remembers it. »\nEn français : « Chaque patient a une histoire. Le meilleur soin s'en souvient. »" : "« Depuis cent ans, il regarde. Il a vu passer les saisons, les gestes, les mains. Aujourd'hui, c'est à vous qu'il sourit. »",
    prod: A ? "Trois jours de tournage à San Francisco, du 14 au 16 juillet. Équipe locale, loueurs américains, budget converti en euros." : "Deux jours de tournage les 21 et 22 janvier, dans un hôtel particulier. Pellicule 16 mm, essais caméra à prévoir. Équipe de 14 personnes."
  }[k];
}
const DQ = {miroir: [['vo', 'La voix off est-elle dite par une narratrice ou par la comtesse de Valcourt ?', ['Une narratrice', 'La comtesse']], ['deroule', 'Le titre arrive-t-il sur le dernier plan ou en carton noir ?', ['Sur le dernier plan', 'En carton noir']]], assort: [['vo', 'La voix off reste-t-elle en anglais sur la version française ?', ['Oui, sous-titrée', 'Non, doublée']]]};

/* ---------- Storyboard modifiable ---------- */
function v2Shots() {
  const v = V();
  if (!v.shots) v.shots = isDemo() ? SHOTS.map((s, i) => ({i, img: s[0], st: s[3] || '', t: s[1], d: S.sbTxt[i] || s[2]})) : [];
  return v.shots;
}
const GENIMG = ['sb-miroir', 'sb-salon', 'sb-escalier', 'sb-profil', 'sb-couloir', 'sb-cour', 'sb-radiateurs', 'sb-sac'];

/* ---------- Validations attachées au livrable ---------- */
const VSTEP = ['À faire valider', "Envoyé à l'équipe", "Validé par l'équipe", 'Envoyé au client', 'Validé par le client'];
function valBar(k) {
  const v = V(), s = v.val[k] || 0, c = CLI();
  const dot = (ok, n, r) => `<span class="vp ${ok ? 'ok' : ''}"><i>${ok ? '✓' : ''}</i>${n}<small>${r}</small></span>`;
  const act = s === 0 ? `<button class="btn sm dark" onclick="vAsk('${k}')">Demander l'avis de l'équipe</button>`
    : s === 1 ? `<span class="sm mute">En attente de Hugo et Léa…</span>`
    : s === 2 ? `<button class="btn sm red" onclick="vSend('${k}')">Envoyer à ${c}</button>`
    : s === 3 ? `<span class="sm mute">${c} relit depuis son espace…</span>`
    : `<button class="btn sm" onclick="vReopen('${k}')">Modifier, nouvelle version</button>`;
  return `<div class="vbar"><div class="vflow">${dot(s >= 2 || (s === 1 && v.hugo), 'Hugo', 'Réalisation')}${dot(s >= 2, 'Léa', 'Production')}<span class="varr">→</span>${dot(s >= 4, c, 'Client')}</div><span class="vst s${s}">${VSTEP[s]}</span>${act}<button class="btn sm ghost" onclick="vShare('${k}')">Partage</button></div>`;
}
function vAsk(k) {
  const v = V(); v.val[k] = 1; v.hugo = 0; log('Vous', `Avis demandé à Hugo et Léa : ${spName(k)}`, 'Slack'); toast('Hugo et Léa sont notifiés sur Slack.'); v2Render();
  setTimeout(() => { v.hugo = 1; if (SP === k) v2Render(); toast(`Hugo a validé : ${spName(k)}.`); }, 1600);
  setTimeout(() => { v.val[k] = 2; v.hugo = 0; log('Léa Marchand', `${spName(k)} validé par l'équipe`, 'Encore'); if (SP === k) v2Render(); v2Nav(); toast(`Léa a validé. Vous pouvez l'envoyer à ${CLI()}.`); }, 3200);
}
function vSend(k) {
  const v = V(); v.val[k] = 3; log('Vous', `${spName(k)} envoyé à ${CLI()}`, 'Espace client'); toast(`${CLI()} reçoit un lien vers son espace, sans compte à créer.`); v2Render(); v2Nav();
  setTimeout(() => { v.val[k] = 4; log(FULLN[CLI()] || CLI(), `${spName(k)} validé`, 'Espace client'); if (SP === k) v2Render(); v2Nav(); toast(`${CLI()} a validé : ${spName(k)}.`); navBadge && navBadge(); }, 3500);
}
function vReopen(k) { const v = V(); v.val[k] = 0; log('Vous', `${spName(k)} rouvert, la version validée reste archivée`, 'Encore'); toast('Nouvelle version ouverte. La version validée reste archivée.'); v2Render(); v2Nav(); }
const spName = k => ({concept: 'Concept', storyboard: 'Storyboard', budget: 'Budget', production: 'Production', post: 'Production'})[k] || k;
function vShare(k) {
  const c = CLIENTS[FL().c];
  const ppl = [['Léa Marchand', 'Production', 'Peut modifier'], ['Hugo Berthier', 'Réalisation', 'Peut modifier'], [c.who, c.n, k === 'budget' ? 'Voit le budget client' : 'Peut commenter et valider'], ['Comptabilité', 'Facteur Humain', k === 'budget' ? 'Voit le budget réel' : 'Aucun accès']];
  modal(`<div class="kick">Partage</div><h3 class="serif">${spName(k)}</h3><p class="sm mute">Comme dans un document partagé : chacun voit ce dont il a besoin. Le client n'a pas de compte, il reçoit un lien.</p>
  <table class="bt mt2">${ppl.map((p, i) => `<tr><td><b>${p[0]}</b><small class="mute" style="display:block">${p[1]}</small></td><td class="n"><select onchange="toast('Droit modifié pour ${p[0].replace(/'/g, '')}.')">${['Peut modifier', 'Peut commenter et valider', 'Voit le budget client', 'Voit le budget réel', 'Aucun accès'].map(o => `<option ${o === p[2] ? 'selected' : ''}>${o}</option>`).join('')}</select></td></tr>`).join('')}</table>
  <div class="row mt"><button class="btn dark" onclick="navigator.clipboard&&navigator.clipboard.writeText(clientLink());toast('Lien client copié.')">Copier le lien client</button><button class="btn" onclick="closeModal()">Fermer</button></div>`);
}

/* ---------- Le projet : colonne de gauche ---------- */
function spState(k) {
  const v = V(), s = v.val[k] || 0;
  if (s >= 4) return ['ok', 'Validé'];
  if (s >= 1) return ['wait', 'En validation'];
  if (k === 'concept') return v.deliv.length ? ['draft', 'Brouillon'] : ['empty', 'À commencer'];
  if (k === 'storyboard') return v2Shots().length ? ['draft', 'Brouillon'] : ['empty', 'À commencer'];
  if (k === 'budget') return (isDemo() || FL().b) ? ['draft', 'Brouillon'] : ['empty', 'À commencer'];
  return ['empty', 'À venir'];
}
function v2Nav() {
  const el = $('#steps'); if (!el) return;
  const f = FL(), m = MODE(f), sp = spacesOf(f), okN = sp.filter(s => spState(s.id)[0] === 'ok').length;
  el.innerHTML = `<a class="ptitle" href="#/${f.id}"><span class="thumb" style="background-image:url(${COVER(f, 600)})"></span><span><b>${f.t}</b><small>${CLIENTS[f.c].n}</small></span></a>
  <span class="mchip ${m}">${MODES[m][0]}</span>
  <div class="spbar">${sp.map(s => `<i class="${spState(s.id)[0]}"></i>`).join('')}</div><p class="sm mute spn">${okN} espace${okN > 1 ? 's' : ''} validé${okN > 1 ? 's' : ''} sur ${sp.length}</p>
  <div class="act">Espaces de travail</div>
  ${sp.map(s => { const st = spState(s.id); return `<a class="si2 ${SP === s.id ? 'sel' : ''}" href="#/${f.id}/${s.id}"><span class="sd2 ${st[0]}"></span><span><b>${s.t}</b><small>${st[1]}</small></span></a>`; }).join('')}
  <div class="act">Autour du projet</div>
  ${PTABS.filter(t => t[0]).map(t => `<a class="si2 tab ${PT === t[0] ? 'sel' : ''}" href="#/${f.id}/${t[0]}"><span><b>${t[1]}</b></span></a>`).join('')}`;
}

/* ---------- Routeur du projet ---------- */
window.buildProject = function (sid) {
  const f = FL(), c = CLIENTS[f.c];
  if (OLD[sid] && isDemo()) { location.replace(`#/${f.id}/${OLD[sid][0]}${OLD[sid][1] ? '/' + OLD[sid][1] : ''}`); return; }
  if (OLD[sid]) { location.replace(`#/${f.id}/${OLD[sid][0]}`); return; }
  const parts = location.hash.replace(/^#\/?/, '').split('/');
  $('#proj').innerHTML = `<div class="pgrid"><aside class="snav v2" id="steps"></aside><main class="stage" id="stage"></main></div>`;
  $('#proj').dataset.f = f.id;
  SP = SPACES.some(s => s.id === sid) && spacesOf(f).some(s => s.id === sid) ? sid : '';
  SUB = parts[2] || '';
  PT = PTABS.some(t => t[0] && t[0] === sid) ? sid : '';
  open = '';
  V(); v2Nav();
  const name = SP ? spName(SP) : PT ? PTABS.find(t => t[0] === PT)[1] : '';
  const crumbs = `<div class="crumbs"><a href="#/">Projets</a><i>/</i><a href="#/c/${f.c}">${c.n}</a><i>/</i>${name ? `<a href="#/${f.id}">${f.t}</a><i>/</i><span>${name}</span>` : `<span>${f.t}</span>`}</div>`;
  if (PT) { if (!isDemo()) { $('#stage').innerHTML = T(crumbs) + `<div class="card"><b>${name}</b><p class="mute sm">Cet onglet se remplit dès que le projet a son premier échange. Pour la démonstration, ouvrez Le Miroir ou Assort Health.</p></div>`; return; }
    $('#stage').innerHTML = T(crumbs) + '<div id="ptab"></div>'; ({slack: buildAgent, espace: buildClient, historique: buildJournal})[PT](); return; }
  $('#stage').innerHTML = T(crumbs) + '<div id="v2b"></div>';
  v2Render();
};
function v2Render() {
  const b = $('#v2b'); if (!b) return;
  const y = scrollY;
  b.innerHTML = T(SP ? spHead() + ({concept: spConcept, storyboard: spBoard, budget: spBudget, production: spProd})[SP]() : v2Overview());
  if (window._after) { const a = window._after; window._after = null; a(); }
  scrollTo(0, y);
}
function spHead() {
  const s = SPACES.find(x => x.id === SP), subs = subsOf(SP), f = FL();
  const sub = curSub();
  return `<div class="sphead"><div><div class="kick">${MODES[MODE(f)][0]}</div><h2 class="serif">${s.t}</h2><p class="mute">${s.id === 'production' && MODE(f) === 'gen' ? 'Versions du film, retours du client et livraison.' : s.d}</p></div></div>
  ${['concept', 'storyboard', 'budget'].includes(SP) ? valBar(SP) : ''}
  ${subs ? `<div class="subt">${subs.map((x, i) => `${SP === 'production' && x[0] === (subs.find(y => ['rushes', 'retours'].includes(y[0])) || [])[0] ? `<span class="subg">${MODE(f) === 'gen' ? '' : 'Après le tournage'}</span>` : SP === 'production' && i === 0 && MODE(f) === 'real' ? '<span class="subg">Avant le tournage</span>' : ''}<a class="${x[0] === sub ? 'on' : ''}" href="#/${f.id}/${SP}/${x[0]}">${x[1]}</a>`).join('')}</div>` : ''}`;
}
const curSub = () => { const subs = subsOf(SP); if (!subs) return ''; if (subs.some(x => x[0] === SUB)) return SUB; return SP === 'concept' && SUB ? 'entrees' : subs[0][0]; };

/* Une ancienne étape affichée dans un espace : sans verrou, sans étape suivante */
function legacy(id) {
  if (!isDemo()) return `<div class="card"><b>À venir pour ce projet</b><p class="mute sm">Cet espace se remplira quand le projet arrivera à cette partie. Pour la démonstration complète, ouvrez Le Miroir ou Assort Health.</p></div>`;
  const k = STAGES.findIndex(s => s.id === id);
  if (id !== 'appel') STAGES.slice(0, k).forEach(s => S.done.add(s.id));
  const ix = x => STAGES.findIndex(s => s.id === x);
  if (k >= ix('claire') && !S.sent) S.sent = '10:12'; if (k > ix('claire')) S.claire = 1; if (k > ix('plan')) S.plan = 1; if (k > ix('rushes')) S.monteur = 1;
  open = id;
  window._after = () => { (AFTER[id] || (() => {}))(); $$('#pb [onclick*="fp("]').forEach(e => { if (/go\(fp\('(\w+)'\)\)/.test(e.getAttribute('onclick') || '')) { const t = RegExp.$1; if (OLD[t]) e.setAttribute('onclick', `go('#/${S.film}/${OLD[t][0]}${OLD[t][1] ? '/' + OLD[t][1] : ''}')`); } }); };
  return `<div id="pb" class="legacy">${SCENES[id]()}</div>`;
}
{ const _ns = navStages; window.navStages = () => { if ($('#steps.v2')) v2Nav(); else _ns(); }; }

/* ---------- Vue d'ensemble du projet ---------- */
function v2Overview() {
  const f = FL(), c = CLIENTS[f.c], sp = spacesOf(f);
  const props = isDemo() ? [['Client', c.who], ['Réalisateur', 'Hugo Berthier'], ['Productrice', 'Léa Marchand'], ['Budget', eur(budTot()) + ' HT'], ['Livraison', f.due]] : [['Client', c.who], ['Type', f.k], ['Livraison', f.due]];
  const next = sp.find(s => spState(s.id)[0] !== 'ok') || sp[sp.length - 1];
  return `<div class="shead"><h2>${f.t}</h2><p class="mute">${c.n}. ${f.k}. ${MODES[MODE(f)][1]}</p></div>
  <div class="props">${props.map(p => `<div><span>${p[0]}</span><b>${p[1]}</b></div>`).join('')}</div>
  <div class="card next"><div><div class="kick">Là où on en est</div><b class="serif">${next.t}</b><p class="mute sm">${spState(next.id)[1]}. ${next.d}</p></div><button class="btn red" onclick="go('#/${f.id}/${next.id}')">Ouvrir →</button></div>
  <div class="spgrid">${sp.map(s => { const st = spState(s.id); return `<a href="#/${f.id}/${s.id}" class="spc"><span class="sd2 ${st[0]}"></span><b>${s.t}</b><small>${st[1]}</small><p class="sm mute">${s.d}</p></a>`; }).join('')}</div>
  <p class="sm mute mt">Les espaces se nourrissent dans les deux sens : modifier le déroulé met à jour le storyboard, et un budget validé garde sa version même si le concept change.</p>`;
}

/* ---------- Espace Concept ---------- */
function spConcept() {
  const v = V(), s = curSub(), f = FL();
  if (s === 'entrees' || SUB === 'appel' || SUB === 'mail' || SUB === 'vocal' || SUB === 'notes') return conceptEntries();
  const qs = (DQ[S.film] || []).filter(q => !v.q[q[0]] && v.deliv.includes(q[0]));
  const free = DLIST.filter(d => !v.deliv.includes(d[0]));
  if (!v.deliv.length) return `<div class="empty2"><b class="serif">Aucun texte pour l'instant</b><p class="mute">Ajoutez d'abord ce que vous savez du projet : un brief collé, un vocal, un mail. Encore en tire les textes que vous choisissez.</p><div class="row"><a class="btn dark" href="#/${f.id}/concept/entrees">Ajouter une entrée</a>${v.entries.length ? `<button class="btn red" onclick="genDeliv()">Générer les textes</button>` : ''}</div></div>`;
  const pre = isDemo() && !S.done.has('appel') ? `<div class="card prec"><div><b>L'appel avec ${CLI()} n'a pas encore eu lieu</b><p class="sm mute">Ces textes partent du mail de brief. Encore les complète pendant l'appel, puis vous les retravaillez ici.</p></div><a class="btn red" href="#/${f.id}/concept/appel">Ouvrir l'appel</a></div>` : '';
  return pre + `${qs.length ? `<div class="qcard"><b>Encore a ${qs.length === 1 ? 'une question' : qs.length + ' questions'} avant d'aller plus loin</b>${qs.map(q => `<div class="qq"><span>${q[1]}</span><span class="row">${q[2].map(a => `<button class="btn sm" onclick="answerQ('${q[0]}','${a.replace(/'/g, '’')}')">${a}</button>`).join('')}</span></div>`).join('')}</div>` : ''}
  <div class="dgrid">${v.deliv.map(k => { const d = DLIST.find(x => x[0] === k); return `<div class="dcard" id="d-${k}"><div class="row sp"><b>${d[1]}</b><span class="row" style="gap:6px">${k === 'deroule' && v.edit.deroule == null ? '<span class="tag">Relié au storyboard</span>' : ''}${v.edit[k] != null ? '<span class="tag">Modifié à la main</span>' : '<span class="tag ai">Proposé par Encore</span>'}</span></div>
    <div class="dtxt" contenteditable="true" spellcheck="false" onblur="saveD('${k}',this.innerText)">${esc(dText(k))}</div>
    <div class="row dact"><input placeholder="Retravailler : plus court, plus poétique…" onkeydown="if(event.key==='Enter')rework('${k}',this.value)"><button class="btn sm" onclick="rework('${k}',this.previousElementSibling.value)">Retravailler</button><button class="btn sm ghost" onclick="dropD('${k}')">Retirer</button></div></div>`; }).join('')}</div>
  ${free.length ? `<div class="addd"><span class="sm mute">Ajouter un texte</span>${free.map(d => `<button class="btn sm" onclick="addD('${d[0]}')">+ ${d[1]}</button>`).join('')}</div>` : ''}`;
}
function conceptEntries() {
  const v = V(), f = FL(), list = isDemo() ? ENTRIES[S.film] : v.entries.map((e, i) => [e[0] + i, e[1], e[2], e[0] === 'texte' ? 'Texte' : 'Vocal', e[3]]);
  const sel = SUB === 'entrees' ? '' : SUB;
  const body = !sel ? (!isDemo() && list.length && !v.deliv.length ? `<div class="card prec"><div><b>Encore peut rédiger les textes à partir de ${list.length > 1 ? 'ces entrées' : 'cette entrée'}</b><p class="sm mute">Concept, note d'intention, déroulé et voix off, plus un premier storyboard. Vous gardez la main sur tout.</p></div><button class="btn red" onclick="genDeliv()">Générer les textes</button></div>` : !list.length ? `<p class="mute sm">Commencez par ajouter ce que vous savez du projet : un brief collé, un mail, un vocal.</p>` : `<p class="mute sm">Choisissez une entrée pour la lire. Tout ce qui est ici nourrit les textes du concept, le storyboard et le budget.</p>`)
    : sel === 'appel' ? legacy('appel')
    : `<div class="card"><div class="kick">${(list.find(e => e[0] === sel) || [])[3] || ''}</div><b class="serif" style="font-size:22px">${(list.find(e => e[0] === sel) || [])[1] || ''}</b>${sel === 'vocal' ? `<div class="vocal mt2"><button class="btn sm dark" onclick="this.textContent=this.textContent==='▶ Écouter'?'❚❚ Pause':'▶ Écouter';toast('Lecture du vocal (démo)')">▶ Écouter</button><span class="wave">${Array.from({length: 38}, (_, i) => `<i style="height:${6 + Math.abs(Math.sin(i * 1.7)) * 18}px"></i>`).join('')}</span><span class="sm mute">Transcrit par Encore</span></div>` : ''}<p class="pre mt2">${esc((ENTRYTXT[S.film] || {})[sel] || (list.find(e => e[0] === sel) || [])[4] || '')}</p></div>`;
  return `<div class="ent"><div class="entl">${list.map(e => `<a class="${sel === e[0] ? 'on' : ''}" href="#/${f.id}/concept/${e[0]}"><span class="src">${e[3]}</span><b>${e[1]}</b><small>${e[2]}</small></a>`).join('')}
    <button class="addb" onclick="$('#addent').classList.toggle('on');$('#entT').focus()"><b>+ Ajouter une entrée</b><small>Texte collé, mail ou vocal</small></button></div>
    <div class="addent" id="addent"><textarea id="entT" rows="3" placeholder="Collez un brief, un mail ou vos notes"></textarea><div class="row"><button class="btn sm dark" onclick="addEntry()">Ajouter</button><button class="btn sm" onclick="addVocal()">Enregistrer un vocal</button></div></div>
    <div class="entr">${body}</div></div>`;
}
function addEntry() { const t = ($('#entT').value || '').trim(); if (!t) { toast('Collez un texte avant d’ajouter.'); return; } const v = V(); if (isDemo()) { ENTRIES[S.film].push(['n' + ENTRIES[S.film].length, t.slice(0, 40) + (t.length > 40 ? '…' : ''), 'Ajouté à l’instant', 'Texte']); ENTRYTXT[S.film]['n' + (ENTRIES[S.film].length - 1)] = t; } else v.entries.push(['texte', t.slice(0, 40) + (t.length > 40 ? '…' : ''), 'Ajouté à l’instant', t]); log('Vous', 'Entrée ajoutée au concept', 'Concept'); toast('Entrée ajoutée. Encore en tient compte dans les textes.'); if (!isDemo() && !v.deliv.length) { window._after = null; } v2Render(); v2Nav(); }
function addVocal() { const v = V(), t = 'Vocal de Hugo : « On garde une lumière douce, peu de mouvements, et on finit sur un détail. »'; if (isDemo()) { ENTRIES[S.film].push(['v' + ENTRIES[S.film].length, 'Vocal enregistré', '0:12, transcrit', 'Vocal']); ENTRYTXT[S.film]['v' + (ENTRIES[S.film].length - 1)] = t; } else v.entries.push(['vocal', 'Vocal enregistré', '0:12, transcrit', t]); toast('Vocal enregistré et transcrit (démo).'); v2Render(); }
function genDeliv() { const v = V(); v.deliv = ['concept', 'intention', 'deroule', 'vo']; if (MODE(FL()) === 'real') v.deliv.push('prod'); if (!v2Shots().length) genShots(6, true); log('Encore', 'Textes du concept générés à partir des entrées', 'Concept'); toast('Encore a rédigé les textes et un premier storyboard.'); go(`#/${S.film}/concept`); v2Render(); v2Nav(); }
function saveD(k, t) { const v = V(); if (t.trim() === dText(k).trim()) return; v.edit[k] = t; if (k === 'deroule') syncFromDeroule(t); log('Vous', `${DLIST.find(d => d[0] === k)[1]} modifié`, 'Concept'); if ((v.val.concept || 0) >= 2) { v.val.concept = 0; toast('Texte modifié : la validation est à refaire.'); } v2Nav(); }
function syncFromDeroule(t) { const sh = v2Shots(); t.split('\n').forEach((l, i) => { const m = l.match(/^\d+\.\s*([^.]+)\.\s*(.*)$/); if (m && sh[i]) { sh[i].t = m[1]; sh[i].d = m[2]; } }); toast('Storyboard mis à jour à partir du déroulé.'); }
function rework(k, how) { const v = V(); how = (how || '').trim() || 'plus court'; const t = dText(k); const s = /court|serr/i.test(how) ? t.split(/(?<=[.!?»])\s+/).slice(0, Math.max(1, Math.ceil(t.split(/(?<=[.!?»])\s+/).length / 2))).join(' ') : /po[ée]t/i.test(how) ? t.replace(/\.\s*$/, '') + ". Comme une lumière qu'on n'attendait plus." : t + `\n(Retravaillé : ${how}.)`; v.edit[k] = s; log('Encore', `${DLIST.find(d => d[0] === k)[1]} retravaillé : ${how}`, 'Concept'); toast('Texte retravaillé. Vous pouvez encore le modifier à la main.'); v2Render(); }
function dropD(k) { const v = V(); v.deliv = v.deliv.filter(x => x !== k); toast('Texte retiré. Vous pouvez le rajouter à tout moment.'); v2Render(); v2Nav(); }
function addD(k) { const v = V(); v.deliv.push(k); toast(`${DLIST.find(d => d[0] === k)[1]} ajouté par Encore.`); v2Render(); v2Nav(); }
function answerQ(k, a) { const v = V(); v.q[k] = a; if (k === 'vo') v.edit.vo = dText('vo') + `\nDite par : ${a.toLowerCase()}.`; else v.edit[k] = dText(k) + `\nTitre : ${a.toLowerCase()}.`; log('Vous', `Réponse à Encore : ${a}`, 'Concept'); toast('Réponse prise en compte dans le texte.'); v2Render(); }

/* ---------- Espace Storyboard ---------- */
function spBoard() {
  const sh = v2Shots(), f = FL(), g = MODE(f) === 'gen', vo = V().deliv.includes('vo') ? dText('vo').split('\n')[0] : '';
  if (!sh.length) return `<div class="empty2"><b class="serif">Pas encore de plans</b><p class="mute">Encore peut proposer un premier découpage à partir du concept. Vous gardez la main sur chaque plan.</p><div class="row"><button class="btn red" onclick="genShots(6)">Proposer un storyboard</button><button class="btn" onclick="addShot()">Ajouter un plan vide</button></div></div>`;
  return `<div class="sbtool"><span class="sm mute">${sh.length} plans${g ? ', tous générés par IA' : ''}. Cliquez un texte pour le modifier.</span><span class="row"><button class="btn sm" onclick="addShot()">+ Ajouter un plan</button><button class="btn sm" onclick="exportSB()">Exporter</button></span></div>
  ${vo ? `<p class="vol"><span class="tag">Voix off</span><em>${esc(vo)}</em></p>` : ''}
  <div class="sbgrid">${sh.map((s, i) => `<div class="sbk"><div class="sbim ${s.load ? 'load' : ''}" onclick="${isDemo() && s.i != null ? `openShot(${s.i})` : `zoomShot(${i})`}"><span class="sbpic" style="background-image:url(${IMG(s.img)});${s.st}"></span><span class="sbn">${i + 1}</span><span class="sbtag">${g || s.ai ? 'Généré par IA' : 'Prévisualisation'}</span></div>
    <b contenteditable="true" spellcheck="false" onblur="editShot(${i},'t',this.innerText)">${esc(s.t)}</b><p contenteditable="true" spellcheck="false" class="sm" onblur="editShot(${i},'d',this.innerText)">${esc(s.d)}</p>
    <div class="sbact"><button title="Régénérer l'image" onclick="regenShot(${i})">Régénérer</button><button title="Avancer" onclick="moveShot(${i},-1)" ${i ? '' : 'disabled'}>←</button><button title="Reculer" onclick="moveShot(${i},1)" ${i < sh.length - 1 ? '' : 'disabled'}>→</button><button title="Retirer" onclick="delShot(${i})">Retirer</button></div></div>`).join('')}</div>`;
}
function zoomShot(i) { const s = v2Shots()[i]; modal(`<div class="shotm"><div class="zimg"><div class="zi" style="background-image:url(${IMG(s.img)});${s.st}"></div><span class="pv">Généré par IA</span></div><div><div class="kick">Plan ${i + 1}</div><h3 class="serif">${esc(s.t)}</h3><p class="mute">${esc(s.d)}</p><div class="row mt2"><button class="btn red" onclick="closeModal();regenShot(${i})">Régénérer ce plan</button></div></div></div>`, 'wide'); }
function editShot(i, k, t) { const s = v2Shots()[i]; t = t.trim(); if (!t || s[k] === t) return; s[k] = t; if (s.i != null && k === 'd') S.sbTxt[s.i] = t; const v = V(); if (v.edit.deroule != null) v.edit.deroule = null; log('Vous', `Plan ${i + 1} modifié`, 'Storyboard'); toast('Plan modifié, le déroulé suit.'); if ((v.val.storyboard || 0) >= 2) { v.val.storyboard = 0; v2Nav(); } }
function regenShot(i) { const s = v2Shots()[i]; s.load = 1; v2Render(); setTimeout(() => { s.img = GENIMG[(GENIMG.indexOf(s.img) + 3) % GENIMG.length]; s.st = ['', 'transform:scaleX(-1)', 'background-size:150%'][Math.floor(Math.random() * 3)]; s.ai = 1; s.load = 0; log('Encore', `Plan ${i + 1} régénéré`, 'Storyboard'); if (SP === 'storyboard') v2Render(); toast(`Plan ${i + 1} régénéré.`); }, 1300); }
function moveShot(i, d) { const sh = v2Shots(), j = i + d; if (j < 0 || j >= sh.length) return; [sh[i], sh[j]] = [sh[j], sh[i]]; v2Render(); }
function delShot(i) { const sh = v2Shots(), s = sh.splice(i, 1)[0]; log('Vous', `Plan « ${s.t} » retiré`, 'Storyboard'); toast('Plan retiré.'); v2Render(); }
function addShot() { const sh = v2Shots(); sh.push({img: GENIMG[sh.length % GENIMG.length], st: '', t: 'Nouveau plan', d: 'Décrivez le plan, Encore génère l’image.', ai: 1}); v2Render(); v2Nav(); setTimeout(() => { const el = $$('.sbk'); if (el.length) el[el.length - 1].scrollIntoView({behavior: 'smooth', block: 'center'}); }, 50); }
function genShots(n, quiet) { const sh = v2Shots(), T2 = ['Ouverture', 'Le lieu', 'Le sujet entre', 'Le détail', 'Le regard', 'Le titre', 'La fin', 'Le geste']; for (let i = 0; i < n; i++) sh.push({img: GENIMG[i % GENIMG.length], st: '', t: T2[i], d: ['Plan large du décor, encore vide.', 'Le lieu se révèle, lumière douce.', 'Le sujet entre dans le champ.', 'Gros plan sur un détail qui raconte tout.', 'Un regard caméra, bref.', 'Le titre apparaît sur le dernier plan.', 'Fondu au noir.', 'Une main, un geste lent.'][i], ai: 1}); if (!quiet) { log('Encore', `Storyboard de ${n} plans proposé à partir du concept`, 'Storyboard'); toast('Storyboard proposé à partir du concept.'); v2Render(); v2Nav(); } }
function exportSB() { const sh = v2Shots(); modal(`<div class="kick">Exporter le storyboard</div><h3 class="serif">${FL().t}</h3><p class="sm mute">Choisissez ce qui accompagne les images.</p><div class="chkl mt2">${[['Textes des plans', 1], ['Voix off', V().deliv.includes('vo')], ['Déroulé', 1], ['Mention « prévisualisation »', 1]].map(x => `<label><input type="checkbox" ${x[1] ? 'checked' : ''}> ${x[0]}</label>`).join('')}</div><div class="row mt"><button class="btn dark" onclick="closeModal();toast('storyboard.pdf prêt, ${sh.length} plans (démo).')">Exporter en PDF</button><button class="btn" onclick="closeModal();toast('Lien de présentation copié (démo).')">Lien de présentation</button></div>`); }

/* ---------- Espace Budget ---------- */
function bBase() { if (isDemo()) return BUD.map(c => [c.id, c.n, budAmt(c), c.src]); const f = FL(), tot = f.b ? Math.round(f.b / 1.15) : 0, base = BUD.reduce((a, c) => a + c.base, 0); return tot ? BUD.map(c => [c.id, c.n, Math.round(c.base / base * tot / 10) * 10, 'Estimation à partir des projets passés']) : []; }
function spBudget() {
  const s = curSub(), v = V();
  if (s === 'frais') return legacy('tickets');
  if (s === 'cloture') return legacy('compta');
  const rows = bBase(), ht = rows.reduce((a, r) => a + r[2], 0), mg = Math.round(ht * v.marge / 100), real = Math.round(ht * .93);
  if (s === 'versions') return `<div class="card"><b>Versions du budget</b><p class="sm mute">Une modification ne remplace jamais une version : elle en crée une nouvelle, à côté.</p><table class="bt mt2"><tr class="th"><td>Version</td><td>Raison</td><td class="n">Total HT</td><td></td></tr>${[['V1', 'Après l’appel avec ' + CLI(), Math.round((ht + mg) * .97), 'Lundi 10:40'], ...v.vers.map(x => [x[0], x[1], x[2], x[3]]), ['En cours', 'Version de travail', ht + mg, 'Maintenant']].map(x => `<tr><td><b>${x[0]}</b><small class="mute" style="display:block">${x[3]}</small></td><td>${x[1]}</td><td class="n">${eur(x[2])}</td><td class="go">${x[0] === 'En cours' ? '' : `<a href="javascript:void 0" onclick="toast('Version ${x[0]} ouverte en lecture seule (démo).')">Voir</a>`}</td></tr>`).join('')}</table><div class="row mt2"><button class="btn dark" onclick="newVersion()">Créer une version maintenant</button></div></div>`;
  if (!rows.length) return `<div class="empty2"><b class="serif">Pas encore de budget</b><p class="mute">Encore l'estime à partir du concept, du storyboard et de vos projets passés. Chaque ligne dira d'où vient son prix.</p><button class="btn red" onclick="estimate()">Estimer le budget</button></div>`;
  return `<div class="bk"><div><span>Budget client HT</span><b>${eur(ht + mg)}</b><small>Ce que voit ${CLI()}</small></div><div><span>Budget réel prévu</span><b>${eur(real)}</b><small>Négociations des loueurs incluses</small></div><div><span>Marge</span><b class="okc">${eur(ht + mg - real)}</b><small>${Math.round((ht + mg - real) / (ht + mg) * 100)} % du budget client</small></div></div>
  <div class="card mt"><div class="row sp"><b>Marge de production</b><span class="sm"><b id="mgv">${Math.round(v.marge)} %</b> sur le budget</span></div><input type="range" min="5" max="25" value="${v.marge}" class="rng" oninput="$('#mgv').textContent=this.value+' %'" onchange="setMarge(this.value)"><p class="sm mute">La règle de la maison est de 15 % au moins. ${v.marge < 15 ? '<b class="warnc2">En dessous de la règle.</b>' : 'La règle est respectée.'}</p></div>
  <div class="card mt"><div class="row sp"><b>Postes</b><span class="sm mute">Budget client et budget réel, côte à côte. Cliquez un poste pour le détail.</span></div>
  <table class="bt mt2 b2"><tr class="th"><td>Poste</td><td class="n">Client</td><td class="n">Réel prévu</td><td class="n">Écart</td></tr>${rows.map(r => { const cl = Math.round(r[2] * (1 + v.marge / 100)), re = Math.round(r[2] * .93); return `<tr ${isDemo() ? `onclick="budDetail('${r[0]}')"` : ''}><td>${r[1]}<small>${r[3]}</small></td><td class="n">${eur(cl)}</td><td class="n">${eur(re)}</td><td class="n okc">+${eur(cl - re)}</td></tr>`; }).join('')}<tr class="tot"><td>Total HT</td><td class="n">${eur(ht + mg)}</td><td class="n">${eur(real)}</td><td class="n okc">+${eur(ht + mg - real)}</td></tr></table>
  ${isDemo() ? `<p class="sm mute mt2">${BUDNOTE()}</p>` : ''}</div>`;
}
function setMarge(x) { const v = V(); v.marge = +x; if (isDemo()) { MARGE = x / 100; } log('Vous', `Marge passée à ${x} %`, 'Budget'); toast(`Marge à ${x} %. Le budget client est recalculé.`); if ((v.val.budget || 0) >= 2) { v.val.budget = 0; v2Nav(); } v2Render(); }
function newVersion() { const v = V(), rows = bBase(), ht = rows.reduce((a, r) => a + r[2], 0); v.vers.push(['V' + (v.vers.length + 2), 'Version enregistrée à la main', Math.round(ht * (1 + v.marge / 100)), 'À ' + now()]); log('Vous', 'Nouvelle version du budget', 'Budget'); toast('Version enregistrée. La précédente reste intacte.'); v2Render(); }
function estimate() { const f = FL(); f.b = MODE(f) === 'gen' ? 48000 : 150000; log('Encore', 'Budget estimé à partir du concept et des projets passés', 'Budget'); toast('Budget estimé. Chaque ligne indique sa source.'); v2Render(); v2Nav(); }

/* ---------- Production et postproduction : les modules détaillés ---------- */
function spProd() { const s = curSub(); return (s !== 'plan' || MODE(FL()) === 'gen' ? '' : `<div class="todo2 card"><b>À faire cette semaine</b>${[['Envoyer le plan de travail à l’équipe', 'Léa', 'production/plan'], ['Confirmer les besoins de la directrice photo', 'Inès', 'production/chefs'], ['Choisir parmi les devis des loueurs', 'Léa', 'production/loueurs']].map(t => `<a href="#/${S.film}/${t[2]}"><i></i><span>${t[0]}</span><small>@${t[1]}</small></a>`).join('')}</div>`) + legacy(s); }

/* ---------- Accueil : les projets en cours, en bref ---------- */
let homeTab = 'projets';
const _crm = buildCRM;
window.buildCRM = function (ck) {
  if (ck) { _crm(ck); return; }
  const el = $('#crm'), run = FILMS.filter(f => f.st !== 'done'), done = FILMS.filter(f => f.st === 'done');
  const row = f => { const prevS = S; S = ST[f.id] || {film: f.id, done: new Set(), sbTxt: {}, journal: []}; const sp = spacesOf(f), st = sp.map(s => spState(s.id)), nx = sp.find((s, i) => st[i][0] !== 'ok'); const out = `<a class="hrow" href="#/${f.id}${nx ? '/' + nx.id : ''}"><span class="thumb" style="background-image:url(${COVER(f, 300)})"></span><span class="hr1"><b>${f.t}</b><small>${CLIENTS[f.c].n}, ${f.k.toLowerCase()}</small></span><span class="mchip ${MODE(f)}">${MODES[MODE(f)][0]}</span><span class="hsp">${sp.map((s, i) => `<span class="${st[i][0]}" title="${s.t} : ${st[i][1]}"><i></i>${s.t}</span>`).join('')}</span><span class="hnx">${nx ? `<small>Prochain</small>${nx.t}` : 'Tout est validé'}</span><span class="hdue"><small>Livraison</small>${f.due}</span></a>`; S = prevS; return out; };
  el.innerHTML = `<div class="page home2"><div class="ph1"><div><h1>Projets</h1><p class="mute">Ce qui avance, et l'espace où chaque projet en est.</p></div><button class="btn dark" onclick="newProj2()">+ Nouveau projet</button></div>
  <div class="seg"><button class="${homeTab === 'projets' ? 'on' : ''}" onclick="homeTab='projets';buildCRM()">En cours <b>${run.length}</b></button><button class="${homeTab === 'livres' ? 'on' : ''}" onclick="homeTab='livres';buildCRM()">Livrés <b>${done.length}</b></button><button class="${homeTab === 'clients' ? 'on' : ''}" onclick="homeTab='clients';buildCRM()">Clients <b>${Object.keys(CLIENTS).filter(k => FILMS.some(f => f.c === k)).length}</b></button></div>
  ${homeTab === 'clients' ? `<div class="hcl">${Object.entries(CLIENTS).filter(([k]) => FILMS.some(f => f.c === k)).map(([k, c]) => `<a href="#/c/${k}"><span class="av" style="background:${c.col}">${c.n.split(' ').map(w => w[0]).join('').slice(0, 2)}</span><span><b>${c.n}</b><small>${c.who}, ${FILMS.filter(f => f.c === k).length} projets</small></span></a>`).join('')}</div>`
    : `<div class="hlist">${(homeTab === 'livres' ? done : run).map(row).join('')}</div>`}</div>`;
};

/* ---------- Nouveau projet, à partir d'un modèle ---------- */
let npMode = 'real';
function newProj2(c) {
  modal(`<div class="kick">Nouveau projet</div><h3 class="serif">Quel type de projet ?</h3>
  <div class="tpl mt2">${Object.entries(MODES).map(([k, m]) => `<button class="${npMode === k ? 'on' : ''}" onclick="npMode='${k}';newProj2('${c || ''}')"><span class="tplv ${k}">${(k === 'real' ? ['Concept', 'Storyboard', 'Budget', 'Production'] : ['Concept', 'Storyboard', 'Budget', 'Livraison']).map(x => `<i>${x}</i>`).join('')}</span><b>${m[0]}</b><small>${m[1]}</small></button>`).join('')}</div>
  <label class="sm mute mt">Titre du projet</label><input id="np2t" placeholder="Par exemple : Lumière d'hiver">
  <label class="sm mute mt2">Client</label><select id="np2c">${Object.entries(CLIENTS).map(([k, x]) => `<option value="${k}" ${k === c ? 'selected' : ''}>${x.n}</option>`).join('')}</select>
  <p class="err sm" id="np2e"></p><div class="row mt"><button class="btn dark" onclick="saveProj2()">Créer le projet</button><button class="btn" onclick="closeModal()">Annuler</button></div>`, 'form');
}
function saveProj2() {
  const t = ($('#np2t').value || '').trim(), c = $('#np2c').value; if (!t) { $('#np2e').textContent = 'Donnez un titre au projet.'; return; }
  const id = 'p' + Date.now().toString(36);
  FILMS.push({id, t, c, k: npMode === 'gen' ? 'Film génératif' : 'Film publicitaire', img: GENIMG[FILMS.length % GENIMG.length], b: 0, due: 'À définir', st: 'run', n: 0, step: 'Concept à écrire', mode: npMode});
  closeModal(); toast(`Projet « ${t} » créé. Commencez par le concept.`); go(`#/${id}/concept/entrees`);
}
window.newProject = c => newProj2(c);

/* Le menu et les textes d'accueil */
/* Trois projets seulement : un livré complet, un en cours depuis l'appel, un génératif */
{ const keep = FILMS.filter(f => ['assort', 'miroir', 'peau'].includes(f.id)); FILMS.length = 0; FILMS.push(...keep);
  Object.assign(FILMS.find(f => f.id === 'miroir'), {st: 'done', n: 13, due: 'Livré le 4 mars', step: 'Livré'});
  const m = ST.miroir; STAGES.forEach(x => m.done.add(x.id)); Object.assign(m, {sent: '10:12', claire: 1, plan: 1, monteur: 1, mails: 1, loueur: 'B', v1: 'mar. 18 févr., 10:40', liv: 1, compta: 1, cm: DEMO_CM.map(c => ({...c, who: 'Claire'})), fmt: {'16:9': 1, '9:16': 1, '1:1': 1, '4:5': 1}});
  CREW.forEach(x => { m.crewOk[x[0]] = 1; m.crewSent[x[0]] = 1; });
  m.journal.push(['Mar. 4 mars', 'Léa Marchand', 'Film livré à Claire Dumont en 16:9, 9:16, 1:1 et 4:5', 'Frame.io'], ['Mar. 4 mars', 'Encore', 'Projet clôturé, dossier envoyé à la comptabilité', 'Encore']); }
{ const a = $('nav.top a[data-n="g"]'); if (a) a.firstChild.textContent = 'Projets'; }
route();
