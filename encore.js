/* encore.ai, prototype de démonstration. Données fictives. */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const eur = n => Math.round(n).toLocaleString('fr-FR').replace(/ | /g, ' ') + ' €';
const now = () => new Date().toLocaleTimeString('fr-FR', {hour: '2-digit', minute: '2-digit'});
const IMG = n => `img/${n}.jpg`;

/* ---------------- Les projets de la galaxie (carte de 2000 × 1300) ---------------- */
const MAPW = 2000, MAPH = 1300;
const CLIENTS = {
  valcourt: {n: 'Maison Valcourt', k: 'Mode et maison', col: '#d6b273', x: 700, y: 330},
  sorel: {n: 'Atelier Sorel', k: 'Joaillerie', col: '#8fc2a4', x: 1380, y: 300},
  coste: {n: 'Brasserie Coste', k: 'Restauration', col: '#e08a62', x: 1500, y: 900},
  tandem: {n: 'Agence Tandem', k: 'Agence de publicité', col: '#86a7e0', x: 520, y: 960},
  assort: {n: 'Assort Health', k: 'Santé', col: '#b99be6', x: 1000, y: 1120}
};
/* st : live (vous attend), run (en cours), done (terminé). n : étapes faites sur 13 */
const FILMS = [
  {id: 'miroir', t: 'Le Miroir', c: 'valcourt', k: 'Film publicitaire de 45 secondes', img: 'video-v1', x: 960, y: 560, s: 150, st: 'live', step: 'Le premier appel avec la cliente commence'},
  {id: 'peau', t: 'Seconde peau', c: 'valcourt', k: 'Film publicitaire', img: 'sb-profil', x: 560, y: 470, s: 92, st: 'run', n: 1, step: 'Brief reçu, appel à planifier'},
  {id: 'matieres', t: 'Matières', c: 'valcourt', k: 'Vidéos pour les réseaux sociaux', img: 'sb-sac', x: 760, y: 170, s: 78, st: 'done', n: 13, step: 'Livré et clôturé'},
  {id: 'nuit', t: 'Nuit blanche', c: 'sorel', k: 'Film publicitaire', img: 'rush-escalier', x: 1260, y: 470, s: 110, st: 'run', n: 8, step: 'Tournage demain matin'},
  {id: 'hiver', t: 'Hiver', c: 'sorel', k: 'Vidéos pour les réseaux sociaux', img: 'sb-cour', x: 1580, y: 210, s: 80, st: 'done', n: 13, step: 'Livré et clôturé'},
  {id: 'vitrail', t: 'Le Vitrail', c: 'sorel', k: 'Film de marque', img: 'sb-escalier', x: 1220, y: 140, s: 84, st: 'run', n: 6, step: 'Devis des loueurs en cours'},
  {id: 'origines', t: 'Origines', c: 'coste', k: 'Vidéos pour les réseaux sociaux', img: 'rush-sac', x: 1330, y: 760, s: 104, st: 'run', n: 11, step: 'Montage, deuxième version'},
  {id: 'atelier', t: "L'Atelier", c: 'coste', k: 'Film de marque', img: 'rush-miroir', x: 1720, y: 760, s: 80, st: 'done', n: 13, step: 'Clôturé, marge réelle validée'},
  {id: 'ligne', t: 'Ligne 9', c: 'tandem', k: 'Film institutionnel', img: 'sb-couloir', x: 330, y: 800, s: 90, st: 'run', n: 5, step: 'Plan de travail en préparation'},
  {id: 'salon', t: 'Le Salon', c: 'tandem', k: 'Film publicitaire', img: 'sb-salon', x: 650, y: 760, s: 96, st: 'run', n: 3, step: 'Storyboard en validation chez la cliente'},
  {id: 'chaleur', t: 'Chaleur', c: 'tandem', k: 'Film publicitaire', img: 'sb-radiateurs', x: 300, y: 1110, s: 74, st: 'run', n: 2, step: "Accord de l'équipe attendu"},
  {id: 'assort', t: 'Campagne Assort Health', c: 'assort', k: 'Campagne publicitaire, 300 000 $', img: 'sb-miroir', x: 1100, y: 960, s: 100, st: 'run', n: 1, step: 'Script et mini storyboard en préparation'}
];

/* ---------------- Les 13 étapes d'un film (d'après la vidéo et le brief) ---------------- */
const ACTS = ['Avant le tournage', 'Pendant le tournage', 'Après le tournage'];
const STAGES = [
  {id: 'appel', a: 0, t: 'Appel avec la cliente', d: 'La cliente expose son projet, Encore écoute et prend les notes.', tag: 'Claire → Encore', cap: 'Claire appelle, Encore écoute'},
  {id: 'paquet', a: 0, t: 'Storyboard et budget', d: "Après l'appel, Encore prépare le storyboard et le budget ligne par ligne.", tag: 'Encore', cap: "Après l'appel, Encore prépare tout en tâche de fond"},
  {id: 'accord', a: 0, t: "Accord de l'équipe", d: 'Le réalisateur et la productrice valident avant tout envoi.', tag: 'Encore → Hugo et Léa', cap: "Avant d'envoyer, Encore demande leur accord"},
  {id: 'claire', a: 0, t: 'Validation cliente', d: 'La cliente relit et valide depuis son espace.', tag: 'Claire → Encore', cap: 'Claire valide'},
  {id: 'plan', a: 0, t: 'Plan de travail', d: 'La liste des plans devient le planning du tournage.', tag: 'Encore → Léa', cap: 'La shot list devient le plan de travail'},
  {id: 'chefs', a: 0, t: 'Besoins des équipes', d: 'Chaque chef de poste reçoit sa liste et confirme.', tag: 'Encore → chefs de poste', cap: 'Chaque chef de poste reçoit sa liste et répond'},
  {id: 'loueurs', a: 0, t: 'Devis des loueurs', d: 'Trois loueurs consultés, le meilleur devis est retenu.', tag: 'Encore → loueurs', cap: 'Leurs besoins partent chez trois loueurs'},
  {id: 'plateau', a: 1, t: 'Suivi du tournage', d: 'Les plans tournés se cochent en direct depuis le plateau.', tag: 'Plateau → Encore', cap: 'Les plans tournés se cochent'},
  {id: 'tickets', a: 1, t: 'Notes de frais', d: 'Chaque ticket photographié retrouve sa ligne de budget.', tag: 'Équipe → Encore', cap: 'Chaque ticket retrouve sa ligne de budget'},
  {id: 'rushes', a: 2, t: 'Tri des rushes', d: 'Les rushes se rangent tout seuls sous chaque plan.', tag: 'Plateau → Encore', cap: 'Les rushes se rangent sous chaque plan'},
  {id: 'retours', a: 2, t: 'Retours de la cliente', d: 'Chaque demande est montrée en maquette avant le montage.', tag: 'Encore → Claire', cap: 'Encore lui montre une maquette de son retour'},
  {id: 'livraison', a: 2, t: 'Livraison', d: 'Le film et ses trois versions verticales partent chez la cliente.', tag: 'Encore → Claire', cap: 'Claire reçoit son film'},
  {id: 'compta', a: 2, t: 'Clôture comptable', d: 'Pièces, virements et marge réelle : tout est bouclé.', tag: 'Encore → banque et comptable', cap: 'La compta se boucle, étape par étape'}
];
const SHOTS = [['sb-miroir', 'Le miroir'], ['sb-escalier', "L'escalier"], ['sb-sac', 'Le sac'], ['sb-salon', 'Le salon'], ['sb-couloir', 'La galerie'], ['sb-profil', 'Le profil'], ['sb-radiateurs', 'Les radiateurs'], ['sb-miroir', 'Le reflet', 'transform:scaleX(-1)'], ['sb-cour', 'La cour'], ['sb-escalier', 'Le vitrail', 'transform:scaleX(-1)'], ['sb-sac', 'Le geste', 'background-size:170%'], ['sb-salon', 'Le titre', 'background-size:150%;background-position:70%']];
const SCRIPT = [
  ['Claire', "Bonjour à tous, merci d'avoir pris le temps. Alors voilà, on prépare la sortie de notre collection, ça sort le 4 mars. On voudrait un film pas très long, je dirais 45 secondes, parce que c'est surtout pour les réseaux. Et on aimerait qu'il tourne autour d'un seul objet, le miroir."],
  ['Hugo', "Le miroir comme un personnage, d'accord. Vous avez une idée du ton ?"],
  ['Claire', "Je ne sais pas trop… quelque chose de très tactile, très lumineux. J'avais pensé à de la pellicule, du 16 millimètres, mais est-ce que c'est réaliste avec le délai ?", 'Claire hésite sur la pellicule : à confirmer par la production.'],
  ['Léa', "Oui, c'est faisable, il faut juste un peu plus de préparation et des essais caméra."],
  ['Claire', "Très bien. Et côté budget, on a une enveloppe d'environ 200 000 euros. Enfin… je ne voudrais pas que ça monte trop au-dessus.", "Budget sensible : prévenir Claire avant tout dépassement de l'enveloppe."],
  ['Léa', 'On vous fera un budget détaillé, ligne par ligne.'],
  ['Claire', "Vous pouvez me l'envoyer vite ? On a une validation en interne."],
  ['Léa', 'Dans la journée, avec le storyboard.'],
  ['Claire', 'Parfait, merci.']
];
const FACTS = [['duree', 'Un film de 45 secondes'], ['sortie', 'Sortie le 4 mars'], ['objet', 'Un objet : le miroir'], ['support', 'Pellicule 16 mm'], ['budget', 'Enveloppe : 200 000 €']];
function extract(t) {
  const o = {};
  if (/\d+\s*secondes?/i.test(t)) o.duree = 1;
  if (/(\d{1,2}|premier)\s*(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)/i.test(t)) o.sortie = 1;
  if (/objet\s*,?\s*(le|la|l['’])\s*\w+/i.test(t)) o.objet = 1;
  if (/pellicule|16\s*(mm|millim)/i.test(t)) o.support = 1;
  if (/\d{1,3}(?:[\s.  ]?000)\s*(?:euros|€)/i.test(t)) o.budget = 1;
  return o;
}

/* ---------------- État ---------------- */
let S;
const fresh = () => ({done: new Set(), tr: [], facts: {}, notes: [], call: 'idle', sb: 0, val: {}, sent: 0, claire: 0, crew: {ines: 1}, loueur: 0, shots: new Set([0]), ticket: 0, rush: 0, calm: 0, short: 0, liv: 0, compta: 0, film: 'miroir',
  journal: [['09:02', 'Encore', 'Film « Le Miroir » ouvert à partir de la demande de Maison Valcourt', 'E-mail'], ['09:15', 'Léa Marchand', 'Appel de brief planifié avec Claire Dumont', 'Agenda'], ['09:16', 'Encore', "L'enregistrement est annoncé aux participants", 'Règle']]});
S = fresh();
const log = (w, a, s) => S.journal.unshift([now(), w, a, s || '']);
const cur = () => STAGES.find(s => !S.done.has(s.id)) || STAGES[STAGES.length - 1];
function finish(id) { if (S.done.has(id)) return; S.done.add(id); buildProject(); stageFooter(); }
const filmDone = f => f.id === 'miroir' ? S.done.size : f.n;

/* ---------------- Ciel étoilé : dessiné une seule fois ---------------- */
const sky = $('#sky'), cx = sky.getContext('2d');
function drawSky() {
  const k = Math.min(devicePixelRatio, 2), w = innerWidth * 1.2, h = innerHeight * 1.2;
  sky.width = w * k; sky.height = h * k; sky.style.width = w + 'px'; sky.style.height = h + 'px';
  cx.scale(k, k);
  const n = Math.round(w * h / 2600);
  for (let i = 0; i < n; i++) { const r = Math.random() * 1.1 + .2; cx.fillStyle = `rgba(244,241,234,${(Math.random() * .45 + .12).toFixed(2)})`; cx.beginPath(); cx.arc(Math.random() * w, Math.random() * h, r, 0, 7); cx.fill(); }
}

/* ---------------- Galaxie navigable ---------------- */
const cam = {x: 0, y: 0, k: 1};
const map = $('#map');
function applyCam(anim) {
  map.classList.toggle('anim', !!anim);
  map.style.transform = `translate3d(${cam.x}px,${cam.y}px,0) scale(${cam.k})`;
  sky.style.transform = `translate3d(${cam.x * .04 - innerWidth * .1}px,${cam.y * .04 - innerHeight * .1}px,0)`;
}
function fitAll(anim) {
  const top = innerWidth < 820 ? 250 : 230, bot = innerWidth < 820 ? 150 : 120;
  const x0 = 220, x1 = 1800, y0 = 70, y1 = 1180;
  if (innerWidth < 820) { centerOn(960, 600, .46, anim); return; }
  const side = innerWidth > 1100 ? 300 : 0;
  const k = Math.max(.32, Math.min(1, (innerWidth - 60 - side) / (x1 - x0), (innerHeight - top - bot) / (y1 - y0)));
  cam.k = k; cam.x = (innerWidth - side) / 2 - (x0 + x1) / 2 * k; cam.y = top + (innerHeight - top - bot) / 2 - (y0 + y1) / 2 * k; applyCam(anim);
}
function centerOn(x, y, k, anim) { cam.k = k; cam.x = innerWidth / 2 - x * k; cam.y = (innerHeight + 40) / 2 - y * k; applyCam(anim); }
function zoomAt(px, py, f) {
  const k = Math.min(2.2, Math.max(.35, cam.k * f)); const r = k / cam.k;
  cam.x = px - (px - cam.x) * r; cam.y = py - (py - cam.y) * r; cam.k = k; applyCam();
}
function zoomBtn(f) { zoomAt(innerWidth / 2, innerHeight / 2, f); map.classList.add('anim'); }
function buildWorld() {
  let lines = '', zones = '';
  Object.entries(CLIENTS).forEach(([k, c]) => {
    const fs = FILMS.filter(f => f.c === k); c.nb = fs.length;
    const pts = [c, ...fs], cx0 = pts.reduce((a, p) => a + p.x, 0) / pts.length, cy0 = pts.reduce((a, p) => a + p.y, 0) / pts.length;
    const r = Math.max(...pts.map(p => Math.hypot(p.x - cx0, p.y - cy0))) + 150;
    zones += `<div class="zone" data-c="${k}" style="left:${cx0}px;top:${cy0}px;width:${r * 2}px;height:${r * 2}px;--c:${c.col}"></div>`;
    fs.forEach(f => { lines += `<line data-c="${k}" x1="${c.x}" y1="${c.y}" x2="${f.x}" y2="${f.y}" stroke="${c.col}"/>`; });
  });
  $('#links').setAttribute('viewBox', `0 0 ${MAPW} ${MAPH}`);
  $('#links').innerHTML = lines;
  map.insertAdjacentHTML('afterbegin', zones);
  map.insertAdjacentHTML('beforeend', Object.entries(CLIENTS).map(([k, c]) => `<div class="cl" data-c="${k}" style="left:${c.x}px;top:${c.y}px;--c:${c.col}"><i></i><b>${c.n}</b><small>${c.nb} projet${c.nb > 1 ? 's' : ''}</small></div>`).join('') +
    FILMS.map(f => `<div class="node ${f.st}" style="left:${f.x}px;top:${f.y}px;--s:${f.s}px;--c:${CLIENTS[f.c].col}" data-id="${f.id}" data-c="${f.c}"><div class="disc" style="background-image:url(${IMG(f.img)})"></div><div class="nm">${f.t}</div></div>`).join(''));
  $$('.node').forEach(n => {
    n.addEventListener('pointerenter', e => { focusClient(n.dataset.c); if (e.pointerType === 'mouse') showCard(n.dataset.id); });
    n.addEventListener('pointerleave', e => { focusClient(''); if (e.pointerType === 'mouse') hideCardSoon(); });
    n.addEventListener('click', e => { if (moved) return; if (lastPointer === 'mouse') openFilm(n.dataset.id); else showCard(n.dataset.id, true); });
  });
  $$('.cl').forEach(n => { n.addEventListener('pointerenter', () => focusClient(n.dataset.c)); n.addEventListener('pointerleave', () => focusClient('')); n.addEventListener('click', () => { if (!moved) zoomClient(n.dataset.c); }); });
  $('#clients').innerHTML = `<div class="ch">Clients</div>` + Object.entries(CLIENTS).map(([k, c]) => `<button data-c="${k}" style="--c:${c.col}" onclick="zoomClient('${k}')" onmouseenter="focusClient('${k}')" onmouseleave="focusClient('')"><i></i><span><b>${c.n}</b><small>${c.k}, ${c.nb} projet${c.nb > 1 ? 's' : ''}</small></span></button>`).join('');
  const live = FILMS.filter(f => f.st === 'live').length, run = FILMS.filter(f => f.st !== 'done').length;
  $('#ghead').innerHTML = `<h1>Vos productions</h1><p>${FILMS.length} projets pour ${Object.keys(CLIENTS).length} clients. ${run} sont en cours, dont ${live} qui a besoin de vous maintenant.</p><p class="hint">Chaque couleur est un client, relié à ses projets.<span> Glissez pour vous déplacer, zoomez avec la molette ou deux doigts, cliquez sur un projet pour l'ouvrir.</span></p>`;
}
let pinned = '';
function focusClient(k) {
  k = k || pinned;
  map.classList.toggle('focus', !!k);
  $$('#map [data-c], #links line, #clients button').forEach(e => e.classList.toggle('on', e.dataset.c === k));
}
function zoomClient(k) {
  const c = CLIENTS[k], fs = FILMS.filter(f => f.c === k), pts = [c, ...fs];
  const x0 = Math.min(...pts.map(p => p.x)) - 160, x1 = Math.max(...pts.map(p => p.x)) + 160, y0 = Math.min(...pts.map(p => p.y)) - 140, y1 = Math.max(...pts.map(p => p.y)) + 160;
  const k2 = Math.min(1.3, (innerWidth - 120) / (x1 - x0), (innerHeight - 320) / (y1 - y0));
  pinned = pinned === k ? '' : k; hideCard();
  if (pinned) centerOn((x0 + x1) / 2, (y0 + y1) / 2 + 40 / k2, k2, true); else fitAll(true);
  focusClient('');
}
/* Glisser, molette, pincer */
let drag = null, moved = false, lastPointer = 'mouse';
const pts = new Map();
const gal = $('#gal');
gal.addEventListener('pointerdown', e => {
  if (e.target.closest('.gctl,#card')) return;
  lastPointer = e.pointerType; pts.set(e.pointerId, {x: e.clientX, y: e.clientY});
  moved = false; drag = {x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y, d: 0, k: cam.k};
  if (pts.size === 2) { const [a, b] = [...pts.values()]; drag.d = Math.hypot(a.x - b.x, a.y - b.y); drag.mx = (a.x + b.x) / 2; drag.my = (a.y + b.y) / 2; }
  map.classList.remove('anim');
});
addEventListener('pointermove', e => {
  if (!drag || !pts.has(e.pointerId)) return;
  pts.set(e.pointerId, {x: e.clientX, y: e.clientY});
  if (pts.size === 2 && drag.d) { const [a, b] = [...pts.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); moved = true; zoomAt(drag.mx, drag.my, (drag.k * d / drag.d) / cam.k); return; }
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (!moved && Math.hypot(dx, dy) < 6) return;
  if (!moved) { moved = true; gal.classList.add('grab'); hideCard(); }
  cam.x = drag.cx + dx; cam.y = drag.cy + dy; applyCam();
});
const endDrag = e => { pts.delete(e.pointerId); if (!pts.size) { drag = null; gal.classList.remove('grab'); setTimeout(() => { moved = false; }, 0); } };
addEventListener('pointerup', endDrag); addEventListener('pointercancel', endDrag);
gal.addEventListener('wheel', e => { e.preventDefault(); hideCard(); zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * .0016)); }, {passive: false});
gal.addEventListener('click', e => { if (!e.target.closest('.node,#card,.cl,.gctl') && !moved) { hideCard(); if (pinned) { pinned = ''; focusClient(''); } } });

/* Fiche d'un projet au survol */
let cardT;
function showCard(id, pinned) {
  clearTimeout(cardT);
  const f = FILMS.find(x => x.id === id), c = CLIENTS[f.c], n = filmDone(f), node = $(`.node[data-id="${id}"] .disc`).getBoundingClientRect();
  const st = f.st === 'live' ? ['live', 'A besoin de vous'] : n >= 13 ? ['done', 'Terminé'] : ['run', 'En cours'];
  const el = $('#card');
  el.innerHTML = `<div class="ci" style="background-image:url(${IMG(f.img)})"></div><div class="cb"><div class="ck"><i style="background:${c.col}"></i>${c.n}</div><h3>${f.t}</h3><div class="ct2">${f.k}</div><div class="cs2 ${st[0]}"><i></i>${st[1]}. ${f.step}.</div><div class="cp"><span><b style="width:${n / 13 * 100}%"></b></span>${n} étapes faites sur 13</div><button class="btn red" onclick="openFilm('${f.id}')">Ouvrir le projet →</button></div><button class="cx" onclick="hideCard()" aria-label="Fermer">✕</button>`;
  const W = Math.min(300, innerWidth - 24);
  let x = node.right + 16, y = node.top + node.height / 2 - 120;
  if (x + W > innerWidth - 12) x = node.left - W - 16;
  if (x < 12) { x = Math.max(12, Math.min(innerWidth - W - 12, node.left + node.width / 2 - W / 2)); y = node.bottom + 12; }
  el.style.left = x + 'px'; el.style.top = Math.max(76, Math.min(innerHeight - 300, y)) + 'px';
  el.classList.add('on'); document.body.classList.add('cardon');
}
function hideCardSoon() { cardT = setTimeout(hideCard, 260); }
function hideCard() { clearTimeout(cardT); $('#card').classList.remove('on'); document.body.classList.remove('cardon'); }
$('#card').addEventListener('pointerenter', () => clearTimeout(cardT));
$('#card').addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hideCardSoon(); });

/* ---------------- Vue d'un projet : trois lignes ---------------- */
function buildProject() {
  const f = FILMS.find(x => x.id === S.film); if (!f) return;
  const c = CLIENTS[f.c], n = filmDone(f), mir = f.id === 'miroir';
  const stOf = (s, i) => mir ? (S.done.has(s.id) ? 'done' : cur().id === s.id ? 'now' : 'todo') : (i < n ? 'done' : i === n ? 'now' : 'todo');
  const LAB = {done: 'Fait', now: 'En cours', todo: 'À venir'};
  const sub = mir ? 'Maison Valcourt. Un film publicitaire de 45 secondes autour d’un miroir, sortie le 4 mars.' : `${c.n}. ${f.k}.`;
  $('#proj').innerHTML = `<div class="pw"><div class="phd"><div class="pimg" style="background-image:url(${IMG(f.img)})"></div><div><h1>${f.t}</h1><p>${sub}</p></div><div class="pprog"><b>${n}</b> étapes faites sur 13<span><i style="width:${n / 13 * 100}%"></i></span></div></div>` +
    ACTS.map((a, k) => { const list = STAGES.filter(s => s.a === k); return `<div class="lane"><div class="lh"><b>${a}</b><small>${list.length} étapes</small></div><ol>${list.map(s => { const i = STAGES.indexOf(s), t = stOf(s, i); return `<li class="sp2 ${t} ${open === s.id ? 'sel' : ''}" data-id="${s.id}" onclick="go('#/${f.id}/${s.id}')"><span class="dt">${t === 'done' ? '✓' : i + 1}</span><b>${s.t}</b><small>${s.d}</small><em>${LAB[t]}</em></li>`; }).join('')}</ol></div>`; }).join('') + `</div>`;
}
function crumb(p) {
  const f = FILMS.find(x => x.id === p[0]), s = STAGES.find(x => x.id === p[1]);
  $('#crumb').innerHTML = f ? `<a href="#/">Tous les projets</a><i>/</i>${s ? `<a href="#/${f.id}">${f.t}</a><i>/</i><span>${s.t}</span>` : `<span>${f.t}</span>`}` : '';
  $('#crumb').classList.toggle('on', !!f);
}

/* ---------------- Navigation ---------------- */
let view = '', galCam = null;
const FULL = {outils: 'tools', journal: 'journal', client: 'cspace', agent: 'agentv'};
function route() {
  const p = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const NAV = {outils: 'o', journal: 'j', client: 'c', agent: 'a'};
  $$('nav.top a').forEach(a => a.classList.toggle('on', a.dataset.n === (NAV[p[0]] || 'g')));
  Object.entries(FULL).forEach(([k, id]) => $('#' + id).classList.toggle('on', p[0] === k));
  document.body.classList.toggle('light', p[0] === 'client');
  if (p[0] === 'outils') buildTools(); if (p[0] === 'journal') buildJournal(); if (p[0] === 'client') buildClient(); if (p[0] === 'agent') buildAgent();
  const inFilm = p[0] && FILMS.some(f => f.id === p[0]);
  const galaxy = !inFilm && !FULL[p[0]];
  hideCard(); crumb(inFilm ? p : []);
  if (inFilm && view !== 'film') { galCam = {...cam}; const f = FILMS.find(x => x.id === p[0]); centerOn(f.x, f.y, 2.4, true); }
  if (!inFilm && view === 'film' && galCam) { Object.assign(cam, galCam); applyCam(galaxy); galCam = null; }
  $('#gal').classList.toggle('away', !galaxy);
  if (inFilm) {
    if (S.film !== p[0] || view !== 'film') { S.film = p[0]; }
    view = 'film';
    $('#proj').classList.add('on');
    if (p[1]) openStage(p[1]); else closeStage(true);
    buildProject();
  } else { view = ''; $('#proj').classList.remove('on'); closeStage(true); }
}
const go = h => { location.hash = h; };
function openFilm(id) { go('#/' + id); }
addEventListener('hashchange', route);
let rsz; addEventListener('resize', () => { clearTimeout(rsz); rsz = setTimeout(() => { cx.setTransform(1, 0, 0, 1, 0, 0); drawSky(); applyCam(); }, 200); });
addEventListener('keydown', e => { if (e.key === 'Escape') { if ($('#zoom').classList.contains('on')) $('#zoom').classList.remove('on'); else if (location.hash.split('/').length > 2) go('#/' + S.film); else go('#/'); } });

/* ---------------- Panneau d'étape ---------------- */
let open = '';
function openStage(id) {
  const s = STAGES.find(x => x.id === id); if (!s) return;
  open = id;
  const b = $('#bub'); b.innerHTML = `<span class="tag">${s.tag}</span>${s.cap}`; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on');
  document.body.classList.add('pan');
  if (S.film !== 'miroir') { renderOther(); $('#panel').classList.add('on'); return; }
  $('#ph').innerHTML = `<div class="kick">${ACTS[s.a]}, étape ${STAGES.indexOf(s) + 1} sur 13</div><h2>${s.t}</h2>`;
  $('#pb').innerHTML = (SCENES[id] || (() => ''))();
  $('#pb').scrollTop = 0;
  stageFooter();
  $('#panel').classList.add('on');
  (AFTER[id] || (() => {}))();
  setSugg(id);
}
function stageFooter() {
  if (!open) return;
  const s = STAGES.find(x => x.id === open), i = STAGES.indexOf(s), nx = STAGES[i + 1];
  const pct = a => { const l = STAGES.filter(x => x.a === a); return l.filter(x => S.done.has(x.id)).length / l.length * 100; };
  $('#pf').innerHTML = `<div class="acts">${ACTS.map((a, k) => `<div class="${k === s.a ? 'on' : ''}"><i><b style="width:${pct(k)}%"></b></i><span>${a}</span></div>`).join('')}</div>${nx ? `<button class="btn ${S.done.has(s.id) ? 'red' : ''}" onclick="go('#/${S.film}/${nx.id}')"><span class="nxp">Étape suivante : </span>${nx.t} →</button>` : `<button class="btn" onclick="go('#/')">Tous les projets</button>`}`;
}
function closeStage(silent) {
  if (window.speechSynthesis) speechSynthesis.cancel();
  open = ''; $('#panel').classList.remove('on'); document.body.classList.remove('pan'); $('#bub').classList.remove('on');
  $$('.sp2').forEach(e => e.classList.remove('sel'));
  if (!silent && view === 'film') go('#/' + S.film);
  setSugg(view === 'film' ? 'film' : 'galaxie');
}
function renderOther() {
  const f = FILMS.find(x => x.id === S.film);
  $('#ph').innerHTML = `<div class="kick">${CLIENTS[f.c].n}</div><h2>${f.t}</h2><p class="lede">${f.step}. Les étapes de ce projet se suivent de la même façon que pour Le Miroir.</p>`;
  $('#pb').innerHTML = f.id === 'assort'
    ? `<div class="card"><p>Ce projet accueillera la démonstration adaptée à Assort Health : le script et le mini storyboard, un budget de campagne de 300 000 $ et une marge de 55 000 $.</p><p class="mt mute sm">En attendant, Le Miroir montre chaque étape ouverte, du premier appel à la clôture.</p><button class="btn red mt" onclick="go('#/miroir/appel')">Voir Le Miroir étape par étape</button></div>`
    : `<div class="card"><p>Pour la démonstration, Le Miroir est le projet dont chaque étape est ouverte, du premier appel à la clôture.</p><button class="btn red mt" onclick="go('#/miroir/appel')">Voir Le Miroir étape par étape</button></div>`;
  $('#pf').innerHTML = '';
}

/* ---------------- Les scènes ---------------- */
const SCENES = {}, AFTER = {};
const P = {Claire: 'CD', Hugo: 'HB', 'Léa': 'LM'};

SCENES.appel = () => `<p class="lede">Claire Dumont, de Maison Valcourt, appelle pour un nouveau film. Hugo réalise, Léa produit. Encore écoute l'appel, comprend la demande et prend ses notes sans rien envoyer.</p>
  <div class="people mt">${Object.keys(P).map(n => `<div class="pp" data-v="${n}"><span class="av">${P[n]}</span>${n}</div>`).join('')}</div>
  <div class="modes mt"><button class="mode red" id="callBtn" onclick="callSim()" ${S.call !== 'idle' ? 'disabled' : ''}><span class="mi">▶</span><span><b>Écouter l'appel de démonstration</b><small>Claire, Hugo et Léa parlent à voix haute. Encore transcrit et prend ses notes. Montez le son.</small></span></button><button class="mode" id="micBtn" onclick="micLive()" ${S.call !== 'idle' ? 'disabled' : ''}><span class="mi"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></span><span><b id="micT">Faire l'appel vous-même</b><small id="micS">Jouez la cliente et parlez dans votre micro. Whisper transcrit votre voix à la fin de l'appel.</small></span></button></div>
  <p class="sm mute mt2">L'enregistrement est annoncé et accepté par tous les participants.</p>
  <div class="card mt"><b>Ce qu'Encore a compris</b><ul class="chk mt2">${FACTS.map(f => `<li data-k="${f[0]}" class="${S.facts[f[0]] ? 'on' : ''}"><i>✓</i>${f[1]}</li>`).join('')}</ul><div id="notes">${S.notes.map(n => `<div class="note">Note privée : ${n}</div>`).join('')}</div></div>
  <div class="card"><div class="row sp"><b>Transcription</b><span class="sm mute">Whisper, en français</span></div><div class="tr mt2" id="tr">${S.tr.length ? S.tr.map(l => `<p><b>${l[0]}</b>${l[1]}</p>`).join('') : '<p class="mute" style="border:0">La transcription s\'affiche dès que Claire parle.</p>'}</div></div>`;
async function callSim() {
  if (S.call !== 'idle') return; S.call = 'live'; S.tr = []; S.facts = {}; S.notes = [];
  $('#callBtn').disabled = $('#micBtn').disabled = true; $('#tr').innerHTML = '';
  log('Encore', "Début de l'appel avec Claire Dumont, transcription en cours", 'Whisper');
  for (const l of SCRIPT) await speak(...l);
  endCall();
}
/* Voix de l'appel : synthèse vocale du navigateur, gratuite */
let VOX = null;
function pickVoices() {
  const all = (window.speechSynthesis ? speechSynthesis.getVoices() : []).filter(v => /^fr/i.test(v.lang));
  if (!all.length) return null;
  const F = /Audrey|Aurélie|Amélie|Marie|Virginie|Julie|Denise|Hortense|Eloise|Vivienne|Céline|Chantal|Joana|Google français/i;
  const fr = all.filter(v => /fr[-_]FR/i.test(v.lang));
  const fem = all.find(v => F.test(v.name) && /fr[-_]FR/i.test(v.lang)) || all.find(v => F.test(v.name)) || fr[0] || all[0];
  const fem2 = all.find(v => v !== fem && F.test(v.name)) || fem;
  const male = all.find(v => /Thomas|Daniel|Nicolas|Paul|Henri|Claude|Remy|Rémy|Antoine|Jacques|Guillaume|Fabrice/i.test(v.name)) || fem;
  return {Claire: [fem, 1.05, 1.02], 'Léa': [fem2, fem2 === fem ? 1.25 : 1, 1.04], Hugo: [male, male === fem ? .6 : .95, 1]};
}
if (window.speechSynthesis) { VOX = pickVoices(); speechSynthesis.onvoiceschanged = () => { VOX = pickVoices(); }; }
function voice(who, text) {
  return new Promise(res => {
    if (!window.speechSynthesis || !VOX) return res(false);
    const [v, pitch, rate] = VOX[who] || VOX.Claire;
    const u = new SpeechSynthesisUtterance(text.replace(/…/g, ', ')); u.voice = v; u.lang = v.lang; u.pitch = pitch; u.rate = rate;
    let done = false; const end = () => { if (!done) { done = true; res(true); } };
    u.onend = end; u.onerror = end; setTimeout(end, text.length * 110 + 4000);
    speechSynthesis.speak(u);
  });
}
async function speak(who, text, note) {
  $$('.pp').forEach(p => p.classList.toggle('act', p.dataset.v === who));
  const line = [who, '']; S.tr.push(line);
  const tr = $('#tr'); let p = null;
  if (tr) { p = document.createElement('p'); p.innerHTML = `<b>${who}</b><span class="cur"></span>`; tr.appendChild(p); }
  const vo = VOX ? voice(who, text) : null, words = text.split(' '), step = vo ? Math.max(48, text.length * 62 / words.length) : 48;
  for (const w of words) { line[1] += (line[1] ? ' ' : '') + w; if (p && document.body.contains(p)) { p.lastChild.textContent = line[1]; tr.scrollTop = tr.scrollHeight; } await sleep(step); }
  if (vo) await vo;
  if (p) p.lastChild.classList.remove('cur');
  facts();
  if (note) { S.notes.push(note); const n = $('#notes'); if (n && open === 'appel') n.insertAdjacentHTML('beforeend', `<div class="note">Note privée : ${note}</div>`); }
  await sleep(380);
}
function facts() { const ex = extract(S.tr.map(l => l[1]).join(' ')); Object.keys(ex).forEach(k => { if (!S.facts[k]) { S.facts[k] = 1; const li = $(`.chk li[data-k="${k}"]`); if (li) li.classList.add('on'); } }); }
function endCall() {
  S.call = 'done'; $$('.pp').forEach(p => p.classList.remove('act'));
  log('Encore', "Appel terminé, les cinq informations clés sont retrouvées", 'Whisper');
  finish('appel');
  toast("L'appel est terminé. Encore prépare la suite pendant que vous êtes encore en réunion.");
  say("L'appel est terminé. J'ai retrouvé les cinq informations clés et je prépare le récap, le scénario, le storyboard et le budget.", ['Voir le paquet', "go('#/miroir/paquet')"]);
}
const RELAIS = 'https://encore-relais.einat-guedj.workers.dev';
async function micLive() {
  if (!navigator.mediaDevices || !window.MediaRecorder) { toast("Ce navigateur ne permet pas d'ouvrir le micro. Lancez l'appel de démonstration."); return; }
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({audio: true}); } catch (e) { toast("Le micro n'est pas autorisé. Lancez l'appel de démonstration."); return; }
  S.call = 'live'; S.tr = []; S.facts = {}; $('#tr').innerHTML = '<p class="cur" id="live">À l\'écoute</p>'; $('#callBtn').disabled = true;
  const chunks = [], rec = new MediaRecorder(stream); rec.ondataavailable = e => e.data.size && chunks.push(e.data); rec.start();
  const R = window.SpeechRecognition || window.webkitSpeechRecognition; let dic = null;
  if (R) { dic = new R(); dic.lang = 'fr-FR'; dic.continuous = true; dic.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) { const t = e.results[i][0].transcript.trim(); S.tr.push(['Vous', t]); $('#live').insertAdjacentHTML('beforebegin', `<p><b>Vous</b>${t}</p>`); facts(); } }; dic.onend = () => {}; try { dic.start(); } catch (e) {} }
  const b = $('#micBtn'); b.disabled = false; b.classList.add('rec'); $('#micT').textContent = "Terminer l'appel"; $('#micS').textContent = "Le micro est ouvert. Donnez la durée, la date de sortie, l'objet, le support et le budget, puis cliquez ici.";
  b.onclick = () => { b.disabled = true; b.classList.remove('rec'); $('#micT').textContent = 'Transcription en cours'; $('#micS').textContent = 'Whisper transcrit votre appel.'; if (dic) try { dic.stop(); } catch (e) {} rec.stop(); };
  rec.onstop = async () => {
    stream.getTracks().forEach(t => t.stop());
    $('#live').textContent = 'Whisper transcrit l\'appel';
    try {
      const f = new FormData(); f.append('file', new Blob(chunks, {type: rec.mimeType || 'audio/webm'}), 'appel.webm');
      const r = await fetch(RELAIS + '/transcrire', {method: 'POST', body: f}); const d = await r.json();
      if (!r.ok || !d.texte) throw new Error(d.erreur || 'vide');
      S.tr = [['Vous', d.texte]]; $('#tr').innerHTML = `<p><b>Vous</b>${d.texte}</p><p class="sm mute">Transcrit par Whisper, en français.</p>`; facts();
    } catch (e) { $('#live').remove(); if (!S.tr.length) toast("La transcription n'a pas abouti. Lancez l'appel de démonstration."); }
    if ($('#micT')) { $('#micT').textContent = "Faire l'appel vous-même"; $('#micS').textContent = 'Appel transcrit par Whisper.'; } endCall();
  };
}

SCENES.paquet = () => `<p class="lede">Pendant que l'équipe est encore en réunion, Encore écrit le récap et le scénario, génère les douze plans du storyboard et calcule le budget ligne par ligne, chaque chiffre avec sa source.</p>
  <div class="card mt"><div class="row sp"><span><span class="kick" style="color:var(--red)">Storyboard</span><br><b style="font-size:17px">12 plans générés en IA</b></span><span class="sm mute">Cliquez un plan pour l'agrandir</span></div>
  <div class="sb mt" id="sb">${SHOTS.map((s, i) => `<div style="background-image:url(${IMG(s[0])});${s[2] || ''}" onclick="zoomShot(${i})" title="Plan ${i + 1}, ${s[1]}"></div>`).join('')}</div></div>
  <div class="card"><div class="row sp"><span class="kick">Budget</span><span class="chip">84 lignes, marge 15 %</span></div><div class="money mt2" id="bud">0 €</div><div class="sm mute">HT. Mêmes paramètres, même devis au centime.</div></div>
  <div class="card" id="after" style="text-align:center;${S.sb >= 12 ? '' : 'opacity:.25'}"><div class="chip ok">Storyboard et budget prêts</div><div class="big mt">13 min</div><div style="font-size:20px">après l'appel</div><div class="chips mt" style="justify-content:center"><span class="chip">✓ Récap</span><span class="chip">✓ Scénario</span><span class="chip">✓ Storyboard</span><span class="chip">✓ Budget</span></div></div>`;
AFTER.paquet = async () => {
  if (S.call !== 'done') { $('#pb').insertAdjacentHTML('afterbegin', `<div class="lock" style="margin-bottom:12px">Le storyboard et le budget se préparent après l'appel avec la cliente. <a href="#/miroir/appel" style="text-decoration:underline">Lancer l'appel</a></div>`); return; }
  const cells = $$('#sb div');
  if (S.sb >= 12) { cells.forEach(c => c.classList.add('on')); $('#bud').textContent = eur(221260); return; }
  for (let i = 0; i < 12; i++) { await sleep(260); if (open !== 'paquet') return; cells[i].classList.add('on'); }
  countUp($('#bud'), 221260, 1500); await sleep(1600);
  S.sb = 12; const a = $('#after'); if (a) { a.style.transition = 'opacity .8s'; a.style.opacity = 1; }
  log('Encore', 'Récap, scénario, storyboard de 12 plans et budget de 221 260 € HT préparés', 'Prompts cachés');
  finish('paquet');
  say("Tout est prêt treize minutes après l'appel. Rien n'est parti chez Claire : Hugo et Léa doivent d'abord donner leur accord.", ['Demander leur accord', "go('#/miroir/accord')"]);
};
let zIdx = 0;
function zoomShot(i) { zIdx = i; $('#zimg').src = IMG(SHOTS[i][0]); $('#zimg').style.filter = 'grayscale(1)'; $('#zoom').classList.add('on'); }
async function regenZoom() {
  const im = $('#zimg'), sh = SHOTS[zIdx], btn = $('#zoom .btn'); im.style.transition = 'filter .6s'; im.style.filter = 'grayscale(1) blur(16px) brightness(1.4)'; if (btn) btn.disabled = true;
  let ok = false;
  try {
    const r = await fetch(RELAIS + '/image', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({prompt: `Grey 3D clay render, smooth faceless mannequin figure, untextured matte grey materials, minimalist previz set, soft studio light. Storyboard shot ${zIdx + 1} of a luxury commercial: ${sh[1]}, an antique mirror in an elegant Parisian apartment with wood paneling`})});
    const d = await r.json(); if (r.ok && d.image) { await new Promise(res => { im.onload = res; im.src = d.image; }); ok = true; }
  } catch (e) {}
  if (!ok) await sleep(1200);
  im.style.filter = 'grayscale(1) contrast(1.1)'; if (btn) btn.disabled = false;
  log('Encore', `Plan ${zIdx + 1} régénéré dans le même style`, ok ? 'FLUX' : 'Higgsfield');
  toast(ok ? `Le plan ${zIdx + 1} vient d'être généré par l'IA. L'ancienne version reste dans l'historique.` : `Le plan ${zIdx + 1} a une nouvelle version. L'ancienne reste dans l'historique.`);
}

SCENES.accord = () => {
  const both = S.val.h && S.val.l;
  const sig = (k, n, r, ini) => `<div class="sig"><span class="av">${ini}</span><div class="who"><b>${n}</b><small>${r}</small></div>${S.val[k] ? `<span class="chip ok">Confirmé à ${S.val[k]}</span>` : `<button class="btn red" onclick="sign('${k}')">Confirmer</button>`}</div>`;
  return `<p class="lede">Encore ne remplace pas la décision. Le storyboard et le budget ne partent chez Claire que lorsque le réalisateur et la productrice ont confirmé tous les deux.</p>
  <div class="card mt"><b style="font-family:var(--serif);font-size:24px;font-weight:400">Envoyer à Claire Dumont ?</b>
    <div class="row mt"><div class="pp" style="background:#efe9dd"><span class="av" style="background:url(${IMG('sb-escalier')}) center/cover"></span>Storyboard<br>12 plans</div><div class="pp" style="background:#efe9dd"><span class="av" style="background:#111;color:#fff">€</span>Budget<br>221 260 € HT</div></div>
    <div class="lock mt">Rien ne part sans votre accord</div>
    <div class="mt2">${sig('h', 'Hugo Berthier', 'Réalisateur', 'HB')}${sig('l', 'Léa Marchand', 'Productrice', 'LM')}</div></div>
  ${S.sent ? `<div class="card" style="text-align:center"><span class="chip ok">↑ Storyboard et budget, pour Claire</span><p class="mt2">Claire a reçu un lien vers sa page.</p></div>` : `<button class="btn red mt" onclick="send()" ${both ? '' : 'disabled'}>Envoyer à Claire</button>`}`;
};
function sign(k) { S.val[k] = now(); log(k === 'h' ? 'Hugo Berthier' : 'Léa Marchand', 'Accord donné sur le storyboard et le budget', 'Double accord'); $('#pb').innerHTML = SCENES.accord(); }
function send() { S.sent = 1; log('Léa Marchand', 'Storyboard et budget envoyés à Claire Dumont', 'E-mail'); finish('accord'); $('#pb').innerHTML = SCENES.accord(); toast('Envoyé à Claire Dumont.'); say("C'est parti chez Claire. Elle peut valider, poser une question ou demander à parler à quelqu'un de l'équipe.", ['Voir sa page', "go('#/miroir/claire')"]); }

SCENES.claire = () => `<p class="lede">Claire reçoit une page à son nom, sans compte à créer. Elle y retrouve ce que l'équipe a compris, le storyboard et le budget.</p>
  <div class="client mt"><div class="row sp sm mute"><span>Page de Claire, ouverte par lien</span><span>Maison Valcourt</span></div>
    <h3 style="font-family:var(--serif);font-weight:400;font-size:26px;margin-top:8px">Le Miroir, ce que nous avons compris</h3>
    <ul style="margin:8px 0 0 18px;font-size:13.5px"><li>Un film de 45 secondes, sortie le 4 mars</li><li>Un objet, le miroir, tourné en pellicule 16 mm</li></ul>
    <div class="strip6">${SHOTS.slice(0, 6).map(s => `<div style="background-image:url(${IMG(s[0])});${s[2] || ''}"></div>`).join('')}</div>
    <div class="row sp" style="background:#f3efe6;border-radius:8px;padding:12px"><span><span class="sm mute">Budget</span><br><b style="font-size:20px">221 260 € HT</b></span>${S.claire ? '<span class="chip ok">✓ Validé par Claire Dumont</span>' : '<button class="btn dark" onclick="claireOk()">Valider</button>'}</div>
    ${S.claire ? '' : '<div class="row mt"><button class="btn" onclick="toast(\'Votre question est partie chez Léa.\')">Poser une question</button><button class="btn" onclick="toast(\'Léa Marchand vous rappelle dans l\\\'heure.\')">Parler à quelqu\'un</button></div>'}</div>`;
function claireOk() { S.claire = 1; log('Claire Dumont', 'Film validé', 'Page de Claire'); finish('claire'); confetti(); $('#pb').innerHTML = SCENES.claire(); say("Claire a validé. Je transforme la shot list en plan de travail pour Léa.", ['Voir le plan de travail', "go('#/miroir/plan')"]); }

SCENES.plan = () => `<p class="lede">La shot list devient un plan de travail. Encore regroupe les plans par décor et tient compte de la lumière : le soleil se couche à 17 h 28, la cour passe donc avant.</p>
  <div class="card mt"><div class="row sp"><b>Plan de travail</b><span class="chip" style="background:#111;color:#fff;border-color:#111">Jour 1, jeudi 21 janvier</span></div>
  ${[['8 h 30', 'sb-salon', 'Salon lambrissé', 'Plans 1, 2 et 6'], ['13 h 30', 'sb-couloir', 'Galerie, sur rails', 'Plan 9'], ['15 h 45', 'sb-cour', 'Cour', 'Plan 12'], ['16 h 30', 'sb-escalier', 'Escalier au vitrail', 'Plans 3 et 10']].map(r => `<div class="slot"><b>${r[0]}</b><img src="${IMG(r[1])}" alt=""><span>${r[2]}</span><span class="mute">${r[3]}</span></div>`).join('')}</div>
  <button class="btn red mt" onclick="planOk(this)" ${S.done.has('plan') ? 'disabled' : ''}>${S.done.has('plan') ? 'Envoyé à l\'équipe' : 'Envoyer à l\'équipe'}</button>`;
function planOk(b) { b.disabled = true; b.textContent = "Envoyé à l'équipe"; log('Léa Marchand', 'Plan de travail du jour 1 envoyé à l\'équipe', 'E-mail'); finish('plan'); toast('Le plan de travail est parti chez toute l\'équipe.'); }

const CREW = [['ines', 'Inès', 'Cheffe opératrice', 'IK', ['Corps caméra 16 mm', 'Optiques fixes, 5 focales']], ['tom', 'Tom', 'Chef machiniste', 'TL', ['Dolly et rails, 12 m', '3 machinistes']], ['sami', 'Sami', 'Chef électricien', 'SC', ['Projecteurs HMI', 'Panneaux LED']]];
SCENES.chefs = () => `<p class="lede">Chaque chef de poste reçoit la liste des plans qui le concernent et répond avec ses besoins. Encore les rassemble en une seule liste technique.</p>
  <div class="crew mt">${CREW.map(c => `<div class="card"><div class="row"><span class="av">${c[3]}</span><span><b>${c[1]}</b><br><span class="sm mute">${c[2]}</span></span></div><div class="mt">${c[4].map(x => `<div class="mt2">${x}</div>`).join('')}</div><div class="mt">${S.crew[c[0]] ? '<span class="chip ok">✓ A répondu</span>' : '<span class="chip">En attente</span>'}</div></div>`).join('')}</div>
  ${Object.keys(S.crew).length < 3 ? '<button class="btn red mt" onclick="relance()">Relancer Tom et Sami</button>' : ''}`;
async function relance() { $('#pb').querySelector('.btn.red').disabled = true; for (const k of ['tom', 'sami']) { await sleep(900); S.crew[k] = 1; if (open === 'chefs') $('#pb').innerHTML = SCENES.chefs(); } log('Encore', 'Les trois chefs de poste ont répondu, liste technique prête', 'WhatsApp'); finish('chefs'); say('La liste technique est prête. Je la fais chiffrer par trois loueurs.', ['Voir les loueurs', "go('#/miroir/loueurs')"]); }

SCENES.loueurs = () => `<p class="lede">La liste technique part chez trois loueurs. Encore compare leurs devis et négocie dans la limite fixée par Léa. Elle confirme le loueur retenu.</p>
  <div class="card mt sm"><b>Liste technique</b><div class="mute">D'après les chefs de poste</div><table class="mt2"><tr><td>Corps caméra 16 mm</td><td class="n">1</td></tr><tr><td>Optiques fixes, 5 focales</td><td class="n">1</td></tr><tr><td>Dolly et rails, 12 m</td><td class="n">1</td></tr><tr><td>Projecteurs HMI</td><td class="n">2</td></tr></table></div>
  <div class="offers mt">${[['A', 'Paris 18e', 27900, '−14 %'], ['B', 'Saint-Denis', 29400, '−9,5 %'], ['C', 'Lyon', 28800, '−11 %']].map(o => `<div class="card ${S.loueur && o[0] === 'A' ? 'win' : ''}"><b>Loueur ${o[0]}</b><div class="sm mute">${o[1]}</div><div class="p">${eur(o[2])}</div><div class="row sm"><s class="mute">32 500 €</s><span class="chip red">${o[3]}</span></div></div>`).join('')}</div>
  <div class="card"><div class="row sp"><span><b>Loueur A</b><br><span class="sm mute">Paris 18e, essais sur place</span></span><span class="money" style="font-size:32px">27 900 €</span></div>${S.loueur ? '<span class="chip ok mt">✓ Confirmé par Léa</span>' : '<div class="lock mt">Rien ne part sans votre accord</div><button class="btn red mt" style="width:100%" onclick="loueurOk()">Confirmer le loueur</button>'}</div>`;
function loueurOk() { S.loueur = 1; log('Léa Marchand', 'Loueur A confirmé à 27 900 €, soit 4 600 € économisés', 'Devis loueur'); finish('loueurs'); $('#pb').innerHTML = SCENES.loueurs(); toast('Loueur A confirmé. 4 600 € économisés.'); say("Tout est prêt pour le tournage. Sur le plateau, chaque plan tourné se coche depuis le téléphone.", ['Aller au plateau', "go('#/miroir/plateau')"]); }

SCENES.plateau = () => `<p class="lede">Sur le plateau, la scripte coche chaque plan tourné depuis son téléphone. Tout le monde voit où en est la journée.</p>
  <div class="shots mt">${[[0, 'Plan 1, Le miroir'], [1, "Plan 3, L'escalier"], [2, 'Plan 4, Le sac'], [5, 'Plan 5, Le profil']].map((s, i) => `<div class="shot ${S.shots.has(i) ? 'on' : ''}" style="background-image:url(${IMG(SHOTS[s[0]][0])})" onclick="shot(${i},this)"><span>${s[1]}</span><i>✓</i></div>`).join('')}</div>
  <p class="sm mute mt">Cliquez sur un plan pour le cocher.</p>`;
function shot(i, el) { S.shots.add(i); el.classList.add('on'); log('Plateau', 'Plan tourné et coché', 'Shot list'); if (S.shots.size === 4) { finish('plateau'); toast('Les plans du jour sont dans la boîte.'); } }

SCENES.tickets = () => `<p class="lede">Un membre de l'équipe photographie son ticket. Encore le lit, le range dans la bonne ligne du budget et met le suivi à jour.</p>
  <div class="row mt" style="align-items:flex-start;gap:20px;flex-wrap:wrap"><div class="ticket ${S.ticket === 1 ? 'go' : ''}"><div class="scan"></div><div class="sm mute">Photo prise sur le plateau</div><b style="font-size:15px">Taxi parisien</b><div class="sm mute">21 janvier, 7 h 12</div><table class="mt2"><tr><td>Course</td><td class="n">38,00 €</td></tr><tr><td>Total</td><td class="n">38,00 €</td></tr></table></div>
  <div class="card" style="flex:1;min-width:230px;margin:0"><div class="row sp"><b>Suivi du budget</b><span class="chip ok">Dans l'enveloppe</span></div><table class="mt2"><tr><td>Équipe technique</td><td class="n">44 150 €</td></tr><tr><td>Matériel, loueur A</td><td class="n">27 900 €</td></tr><tr class="${S.ticket === 2 ? 'flash' : ''}"><td>Régie, transports, repas</td><td class="n">${S.ticket === 2 ? '9 898 €' : '9 860 €'}</td></tr><tr><td>Pellicule, laboratoire</td><td class="n">17 120 €</td></tr></table>${S.ticket === 2 ? '<span class="chip ok mt">✓ Ticket rattaché à la ligne Régie</span>' : ''}</div></div>
  ${S.ticket ? '' : '<button class="btn red mt" onclick="scan()">Lire le ticket</button>'}`;
async function scan() { S.ticket = 1; $('#pb').innerHTML = SCENES.tickets(); await sleep(2500); S.ticket = 2; log('Encore', 'Ticket de taxi de 38 € rattaché à la ligne Régie', 'Photo du ticket'); finish('tickets'); if (open === 'tickets') $('#pb').innerHTML = SCENES.tickets(); }

SCENES.rushes = () => `<p class="lede">Les rushes arrivent du plateau. Encore les range sous le plan auquel ils appartiennent, prise par prise.</p>
  <div class="card mt">${[['Plan 1', 'Le miroir', 'sb-miroir', 'rush-miroir'], ['Plan 3', "L'escalier", 'sb-escalier', 'rush-escalier'], ['Plan 4', 'Le sac', 'sb-sac', 'rush-sac']].map(r => `<div class="rush"><span><span class="sm mute">${r[0]}</span><br><b>${r[1]}</b></span><div class="s" style="background-image:url(${IMG(r[2])})"></div><div class="tk">${['center', '30% 40%', '70% 60%'].map(p => `<div style="background-image:url(${IMG(r[3])});background-position:${p}"></div>`).join('')}</div></div>`).join('')}</div>`;
AFTER.rushes = async () => { const t = $$('.rush .tk div'); for (const d of t) { await sleep(S.rush ? 0 : 160); d.classList.add('on'); } if (!S.rush) { S.rush = 1; log('Encore', 'Rushes du jour 1 rangés sous leurs plans', 'Drive'); finish('rushes'); } };

SCENES.retours = () => `<p class="lede">Claire fait ses retours sur le montage. Encore lui montre tout de suite une maquette de ce qu'elle demande, clairement marquée comme une prévisualisation.</p>
  <div class="player mt ${S.short ? 'short' : ''} ${S.calm ? 'calm' : ''}" id="pl"><img src="${IMG('video-v1')}" alt=""><span class="pv">Prévisualisation générée en IA</span></div>
  <div class="strip">${Array.from({length: 9}, (_, i) => `<div class="${i < 4 ? 'cut' : ''}" style="background-image:url(${IMG(['video-v1', 'rush-miroir', 'rush-escalier', 'rush-sac'][i % 4])})"></div>`).join('')}</div>
  <div class="chat mt" id="ch"></div>
  <button class="btn red mt" id="rb" onclick="retours()" ${S.calm ? 'disabled' : ''}>Lire les retours de Claire</button>`;
AFTER.retours = () => { if (S.calm) { $('#ch').innerHTML = RET.map(m => bubble(m)).join(''); } };
const RET = [['c', 'Cliente', 'Raccourcis le début.'], ['e', 'Encore', "C'est prévisualisé. 9 s ramenées à 5 s."], ['c', 'Cliente', 'Calme ce vitrail.'], ['e', 'Encore', 'Voici une maquette.']];
const bubble = m => `<div class="m ${m[0]}"><small>${m[1]}</small>${m[2]}</div>`;
async function retours() {
  $('#rb').disabled = true; const ch = $('#ch'); ch.innerHTML = '';
  for (let i = 0; i < RET.length; i++) { await sleep(900); if (open !== 'retours') return; ch.insertAdjacentHTML('beforeend', bubble(RET[i])); if (i === 1) { S.short = 1; $('#pl').classList.add('short'); } if (i === 3) { S.calm = 1; $('#pl').classList.add('calm'); } }
  log('Encore', 'Deux retours de Claire prévisualisés, liste envoyée au monteur', 'Premiere Pro'); finish('retours');
}

SCENES.livraison = () => `<p class="lede">Le film part chez Claire en version 16:9, avec trois déclinaisons verticales pour les réseaux.</p>
  <div class="deliv mt"><div><div style="aspect-ratio:16/9;background-image:url(${IMG('video-v1')})"></div><span>Film, 45 secondes<br><span class="mute">16:9</span></span></div>${[['rush-escalier', 'Vertical 1'], ['rush-sac', 'Vertical 2'], ['rush-miroir', 'Vertical 3']].map(v => `<div><div style="aspect-ratio:9/16;background-image:url(${IMG(v[0])})"></div><span>${v[1]}<br><span class="mute">9:16</span></span></div>`).join('')}</div>
  <div class="mt" style="text-align:center">${S.liv ? '<span class="chip ok">✓ Livré à Claire Dumont</span>' : '<button class="btn red" onclick="livrer()">Livrer à Claire</button>'}</div>`;
function livrer() { S.liv = 1; log('Léa Marchand', 'Film et trois déclinaisons livrés à Claire Dumont', 'Frame.io'); finish('livraison'); confetti(); $('#pb').innerHTML = SCENES.livraison(); }

const STEPS = [['Justificatifs', '118 pièces rattachées au devis'], ['Banque', 'Qonto rapproché, ligne par ligne'], ['Virements', '42 virements préparés, signés par Léa'], ['Dossier comptable', "Envoyé à l'expert-comptable"], ['Marge réelle', '35 100 €, prévue à 28 860 €']];
SCENES.compta = () => `<p class="lede">Une fois le film livré, Encore boucle la comptabilité étape par étape. Les virements attendent la signature de Léa.</p>
  <div class="card mt"><ul class="steps">${STEPS.map((s, i) => `<li class="${i < S.compta ? 'on' : ''}"><i>✓</i><b>${s[0]}</b><span class="mute">${s[1]}</span></li>`).join('')}</ul></div>
  ${S.compta >= 5 ? '<div class="card" style="text-align:center"><div class="kick">Marge réelle</div><div class="big mt2">35 100 €</div><p class="mute">6 240 € de plus que prévu</p></div>' : '<button class="btn red mt" onclick="compta()">Clôturer le film</button>'}`;
async function compta() { $('#pb').querySelector('.btn.red').disabled = true; for (let i = 1; i <= 5; i++) { await sleep(700); S.compta = i; const li = $$('.steps li')[i - 1]; if (li) li.classList.add('on'); } log('Léa Marchand', 'Film clôturé, marge réelle de 35 100 €', 'Qonto'); finish('compta'); confetti(); if (open === 'compta') $('#pb').innerHTML = SCENES.compta(); say("Le Miroir est clôturé. Tout est archivé et le journal garde la trace de chaque décision."); }

/* ---------------- Outils et journal ---------------- */
const TOOLS = [['WhatsApp', 1], ['Zoom', 1], ['Google Meet', 1], ['Higgsfield', 1], ['Frame.io', 1], ['Premiere Pro', 1], ['DaVinci Resolve', 0], ['Qonto', 1], ['Slack', 0], ['Google Drive', 1], ['Whisper', 1], ['Claude', 1]];
function buildTools() {
  const mob = innerWidth < 820, m = mob ? Math.min(innerHeight * .28, 220) : Math.min(innerWidth * .3, (innerHeight - 300) / 2), rx = mob ? innerWidth / 2 - 74 : m * 1.25;
  $('#tools').innerHTML = `<h1>Se branche sur vos outils</h1><div class="center">E</div>${TOOLS.map((t, i) => { const a = i / TOOLS.length * Math.PI * 2 - Math.PI / 2; return `<span class="tool ${t[1] ? '' : 'off'}" style="margin-left:${Math.cos(a) * rx}px;margin-top:${Math.sin(a) * m + 40}px" onclick="TOOLS[${i}][1]=!TOOLS[${i}][1];this.classList.toggle('off');toast(TOOLS[${i}][0]+(TOOLS[${i}][1]?' est branché.':' est débranché.'))">${t[0]}</span>`; }).join('')}<p>L'IA ne crée pas. Elle produit. Cliquez sur un outil pour le brancher ou le débrancher.</p>`;
}
function buildJournal() { $('#jwrap').innerHTML = `<h1>Tout est journalisé</h1><table>${S.journal.map(j => `<tr><td class="mute">${j[0]}</td><td><b>${j[1]}</b></td><td>${j[2]}</td><td class="mute">${j[3]}</td></tr>`).join('')}</table>`; }

/* ---------------- Espace client (le front du client) ---------------- */
let cTab = 'valider';
function buildClient() {
  const tabs = [['valider', 'À valider'], ['post', 'Post-production'], ['livraisons', 'Livraisons']];
  const val = S.claire;
  const body = {
    valider: () => `<div class="cgrid"><div><div class="kick">Storyboard, 12 plans</div><div class="csb">${SHOTS.map((s, i) => `<div class="cs ${S.cplan && S.cplan[i] ? 'ok' : ''}" onclick="cPlan(${i})"><div style="background-image:url(${IMG(s[0])});${s[2] || ''}"></div><span>Plan ${i + 1}, ${s[1]}</span><i>✓</i></div>`).join('')}</div><p class="sm mute mt">Cliquez sur un plan pour le valider. Les images sont des prévisualisations, pas le film final.</p></div>
      <div><div class="card"><div class="kick">Budget</div><div class="money mt2">221 260 € HT</div><p class="sm mute mt2">Le détail ligne par ligne est joint. Chaque montant indique sa source.</p></div>
      <div class="card"><div class="kick">Votre décision</div>${val ? '<p class="mt2"><span class="chip ok">✓ Film validé</span></p><p class="sm mute mt2">L\'équipe lance la préparation du tournage.</p>' : `<button class="btn dark mt" style="width:100%" onclick="claireOk2()">Valider le film</button><div class="row mt2"><button class="btn" style="flex:1" onclick="toast('Votre question est partie chez Léa.')">Poser une question</button><button class="btn" style="flex:1" onclick="toast('Léa vous rappelle dans l\\'heure.')">Parler à quelqu'un</button></div>`}</div></div></div>`,
    post: () => `<div class="cgrid"><div><div class="player ${S.short ? 'short' : ''} ${S.calm ? 'calm' : ''}" id="cpl"><img src="${IMG('video-v1')}" alt=""><span class="pv">Prévisualisation générée en IA</span><span class="pin" style="left:12%;top:20%">1</span><span class="pin" style="left:30%;top:30%">2</span></div><p class="sm mute mt2">Montage V1, 45 secondes</p></div>
      <div class="card"><b>Vos retours</b><div class="chat mt" id="cch">${S.calm ? RET.map(bubble).join('') : ''}</div>${S.calm ? '' : '<div class="row mt"><button class="btn" onclick="cRet(0)">Raccourcis le début</button><button class="btn" onclick="cRet(1)">Calme ce vitrail</button></div>'}</div></div>`,
    livraisons: () => `<div class="deliv"><div><div style="aspect-ratio:16/9;background-image:url(${IMG('video-v1')})"></div><span>Film, 45 secondes<br><span class="mute">16:9</span></span></div>${[['rush-escalier', 'Vertical 1'], ['rush-sac', 'Vertical 2'], ['rush-miroir', 'Vertical 3']].map(v => `<div><div style="aspect-ratio:9/16;background-image:url(${IMG(v[0])})"></div><span>${v[1]}<br><span class="mute">9:16</span></span></div>`).join('')}</div><p class="mt">${S.liv ? '<span class="chip ok">✓ Livré, prêt à télécharger</span>' : '<span class="chip">Livraison prévue après la post-production</span>'}</p>`
  };
  $('#cspace').innerHTML = `<div class="cw2"><div class="kick">Espace client de Maison Valcourt, ouvert par lien</div><div class="ct">Le Miroir, votre film</div>
    <div class="ctabs">${tabs.map(t => `<button class="${cTab === t[0] ? 'on' : ''}" onclick="cTab='${t[0]}';buildClient()">${t[1]}</button>`).join('')}</div><div class="cbody">${body[cTab]()}</div></div>`;
}
function cPlan(i) { S.cplan = S.cplan || {}; S.cplan[i] = 1; log('Claire Dumont', `Plan ${i + 1} validé`, 'Espace client'); buildClient(); }
function claireOk2() { S.claire = 1; log('Claire Dumont', 'Film validé', 'Espace client'); finish('claire'); confetti(); buildClient(); say('Claire vient de valider le film depuis son espace. Je préviens Hugo et Léa dans Slack.'); }
async function cRet(k) { const ch = $('#cch'); ch.insertAdjacentHTML('beforeend', bubble(RET[k * 2])); await sleep(900); ch.insertAdjacentHTML('beforeend', bubble(RET[k * 2 + 1])); if (k === 0) { S.short = 1; $('#cpl').classList.add('short'); } else { S.calm = 1; $('#cpl').classList.add('calm'); } log('Claire Dumont', 'Retour sur le montage, prévisualisé par Encore', 'Espace client'); if (S.short && S.calm) finish('retours'); }

/* ---------------- Agent dans Slack ou Teams ---------------- */
const AG = [
  ['enc', "Bonjour l'équipe. Le storyboard et le budget du Miroir sont prêts, 13 minutes après l'appel avec Claire.", [['Voir le storyboard', 'agStory'], ['Pourquoi 221 260 € ?', 'agBud']]],
];
let agLog = null;
function buildAgent() {
  if (!agLog) agLog = AG.map(m => m.slice());
  $('#agentv').innerHTML = `<div class="slk"><aside><b class="ws">Maison Valcourt</b><div class="sec">Canaux</div><div class="chn on"># prod-le-miroir</div><div class="chn"># marketing</div><div class="chn"># général</div><div class="sec">Applications</div><div class="chn"><span class="eapp">E</span> Encore</div></aside>
    <main><div class="sh"># prod-le-miroir <span class="mute sm">Claire, Hugo, Léa et Encore</span></div><div class="sm2" id="slog">${agLog.map(agMsg).join('')}</div><div class="sin"><input id="sq" placeholder="Écrire dans #prod-le-miroir" onkeydown="if(event.key==='Enter')agAsk()"><span class="sm mute sbhint">Slack ou Teams, au choix du client</span></div></main></div>`;
  const l = $('#slog'); l.scrollTop = l.scrollHeight;
}
function agMsg(m) {
  const who = m[0] === 'enc' ? '<span class="eapp">E</span><b>Encore</b><span class="app">APP</span>' : `<span class="av">${m[0].slice(0, 2).toUpperCase()}</span><b>${m[0]}</b>`;
  return `<div class="smsg"><div class="sw">${who}<span class="mute sm">${m[3] || now()}</span></div><div class="stx">${m[1]}</div>${m[2] ? `<div class="row" style="flex-wrap:wrap;margin-top:6px">${m[2].map(b => `<button class="sbtn" onclick="${b[1]}()">${b[0]}</button>`).join('')}</div>` : ''}</div>`;
}
async function agPush(m) { m[3] = now(); agLog.push(m); const l = $('#slog'); if (l) { l.insertAdjacentHTML('beforeend', agMsg(m)); l.scrollTop = l.scrollHeight; } }
async function agStory() { await agPush(['Claire', 'Je peux voir le storyboard ?']); await sleep(800); await agPush(['enc', `Le voici, 12 plans en prévisualisation.<div class="sbx">${SHOTS.slice(0, 6).map(s => `<div style="background-image:url(${IMG(s[0])});${s[2] || ''}"></div>`).join('')}</div>`, [['Valider dans mon espace', 'agOpen'], ['Demander un changement', 'agChange']]]); }
async function agBud() { await agPush(['Claire', 'Pourquoi 221 260 € ?']); await sleep(800); await agPush(['enc', "C'est la somme de 84 lignes, plus la marge de 15 %. Les plus grosses : équipe technique 44 150 €, matériel 27 900 € et pellicule 17 120 €. Chaque ligne cite sa source, aucune n'est estimée par l'IA.", [['Voir le détail', 'agOpen']]]); }
async function agChange() { await agPush(['Claire', 'Le plan 9 peut être plus lumineux ?']); await sleep(900); await agPush(['enc', "C'est noté. J'en prépare une version plus lumineuse et je la soumets à Hugo avant qu'elle vous revienne. Rien ne change sans son accord."]); log('Claire Dumont', 'Demande de changement sur le plan 9', 'Slack'); }
function agOpen() { cTab = 'valider'; go('#/client'); }
async function agAsk() { const q = $('#sq').value.trim(); if (!q) return; $('#sq').value = ''; await agPush(['Claire', q]); await sleep(900); await agPush(['enc', "Bien reçu. Je le transmets à Léa et je vous réponds ici dès qu'elle a validé."]); }

/* ---------------- Encore, l'agent ---------------- */
const SUG = {
  galaxie: [["Qu'est-ce qui demande mon attention ?", "Le Miroir : le premier appel avec Claire Dumont commence. Nuit blanche tourne demain matin et Origines attend vos retours sur la deuxième version.", ['Ouvrir Le Miroir', "go('#/miroir')"]], ['Comment lire la galaxie ?', "Chaque rond est un projet, relié à son client. Le rouge signale le projet qui a besoin de vous, le gris ceux qui sont terminés. Glissez pour vous déplacer, zoomez avec la molette et cliquez sur un projet pour l'ouvrir."]],
  film: [["Où en est Le Miroir ?", () => `Étape en cours : ${cur().t.toLowerCase()}. ${S.done.size} étapes sur 13 sont faites.`, null], ['Par où commencer ?', "Par l'appel avec la cliente, en haut à gauche de la première ligne. Chaque étape faite allume la suivante.", ['Appel avec la cliente', "go('#/miroir/appel')"]]],
  appel: [["Lance l'appel", null, null, 'callSim()'], ["Qu'est-ce qui reste flou ?", "Le ton : Claire hésite entre « tactile » et « lumineux ». Et la pellicule dans le délai, que Léa a confirmée avec des essais caméra."]],
  paquet: [['Pourquoi 221 260 € ?', "C'est la somme des 84 lignes et de la marge de 15 %. Chaque ligne cite sa source : matrice de prix, devis ou grille de salaires. Rien n'est estimé par l'IA."]],
  accord: [['Pourquoi deux accords ?', "C'est la première règle d'Encore : rien ne part chez le client sans l'accord du réalisateur et de la productrice."]],
  loueurs: [['Comment tu as négocié ?', "J'ai envoyé la même liste aux trois loueurs, puis demandé un geste à chacun dans la limite de 15 % fixée par Léa. Le loueur A est le moins cher avec les essais sur place."]],
  retours: [['Des retours contradictoires ?', "Raccourcir le début contredit une demande précédente de Claire, qui voulait garder toute l'arrivée dans l'escalier. Je le signale à Hugo avant le montage."]],
  compta: [['Pourquoi la marge est plus haute ?', "Surtout grâce au loueur, 4 600 € économisés, et à une journée de régie en moins."]]
};
let sugKey = 'galaxie';
function setSugg(k) { sugKey = SUG[k] ? k : (view === 'film' ? 'film' : 'galaxie'); $('#sugg').innerHTML = SUG[sugKey].map((s, i) => `<button onclick="useSug(${i})">${s[0]}</button>`).join(''); }
function useSug(i) { const s = SUG[sugKey][i]; user(s[0]); if (s[3]) { if (!location.hash.includes('/appel')) go('#/miroir/appel'); setTimeout(() => new Function(s[3])(), 500); return; } say(typeof s[1] === 'function' ? s[1]() : s[1], s[2]); }
function user(t) { $('#msgs').insertAdjacentHTML('beforeend', `<div class="m u">${t}</div>`); $('#msgs').scrollTop = 1e6; }
function say(t, btn) {
  const box = $('#msgs'), ty = document.createElement('div'); ty.className = 'm a typing'; ty.innerHTML = '<i></i><i></i><i></i>'; box.appendChild(ty); box.scrollTop = 1e6;
  if (!$('#chat').classList.contains('on')) $('#eDot').style.display = 'block';
  setTimeout(() => { ty.remove(); box.insertAdjacentHTML('beforeend', `<div class="m a">${t}${btn ? `<br><button class="btn" onclick="${btn[1]}">${btn[0]} →</button>` : ''}</div>`); box.scrollTop = 1e6; }, 600 + Math.min(900, t.length * 5));
}
function ask(e) {
  e.preventDefault(); const q = $('#q').value.trim(); if (!q) return; $('#q').value = ''; user(q);
  const n = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const w = n(q).split(/\W+/).filter(x => x.length > 3); let best = null, sc = 0;
  Object.values(SUG).flat().forEach(s => { const k = w.filter(x => n(s[0]).includes(x)).length; if (k > sc) { sc = k; best = s; } });
  if (best && best[1]) say(typeof best[1] === 'function' ? best[1]() : best[1], best[2]);
  else say("Je m'en occupe et je le range dans le film. Comme toujours, rien ne part sans l'accord de l'équipe.");
}
function toggleChat() { $('#chat').classList.toggle('on'); $('#eDot').style.display = 'none'; }

/* ---------------- Petits effets ---------------- */
function toast(t) { const el = document.createElement('div'); el.className = 'toast'; el.textContent = t; document.body.appendChild(el); setTimeout(() => el.remove(), 3600); }
function countUp(el, to, ms) { const t0 = performance.now(); const f = t => { const p = Math.min(1, (t - t0) / ms), v = to * (1 - Math.pow(1 - p, 3)); if (el) el.textContent = eur(v); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }
function confetti() { for (let i = 0; i < 80; i++) { const c = document.createElement('div'); c.className = 'conf'; c.style.left = Math.random() * 100 + 'vw'; c.style.background = ['#a3121e', '#f7f4ee', '#8b8478'][i % 3]; c.style.animationDuration = 2 + Math.random() * 2 + 's'; c.style.animationDelay = Math.random() * .4 + 's'; document.body.appendChild(c); setTimeout(() => c.remove(), 4800); } }

/* ---------------- Démarrage ---------------- */
drawSky(); buildWorld(); fitAll(); setSugg('galaxie'); route();
setTimeout(() => { $('#intro').classList.add('gone'); say("Bonjour. Le Miroir, pour Maison Valcourt, a besoin de vous : le premier appel avec Claire Dumont commence. Il est en rouge au centre de la galaxie : cliquez dessus pour l'ouvrir."); }, 2200);
