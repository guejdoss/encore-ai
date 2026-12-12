/* Encore.ai · prototype de démonstration (données fictives) */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const eur = n => Math.round(n).toLocaleString('fr-FR').replace(/ | /g, ' ') + ' €';
const now = () => new Date().toLocaleTimeString('fr-FR', {hour: '2-digit', minute: '2-digit'});
const sleep = ms => new Promise(r => setTimeout(r, ms));
const IMG = n => `img/${n}.jpg`;

/* ---------------- Données ---------------- */
const PEOPLE = {
  Claire: {c: '#e8d9c4', r: 'Cliente · Maison Valcourt'},
  Hugo: {c: '#c9d3c4', r: 'Réalisateur'},
  'Léa': {c: '#d9c6c8', r: 'Productrice'},
  Vous: {c: '#f4efe6', r: 'Micro en direct'}
};
const SHOTS = [
  {n: 1, t: 'Le miroir', d: 3, img: 'sb-miroir', desc: "Le miroir seul dans l'appartement vide, lumière du matin.", st: ''},
  {n: 2, t: "L'escalier", d: 4, img: 'sb-escalier', desc: "Claire monte l'escalier, le miroir sous le bras.", st: ''},
  {n: 3, t: 'Le sac', d: 3, img: 'sb-sac', desc: 'Gros plan sur le sac de la collection, posé sur la marche.', st: ''},
  {n: 4, t: 'Le salon', d: 5, img: 'sb-salon', desc: 'Plan large du salon, le miroir trouve sa place.', st: ''},
  {n: 5, t: 'Le couloir', d: 3, img: 'sb-couloir', desc: 'Travelling dans le couloir, reflets sur les portes.', st: ''},
  {n: 6, t: 'Le profil', d: 4, img: 'sb-profil', desc: 'Profil de Claire, la lumière glisse sur son visage.', st: ''},
  {n: 7, t: 'Les radiateurs', d: 3, img: 'sb-radiateurs', desc: 'Détail des radiateurs en fonte, texture.', st: ''},
  {n: 8, t: 'Le reflet', d: 4, img: 'sb-miroir', desc: 'Le reflet de Claire apparaît dans le miroir.', st: 'transform:scaleX(-1);background-position:30% 50%'},
  {n: 9, t: 'La cour', d: 5, img: 'sb-cour', desc: 'La cour intérieure, lumière rasante de fin de journée.', st: ''},
  {n: 10, t: 'La montée', d: 3, img: 'sb-escalier', desc: "Contre-plongée sur la cage d'escalier.", st: 'transform:scaleX(-1);background-size:140%'},
  {n: 11, t: 'Le geste', d: 4, img: 'sb-sac', desc: 'La main de Claire effleure le cadre du miroir.', st: 'background-size:170%;background-position:60% 40%'},
  {n: 12, t: 'Le titre', d: 4, img: 'sb-salon', desc: 'Plan final, le titre de la collection apparaît.', st: 'background-size:150%;background-position:70% 50%'}
];
const BUDGET = [
  {k: 'Préparation & repérages', n: 8, v: 14200, s: 'Matrice FH 2026'},
  {k: 'Équipe technique', n: 14, v: 48600, s: 'Grille salaires 2026'},
  {k: 'Caméra & machinerie', n: 11, v: 27900, s: 'Devis loueur retenu'},
  {k: 'Pellicule 16 mm & laboratoire', n: 7, v: 21800, alt: 5800, s: 'Devis labo du 9 déc.'},
  {k: 'Lumière', n: 10, v: 18400, s: 'Matrice FH 2026'},
  {k: 'Décors & accessoires', n: 9, v: 16300, s: 'Besoins chef déco'},
  {k: 'Casting & talents', n: 8, v: 19500, s: 'Grille talents 2026'},
  {k: 'Régie, transport, repas', n: 9, v: 9700, s: 'Règles de plateau FH'},
  {k: 'Post-production', n: 8, v: 16000, s: 'Matrice FH 2026'}
];
const MARGE = .15, ENVELOPPE = 200000;
const SCRIPT = [
  ['Claire', "Bonjour à tous, merci d'avoir pris le temps. Alors, euh, voilà : on prépare la sortie de notre collection, ça sort le 4 mars. On voudrait un film pas très long, je dirais 45 secondes, parce que c'est surtout pour les réseaux. Et on aimerait qu'il tourne autour d'un seul objet, le miroir."],
  ['Hugo', "Le miroir comme un personnage, d'accord. Vous avez une idée du ton ?"],
  ['Claire', "Je ne sais pas trop… quelque chose de très tactile, très lumineux. J'avais pensé à de la pellicule, du 16 millimètres, mais est-ce que c'est réaliste avec le délai ?", 'Faisabilité de la pellicule dans le délai : à confirmer par la production.'],
  ['Léa', "Oui, c'est faisable, ça demande juste un peu plus de préparation et des essais caméra."],
  ['Claire', "Ah, très bien. Et côté budget, on a une enveloppe d'environ 200 000 euros. Enfin… je ne voudrais pas que ça monte trop au-dessus.", 'Budget sensible : ne pas dépasser 200 000 € sans proposer une alternative.'],
  ['Léa', 'On vous fera un budget détaillé, ligne par ligne.'],
  ['Claire', "Vous pouvez me l'envoyer vite ? On a une validation en interne."],
  ['Léa', 'Dans la journée, avec le storyboard.'],
  ['Claire', 'Parfait, merci.']
];
const FACTS = [['duree', 'Durée'], ['sortie', 'Sortie'], ['objet', 'Objet'], ['support', 'Support'], ['budget', 'Enveloppe']];
const MOIS = 'janvier|février|fevrier|mars|avril|mai|juin|juillet|août|aout|septembre|octobre|novembre|décembre|decembre';
function extract(t) {
  const o = {}; let m;
  if (m = t.match(/(\d+)\s*secondes?/i)) o.duree = m[1] + ' secondes';
  if (m = t.match(new RegExp('(\\d{1,2}|premier)\\s*(' + MOIS + ')', 'i'))) o.sortie = m[1] + ' ' + m[2].toLowerCase();
  if (m = t.match(/objet\s*,?\s*(le|la|l['’])\s*(\w+)/i)) o.objet = (m[1].toLowerCase() + (/['’]$/.test(m[1]) ? '' : ' ') + m[2].toLowerCase());
  if (/pellicule|16\s*(mm|millim)/i.test(t)) o.support = 'Pellicule 16 mm'; else if (/num[ée]rique/i.test(t)) o.support = 'Numérique';
  if (m = t.match(/(\d{1,3})(?:[\s.  ]?000)\s*(?:euros|€)/i)) o.budget = m[1] + ' 000 €';
  return o;
}

/* ---------------- État ---------------- */
let S;
function fresh() {
  return {
    call: 'idle', tr: [], facts: {}, notes: [], gen: 0, val: {hugo: false, lea: false}, sent: false, clientOk: false,
    film: 'pellicule', shots: [1, 2, 3, 10], swapped: false, nego: 0, ticket: 0, calm: false, editList: false, signed: false, regen: {},
    journal: [
      ['09:02', 'Encore', 'Projet « Le Miroir » créé depuis la demande de Maison Valcourt', 'E-mail'],
      ['09:15', 'Léa Marchand', 'Appel de brief planifié avec Claire Dumont', 'Agenda'],
      ['09:16', 'Encore', 'Enregistrement annoncé aux participants', 'Règle n° 9']
    ],
    notifs: [
      {t: 'Nuit blanche : tournage demain 7 h, feuille de service envoyée', w: 'Il y a 1 h', h: '#/calendrier'},
      {t: 'Origines : 3 nouveaux retours client à trier', w: 'Il y a 3 h', h: '#/campagnes'},
      {t: 'Le Miroir : appel de brief à 10 h avec Claire Dumont', w: 'Ce matin', h: '#/film/miroir/appel', nw: 1}
    ]
  };
}
S = fresh();
function log(who, what, src) { S.journal.unshift([now(), who, what, src || '']); }
function notify(t, h) { S.notifs.unshift({t, w: "À l'instant", h, nw: 1}); $('#ndot').style.display = 'block'; }

/* ---------------- Routeur ---------------- */
const TABS = {
  avant: [['appel', 'Appel'], ['paquet', 'Paquet client'], ['storyboard', 'Storyboard'], ['budget', 'Budget'], ['validation', 'Validation']],
  pendant: [['shotlist', 'Shot list'], ['planning', 'Plan de travail'], ['equipe', 'Équipe & loueurs'], ['tournage', 'Tournage']],
  apres: [['rushes', 'Rushes'], ['retours', 'Retours'], ['cloture', 'Clôture']]
};
const PH = {avant: 'Avant le tournage', pendant: 'Pendant', apres: 'Après'};
const phaseOf = tab => Object.keys(TABS).find(p => TABS[p].some(t => t[0] === tab)) || 'avant';
let route = {};
function parse() {
  const p = (location.hash.replace(/^#\/?/, '') || '').split('/');
  if (p[0] === 'film') return {v: 'film', tab: p[2] || 'appel'};
  return {v: p[0] || 'home'};
}
function render(anim = true) {
  route = parse();
  document.body.classList.toggle('client', route.v === 'client');
  $('#side').classList.remove('open'); closeDrawer();
  $$('#nav a').forEach(a => a.classList.toggle('on', a.dataset.r === route.v));
  const v = $('#view');
  if (route.v === 'client') { renderClient(); setCtx('client'); return; }
  const fn = VIEWS[route.v] || VIEWS.home;
  v.innerHTML = fn();
  if (anim) { v.classList.remove('enter'); void v.offsetWidth; v.classList.add('enter'); v.scrollTop = 0; }
  $('#crumb').innerHTML = crumb();
  setCtx(route.v === 'film' ? route.tab : route.v);
  after();
}
function crumb() {
  const base = '<span class="hide-m">Facteur Humain</span><span class="hide-m">/</span>';
  if (route.v === 'film') return base + '<span class="hide-m">Campagnes</span><span class="hide-m">/</span><span>Le Miroir</span>/<b>' + TABS[phaseOf(route.tab)].find(t => t[0] === route.tab)[1] + '</b>';
  const names = {home: 'Accueil', campagnes: 'Campagnes', calendrier: 'Calendrier', validations: 'Validations', rushes: 'Rushes', budget: 'Budget', journal: 'Journal', connecteurs: 'Connecteurs'};
  return base + '<b>' + (names[route.v] || 'Accueil') + '</b>';
}
const go = h => { location.hash = h; };
window.addEventListener('hashchange', () => render());
let afterHooks = [];
function after() { afterHooks.forEach(f => f()); afterHooks = []; badge(); $$('#view [data-count]').forEach(el => countUp(el, +el.dataset.count, 1200, 0, el.dataset.suf || '')); }
function badge() {
  const n = (S.gen >= 4 && !S.sent ? (!S.val.hugo) + (!S.val.lea) : 0) || (S.gen < 4 ? 2 : 0);
  const b = $('#vbadge'); b.textContent = n; b.style.display = n ? '' : 'none';
}
const rerender = () => render(false);

/* ---------------- Vues ---------------- */
const VIEWS = {};

VIEWS.home = () => {
  const d = new Date().toLocaleDateString('fr-FR', {weekday: 'long', day: 'numeric', month: 'long'});
  const pending = S.gen >= 4 && !S.sent;
  return `
  <div class="eyebrow">${d}</div>
  <h1 class="h">Bonjour Ilann. <em>Trois films</em> avancent.</h1>
  <p class="sub">Encore a préparé ce qui pouvait l'être pendant vos réunions. Rien n'est parti sans votre accord.</p>
  <div class="grid g4 mt stag">
    <div class="card kpi"><div class="eyebrow">Films en cours</div><div class="n" data-count="3">0</div><div class="d">1 en préparation, 1 en tournage, 1 en montage</div></div>
    <div class="card kpi"><div class="eyebrow">À valider</div><div class="n" data-count="${pending ? 2 : (S.sent ? 0 : 2)}">0</div><div class="d">${S.sent ? 'Tout est validé' : 'Paquet client du Miroir'}</div></div>
    <div class="card kpi"><div class="eyebrow">Budget engagé</div><div class="n" data-count="486" data-suf=" k€">0</div><div class="d">Sur 3 films, chaque ligne sourcée</div></div>
    <div class="card kpi"><div class="eyebrow">Temps gagné ce mois</div><div class="n" data-count="41" data-suf=" h">0</div><div class="d">Récaps, devis et plannings préparés</div></div>
  </div>
  <div class="row between mt3"><h2 class="h">Vos films</h2><a class="btn sm" href="#/campagnes">Tout voir</a></div>
  <div class="grid g3 mt2 films stag">${filmCards()}</div>
  <div class="grid g2 mt3">
    <div class="card"><div class="row between"><h3>Aujourd'hui</h3><span class="chip">Synchronisé avec Google Agenda</span></div>
      <ul class="agenda mt2">
        <li><time>10:00</time><div><b>Appel de brief · Le Miroir</b><div class="small muted">Claire Dumont, Hugo, Léa · Encore écoute et prend les notes</div></div></li>
        <li><time>14:30</time><div><b>Essais costumes · Nuit blanche</b><div class="small muted">Studio Belleville</div></div></li>
        <li><time>17:00</time><div><b>Retours client · Origines</b><div class="small muted">3 retours déjà triés par Encore</div></div></li>
      </ul></div>
    <div class="card"><div class="row between"><h3>Activité</h3><a class="small muted" href="#/journal">Journal complet →</a></div>
      <ul class="feed mt2">${S.journal.slice(0, 5).map(j => `<li><time>${j[0]}</time><div><span class="who">${j[1]}</span> · ${j[2]}</div></li>`).join('')}</ul></div>
  </div>`;
};
function filmCards() {
  const miroir = S.signed ? 5 : S.ticket ? 3 : S.sent ? 2 : 1;
  const cards = [
    {t: 'Le Miroir', c: 'Maison Valcourt · film 45 s', img: 'sb-escalier', st: miroir, chip: S.call === 'done' ? (S.sent ? '<span class="chip green"><i></i>Validé et envoyé</span>' : '<span class="chip red"><i></i>Paquet à valider</span>') : '<span class="chip amber"><i></i>Appel à 10 h</span>', h: '#/film/miroir/' + (S.call === 'done' ? 'paquet' : 'appel')},
    {t: 'Nuit blanche', c: 'Atelier Sorel · film 30 s', img: 'rush-escalier', st: 3, chip: '<span class="chip"><i></i>Tournage demain</span>', h: '#/campagnes'},
    {t: 'Origines', c: 'Brasserie Coste · 3 × 15 s', img: 'video-v1', st: 4, chip: '<span class="chip"><i></i>Montage V2</span>', h: '#/campagnes'}
  ];
  return cards.map(f => `<a class="card hov f" href="${f.h}"><div class="img" style="background-image:url(${IMG(f.img)})"></div><div class="b"><div class="row between"><h3>${f.t}</h3>${f.chip}</div><div class="small muted">${f.c}</div><div class="steps">${[1, 2, 3, 4, 5, 6].map(i => `<i class="${i < f.st ? 'on' : i === f.st ? 'cur' : ''}"></i>`).join('')}</div></div></a>`).join('');
}

VIEWS.campagnes = () => `
  <div class="eyebrow">Campagnes</div><h1 class="h">Tous les films</h1>
  <p class="sub">Du premier appel à la clôture comptable. Chaque film suit les 6 étapes : appel, paquet client, confirmation, préparation, tournage et montage, clôture.</p>
  <div class="grid g3 mt films stag">${filmCards()}</div>
  <div class="card mt"><table><thead><tr><th>Film</th><th>Client</th><th>Étape</th><th>Prochaine échéance</th><th class="num">Budget</th></tr></thead><tbody>
    <tr class="click" onclick="go('#/film/miroir/appel')"><td><b>Le Miroir</b></td><td>Maison Valcourt</td><td>${S.sent ? 'Confirmation' : 'Appel et paquet client'}</td><td>Sortie le 4 mars</td><td class="num">${eur(total())}</td></tr>
    <tr><td><b>Nuit blanche</b></td><td>Atelier Sorel</td><td>Tournage</td><td>Demain, 7 h</td><td class="num">148 300 €</td></tr>
    <tr><td><b>Origines</b></td><td>Brasserie Coste</td><td>Montage</td><td>Livraison vendredi</td><td class="num">117 500 €</td></tr>
  </tbody></table></div>`;

/* ----- Film ----- */
VIEWS.film = () => {
  const ph = phaseOf(route.tab);
  const done = {appel: S.call === 'done', paquet: S.gen >= 4, validation: S.sent, planning: S.swapped, equipe: S.nego === 2, tournage: S.ticket === 2, retours: S.editList, cloture: S.signed, shotlist: S.shots.length === 12};
  return `
  <div class="fhead"><div><div class="eyebrow">Maison Valcourt · Claire Dumont</div><h1 class="h">Le <em>Miroir</em></h1>
    <div class="row small muted" style="flex-wrap:wrap"><span>Film de 45 s</span>·<span>Sortie le 4 mars</span>·<span>Réal. Hugo Berthier</span>·<span>Prod. Léa Marchand</span></div></div>
    <div class="row"><span class="chip">${S.film === 'pellicule' ? 'Pellicule 16 mm' : 'Numérique'}</span><span class="chip cream">${eur(total())} HT</span></div></div>
  <div class="phases">${Object.keys(TABS).map(p => `<a href="#/film/miroir/${TABS[p][0][0]}" class="${p === ph ? 'on' : ''}"><small>${p === 'avant' ? '01' : p === 'pendant' ? '02' : '03'}</small><span>${PH[p]}</span></a>`).join('')}</div>
  <div class="tabs">${TABS[ph].map(t => `<a href="#/film/miroir/${t[0]}" class="${t[0] === route.tab ? 'on' : ''}">${t[1]}${done[t[0]] ? '<span class="ok">✓</span>' : ''}</a>`).join('')}</div>
  <div id="tab">${(TAB[route.tab] || TAB.appel)()}</div>`;
};
const TAB = {};

TAB.appel = () => {
  afterHooks.push(() => { const tr = $('#tr'); if (tr) tr.scrollTop = tr.scrollHeight; });
  const tiles = ['Claire', 'Hugo', 'Léa'].map(p => `<div class="tile" data-v="${p}"><div class="face" style="background:${PEOPLE[p].c}">${p[0]}</div><span class="nm">${p}<span class="role"> · ${PEOPLE[p].r}</span></span><div class="wave"><i></i><i></i><i></i><i></i></div></div>`).join('');
  return `<div class="call">
    <div>
      <div class="tiles">${tiles}<div class="tile bot"><div class="rec"><i></i>Encore écoute</div><div class="orb" style="width:58px;height:58px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#f08b93,#c11d2a 45%,#3a0a0e);box-shadow:0 0 40px rgba(193,29,42,.5);animation:breath 3s infinite"></div><span class="nm">Encore<span class="role"> · agent (notes privées)</span></span></div></div>
      <div class="consent">✓ Enregistrement annoncé en début d'appel et accepté par les 3 participants</div>
      <div class="row mt2" style="flex-wrap:wrap">
        <button class="btn pri" id="callbtn" onclick="callSim()" ${S.call !== 'idle' ? 'disabled' : ''}>▶ Lancer l'appel</button>
        <button class="btn" id="micbtn" onclick="micLive()" ${S.call !== 'idle' ? 'disabled' : ''}>🎙 Parler en direct</button>
        ${S.call === 'done' ? `<a class="btn red" href="#/film/miroir/paquet">Voir le paquet client →</a>` : ''}
      </div>
    </div>
    <div class="card">
      <div class="row between"><h3>Brief vivant</h3><span class="chip ${S.call === 'live' ? 'red' : S.call === 'done' ? 'green' : ''}"><i></i>${S.call === 'live' ? 'En cours' : S.call === 'done' ? 'Terminé' : 'En attente'}</span></div>
      <ul class="facts mt2">${FACTS.map(f => `<li data-k="${f[0]}" class="${S.facts[f[0]] ? 'on' : ''}"><span class="ck">✓</span>${f[1]}<span class="v">${S.facts[f[0]] || ''}</span></li>`).join('')}</ul>
      <div id="notes">${S.notes.map(n => `<div class="note">🔒 ${n}</div>`).join('')}</div>
    </div>
  </div>
  <div class="card mt"><div class="row between"><h3>Transcription</h3><span class="small muted">Whisper · français</span></div>
    <div class="tr mt2" id="tr">${S.tr.length ? S.tr.map(l => `<p><b>${l[0]}</b>${l[1]}</p>`).join('') : '<p class="muted" style="border:0">La transcription apparaîtra ici dès le début de l\'appel.</p>'}</div></div>`;
};

async function callSim() {
  if (S.call !== 'idle') return;
  S.call = 'live'; S.tr = []; S.facts = {}; S.notes = []; rerender();
  log('Encore', "Début de l'appel de brief, transcription en cours", 'Whisper');
  agentSay("J'écoute l'appel. Je note les infos clés au fur et à mesure, mes notes restent privées.");
  for (const l of SCRIPT) await speak(l[0], l[1], l[2]);
  endCall();
}
async function speak(who, text, note) {
  $$('.tile').forEach(t => t.classList.toggle('act', t.dataset.v === who));
  const line = [who, ''];
  S.tr.push(line);
  const tr = $('#tr'); let p = null;
  if (tr) { if (S.tr.length === 1) tr.innerHTML = ''; p = document.createElement('p'); p.innerHTML = `<b>${who}</b><span class="cur"></span>`; tr.appendChild(p); }
  const words = text.split(' ');
  for (let i = 0; i < words.length; i++) {
    line[1] += (i ? ' ' : '') + words[i];
    const live = $('#tr'); if (p && live && live.contains(p)) { p.querySelector('span').textContent = line[1]; live.scrollTop = live.scrollHeight; }
    await sleep(55);
  }
  if (p) p.querySelector('span').classList.remove('cur');
  updateFacts();
  if (note) { S.notes.push(note); const n = $('#notes'); if (n) n.insertAdjacentHTML('beforeend', `<div class="note">🔒 ${note}</div>`); }
  await sleep(450);
}
function updateFacts() {
  const ex = extract(S.tr.map(l => l[1]).join(' '));
  Object.keys(ex).forEach(k => { if (!S.facts[k]) { S.facts[k] = ex[k]; const li = $(`.facts li[data-k="${k}"]`); if (li) { li.querySelector('.v').textContent = ex[k]; li.classList.add('on'); } } });
}
function endCall() {
  S.call = 'done';
  $$('.tile').forEach(t => t.classList.remove('act'));
  log('Encore', "Appel terminé : 5 infos clés retrouvées dans la transcription", 'Whisper');
  toast("Appel terminé. Encore prépare le paquet client pendant que vous êtes encore en réunion.");
  agentSay("Appel terminé. J'ai retrouvé les 5 infos clés. Je prépare le récap, le scénario, le storyboard et le budget. Vous êtes encore en réunion, je vous préviens dès que c'est prêt.", ['Suivre la préparation', "go('#/film/miroir/paquet')"]);
  if (route.v === 'film' && route.tab === 'appel') rerender();
  runGen();
}
function micLive() {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R) { toast("La dictée en direct fonctionne dans Chrome. Lancez l'appel de démo à la place."); return; }
  S.call = 'live'; S.tr = []; S.facts = {}; S.notes = []; rerender();
  const r = new R(); r.lang = 'fr-FR'; r.continuous = true; r.interimResults = false;
  r.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) { const t = e.results[i][0].transcript.trim(); S.tr.push(['Vous', t]); const tr = $('#tr'); if (tr) { if (S.tr.length === 1) tr.innerHTML = ''; tr.insertAdjacentHTML('beforeend', `<p><b>Vous</b>${t}</p>`); tr.scrollTop = tr.scrollHeight; } updateFacts(); } };
  r.onend = () => endCall();
  r.start();
  const b = $('#micbtn'); b.disabled = false; b.textContent = "⏹ Terminer l'appel"; b.onclick = () => r.stop();
  toast('Micro ouvert. Parlez : durée, date de sortie, objet, support, budget…');
}

/* ----- Paquet client ----- */
const GEN = [['Récap client', '02 min'], ['Scénario', '07 min'], ['Storyboard · 12 plans', '19 min'], ['Budget · 84 lignes', '27 min']];
async function runGen() {
  for (let i = 1; i <= 4; i++) {
    await sleep(1500);
    S.gen = i;
    if (route.v === 'film' && route.tab === 'paquet') rerender();
  }
  log('Encore', 'Paquet client préparé : récap, scénario, storyboard, budget (27 min après l\'appel)', 'Prompts cachés');
  notify('Le Miroir : le paquet client est prêt, 2 validations attendues', '#/film/miroir/validation');
  toast('Le paquet client est prêt. Il attend la validation de Hugo et Léa.');
  agentSay("Tout est prêt, 27 minutes après l'appel. Le budget dépasse l'enveloppe de Claire de 10,6 % à cause de la pellicule. Je vous propose une alternative dans l'onglet Budget.", ['Voir le budget', "go('#/film/miroir/budget')"]);
  badge();
}
TAB.paquet = () => {
  if (S.call !== 'done') return `<div class="card" style="text-align:center;padding:50px"><h2 class="h">Le paquet se prépare après l'appel</h2><p class="muted mt2">Lancez l'appel de brief : Encore écrit le récap, le scénario, le storyboard et le budget pendant que vous parlez encore avec la cliente.</p><a class="btn pri mt" href="#/film/miroir/appel">Aller à l'appel</a></div>`;
  const ready = S.gen >= 4;
  if (ready) afterHooks.push(() => countUp($('#budn'), total(), 1300));
  return `<div class="row between" style="align-items:flex-end">
      <div><div class="eyebrow">Temps écoulé depuis la fin de l'appel</div><div class="clock">${S.gen ? GEN[S.gen - 1][1] : '00 min'}</div></div>
      ${ready ? '<a class="btn red" href="#/film/miroir/validation">Envoyer en validation →</a>' : '<span class="chip red"><i></i>Encore travaille</span>'}
    </div>
    <div class="gen mt">${GEN.map((g, i) => `<div class="card ${i < S.gen ? 'done' : i === S.gen ? 'run' : ''}"><h3>${g[0]}</h3><div class="st">${i < S.gen ? '✓ Prêt · ' + g[1] : i === S.gen ? 'En préparation…' : 'En attente'}</div><div class="bar mt2"><i style="width:${i < S.gen ? 100 : i === S.gen ? 45 : 0}%"></i></div></div>`).join('')}</div>
    ${ready ? `<div class="grid g2 mt stag">
      <div class="doc"><div class="lbl">Récap pour Claire Dumont</div><h4>Le Miroir, ce que nous avons compris</h4>
        <p>Un film de <b>45 secondes</b> pour les réseaux, sortie le <b>4 mars</b>, construit autour d'un seul objet : <b>le miroir</b>, traité comme un personnage.</p>
        <p>Une image tactile et lumineuse, tournée en <b>pellicule 16 mm</b> (faisable, avec essais caméra). Enveloppe évoquée : <b>200 000 €</b>.</p>
        <p>Prochaine étape : votre validation du storyboard et du budget, envoyés aujourd'hui comme promis.</p></div>
      <div class="doc"><div class="lbl">Scénario · 5 séquences</div>
        <ul class="scenes mt2">
          <li><b>1</b><span>Matin. Le miroir seul dans l'appartement vide.</span><span>6 s</span></li>
          <li><b>2</b><span>Claire monte l'escalier, le miroir sous le bras.</span><span>10 s</span></li>
          <li><b>3</b><span>Le salon : le miroir trouve sa place, la lumière change.</span><span>12 s</span></li>
          <li><b>4</b><span>La cour, lumière rasante, le reflet de Claire.</span><span>9 s</span></li>
          <li><b>5</b><span>Le geste, puis le titre de la collection.</span><span>8 s</span></li>
        </ul></div>
      <a class="card hov" href="#/film/miroir/storyboard"><div class="row between"><h3>Storyboard · 12 plans</h3><span class="small muted">Ouvrir →</span></div><div class="sb mt2" style="grid-template-columns:repeat(6,1fr);gap:6px">${SHOTS.map(s => `<div class="im" style="aspect-ratio:16/10;border-radius:4px;background:url(${IMG(s.img)}) center/cover;filter:grayscale(1);${s.st}"></div>`).join('')}</div></a>
      <a class="card hov" href="#/film/miroir/budget"><div class="row between"><h3>Budget · 84 lignes sourcées</h3><span class="small muted">Ouvrir →</span></div><div class="big mt2" id="budn">0 €</div><div class="small muted mt2">HT, marge 15 % incluse · même paramètres, même devis au centime</div></a>
    </div>` : ''}`;
};

/* ----- Storyboard ----- */
TAB.storyboard = () => `
  <div class="row between"><p class="sub">12 plans, 45 secondes. Images de prévisualisation en noir et blanc, style maquette 3D. Cliquez un plan pour le détail ou pour le régénérer.</p><span class="chip">Higgsfield · style verrouillé</span></div>
  <div class="sb mt stag">${SHOTS.map(s => `<div class="shot ${S.regen[s.n] ? 'regen' : ''}" onclick="openShot(${s.n})"><div class="im pv" style="background-image:url(${IMG(s.img)});${s.st}${S.regen[s.n] ? ';filter:grayscale(1) brightness(.75) contrast(1.2)' : ''}"></div><div class="m"><span><b>${s.n}</b>${s.t}</span><span class="muted">${s.d} s</span></div></div>`).join('')}</div>`;
function openShot(n) {
  const s = SHOTS[n - 1];
  openDrawer(`Plan ${n} · ${s.t}`, `
    <div class="pv" style="border-radius:8px;overflow:hidden"><div style="aspect-ratio:16/9;background:url(${IMG(s.img)}) center/cover;filter:grayscale(1)${S.regen[n] ? ' brightness(.75) contrast(1.2)' : ''};${s.st}" id="dimg"></div></div>
    <p class="mt2">${s.desc}</p>
    <div class="row mt2 small muted"><span>Durée ${s.d} s</span>·<span>Séquence ${n < 2 ? 1 : n < 4 ? 2 : n < 8 ? 3 : n < 11 ? 4 : 5}</span>${n === 9 ? '·<span class="chip amber">Lumière : fin de journée</span>' : ''}</div>
    <div class="eyebrow mt">Prompt caché (privé)</div>
    <div class="prompt mt2">plan ${n}/12 · "${s.desc}"
style: storyboard 3D grey clay, noir et blanc, focale 35 mm,
cohérence: personnage "Claire" ref#01, miroir ref#02
format: 16:9 · aucune marque visible</div>
    <div class="row mt" style="flex-wrap:wrap"><button class="btn pri" onclick="regen(${n})">↻ Régénérer ce plan</button><button class="btn" onclick="toast('Commentaire ajouté pour Hugo');log('Ilann','Commentaire sur le plan ${n}','Storyboard')">Commenter</button></div>
    <p class="small muted mt">Une prévisualisation n'est jamais un livrable. Elle sert à se mettre d'accord avant de tourner.</p>`);
}
async function regen(n) {
  const im = $('#dimg');
  if (im) { im.style.transition = 'filter .6s'; im.style.filter = 'grayscale(1) blur(14px) brightness(1.5)'; }
  toast(`Plan ${n} : nouvelle version en cours…`);
  await sleep(1400);
  S.regen[n] = 1;
  if (im) im.style.filter = 'grayscale(1) brightness(.75) contrast(1.2)';
  log('Encore', `Plan ${n} régénéré (plus sombre), même style et mêmes références`, 'Higgsfield');
  if (route.tab === 'storyboard') rerender();
  toast(`Plan ${n} mis à jour. L'ancienne version est gardée dans l'historique.`);
}

/* ----- Budget ----- */
function lines() { return BUDGET.map(b => ({...b, val: S.film === 'numerique' && b.alt ? b.alt : b.v, k: S.film === 'numerique' && b.alt ? 'Capture numérique & DIT' : b.k})); }
function total(mode) { const m = S.film; if (mode) S.film = mode; const t = lines().reduce((a, b) => a + b.val, 0) * (1 + MARGE); S.film = m; return t; }
TAB.budget = () => {
  const L = lines(), sub = L.reduce((a, b) => a + b.val, 0), tot = sub * (1 + MARGE), over = (tot / ENVELOPPE - 1) * 100;
  return `<div class="grid g2" style="grid-template-columns:1.6fr 1fr">
    <div class="card"><div class="row between"><h3>Pré-devis · 84 lignes</h3><div class="seg"><button class="${S.film === 'pellicule' ? 'on' : ''}" onclick="setFilm('pellicule')">Pellicule 16 mm</button><button class="${S.film === 'numerique' ? 'on' : ''}" onclick="setFilm('numerique')">Numérique</button></div></div>
      <table class="mt2"><thead><tr><th>Poste</th><th>Lignes</th><th>Source</th><th class="num">Montant HT</th></tr></thead><tbody>
      ${L.map((b, i) => `<tr class="click ${b.alt ? 'flashme' : ''}" onclick="openLine(${i})"><td>${b.k}</td><td class="muted">${b.n}</td><td><span class="chip">${b.alt && S.film === 'numerique' ? 'Matrice FH 2026' : b.s}</span></td><td class="num">${eur(b.val)}</td></tr>`).join('')}
      <tr><td class="muted">Marge de production</td><td></td><td><span class="chip">Règle FH : 15 %</span></td><td class="num">${eur(sub * MARGE)}</td></tr>
      <tr class="total"><td>Total</td><td></td><td></td><td class="num">${eur(tot)}</td></tr></tbody></table></div>
    <div>
      <div class="card"><div class="eyebrow">Total HT</div><div class="big mt2" id="btot">${eur(tot)}</div>
        <div class="row between small mt"><span class="muted">Enveloppe de Claire</span><b>${eur(ENVELOPPE)}</b></div>
        <div class="bar ${over > 0 ? 'red' : ''} mt2"><i style="width:${Math.min(100, tot / ENVELOPPE * 100 / 1.15)}%"></i></div>
        <div class="alert ${over > 2 ? '' : 'ok'} mt">${over > 2 ? `<span>⚠️</span><div><b>${over.toFixed(1).replace('.', ',')} % au-dessus de l'enveloppe.</b><br><span class="small">Passer en numérique économise ${eur(total('pellicule') - total('numerique'))}. La décision reste à Hugo et Léa.</span><div class="mt2"><button class="btn sm" onclick="setFilm('numerique')">Simuler en numérique</button></div></div>` : `<span>✓</span><div><b>À ${over.toFixed(1).replace('.', ',')} % de l'enveloppe.</b><br><span class="small">Proche des 200 000 € évoqués par Claire. Le rendu pellicule reste proposable en option.</span></div>`}</div></div>
      <div class="card mt2"><h3>Les règles du devis</h3><div class="rule">Calculé par règles, pas deviné par l'IA</div><div class="rule">Mêmes paramètres, même devis au centime</div><div class="rule">Chaque chiffre dit sa source</div><div class="rule">Chaque modification est journalisée</div></div>
    </div></div>`;
};
function setFilm(m) {
  if (S.film === m) return;
  const from = total(); S.film = m;
  log('Ilann', `Simulation du budget en ${m === 'numerique' ? 'numérique' : 'pellicule 16 mm'}`, 'Budget');
  if (route.tab === 'budget') { rerender(); countUp($('#btot'), total(), 900, from); $$('.flashme').forEach(r => r.classList.add('flash')); }
  else rerender();
  toast(m === 'numerique' ? `Numérique : ${eur(total())}. Économie de ${eur(from - total())}.` : `Retour à la pellicule 16 mm : ${eur(total())}.`);
}
function openLine(i) {
  const b = lines()[i];
  const sub = [['Forfait', .4], ['Jours de travail', .35], ['Heures supplémentaires', .1], ['Frais annexes', .15]];
  openDrawer(b.k, `<div class="big">${eur(b.val)}</div><p class="muted mt2">${b.n} lignes · HT · avant marge</p>
    <table class="mt"><tbody>${sub.map(s => `<tr><td>${s[0]}</td><td class="num">${eur(b.val * s[1])}</td></tr>`).join('')}</tbody></table>
    <div class="eyebrow mt">Source</div><p class="mt2"><span class="chip">${b.s}</span></p>
    <p class="small muted mt">Le montant vient d'une matrice ou d'un devis réel, jamais d'une estimation de l'IA. Modifier une valeur crée une entrée dans le journal.</p>`);
}

/* ----- Validation ----- */
TAB.validation = () => {
  if (S.gen < 4) return `<div class="card" style="text-align:center;padding:50px"><h2 class="h">Rien à valider pour l'instant</h2><p class="muted mt2">Le paquet client apparaît ici dès qu'Encore l'a préparé.</p><a class="btn pri mt" href="#/film/miroir/appel">Aller à l'appel</a></div>`;
  const both = S.val.hugo && S.val.lea;
  const signer = (k, n, r, c) => `<div class="card signer ${S.val[k] ? 'ok' : ''}"><div class="face" style="background:${c}">${n[0]}</div><div style="flex:1"><b>${n}</b><div class="small muted">${r}</div></div>${S.val[k] ? '<span class="chip green"><i></i>Validé à ' + S.val[k] + '</span>' : `<button class="btn pri sm" onclick="sign('${k}')">Valider</button>`}</div>`;
  return `<div class="grid g2" style="grid-template-columns:1.3fr 1fr">
    <div><h2 class="h">Rien ne part sans votre accord.</h2><p class="sub">Le paquet client part chez Claire Dumont seulement quand le réalisateur et la productrice ont validé tous les deux.</p>
      <div class="grid mt">${signer('hugo', 'Hugo Berthier', 'Réalisateur · storyboard et scénario', PEOPLE.Hugo.c)}${signer('lea', 'Léa Marchand', 'Productrice · budget et planning', PEOPLE['Léa'].c)}</div>
      <div class="row mt">${S.sent ? `<span class="chip green"><i></i>Envoyé à Claire Dumont</span><a class="btn" href="#/client">Voir ce que voit la cliente →</a>` : `<button class="btn red" id="sendbtn" onclick="sendClient(event)" ${both ? '' : 'disabled'}>Envoyer à Claire Dumont</button><span class="small muted">${both ? 'Prêt à partir' : 'En attente de ' + (!S.val.hugo && !S.val.lea ? '2 validations' : '1 validation')}</span>`}</div></div>
    <div class="card"><h3>Contenu du paquet</h3>
      <ul class="feed mt2"><li><time>✓</time><div>Récap de l'appel</div></li><li><time>✓</time><div>Scénario en 5 séquences</div></li><li><time>✓</time><div>Storyboard 12 plans <span class="small muted">(marqué prévisualisation)</span></div></li><li><time>✓</time><div>Budget ${eur(total())} HT, 84 lignes sourcées</div></li></ul>
      <div class="sep"></div><div class="rule">Les notes privées de l'agent ne sont jamais envoyées</div><div class="rule">La cliente peut toujours parler à un humain</div></div></div>`;
};
function sign(k) {
  S.val[k] = now();
  log(k === 'hugo' ? 'Hugo Berthier' : 'Léa Marchand', 'Validation du paquet client', 'Double validation');
  toast(`${k === 'hugo' ? 'Hugo' : 'Léa'} a validé.`);
  rerender();
  if (S.val.hugo && S.val.lea) agentSay("Les deux validations sont là. Vous pouvez envoyer le paquet à Claire.");
}
async function sendClient(e) {
  const r = e.target.getBoundingClientRect();
  const p = document.createElement('div'); p.className = 'plane'; p.textContent = '✈'; p.style.left = r.left + 20 + 'px'; p.style.top = r.top + 'px'; document.body.appendChild(p); setTimeout(() => p.remove(), 1300);
  S.sent = true;
  log('Léa Marchand', 'Paquet client envoyé à Claire Dumont', 'E-mail');
  notify('Le Miroir : paquet envoyé à Claire Dumont', '#/client');
  toast('Envoyé à Claire Dumont. Elle reçoit un lien vers sa page.');
  agentSay("C'est parti. Claire reçoit une page à son nom : elle peut valider, poser une question ou demander à parler à quelqu'un.", ['Voir la page cliente', "go('#/client')"]);
  await sleep(300); rerender();
}

/* ----- Page cliente ----- */
function renderClient() {
  const v = $('#clientv');
  v.innerHTML = `<div class="cw">
    <div class="topc"><span class="logo">facteur <span class="blk"></span> humain</span><a class="back" href="#/film/miroir/validation">← Retour à Encore (vue production)</a></div>
    <div class="eyebrow" style="color:#857d70;margin-top:40px">Pour Claire Dumont · Maison Valcourt</div>
    <h1>Le <em>Miroir</em>,<br>votre film.</h1>
    <p class="lede">Voici ce que nous avons compris de notre appel, le film tel que nous l'imaginons, et son budget ligne par ligne. Rien n'est lancé sans votre accord.</p>
    <div class="strip">${SHOTS.slice(0, 12).map(s => `<div style="background-image:url(${IMG(s.img)});${s.st}"></div>`).join('')}</div>
    <div class="boxes">
      <div class="bx"><div class="lbl">Le film</div><p style="margin-top:8px">45 secondes pour les réseaux, sortie le 4 mars. Un seul objet, le miroir, traité comme un personnage. Image ${S.film === 'pellicule' ? 'en pellicule 16 mm, tactile et lumineuse' : 'numérique, tactile et lumineuse'}.</p><p style="margin-top:8px;font-size:12px;color:#857d70">Les images sont des prévisualisations, pas le film final.</p></div>
      <div class="bx"><div class="lbl">Budget</div><div style="font-family:var(--serif);font-size:44px;line-height:1.1;margin-top:6px">${eur(total())}</div><p style="font-size:12px;color:#857d70">HT · détail ligne par ligne joint</p></div>
    </div>
    <div class="actions">${S.clientOk ? '' : `<button class="btn dark" onclick="clientOk()">Valider le film</button><button class="btn" onclick="$('#cq').classList.toggle('on')">Poser une question</button><button class="btn" onclick="toast('Léa Marchand vous rappelle dans l\\'heure.');log('Claire Dumont','Demande à parler à un humain','Page cliente')">Parler à un humain</button>`}</div>
    <textarea id="cq" placeholder="Votre question pour l'équipe…"></textarea>
    <div class="okbanner ${S.clientOk ? 'on' : ''}">✓ Merci Claire. Votre validation est enregistrée${S.clientOk ? ' à ' + S.clientOk : ''}. L'équipe lance la préparation du tournage.</div>
    <div class="demo-foot" style="color:#a49b8c">Prototype de démonstration · données fictives</div></div>`;
}
function clientOk() {
  S.clientOk = now();
  log('Claire Dumont', 'Film validé par la cliente', 'Page cliente');
  notify('Le Miroir : Claire Dumont a validé le film', '#/film/miroir/shotlist');
  confetti(); renderClient();
  agentSay("Claire a validé. J'ai préparé la shot list et le plan de travail du tournage.", ['Passer au tournage', "go('#/film/miroir/shotlist')"]);
}

/* ----- Shot list ----- */
TAB.shotlist = () => {
  const p = S.shots.length / 12;
  return `<div class="grid g2" style="grid-template-columns:1.4fr 1fr">
    <div class="card"><div class="row between"><h3>Shot list · Jour 1</h3><span class="small muted">Touchez un plan pour le cocher</span></div>
      <ul class="sl mt2">${SHOTS.map(s => `<li class="${S.shots.includes(s.n) ? 'on' : ''}" onclick="toggleShot(${s.n})"><span class="box">✓</span><img src="${IMG(s.img)}" alt="" style="${s.st}"><span class="t"><b>${s.n}.</b> ${s.t}</span><span class="small muted" style="margin-left:auto">${s.d} s</span></li>`).join('')}</ul></div>
    <div><div class="card" style="display:flex;gap:20px;align-items:center">${ring(p)}<div><div class="eyebrow">Plans tournés</div><div style="font-family:var(--serif);font-size:30px">${S.shots.length} sur 12</div><div class="small muted">Mis à jour en direct sur le téléphone de l'équipe</div></div></div>
      <div class="mt"><div class="phone"><div class="eyebrow" style="text-align:center">Le Miroir · Jour 1</div><ul class="sl mt2">${SHOTS.slice(0, 6).map(s => `<li class="${S.shots.includes(s.n) ? 'on' : ''}" onclick="toggleShot(${s.n})" style="padding:8px 2px"><span class="box">✓</span><span class="t small">${s.n}. ${s.t}</span></li>`).join('')}</ul></div></div></div></div>`;
};
function ring(p) { const c = 2 * Math.PI * 48; return `<div class="ring"><svg width="110" height="110"><circle cx="55" cy="55" r="48" stroke="#262626" stroke-width="7" fill="none"/><circle cx="55" cy="55" r="48" stroke="#f4efe6" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p)}" style="transition:stroke-dashoffset .8s cubic-bezier(.2,.7,.2,1)"/></svg><b>${Math.round(p * 100)}%</b></div>`; }
function toggleShot(n) {
  const i = S.shots.indexOf(n);
  if (i < 0) { S.shots.push(n); log('Plateau', `Plan ${n} tourné`, 'Shot list'); } else S.shots.splice(i, 1);
  rerender();
  if (S.shots.length === 12) { confetti(); toast('Les 12 plans sont dans la boîte.'); }
}

/* ----- Plan de travail ----- */
TAB.planning = () => {
  const late = S.swapped ? ['15:30', 'Plan 9 · La cour (extérieur)', 'fixed'] : ['15:30', 'Plan 6 · Le profil (intérieur)', ''];
  const eve = S.swapped ? ['17:45', 'Plan 6 · Le profil (intérieur, lumière HMI)', 'fixed'] : ['17:45', 'Plan 9 · La cour (extérieur)', 'warn'];
  const slots = [['08:00', 'Installation, essais caméra'], ['09:00', 'Plan 1 · Le miroir'], ['10:00', "Plans 2 et 10 · L'escalier"], ['12:30', 'Déjeuner'], ['13:30', 'Plan 4 · Le salon'], ['14:30', 'Plans 3 et 11 · Le sac, le geste'], late, ['16:30', 'Plans 5 et 7 · Couloir, radiateurs'], 'SUN', eve, ['18:30', 'Plans 8 et 12 · Le reflet, le titre'], ['19:30', 'Fin de journée']];
  return `<div class="grid g2" style="grid-template-columns:1.3fr 1fr">
    <div class="card"><div class="row between"><h3>Jour 1 · vendredi 12 février</h3><span class="chip">Météo connectée</span></div>
      <div class="tl mt">${slots.map(s => s === 'SUN' ? '<div class="sun"><span>☀ Soleil couché à 17 h 28</span></div>' : `<div class="slot ${s[2] || ''}"><time>${s[0]}</time>${s[1]}${s[2] === 'warn' ? ' <span class="chip amber" style="margin-left:6px">Après le coucher du soleil</span>' : ''}${s[2] === 'fixed' ? ' <span class="chip green" style="margin-left:6px">Déplacé</span>' : ''}</div>`).join('')}</div></div>
    <div>${S.swapped ? `<div class="alert ok"><span>✓</span><div><b>Planning corrigé.</b><br><span class="small">La cour passe à 15 h 30, en pleine lumière. Le profil, en intérieur, passe à 17 h 45 sous HMI. Équipe prévenue.</span></div></div>` : `<div class="alert"><span>☀</span><div><b>Le plan 9 (la cour) est prévu à 17 h 45.</b><br><span class="small">Le soleil se couche à 17 h 28. Encore propose d'échanger avec le plan 6, tourné en intérieur.</span><div class="mt2"><button class="btn sm pri" onclick="swapPlan()">Échanger les plans 9 et 6</button></div></div></div>`}
      <div class="card mt2"><h3>Pourquoi cette alerte</h3><p class="small muted mt2">Encore croise le plan de travail avec l'heure du coucher du soleil sur le lieu de tournage, et avec les plans qui ont besoin de lumière naturelle dans le storyboard.</p></div></div></div>`;
};
function swapPlan() { S.swapped = true; log('Léa Marchand', 'Plans 9 et 6 échangés (coucher du soleil 17 h 28)', 'Plan de travail'); rerender(); toast('Plans échangés. La feuille de service est mise à jour.'); }

/* ----- Équipe & loueurs ----- */
TAB.equipe = () => {
  const offers = [['Studio Focale', 34200], ['Optique Nord', 32500], ['Ciné Matériel 18', 33100]];
  return `<div class="grid g3">
    ${[['Chef opérateur', 'Caméra 16 mm + 3 optiques, essais la veille', 'green', 'Reçu'], ['Chef électricien', '2 HMI 1,8 kW, 1 ballon, groupe silencieux', 'green', 'Reçu'], ['Cheffe déco', 'Miroir ancien 120 cm, à chiner', 'amber', 'En recherche']].map(c => `<div class="card"><div class="eyebrow">${c[0]}</div><p class="mt2">${c[1]}</p><span class="chip ${c[2]} mt2"><i></i>${c[3]}</span></div>`).join('')}</div>
  <div class="row between mt3"><h2 class="h">Caméra & machinerie · 3 loueurs</h2>${S.nego === 2 ? '<span class="chip green"><i></i>4 600 € économisés</span>' : `<button class="btn pri" onclick="nego()" ${S.nego ? 'disabled' : ''}>${S.nego ? 'Négociation en cours…' : 'Négocier dans mon mandat'}</button>`}</div>
  <div class="grid g3 mt2">${offers.map((o, i) => `<div class="card offer ${S.nego === 2 && i === 1 ? 'win' : ''}"><div class="row between"><b>${o[0]}</b>${S.nego === 2 && i === 1 ? '<span class="chip cream">Retenu</span>' : ''}</div><div class="price mt2">${S.nego === 2 && i === 1 ? '27 900 €' : eur(o[1])}</div>${S.nego === 2 && i === 1 ? '<div class="strike">32 500 €</div>' : '<div class="small muted">Devis PDF lu par Encore</div>'}</div>`).join('')}</div>
  <p class="small muted mt2">Mandat fixé par Léa : jusqu'à −15 %, sans changer la liste de matériel. Au-delà, Encore demande l'accord d'un humain.</p>`;
};
async function nego() {
  S.nego = 1; rerender();
  agentSay('Je négocie avec Optique Nord, le moins cher, dans la limite de −15 % fixée par Léa.');
  await sleep(1400); agentSay('Optique Nord propose 29 800 €. Je cite l\'offre de Studio Focale sur les optiques et demande un geste sur 3 jours.');
  await sleep(1600); S.nego = 2;
  log('Encore', 'Loueur Optique Nord retenu à 27 900 € (−14,2 %, dans le mandat)', 'E-mail loueur');
  agentSay('Accord à 27 900 € pour 3 jours, soit 4 600 € d\'économie. Le budget est mis à jour, la ligne cite le nouveau devis.');
  if (route.tab === 'equipe') rerender(); toast('Optique Nord retenu à 27 900 €.');
}

/* ----- Tournage ----- */
TAB.tournage = () => `<div class="grid g2">
  <div class="card"><div class="row between"><h3>Dépenses du jour</h3><span class="chip red"><i></i>Tournage en cours</span></div>
    <div class="row mt" style="gap:26px;align-items:flex-start;flex-wrap:wrap">
      <div class="ticket ${S.ticket === 1 ? 'scanning' : ''}"><div class="scan"></div><b>TAXI PARISIEN</b><br>12/02/2027 · 07:12<br>Course Paris 18e → 3e<br>--------------------<br>Prix TTC ......... 38,50 €<br>TVA 10 % .......... 3,50 €<br>--------------------<br>Merci de votre confiance</div>
      <ul class="ocr" style="flex:1;min-width:200px">${[['Date', '12 févr., 07 h 12'], ['Montant', '38,50 € TTC'], ['Catégorie', 'Régie · transport'], ['Ligne de budget', '8.4 · Transports équipe'], ['Film', 'Le Miroir · Jour 1']].map((f, i) => `<li class="${S.ticket === 2 ? 'on' : ''}" style="transition-delay:${i * .15}s"><span class="muted">${f[0]}</span><b>${f[1]}</b></li>`).join('')}</ul></div>
    <div class="row mt">${S.ticket === 2 ? '<span class="chip green"><i></i>Rattaché à sa ligne de budget</span>' : `<button class="btn pri" onclick="scanTicket()" ${S.ticket ? 'disabled' : ''}>📷 Scanner le ticket</button>`}</div></div>
  <div class="card"><h3>Le plateau en direct</h3><div style="display:flex;gap:20px;align-items:center" class="mt">${ring(S.shots.length / 12)}<div><div style="font-family:var(--serif);font-size:30px">${S.shots.length} plans sur 12</div><div class="small muted">Dernier : plan ${S.shots[S.shots.length - 1] || '–'}</div></div></div>
    <ul class="feed mt">${[['07:12', 'Taxi rattaché au budget'], ['08:02', 'Installation terminée'], ['09:41', 'Plan 1 : prise 3 cerclée'], ['11:20', 'Plans 2 et 10 tournés']].map(f => `<li><time>${f[0]}</time><div>${f[1]}</div></li>`).join('')}</ul>
    <a class="btn sm mt2" href="#/film/miroir/shotlist">Ouvrir la shot list</a></div></div>`;
async function scanTicket() { S.ticket = 1; rerender(); await sleep(2700); S.ticket = 2; log('Encore', 'Ticket de taxi 38,50 € rattaché à la ligne 8.4', 'Photo du ticket'); if (route.tab === 'tournage') rerender(); toast('Ticket lu et rattaché à la ligne 8.4 du budget.'); }

/* ----- Rushes ----- */
function rushGrid() {
  const groups = [['Plan 1 · Le miroir', 'rush-miroir', 3], ['Plan 2 · L\'escalier', 'rush-escalier', 2], ['Plan 3 · Le sac', 'rush-sac', 4]];
  const pos = ['center', '30% 40%', '70% 60%', '50% 20%'], br = [1, .9, 1.05, .85];
  return groups.map(g => `<div class="row between mt"><h3>${g[0]}</h3><span class="small muted">4 prises · rangées par Encore</span></div><div class="rushes mt2">${[1, 2, 3, 4].map(k => `<div class="rush" onclick="toast('Lecture : ${g[0].replace("'", "\\'")}, prise ${k}')"><div class="im" style="background-image:url(${IMG(g[1])});background-position:${pos[k - 1]};filter:brightness(${br[k - 1]})"><span class="tc">00:0${k}:1${k} · 4K</span></div><div class="m"><span>Prise ${k}</span>${k === g[2] ? '<span class="star">★ cerclée</span>' : '<span class="muted">—</span>'}</div></div>`).join('')}</div>`).join('');
}
TAB.rushes = () => `<div class="row between"><p class="sub">Les rushes arrivent du plateau et se rangent seuls par plan, avec la prise cerclée par la scripte.</p><span class="chip">Drive · synchronisé</span></div>${rushGrid()}`;
VIEWS.rushes = () => `<div class="eyebrow">Rushes</div><h1 class="h">Rushes · Le Miroir</h1>${TAB.rushes()}`;

/* ----- Retours ----- */
TAB.retours = () => `<div class="grid g2" style="grid-template-columns:1.5fr 1fr">
  <div><div class="player ${S.calm ? 'calm' : ''}"><img src="${IMG('video-v1')}" alt="Montage V1"><div class="pin" style="left:8%;top:12%">1</div><div class="pin" style="left:62%;top:22%;animation-delay:.2s">2</div>${S.calm ? '<span class="chip cream" style="position:absolute;right:10px;top:10px">Maquette IA · pas un livrable</span>' : ''}</div>
    <div class="scrub"><div class="head"></div><div class="mk" style="left:6%">1</div><div class="mk" style="left:58%">2</div></div>
    <div class="row mt2" style="flex-wrap:wrap"><button class="btn ${S.calm ? '' : 'pri'}" onclick="S.calm=!S.calm;log('Encore','Prévisualisation : vitrail calmé','Maquette IA');rerender()">${S.calm ? 'Revenir au montage V1' : '✨ Prévisualiser « Calme ce vitrail »'}</button><button class="btn" onclick="S.editList=true;log('Encore','Liste des changements envoyée au monteur','Premiere');rerender();toast('Liste envoyée au monteur dans Premiere.')">Envoyer au monteur</button></div>
    <div class="row between mt3"><h3>Déclinaisons 9:16</h3><span class="small muted">Prêtes pour Instagram et TikTok</span></div>
    <div class="vert mt2">${['20% 50%', '55% 50%', '85% 50%'].map((p, i) => `<div class="v" style="background-image:url(${IMG('video-v1')});background-position:${p}"><span>${['Story 15 s', 'Reel 30 s', 'Teaser 6 s'][i]}</span></div>`).join('')}</div></div>
  <div class="card"><h3>Retours de Claire · montage V1</h3>
    <div class="comment"><span class="n">1</span><div><b>« Raccourcis le début »</b><div class="small muted">00:02 · Claire Dumont</div><div class="alert mt2" style="padding:10px"><span>⚠️</span><div class="small">Contredit son retour du 3 févr. : « on garde toute l'arrivée dans l'escalier ». À trancher avec Claire.</div></div></div></div>
    <div class="comment"><span class="n">2</span><div><b>« Calme ce vitrail »</b><div class="small muted">00:21 · Claire Dumont</div><div class="small mt2">Proposition : désaturer le vitrail à l'étalonnage. Prévisualisation disponible.</div></div></div>
    ${S.editList ? `<div class="sep"></div><h3>Liste pour le monteur</h3><ul class="feed mt2"><li><time>00:02</time><div>Garder l'escalier, couper 1,5 s sur le plan 1 <span class="small muted">(à confirmer)</span></div></li><li><time>00:21</time><div>Vitrail : −40 % de saturation, à l'étalonnage</div></li><li><time>V2</time><div>Exporter 16:9 + 3 déclinaisons 9:16</div></li></ul>` : ''}</div></div>`;

/* ----- Clôture ----- */
TAB.cloture = () => {
  return `<div class="grid g3 closeg">
    <div class="card"><div class="eyebrow">Pièces comptables</div><div class="n" data-count="118">0</div><div class="small muted mt2">Rapprochées automatiquement</div></div>
    <div class="card"><div class="eyebrow">Virements</div><div class="n" data-count="42">0</div><div class="small muted mt2">${S.signed ? 'Signés' : 'Prêts, en attente de signature'}</div></div>
    <div class="card"><div class="eyebrow">Marge réelle</div><div class="n" data-count="35100" data-suf=" €">0</div><div class="small muted mt2">Prévue : 28 860 € · +6 240 €</div></div></div>
  <div class="grid g2 mt">
    <div class="card"><h3>Avant de clôturer</h3>${['Factures fournisseurs reçues (118/118)', 'Notes de frais rattachées', 'Droits musique et talents vérifiés', 'Livrables archivés dans le Drive', 'Bilan envoyé à Claire Dumont'].map(r => `<div class="rule">${r}</div>`).join('')}</div>
    <div class="card"><h3>Signature des virements</h3><p class="small muted mt2">42 virements, 158 420 € au total, depuis le compte Qonto de Facteur Humain. Léa a déjà signé, il manque votre signature.</p>
      <div class="row mt">${S.signed ? '<span class="chip green"><i></i>Signés · film clôturé</span>' : '<button class="btn red" onclick="signAll()">Signer les 42 virements</button>'}</div></div></div>`;
};
function signAll() {
  openDrawer('Confirmer la signature', `<p>Vous allez signer <b>42 virements</b> pour un total de <b>158 420 €</b>.</p><div class="rule mt">Double validation : Léa Marchand ✓ puis vous</div><div class="rule">Chaque virement est relié à sa pièce comptable</div><div class="rule">Action journalisée</div><div class="row mt"><button class="btn red" onclick="doSign()">Je signe</button><button class="btn" onclick="closeDrawer()">Annuler</button></div>`);
}
function doSign() { closeDrawer(); S.signed = true; log('Ilann', '42 virements signés, film clôturé', 'Qonto'); confetti(); rerender(); toast('Le Miroir est clôturé. Marge réelle : 35 100 €.'); agentSay('Film clôturé. Je prépare le bilan pour Claire et j\'archive tout dans le Drive.'); }

/* ----- Autres pages ----- */
VIEWS.calendrier = () => {
  const EV = {'2027-02-01': [['Prépa · Le Miroir', '']], '2027-02-03': [['Repérages', '']], '2027-02-05': [['Casting final', '']], '2027-02-08': [['Tournage · Nuit blanche', 'amber']], '2027-02-09': [['Tournage · Nuit blanche', 'amber']], '2027-02-10': [['Essais caméra 16 mm', '']], '2027-02-12': [['Tournage J1 · Le Miroir', 'red']], '2027-02-13': [['Tournage J2 · Le Miroir', 'red']], '2027-02-15': [['Montage', 'green']], '2027-02-17': [['Montage', 'green']], '2027-02-19': [['Retours de Claire', '']], '2027-02-22': [['Étalonnage', 'green']], '2027-02-24': [['Livraison · Origines', 'green']], '2027-02-26': [['Livraison · Le Miroir', 'red']]};
  let cells = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map(d => `<div class="hd">${d}</div>`).join('');
  for (let i = 0; i < 28; i++) { const d = i + 1, k = '2027-02-' + String(d).padStart(2, '0'); cells += `<div class="${d === 12 ? 'today' : ''}">${d}${(EV[k] || []).map(e => `<span class="ev ${e[1]}" onclick="go('#/film/miroir/planning')">${e[0]}</span>`).join('')}</div>`; }
  return `<div class="eyebrow">Calendrier</div><h1 class="h">Février 2027</h1><p class="sub">Tournages, livraisons et rendez-vous de tous les films. Synchronisé avec Google Agenda. Sortie du Miroir le 4 mars.</p><div class="card mt" style="padding:0;overflow:hidden"><div class="cal">${cells}</div></div>`;
};
VIEWS.validations = () => `<div class="eyebrow">Validations</div><h1 class="h">À valider</h1><p class="sub">Tout ce qui attend un accord humain avant de partir.</p>
  <div class="card mt"><table><thead><tr><th>Élément</th><th>Film</th><th>Qui</th><th>Statut</th></tr></thead><tbody>
  <tr class="click" onclick="go('#/film/miroir/validation')"><td><b>Paquet client</b> · récap, scénario, storyboard, budget</td><td>Le Miroir</td><td>Hugo + Léa</td><td>${S.sent ? '<span class="chip green"><i></i>Envoyé</span>' : S.gen >= 4 ? '<span class="chip red"><i></i>À valider</span>' : '<span class="chip"><i></i>Après l\'appel</span>'}</td></tr>
  <tr class="click" onclick="go('#/film/miroir/equipe')"><td><b>Loueur caméra</b> · dans le mandat de −15 %</td><td>Le Miroir</td><td>Léa</td><td>${S.nego === 2 ? '<span class="chip green"><i></i>Validé</span>' : '<span class="chip"><i></i>À négocier</span>'}</td></tr>
  <tr><td><b>Feuille de service J1</b></td><td>Nuit blanche</td><td>Léa</td><td><span class="chip green"><i></i>Validé</span></td></tr>
  <tr><td><b>Montage V2</b></td><td>Origines</td><td>Hugo</td><td><span class="chip amber"><i></i>En cours</span></td></tr></tbody></table></div>`;
VIEWS.budget = () => `<div class="eyebrow">Budget</div><h1 class="h">Budgets des films</h1><p class="sub">Chaque montant vient d'une matrice ou d'un devis réel. Même paramètres, même devis au centime.</p>
  <div class="grid g3 mt">${[['Le Miroir', total(), 200000, '#/film/miroir/budget'], ['Nuit blanche', 148300, 150000, '#/campagnes'], ['Origines', 117500, 125000, '#/campagnes']].map(f => `<a class="card hov" href="${f[3]}"><div class="eyebrow">${f[0]}</div><div class="big mt2" style="font-size:40px">${eur(f[1])}</div><div class="row between small mt"><span class="muted">Enveloppe</span><span>${eur(f[2])}</span></div><div class="bar ${f[1] > f[2] ? 'red' : ''} mt2"><i style="width:${Math.min(100, f[1] / f[2] * 87)}%"></i></div></a>`).join('')}</div>`;
VIEWS.journal = () => `<div class="eyebrow">Journal</div><h1 class="h">Tout est journalisé</h1><p class="sub">Chaque action, humaine ou de l'agent, avec sa source. Rien ne s'efface.</p>
  <div class="card mt"><table><thead><tr><th>Heure</th><th>Qui</th><th>Action</th><th>Source</th></tr></thead><tbody>${S.journal.map(j => `<tr><td class="muted">${j[0]}</td><td><b>${j[1]}</b></td><td>${j[2]}</td><td>${j[3] ? `<span class="chip">${j[3]}</span>` : ''}</td></tr>`).join('')}</tbody></table></div>`;
const CONN = [['Whisper', 'W', 'Transcription des appels', 1], ['Recall.ai', 'R', 'Rejoint les visios', 1], ['Higgsfield', 'H', 'Storyboard et prévisualisations', 1], ['Claude', 'C', 'Récaps, scénarios, notes', 1], ['Google Agenda', 'G', 'Rendez-vous et tournages', 1], ['Gmail', 'M', 'Envois au client et aux loueurs', 1], ['Météo', '☀', 'Lumière et coucher du soleil', 1], ['Drive', 'D', 'Rushes et archives', 1], ['Frame.io', 'F', 'Retours sur le montage', 0], ['Premiere Pro', 'Pr', 'Liste pour le monteur', 1], ['DaVinci Resolve', 'Da', 'Étalonnage', 0], ['Qonto', 'Q', 'Virements et pièces', 1], ['Slack', 'S', 'Alertes équipe', 0], ['WhatsApp', 'Wa', 'Plateau et cliente', 1], ['Loueurs', 'L', 'Devis et disponibilités', 1], ['ChatGPT', 'G', 'Modèle alternatif', 0]];
VIEWS.connecteurs = () => `<div class="eyebrow">Connecteurs</div><h1 class="h">Se branche sur <em>vos</em> outils.</h1><p class="sub">Encore ne remplace pas vos outils, il les synchronise. L'IA ne crée pas. Elle produit.</p>
  <div class="conn mt stag">${CONN.map((c, i) => `<div class="card hov"><div class="row between"><div class="lg">${c[1]}</div><button class="sw ${c[3] ? 'on' : ''}" onclick="CONN[${i}][3]=!CONN[${i}][3];this.classList.toggle('on');toast(CONN[${i}][0]+(CONN[${i}][3]?' connecté':' déconnecté'));log('Ilann',CONN[${i}][0]+(CONN[${i}][3]?' connecté':' déconnecté'),'Connecteurs')" aria-label="Activer"></button></div><b>${c[0]}</b><span class="small muted">${c[2]}</span></div>`).join('')}</div>`;

/* ---------------- Agent ---------------- */
const SUG = {
  home: [["Qu'est-ce qui m'attend aujourd'hui ?", "L'appel de brief du Miroir à 10 h (je prends les notes), les essais costumes de Nuit blanche à 14 h 30, et 3 retours d'Origines que j'ai déjà triés.", ['Ouvrir l\'appel', "go('#/film/miroir/appel')"]], ['Où en est Le Miroir ?', () => S.sent ? 'Paquet validé et envoyé à Claire Dumont. Prochaine étape : sa validation, puis la préparation du tournage.' : S.call === 'done' ? 'Appel fait, paquet client prêt. Il attend la validation de Hugo et Léa.' : "L'appel de brief n'a pas encore eu lieu. Lancez-le, je m'occupe du reste."]],
  appel: [["Lance l'appel de démo", null, null, 'callSim()'], ["Qu'a dit la cliente sur le budget ?", () => S.facts.budget ? "Une enveloppe d'environ 200 000 €, et elle ne veut pas que ça monte trop au-dessus. Je l'ai noté comme point sensible." : "Elle n'en a pas encore parlé. Je vous le signale dès qu'elle le fait."], ["Qu'est-ce qui reste flou ?", "Le ton (elle hésite : « tactile, lumineux ») et la faisabilité de la pellicule dans le délai. Léa a dit oui, avec des essais caméra."]],
  paquet: [["Qu'est-ce que tu as préparé ?", 'Un récap pour Claire, un scénario en 5 séquences, un storyboard de 12 plans et un budget de 84 lignes. Rien n\'est envoyé : Hugo et Léa doivent valider.'], ['Combien de temps ça t\'a pris ?', '27 minutes après la fin de l\'appel. Vous étiez encore en réunion.']],
  storyboard: [['Quel plan est le plus risqué ?', 'Le plan 9, la cour : il a besoin de lumière naturelle et il est prévu à 17 h 45, après le coucher du soleil.', ['Voir le plan de travail', "go('#/film/miroir/planning')"]], ['Régénère le plan 9 plus sombre', null, null, 'regen(9)']],
  budget: [["Pourquoi on dépasse l'enveloppe ?", () => `La pellicule 16 mm et le laboratoire coûtent ${eur(21800)} HT. En numérique, le total passe à ${eur(total('numerique'))}, proche des 200 000 € de Claire.`, ['Simuler en numérique', "setFilm('numerique')"]], ['D\'où vient la ligne caméra ?', 'Du devis du loueur retenu, lu dans son PDF. 11 lignes, aucune estimée par l\'IA.']],
  validation: [['Qui doit encore valider ?', () => S.sent ? 'Personne, le paquet est parti.' : [!S.val.hugo && 'Hugo', !S.val.lea && 'Léa'].filter(Boolean).join(' et ') + ' doit valider.' ], ['Pourquoi deux validations ?', 'Règle n° 1 : rien ne part chez le client sans l\'accord du réalisateur et de la productrice. L\'humain signe.']],
  shotlist: [['Combien de plans restent ?', () => `${12 - S.shots.length} plans sur 12.`]],
  planning: [['Un problème sur le planning ?', 'Oui : le plan 9 (la cour) est prévu après le coucher du soleil, à 17 h 28.', ['Échanger les plans', 'swapPlan()']]],
  equipe: [['Négocie le loueur', null, null, 'nego()'], ['Il manque quoi ?', 'Le miroir ancien de 120 cm : la cheffe déco cherche encore.']],
  tournage: [['Rattache mon ticket de taxi', null, null, 'scanTicket()']],
  rushes: [['Meilleure prise du plan 1 ?', 'La prise 3, cerclée par la scripte : la lumière est la plus douce.']],
  retours: [['Des retours contradictoires ?', 'Oui : « raccourcis le début » contredit son retour du 3 février, où elle voulait garder toute l\'arrivée dans l\'escalier.'], ['Prépare la liste pour le monteur', null, null, "S.editList=true;rerender();toast('Liste envoyée au monteur.')"]],
  cloture: [['Quelle est la marge réelle ?', '35 100 €, soit 6 240 € de plus que prévu, surtout grâce à la négociation du loueur.']],
  calendrier: [['Quel est le prochain tournage ?', 'Nuit blanche le 8 février, puis Le Miroir les 12 et 13.']],
  journal: [['Qui a validé le budget ?', () => S.val.lea ? `Léa Marchand, à ${S.val.lea}.` : 'Personne pour l\'instant.']],
  connecteurs: [['Que fait Whisper ?', 'Il transcrit les appels en français. Je m\'en sers pour retrouver les infos clés et préparer les documents.']],
  validations: [['Qu\'est-ce qui est urgent ?', 'Le paquet client du Miroir : Claire attend un retour dans la journée.']],
  campagnes: [['Quel film demande mon attention ?', 'Le Miroir : il attend votre validation.']],
  client: []
};
let ctxKey = '';
function setCtx(k) {
  if (k === ctxKey) return; ctxKey = k;
  const L = {appel: "Écoute l'appel", paquet: 'Prépare le paquet', budget: 'Surveille le budget', planning: 'Surveille la météo', equipe: 'Négocie pour vous', retours: 'Trie les retours'};
  $('#agentctx').textContent = L[k] || 'Votre agent de production';
  $('#sugg').innerHTML = (SUG[k] || []).map((s, i) => `<button onclick="useSug('${k}',${i})">${s[0]}</button>`).join('');
}
function useSug(k, i) { const s = SUG[k][i]; userSay(s[0]); if (s[3]) { setTimeout(() => new Function(s[3])(), 300); return; } agentSay(typeof s[1] === 'function' ? s[1]() : s[1], s[2]); }
function userSay(t) { $('#msgs').insertAdjacentHTML('beforeend', `<div class="m u">${t}</div>`); scrollMsgs(); }
function agentSay(t, btn) {
  const box = $('#msgs');
  const ty = document.createElement('div'); ty.className = 'm a typing'; ty.innerHTML = '<i></i><i></i><i></i>'; box.appendChild(ty); scrollMsgs();
  setTimeout(() => { ty.remove(); box.insertAdjacentHTML('beforeend', `<div class="m a"><div class="lbl">Encore</div>${t}${btn ? `<div class="act"><button class="btn sm" onclick="${btn[1]}">${btn[0]} →</button></div>` : ''}</div>`); scrollMsgs(); }, 700 + Math.min(900, t.length * 6));
}
function scrollMsgs() { const b = $('#msgs'); b.scrollTop = b.scrollHeight; }
function ask(e) {
  e.preventDefault(); const q = $('#q').value.trim(); if (!q) return; $('#q').value = ''; userSay(q);
  const all = Object.entries(SUG).flatMap(([k, a]) => a.map(s => [k, s]));
  const words = q.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/\W+/).filter(w => w.length > 3);
  let best = null, sc = 0;
  all.forEach(([k, s]) => { const t = s[0].toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); const n = words.filter(w => t.includes(w)).length + (k === ctxKey ? .5 : 0); if (n > sc) { sc = n; best = s; } });
  if (best && sc >= 1) { if (best[3]) { new Function(best[3])(); return; } agentSay(typeof best[1] === 'function' ? best[1]() : best[1], best[2]); }
  else agentSay("Je prépare ça et je le mets dans le film. Comme toujours, rien ne part sans votre validation.");
}
function toggleAgent() { $('#app').classList.toggle('noagent'); }

/* ---------------- UI utilitaires ---------------- */
function toast(t) { const el = document.createElement('div'); el.className = 'toast'; el.innerHTML = `<span class="o"></span>${t}`; $('#toasts').appendChild(el); setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 400); }, 3600); }
function openDrawer(t, html) { $('#dtitle').textContent = t; $('#dbody').innerHTML = html; $('#drawer').classList.add('open'); $('#scrim').classList.add('on'); }
function closeDrawer() { $('#drawer').classList.remove('open'); $('#scrim').classList.remove('on'); }
function countUp(el, to, ms, from = 0, suf) {
  if (!el) return; const t0 = performance.now();
  const f = t => { const p = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - p, 3), v = from + (to - from) * e; el.textContent = suf !== undefined ? Math.round(v).toLocaleString('fr-FR').replace(/ | /g, ' ') + suf : eur(v); if (p < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
}
function confetti() { for (let i = 0; i < 90; i++) { const c = document.createElement('div'); c.className = 'conf'; c.style.left = Math.random() * 100 + 'vw'; c.style.background = ['#c11d2a', '#f4efe6', '#8f897f', '#e9c07a'][i % 4]; c.style.animationDuration = 2 + Math.random() * 2 + 's'; c.style.animationDelay = Math.random() * .5 + 's'; document.body.appendChild(c); setTimeout(() => c.remove(), 5000); } }
function toggleNotif(e) {
  e.stopPropagation(); const n = $('#notif');
  n.innerHTML = `<div style="padding:12px 16px;border-bottom:1px solid var(--line)"><b>Notifications</b></div>` + S.notifs.slice(0, 6).map(x => `<div class="it ${x.nw ? 'new' : ''}" onclick="go('${x.h}');$('#notif').classList.remove('on')">${x.t}<small>${x.w}</small></div>`).join('');
  n.classList.toggle('on'); S.notifs.forEach(x => x.nw = 0); $('#ndot').style.display = 'none';
}
document.addEventListener('click', e => { if (!e.target.closest('#notif')) $('#notif').classList.remove('on'); });

/* ----- Palette ⌘K ----- */
const PAL = [
  ['Accueil', '#/'], ['Campagnes', '#/campagnes'], ['Calendrier', '#/calendrier'], ['Validations', '#/validations'], ['Journal', '#/journal'], ['Connecteurs', '#/connecteurs'], ['Vue cliente · Claire Dumont', '#/client'],
  ...Object.values(TABS).flat().map(t => ['Le Miroir · ' + t[1], '#/film/miroir/' + t[0]]),
  ...SHOTS.map(s => [`Plan ${s.n} · ${s.t}`, `shot:${s.n}`]),
  ["Lancer l'appel de démo", 'do:callSim'], ['Simuler le budget en numérique', 'do:setNum'], ['Négocier le loueur', 'do:nego']
];
let palSel = 0;
function openPal() { $('#pal').classList.add('on'); $('#palq').value = ''; palSel = 0; palRender(); setTimeout(() => $('#palq').focus(), 30); }
function closePal() { $('#pal').classList.remove('on'); }
function palList() { const q = $('#palq').value.toLowerCase(); return PAL.filter(p => p[0].toLowerCase().includes(q)).slice(0, 9); }
function palRender() { const l = palList(); palSel = Math.min(palSel, l.length - 1); $('#palres').innerHTML = l.map((p, i) => `<a class="${i === palSel ? 'sel' : ''}" href="javascript:palGo(${i})">${p[0]}<small>${p[1].startsWith('#') ? 'Page' : p[1].startsWith('shot') ? 'Plan' : 'Action'}</small></a>`).join(''); }
function palGo(i) {
  const p = palList()[i]; if (!p) return; closePal();
  if (p[1].startsWith('#')) go(p[1]);
  else if (p[1].startsWith('shot:')) { go('#/film/miroir/storyboard'); setTimeout(() => openShot(+p[1].slice(5)), 350); }
  else if (p[1] === 'do:callSim') { go('#/film/miroir/appel'); setTimeout(callSim, 400); }
  else if (p[1] === 'do:setNum') { go('#/film/miroir/budget'); setTimeout(() => setFilm('numerique'), 400); }
  else if (p[1] === 'do:nego') { go('#/film/miroir/equipe'); setTimeout(nego, 400); }
}
function palKey(e) { const n = palList().length; if (e.key === 'ArrowDown') { palSel = (palSel + 1) % n; palRender(); e.preventDefault(); } if (e.key === 'ArrowUp') { palSel = (palSel - 1 + n) % n; palRender(); e.preventDefault(); } if (e.key === 'Enter') palGo(palSel); }
document.addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPal(); } if (e.key === 'Escape') { closePal(); closeDrawer(); } });

function resetDemo() { S = fresh(); $('#msgs').innerHTML = ''; ctxKey = ''; welcome(); go('#/'); render(); toast('Démo réinitialisée.'); }
function welcome() { agentSay("Bonjour Ilann. L'appel de brief du Miroir commence à 10 h. Je l'écoute, je prends les notes et je prépare la suite pendant que vous parlez."); }

/* ---------------- Démarrage ---------------- */
render();
setTimeout(() => { $('#intro').classList.add('gone'); render(); welcome(); }, 1800);
if (window.innerWidth <= 1020) $('#app').classList.add('noagent');
