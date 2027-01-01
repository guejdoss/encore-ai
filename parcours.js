/* encore.ai : on rassemble. L'accueil complet de la V1, les nouveautés de la V2,
   et un seul formulaire de création de projet (celui de la V1, avec le choix tournage réel ou génératif). */

/* ---------- Ce qui est créé pendant la démo reste dans l'onglet, pas plus ---------- */
try { localStorage.removeItem('enc-ajouts'); } catch (e) {}
const NPK = 'enc-np';
function npSave() {
  try {
    const fs = FILMS.filter(f => f.np);
    sessionStorage.setItem(NPK, JSON.stringify({
      c: Object.fromEntries(Object.entries(CLIENTS).filter(([, c]) => c.np)),
      f: fs,
      st: Object.fromEntries(fs.filter(f => ST[f.id]).map(f => [f.id, {v2: ST[f.id].v2, journal: ST[f.id].journal}]))
    }));
  } catch (e) {}
}
(function npLoad() {
  try {
    const d = JSON.parse(sessionStorage.getItem(NPK) || 'null'); if (!d) return;
    Object.assign(CLIENTS, d.c);
    d.f.forEach(f => { if (!FILMS.some(x => x.id === f.id)) FILMS.push(f); });
    Object.entries(d.st || {}).forEach(([id, s]) => { const x = fresh(); x.film = id; x.v2 = s.v2; x.journal = s.journal || []; ST[id] = x; });
  } catch (e) {}
})();
{ const r = window.v2Render; window.v2Render = (...a) => { r(...a); npSave(); }; }

/* Un projet créé pendant la démo est toujours compté en euros */
{ const lf = loadFilm; window.loadFilm = id => { lf(id); if (!DATA[id]) CUR = '€'; }; }

/* ---------- Le formulaire unique : client, type de projet, projet ---------- */
let npNewC = 0;
function newProj2(c, withClient) {
  npNewC = withClient ? 1 : 0; npMode = 'real';
  const cls = Object.entries(CLIENTS);
  const opt = c || (npNewC ? '__new' : cls[0][0]);
  modal(`<div class="kick">Nouveau projet</div><h3 class="serif">Pour quel client, et quel type de film ?</h3>
  <div class="npf mt2">
    <label class="fld"><span>Client</span><select id="npC" onchange="npNewC=this.value==='__new'?1:0;$('#npNC').classList.toggle('on',!!npNewC)">${cls.map(([k, x]) => `<option value="${k}" ${k === opt ? 'selected' : ''}>${esc(x.n)}</option>`).join('')}<option value="__new" ${opt === '__new' ? 'selected' : ''}>+ Nouveau client</option></select></label>
    <div class="npnc ${opt === '__new' ? 'on' : ''}" id="npNC"><div class="fgrid">${fld('ncN', 'Entreprise', 'Ex. : Maison Lumen')}${fld('ncK', 'Secteur', 'Ex. : Cosmétique')}${fld('ncW', 'Contact', 'Prénom et nom')}${fld('ncR', 'Fonction', 'Ex. : Directrice marketing')}</div></div>
    <div class="fld mt"><span>Type de projet</span></div>
    <div class="tpl">${Object.entries(MODES).map(([k, m]) => `<button type="button" class="${npMode === k ? 'on' : ''}" onclick="npMode='${k}';$$('.tpl button').forEach(b=>b.classList.toggle('on',b===this))"><span class="tplv ${k}">${(k === 'real' ? ['Concept', 'Storyboard', 'Budget', 'Production'] : ['Concept', 'Storyboard', 'Budget', 'Livraison']).map(x => `<i>${x}</i>`).join('')}</span><b>${m[0]}</b><small>${m[1]}</small></button>`).join('')}</div>
    ${projFields()}
  </div>
  <p class="err sm" id="nErr"></p><div class="row mt"><button class="btn dark" onclick="saveProj2()">Créer le projet</button><button class="btn" onclick="closeModal()">Annuler</button></div>`, 'form');
  setTimeout(() => { const e = $(npNewC || opt === '__new' ? '#ncN' : '#npT'); if (e) e.focus(); }, 50);
}
function saveProj2() {
  let k = $('#npC').value;
  if (!$('#npT').value.trim()) { $('#nErr').textContent = 'Donnez un titre au projet.'; $('#npT').focus(); return; }
  if (k === '__new') {
    const n = $('#ncN').value.trim(); if (!n) { $('#nErr').textContent = 'Indiquez le nom du nouveau client.'; return; }
    k = slug(n); while (CLIENTS[k]) k += '-2';
    CLIENTS[k] = {n, k: $('#ncK').value.trim() || 'Secteur à préciser', col: PAL[Object.keys(CLIENTS).length % PAL.length], who: $('#ncW').value.trim() || 'Contact à préciser', role: $('#ncR').value.trim() || 'À préciser', since: new Date().toLocaleDateString('fr-FR', {month: 'long', year: 'numeric'}), np: 1};
  }
  const t = $('#npT').value.trim(); if (!t) { $('#nErr').textContent = 'Donnez un titre au projet.'; return; }
  const b = parseInt(($('#npB').value || '').replace(/\D/g, ''), 10) || 0;
  const id = slug(t) + '-' + Date.now().toString(36);
  FILMS.push({id, t, c: k, k: $('#npK').value.trim() || (npMode === 'gen' ? 'Film génératif' : 'Film publicitaire'), img: GENIMG[FILMS.length % GENIMG.length], b, due: $('#npD').value.trim() || 'À définir', st: 'run', n: 0, step: 'Demande du client', mode: npMode, np: 1});
  npNewC = 0; closeModal();
  loadFilm(id); log('Vous', `Projet « ${t} » créé pour ${CLIENTS[k].n}`, 'Encore');
  npSave(); toast(`Projet « ${t} » créé. Première étape : la demande de ${CLIENTS[k].n}.`);
  go(`#/${id}/concept`);
}
window.newProject = c => newProj2(c);
window.newClient = () => newProj2('', 1);


/* ---------- L'accueil : celui de la V1, complet, avec en plus les démos et les espaces ---------- */
TICKS.splice(0, TICKS.length,
  ['Encore a rattaché un ticket de taxi à la ligne « Régie » de Healthcare that remembers.', '#/assort/budget/frais'],
  ['Le loueur B a répondu pour Le Miroir : 3 100 € de moins que le prix public.', '#/miroir/production/loueurs'],
  ['Claire Dumont a validé la livraison du Miroir en 4 formats.', '#/miroir/production/livraison'],
  ['Jordan Lee attend le storyboard de Healthcare that remembers.', '#/assort/storyboard'],
  ['Météo du tournage à San Francisco : ciel dégagé, lever du soleil à 5 h 52.', '#/assort/production/plan'],
  ['Seconde peau : Encore a proposé 6 plans générés, à relire.', '#/peau/storyboard']);
function spWith(f, fn) { const prevS = S; S = ST[f.id] || {film: f.id, done: new Set(), sbTxt: {}, journal: []}; try { return fn(); } catch (e) { return null; } finally { S = prevS; } }
function spCount(f) { return spWith(f, () => { const sp = spacesOf(f); return [sp.filter(s => spState(s.id)[0] === 'ok').length, sp.length]; }) || [0, 4]; }
function spNextT(f) { return spWith(f, () => { const sp = spacesOf(f), nx = sp.find(s => spState(s.id)[0] !== 'ok'); return nx ? nx.t : 'Livré'; }) || f.step; }
function nextFor(f) {
  const c = spCount(f), cl = CLIENTS[f.c], first = cl.who.split(' ')[0];
  if (c[0] === c[1]) return {t: 'Film livré', who: 'Tout reste consultable dans chaque espace', done: 1, href: `#/${f.id}`};
  if (f.id === 'assort') return {t: `Faire valider le concept par ${first}`, who: 'Écouter l’appel, puis relire les textes', href: '#/assort/concept'};
  const n = spWith(f, () => npNext());
  if (n) return {t: n[0], who: n[1], href: n[2]};
  const nx = spNextT(f); return {t: nx, href: `#/${f.id}`};
}
const _crmV1 = _crm;
window.buildCRM = function (ck) {
  _crmV1(ck); if (ck) return;
  const el = $('#crm .page'); if (!el) return;
  const h = el.querySelector('.ph1 .btn'); if (h) h.insertAdjacentHTML('afterend', ' <button class="btn dark mt" onclick="newProj2()">+ Nouveau projet</button>');
  const band = el.querySelector('.studio');
  const start = `<div class="kick mt">Démarrer</div><div class="hstart">
    <a href="#/miroir"><span class="hsb" style="background-image:url(${COVER(FILMS.find(f => f.id === 'miroir'), 900)})"></span><span class="hst"><small>Projet livré, tout est rempli</small><b>Le Miroir</b><span>De l'appel à la livraison : chaque espace montre ce qui a été fait.</span></span></a>
    <a href="#/assort/concept/appel"><span class="hsb" style="background-image:url(${COVER(FILMS.find(f => f.id === 'assort'), 900)})"></span><span class="hst"><small>Projet en cours, appel enregistré</small><b>Healthcare that remembers</b><span>Écoutez l'appel avec Jordan, puis suivez le projet espace par espace.</span></span></a>
    <button onclick="newProj2()"><span class="hsb new"><i>+</i></span><span class="hst"><small>À vous</small><b>Créer votre projet</b><span>Tournage réel ou génératif. Vous jouez votre client, Encore prépare la suite.</span></span></button></div>`;
  const order = f => { const c = spCount(f); return c[0] === c[1] ? 2 : 0; };
  const rows = FILMS.slice().sort((a, b) => order(a) - order(b)).map(f => { const prevS = S; S = ST[f.id] || {film: f.id, done: new Set(), sbTxt: {}, journal: []}; let out = ''; try { const sp = spacesOf(f), st = sp.map(s => spState(s.id)), na = nextFor(f); out = `<a class="hrow ${na.done ? 'isdone' : ''}" href="${na.href}"><span class="thumb" style="background-image:url(${COVER(f, 300)})"></span><span class="hn"><b>${f.t}</b><small>${CLIENTS[f.c].n}, ${f.k.toLowerCase()}</small></span><span class="mchip ${MODE(f)}">${MODES[MODE(f)][0]}</span><span class="hsp">${sp.map((s, i) => `<span class="${st[i][0]}"><i></i><small>${s.t}</small></span>`).join('')}</span><span class="hnx"><small>${na.done ? 'Statut' : 'À faire maintenant'}</small>${na.t}${na.who ? `<em>${na.who}</em>` : ''}</span><span class="hdue"><small>Livraison</small>${f.due}</span></a>`; } catch (e) {} S = prevS; return out; }).join('');
  const spaces = `<div class="row sp mt"><div class="kick">Vos projets, et ce qu'il faut faire maintenant</div><span class="sm mute">Concept, storyboard, budget, production</span></div><div class="home2"><div class="hlist">${rows}</div></div>`;
  if (band) { band.insertAdjacentHTML('beforebegin', spaces); band.insertAdjacentHTML('afterend', start); } else el.insertAdjacentHTML('beforeend', spaces + start);
  /* Un seul ordre, des sections régulières : projets, à venir, démos, clients. Le grand bandeau Assort double la carte « Démarrer », il est rangé. */
  const kids = [...el.children], pick = sel => kids.filter(k => k.matches(sel));
  const hero = pick('.hero2')[0]; if (hero) { const kk = hero.previousElementSibling; if (kk && kk.classList.contains('kick')) kk.remove(); hero.remove(); }
  const sec = (label, right, nodes) => { if (!nodes.filter(Boolean).length) return; const w = document.createElement('section'); w.className = 'hsec'; w.innerHTML = `<div class="hsech"><span class="kick">${label}</span>${right ? `<span class="sm mute">${right}</span>` : ''}</div>`; nodes.filter(Boolean).forEach(n => w.appendChild(n)); el.appendChild(w); };
  const projH = pick('.row.sp').find(k => /Vos projets/.test(k.textContent)), proj = pick('.home2')[0];
  const upcH = pick('.row.sp').find(k => /Ce qui arrive/.test(k.textContent)), upc = pick('.upc')[0];
  const demoH = pick('.kick').find(k => /Démarrer/.test(k.textContent)), demo = pick('.hstart')[0];
  const db = pick('.dbbar')[0], rest = kids.slice(kids.indexOf(db) + 1).filter(k => !k.matches('.hsec'));
  [projH, upcH, demoH].forEach(x => x && x.remove());
  sec('Vos projets, et ce qu’il faut faire maintenant', 'Concept, storyboard, budget, production', [proj]);
  sec('Ce qui arrive', 'Livraisons et tournages à venir', [upc, band]);
  sec('Projets phares', 'Un film livré, un film en cours, et le prochain', [demo]);
  sec('Vos clients', '', [db, ...rest]);
};

/* =====================================================================
   Le moteur des projets : chaque projet, existant ou créé pendant la démo,
   est rempli selon les étapes qu'il a validées. Rien n'est vidé après une validation.
   ===================================================================== */
const NF = {
  peau: {mode: 'gen', sujet: 'Seconde peau, la nouvelle ligne de soins de Maison Valcourt', obj: 'le flacon', duree: '30 s', diff: 'les réseaux sociaux', ton: 'doux et sensoriel', style: 'macro, organique, fait de textures de peau et de lumière'},
  matieres: {sujet: 'les trois matières de la collection : le lin, le cuir et le laiton', obj: 'la main sur la matière', duree: '3 vidéos de 15 s', diff: 'Instagram et TikTok', ton: 'tactile et lumineux', lieu: "dans l'atelier de la maison"},
  nuit: {sujet: "Nuit blanche, la collection de nuit d'Atelier Sorel", obj: 'la bague sous les lumières de la ville', duree: '60 s', diff: 'le cinéma et les réseaux', ton: 'onirique', lieu: 'à Paris, la nuit, dans les rues et sur les toits', dec: 'Rues et toits de Paris'},
  hiver: {sujet: "la collection d'hiver d'Atelier Sorel", obj: 'le collier sur un pull en laine', duree: '3 vidéos de 20 s', diff: 'les réseaux sociaux', ton: 'chaleureux', lieu: 'dans un chalet en Savoie'},
  vitrail: {sujet: "l'histoire du vitrail, la pièce phare d'Atelier Sorel", obj: 'la lumière qui traverse le verre', duree: '2 min', diff: 'le site et les salons', ton: 'élégant', lieu: "dans l'atelier d'un maître verrier à Chartres"},
  origines: {sujet: 'les producteurs qui fournissent la Brasserie Coste', obj: 'les mains du producteur', duree: '4 vidéos de 30 s', diff: 'les réseaux sociaux', ton: 'authentique', lieu: 'dans les fermes du Perche'},
  atelier: {sujet: 'le savoir-faire des cuisiniers de la Brasserie Coste', obj: 'le geste du chef', duree: '90 s', diff: 'le site et le cinéma', ton: 'chaleureux', lieu: 'dans les cuisines de la brasserie'},
  ligne: {sujet: "l'ouverture de la ligne 9, pour un client institutionnel d'Agence Tandem", obj: 'le premier train', duree: '2 min', diff: 'les salons et le site', ton: 'sobre', lieu: 'dans les stations et au dépôt'},
  salon: {sujet: 'Le Salon, la nouvelle collection de mobilier présentée par Agence Tandem', obj: 'le fauteuil dans la lumière', duree: '30 s', diff: 'la télévision et les réseaux', ton: 'élégant', lieu: 'dans un appartement haussmannien'},
  chaleur: {sujet: 'Chaleur, la campagne des radiateurs design présentée par Agence Tandem', obj: 'le radiateur', duree: '20 s', diff: 'la télévision', ton: 'drôle', lieu: 'dans une maison de famille en hiver'}
};
{ const p = FILMS.find(f => f.id === 'peau'); if (p) Object.assign(p, {n: 2, step: 'Storyboard à relire', mode: 'gen', k: 'Film génératif, 30 s'}); const nb = FILMS.find(f => f.id === 'nuit'); if (nb) nb.n = 7; }
const pick = (a, s) => a[[...String(s)].reduce((x, c) => x + c.charCodeAt(0), 0) % a.length];
const FN = f => (CLIENTS[f.c].who || 'Client').split(' ')[0];
function npFacts(f) { const v = S.v2 || {}; return Object.assign({mode: MODE(f), budget: f.b || 0, due: f.due}, NF[f.id] || {}, (v.brief && v.brief.facts) || {}); }
const cleanS = t => { t = String(t).replace(/^(bonjour|hello|salut|alors|euh|oui)[^,.!?]*[,.!?]\s*/i, '').trim(); t = t.charAt(0).toUpperCase() + t.slice(1); return /[.!?…]$/.test(t) ? t : t + '.'; };
function npTexts(f, F) {
  const g = MODE(f) === 'gen', c = CLIENTS[f.c];
  const days = (F.budget || f.b) > 150000 ? 2 : 1;
  return {
    concept: `${f.t}. ${/\b(on|nous|je|j['’]|notre|nos)\b/i.test(F.sujet || '') ? cleanS(F.sujet) + ' Un film de ' + (F.duree || '30 s') : 'Un film de ' + (F.duree || '30 s') + ' sur ' + (F.sujet || f.k.toLowerCase())}, pensé pour ${F.diff || 'les réseaux sociaux'}. Le ton est ${F.ton || 'sobre'}. ${g ? `Tout est généré par l'IA, dans un univers ${F.style || 'cohérent d’un plan à l’autre'}.` : `On tourne ${F.lieu || 'dans un lieu à repérer'}.`}`,
    intention: g ? `Je veux un film ${F.ton || 'sensible'} qui assume d'être généré. L'univers reste le même d'un plan à l'autre : même lumière, même palette, des mouvements lents qui laissent le temps de regarder ${F.obj || 'le sujet'}.` : `Je veux filmer ${F.obj || 'le sujet'} au plus près, avec une lumière naturelle et peu de mouvements de caméra. Le ton reste ${F.ton || 'juste'} du premier au dernier plan, sans effet appuyé.`,
    scenario: '',
    vo: '« ' + pick(['Ce qui compte ne se voit pas toujours. Ça se ressent.', "Il y a des gestes qu'on ne fait qu'une fois, et d'autres qu'on refait chaque jour.", "Prendre le temps, c'est déjà choisir.", 'Tout commence par un détail.'], f.id) + ' »',
    prod: g ? `Pas de tournage. Deux jours de direction artistique et de génération, deux jours d'animation, puis le montage. Livraison : ${F.due || f.due}.` : `${days} jour${days > 1 ? 's' : ''} de tournage ${F.lieu || ''}, équipe d'environ ${days > 1 ? 16 : 12} personnes. Livraison : ${F.due || f.due}. Budget client : ${eur(F.budget || f.b || 0)} HT.`
  };
}
function npShots(f, F) {
  const g = MODE(f) === 'gen', c = CLIENTS[f.c].n, o = F.obj || 'le sujet';
  const L = g ? [["L'univers", `Un monde ${F.style || 'graphique'}, vu de loin. La lumière s'installe.`], ['La matière', 'Les textures se rapprochent, presque palpables.'], ['Le sujet', `${o.charAt(0).toUpperCase() + o.slice(1)} apparaît, construit plan après plan.`], ['La transformation', 'La forme change sans coupe, dans un mouvement lent.'], ['Le détail', 'Très gros plan, la lumière glisse sur la surface.'], ['La signature', `Le nom de ${c} se pose sur la dernière image.`]]
    : [['Ouverture', `Plan large ${F.lieu || 'du décor'}, encore vide. La lumière s'installe.`], ['Le lieu', 'On découvre le décor par petites touches : une matière, un reflet, un objet.'], ['Le personnage', 'Une personne entre dans le champ. La caméra la suit sans la précéder.'], ['Le détail', `Gros plan sur ${o}. C'est le cœur du film.`], ['Le moment', 'Le geste attendu. La caméra ne bouge plus.'], ['La signature', `Dernier plan, le nom de ${c} apparaît.`]];
  const off = [...f.id].reduce((x, ch) => x + ch.charCodeAt(0), 0);
  return L.map((x, i) => ({img: GENIMG[(off + i * 3) % GENIMG.length], st: ['', 'transform:scaleX(-1)', 'background-size:140%'][(off + i) % 3], t: x[0], d: x[1], ai: g ? 1 : 0}));
}
const BUDR = {
  real: [['equipe', 'Équipe technique', .27, 'Grilles de salaires, usages des tournages publicitaires'], ['materiel', 'Matériel caméra, lumière, machinerie', .13, 'Tarifs publics des loueurs, avant négociation'], ['lieux', 'Lieux de tournage', .07, 'Tarifs des lieux et autorisations de tournage'], ['casting', 'Casting et comédiens', .1, 'Usages du marché, droits pour un an'], ['regie', 'Régie, transports, repas', .08, 'Matrice de prix de la production'], ['post', 'Postproduction', .18, 'Tarifs des prestataires habituels'], ['decl', 'Déclinaisons réseaux', .05, 'Tarifs des prestataires habituels'], ['real', 'Réalisation et production', .12, 'Contrat type et frais de structure']],
  gen: [['da', 'Direction artistique et recherche visuelle', .16, 'Jours de direction artistique, tarifs de la maison'], ['gen', 'Génération des images et des plans', .22, 'Crédits de génération et temps machine'], ['anim', 'Animation et compositing', .2, 'Tarifs des prestataires habituels'], ['son', 'Voix off, musique et sound design', .12, 'Usages du marché, droits pour un an'], ['post', 'Montage et étalonnage', .12, 'Tarifs des prestataires habituels'], ['decl', 'Déclinaisons réseaux', .07, 'Tarifs des prestataires habituels'], ['real', 'Réalisation et production', .11, 'Contrat type et frais de structure']]
};
function npBud(f, F) {
  const g = MODE(f) === 'gen', tot = F.budget || f.b || (g ? 45000 : 120000), base = tot / 1.15;
  return BUDR[g ? 'gen' : 'real'].map(r => [r[0], r[1], Math.round(base * r[2] / 10) * 10, F.budget ? `${r[3]}, ajusté à l'enveloppe annoncée` : r[3]]);
}
function npTranscript(f, F) {
  const n = FN(f), g = MODE(f) === 'gen';
  return [['Léa', `Bonjour ${n}, merci de prendre le temps. Racontez-moi votre projet.`], [n, `On prépare ${F.sujet || f.t}. On aimerait un film de ${F.duree || '30 s'}, surtout pour ${F.diff || 'les réseaux'}.`], ['Léa', 'Pour quand vous en avez besoin ?'], [n, `Il nous le faut pour le ${F.due || f.due}. Notre enveloppe tourne autour de ${eur(F.budget || f.b || 0)}.`], ['Léa', 'Et le ton, vous le voyez comment ?'], [n, `Plutôt ${F.ton || 'sobre'}. ${g ? `On voudrait un univers ${F.style || 'très graphique'}, entièrement généré.` : `On pensait tourner ${F.lieu || 'dans un lieu à trouver'}.`}`], ['Léa', 'Parfait. Vous recevez le concept, le storyboard et le budget juste après l’appel.']];
}
/* Remplit un projet selon ses étapes validées */
function npFill(v, f) {
  const F = npFacts(f), n = f.st === 'done' ? 13 : (f.n || 0);
  if (!v.brief && !f.np) v.brief = {facts: F, src: 'appel', lines: npTranscript(f, F)};
  if (!v.brief) return;
  if (!v.entries || !v.entries.length) v.entries = [['appel', `Appel avec ${CLIENTS[f.c].who}`, v.brief.src === 'mail' ? 'Mail collé' : 'Visio, transcrit par Encore', (v.brief.lines || []).map(l => `${l[0]} : ${l[1]}`).join('\n') || v.brief.txt || '']];
  if (f.np && !v.gen) return;
  if (!v.texts) { v.texts = npTexts(f, F); v.deliv = []; }
  if (!v.deliv.length) v.deliv = MODE(f) === 'gen' ? ['concept', 'intention', 'deroule', 'vo', 'prod'] : ['concept', 'intention', 'deroule', 'scenario', 'vo', 'prod'];
  if (!v.shots || !v.shots.length) v.shots = npShots(f, F);
  if (!v.bud) v.bud = npBud(f, F);
  if (!f.b) f.b = Math.round(v.bud.reduce((a, r) => a + r[2], 0) * 1.15);
  v.prod = v.prod || {};
  if (!f.np) {
    ['concept', 'storyboard', 'budget'].forEach(k => { v.val[k] = n >= 4 ? 4 : n >= 3 ? 2 : 0; });
    const P = v.prod, at = (k, x) => { if (n >= x) P[k] = P[k] || 1; };
    at('plan', 5); at('chefs', 6); if (n >= 7) P.loueur = P.loueur || 'B'; at('plateau', 8); at('tickets', 9); at('rushes', 10);
    if (n >= 11) Object.assign(P, {v1: P.v1 || 1, cm: P.cm || 2, v2: 1, retours: 1}); at('livraison', 12); at('cloture', 13);
    if (n >= 12) v.val.production = 4;
  }
}
{ const V0 = V; window.V = () => { const v = V0(); if (!isDemo() && !v.npi) { v.npi = 1; v.q = v.q || {}; v.val = v.val || {}; npFill(v, FL()); } return v; }; }
{ const d0 = dText; window.dText = k => { if (isDemo()) return d0(k); const v = V(); if (v.edit[k] != null) return v.edit[k]; if (k === 'deroule' || !v.texts) return d0(k); if (k === 'scenario') return v2Shots().map(s => s.d).join(' '); return v.texts[k] || d0(k); }; }
{ const b0 = bBase; window.bBase = () => isDemo() ? b0() : (V().bud || []).map(r => [r[0], r[1], r[2], r[3]]); }
window.estimate = () => { const f = FL(), v = V(); v.bud = npBud(f, npFacts(f)); f.b = Math.round(v.bud.reduce((a, r) => a + r[2], 0) * 1.15); log('Encore', 'Budget estimé à partir du concept et des projets passés', 'Budget'); toast('Budget estimé. Chaque ligne indique sa source.'); v2Render(); v2Nav(); };

/* L'état de la production d'un projet hors démo */
{ const s0 = spState; window.spState = k => { if (isDemo() || k !== 'production') return s0(k); const v = V(), P = v.prod || {}, f = FL(); if (P.livraison) return ['ok', 'Livré']; if (Object.keys(P).some(x => P[x])) return ['draft', 'En cours']; return ['empty', MODE(f) === 'gen' ? 'Après le storyboard' : 'À venir']; }; }

/* ---------- Ce qui nourrit le concept, pour un projet hors démo ---------- */
{ const ce0 = conceptEntries; window.conceptEntries = () => {
  if (isDemo()) return ce0();
  const v = V(), f = FL(); if (!v.brief) return npDemande();
  const list = v.entries.map((e, i) => ({id: 'e' + i, t: e[1], s: e[2], k: {appel: 'Appel', mail: 'Mail', texte: 'Texte', vocal: 'Vocal'}[e[0]] || 'Texte', txt: e[3]}));
  const sel = list.find(e => e.id === SUB) || list[0];
  const body = sel.k === 'Appel' && v.brief.lines ? `<div class="tscr">${v.brief.lines.map(l => `<p><b>${esc(l[0])}</b><span>${esc(l[1])}</span></p>`).join('')}</div>` : `<p class="pre">${esc(sel.txt || '')}</p>`;
  const F = v.brief.facts || {};
  return `<div class="ent"><div class="entl">${list.map(e => `<a class="${sel.id === e.id ? 'on' : ''}" href="#/${f.id}/concept/${e.id}"><span class="src">${e.k}</span><b>${esc(e.t)}</b><small>${esc(e.s)}</small></a>`).join('')}
    <button class="addb" onclick="$('#addent').classList.toggle('on');$('#entT').focus()"><b>+ Ajouter une entrée</b><small>Texte collé, mail ou vocal</small></button></div>
    <div class="addent" id="addent"><textarea id="entT" rows="3" placeholder="Collez un brief, un mail ou vos notes"></textarea><div class="row"><button class="btn sm dark" onclick="addEntry()">Ajouter</button></div></div>
    <div class="entr"><div class="card"><div class="kick">${sel.k}</div><b class="serif" style="font-size:22px">${esc(sel.t)}</b>${body}</div>
    <div class="card mt"><b>Ce qu'Encore en a retenu</b><div class="facts mt2">${FKEYS(f).map(k => `<div><span>${FLBL[k]}</span><b>${esc(fmtF(k, F[k]) || 'À préciser')}</b></div>`).join('')}</div></div></div></div>`;
}; }
const FLBL = {sujet: 'Le sujet', duree: 'Durée', diff: 'Diffusion', due: 'Livraison', budget: 'Budget', ton: 'Ton', lieu: 'Lieu', style: 'Univers visuel'};
const FKEYS = f => ['sujet', 'duree', 'diff', 'due', 'budget', 'ton', MODE(f) === 'gen' ? 'style' : 'lieu'];
const fmtF = (k, x) => k === 'budget' ? (x ? eur(x, '€') + ' HT' : '') : (x || '');

/* ---------- Production d'un projet hors démo ---------- */
const CREWN = [['ines', 'Inès Kader', 'Cheffe opératrice', '#4f78c4', 'Caméra, optiques, moniteur pour le client'], ['sami', 'Sami Chérif', 'Chef électricien', '#d06a3c', 'Lumière douce, panneaux LED, réflecteurs'], ['tom', 'Tom Leroy', 'Chef machiniste', '#4f9a72', 'Travelling, pied, cubes'], ['marion', 'Marion Petit', 'Cheffe décoratrice', '#c99a4b', 'Accessoires et habillage du décor'], ['julie', 'Julie Morel', 'Costumière', '#8a63c9', 'Tenues, deux options par rôle'], ['nadia', 'Nadia Benali', 'Coiffure et maquillage', '#b04a7a', 'Maquillage naturel, retouches entre les prises']];
const LOUN = [['A', 'Khaled', 'Paris 18e', .12, 'Essais caméra sur place'], ['B', 'Sophie', 'Saint-Denis', .16, 'Livraison incluse'], ['C', 'Marc', 'Montreuil', .09, 'Transport en plus']];
const P = () => { const v = V(); v.prod = v.prod || {}; return v.prod; };
const pDo = (k, msg, src) => { P()[k] = 1; if (msg) log('Vous', msg, src || 'Production'); v2Render(); v2Nav(); };
const slots = () => { const sh = v2Shots(), F = npFacts(FL()); let h = 8; return sh.map((s, i) => { if (i === 3) h += 1; const r = {h: `${h} h ${i % 2 ? '45' : '00'}`, n: i + 1, s, dec: F.dec || (F.lieu || 'Décor principal').replace(/^(dans les |dans le |dans la |dans l’|dans l'|dans un |dans une |dans |à |au |en )/, '').replace(/^./, m => m.toUpperCase()), d: 1 + (sh.length > 4 && i >= Math.ceil(sh.length / 2) && (FL().b || 0) > 150000 ? 1 : 0)}; h += 1; return r; }); };
function npProd(sub) {
  const f = FL(), v = V(), pr = P(), g = MODE(f) === 'gen', c = CLI(), sh = v2Shots();
  if (!sh.length) return `<div class="empty2"><b class="serif">La production attend le storyboard</b><p class="mute">Le plan de travail, l'équipe et les versions se construisent à partir des plans du storyboard.</p><a class="btn red" href="#/${f.id}/storyboard">Ouvrir le storyboard</a></div>`;
  const okC = ['storyboard', 'budget'].every(k => (v.val[k] || 0) >= 4);
  const warn = !okC && !pr.livraison ? `<div class="card prec"><div><b>Le storyboard et le budget ne sont pas encore validés par ${c}</b><p class="sm mute">Vous pouvez tout préparer ici. Rien ne part vers l'équipe ou les loueurs sans votre clic.</p></div></div>` : '';
  const done = (t) => `<span class="chip ok">✓ ${t}</span>`;
  if (sub === 'plan') { const sl = slots(), days = Math.max(...sl.map(x => x.d));
    return warn + `<p class="lede">Chaque plan du storyboard devient un créneau de tournage, rangé par décor et par heure. Encore tient compte de la lumière et des déplacements.</p>
    ${Array.from({length: days}, (_, d) => `<div class="card mt"><b>Jour ${d + 1}</b><table class="bt mt2"><tr class="th"><td>Heure</td><td>Décor</td><td>Plan</td><td>Note</td></tr><tr><td>7 h 30</td><td>${esc(sl[0].dec)}</td><td>Prêt à tourner</td><td class="mute">Café, installation</td></tr>${sl.filter(x => x.d === d + 1).map(x => `<tr><td>${x.h}</td><td>${esc(x.dec)}</td><td><span class="pdth"><i style="background-image:url(${IMG(x.s.img)});${x.s.st}"></i><b>${x.n}</b> ${esc(x.s.t)}</span></td><td class="mute sm">${esc(x.s.d)}</td></tr>`).join('')}<tr><td>18 h 00</td><td></td><td>Fin de journée</td><td></td></tr></table></div>`).join('')}
    <div class="row mt">${pr.plan ? done('Plan de travail envoyé à l’équipe') : `<button class="btn red" onclick="pDo('plan','Plan de travail envoyé à l’équipe','Slack')">Envoyer le plan de travail à l'équipe</button>`}</div>`; }
  if (sub === 'chefs') { pr.crew = pr.crew || {}; const all = pr.chefs || CREWN.every(x => pr.crew[x[0]] === 2);
    return warn + `<p class="lede">Chaque chef de poste reçoit le plan de travail filtré pour lui, avec ce dont il a besoin plan par plan. Encore pré-remplit, chacun confirme ou corrige.</p>
    <div class="crewn mt">${CREWN.map(x => { const st = all ? 2 : pr.crew[x[0]] || 0; return `<div class="card"><div class="row"><span class="av" style="background:${x[3]}">${x[1].split(' ').map(w => w[0]).join('')}</span><span><b>${x[1]}</b><small class="mute" style="display:block">${x[2]}</small></span><span style="margin-left:auto">${st === 2 ? '<span class="chip ok">Confirmé</span>' : st === 1 ? '<span class="chip">En attente</span>' : '<span class="chip">À envoyer</span>'}</span></div><p class="sm mt2">${x[4]}.</p><p class="sm mute">Plans ${sh.map((_, i) => i + 1).join(', ')}.</p></div>`; }).join('')}</div>
    <div class="row mt">${all ? done('Les six chefs de poste ont confirmé') : `<button class="btn red" onclick="crewAllN()">Envoyer à tous les chefs de poste</button>`}</div>`; }
  if (sub === 'loueurs') { const mat = (v.bud.find(r => r[0] === 'materiel') || [0, 0, 20000])[2];
    return warn + `<p class="lede">Encore écrit à chaque loueur avec la liste technique, les dates et le lieu, puis compare les devis ligne à ligne.</p>
    <div class="dbw mt"><table class="db"><thead><tr><th>Loueur</th><th>Contact</th><th>Demande</th><th class="n">Prix public</th><th class="n">Devis reçu</th><th></th></tr></thead><tbody>${LOUN.map(l => `<tr class="${pr.loueur === l[0] ? 'sel' : ''}"><td><b>Loueur ${l[0]}</b><small class="mute" style="display:block">${l[2]}</small></td><td>${l[1]}</td><td>${pr.lsent || pr.loueur ? '<span class="chip ok">Envoyée</span>' : '<span class="chip">À envoyer</span>'}</td><td class="n">${eur(mat, '€')}</td><td class="n">${pr.lq || pr.loueur ? `<b>${eur(Math.round(mat * (1 - l[3]) / 10) * 10, '€')}</b>` : '<span class="mute">en attente</span>'}</td><td>${pr.loueur === l[0] ? '<span class="chip ok">✓ Retenu</span>' : (pr.lq && !pr.loueur ? `<button class="btn sm" onclick="P().loueur='${l[0]}';log('Léa Marchand','Loueur ${l[0]} retenu','Devis loueur');toast('Loueur ${l[0]} retenu. ${eur(Math.round(mat * l[3] / 10) * 10, '€')} économisés sur le prix public.');v2Render();v2Nav()">Retenir</button>` : '')}</td></tr>`).join('')}</tbody></table></div>
    <div class="row mt">${pr.loueur ? done(`Loueur ${pr.loueur} retenu, ${eur(Math.round(mat * LOUN.find(l => l[0] === pr.loueur)[3] / 10) * 10, '€')} économisés`) : pr.lsent ? '<span class="sm mute">Les devis arrivent…</span>' : `<button class="btn red" onclick="sendLoueursN()">Envoyer les trois demandes de devis</button>`}</div>`; }
  if (sub === 'plateau') { pr.tk = pr.tk || {};
    return `<p class="lede">Le tableau de la scripte, en direct : chaque plan, ses prises, celle qu'on garde. La production le suit depuis le bureau.</p>
    <div class="card mt"><div class="row sp"><b>Jour de tournage</b><span class="sm mute">Météo : ciel dégagé, lever du soleil 8 h 41</span></div><table class="bt mt2"><tr class="th"><td>Plan</td><td>Statut</td><td class="n">Prises</td><td>Retenue</td></tr>${sh.map((s, i) => { const okp = pr.plateau || pr.tk[i]; return `<tr><td><span class="pdth"><i style="background-image:url(${IMG(s.img)});${s.st}"></i><b>${i + 1}</b> ${esc(s.t)}</span></td><td>${okp ? '<span class="chip ok">Tourné</span>' : `<button class="btn sm" onclick="P().tk[${i}]=1;v2Render()">Marquer tourné</button>`}</td><td class="n">${okp ? 3 + (i * 2) % 5 : '–'}</td><td>${okp ? 'Prise ' + (2 + i % 3) : ''}</td></tr>`; }).join('')}</table></div>
    <div class="row mt">${pr.plateau ? done('Tournage terminé') : `<button class="btn red" onclick="pDo('plateau','Fin du tournage, tous les plans sont dans la boîte','Tableau de suivi')">Clore la journée de tournage</button>`}</div>`; }
  if (sub === 'rushes') { pr.take = pr.take || {};
    return `<p class="lede">Les prises sont rangées sous chaque plan. Encore propose la meilleure, le monteur reçoit l'assemblage dans l'ordre du storyboard.</p>
    ${sh.map((s, i) => { const best = pr.take[i] || 2 + i % 3; return `<div class="card mt"><div class="row sp"><b>Plan ${i + 1}, ${esc(s.t)}</b><span class="sm mute">Prise retenue : ${best}</span></div><div class="takes mt2">${[1, 2, 3, 4].map(k => `<button class="${k === best ? 'on' : ''}" onclick="P().take[${i}]=${k};v2Render()"><i style="background-image:url(${IMG(s.img)});${s.st};filter:${k === best ? 'none' : 'grayscale(.6) brightness(' + (0.8 + k * .05) + ')'}"></i><small>Prise ${k}${k === 2 + i % 3 ? ', suggérée' : ''}</small></button>`).join('')}</div></div>`; }).join('')}
    <div class="row mt">${pr.rushes ? done('Assemblage envoyé au monteur') : `<button class="btn red" onclick="pDo('rushes','Assemblage envoyé au monteur, dans l’ordre du storyboard','Premiere Pro')">Envoyer l'assemblage au monteur</button>`}</div>`; }
  if (sub === 'retours') { const cm = [[4, `Peut-on raccourcir l'ouverture ?`], [17, 'J’adore ce plan, on le garde tel quel.']];
    return `<p class="lede">${g ? 'La première version générée' : 'Le premier montage'} part chez ${c}, qui commente sur l'image, à la seconde près. Chaque version reste, rien n'est écrasé.</p>
    <div class="card mt v1"><div class="v1i" style="background-image:url(${IMG(sh[0].img)});${sh[0].st}"></div><div><b>Version 1, ${g ? 'générée' : 'montée à partir des prises retenues'}</b><p class="sm mute">${sh.length} plans, ${npFacts(f).duree || '30 s'}.</p>${pr.v1 ? done(`Envoyée à ${c}`) : `<button class="btn red" onclick="sendV1N()">Envoyer la V1 à ${c}</button>`}</div></div>
    ${pr.v1 ? `<div class="card mt"><b>Retours de ${c}</b>${(pr.cm ? cm : []).map(x => `<div class="cmn"><span class="ts">${tc(x[0])}</span><span><b>${c}</b> ${x[1]}</span></div>`).join('') || '<p class="sm mute">En attente de ses commentaires…</p>'}</div>` : ''}
    ${pr.cm ? `<div class="card mt v1"><div class="v1i" style="background-image:url(${IMG(sh[Math.min(1, sh.length - 1)].img)})"></div><div><b>Version 2, avec les retours</b><p class="sm mute">L'ouverture est raccourcie de 2 secondes. La V1 reste consultable.</p>${pr.retours ? done(`V2 validée par ${c}`) : pr.v2 ? '<span class="sm mute">' + c + ' regarde la V2…</span>' : `<button class="btn red" onclick="sendV2N()">Envoyer la V2 à ${c}</button>`}</div></div>` : ''}`; }
  if (sub === 'livraison') { pr.fmt = pr.fmt || {'16:9': 1, '9:16': 1};
    return `<p class="lede">Le film validé part chez ${c} dans tous les formats demandés. Encore recadre chaque déclinaison à partir du montage final.</p>
    <div class="fmts mt">${[['16:9', 'Film principal'], ['9:16', 'Stories et Reels'], ['1:1', 'Fil Instagram'], ['4:5', 'Publicité réseaux']].map((x, i) => { const [w, h] = x[0].split(':'); return `<label class="fmt ${pr.fmt[x[0]] ? 'on' : ''}"><input type="checkbox" ${pr.fmt[x[0]] ? 'checked' : ''} ${pr.livraison ? 'disabled' : ''} onchange="P().fmt['${x[0]}']=this.checked?1:0;v2Render()"><span class="fi" style="aspect-ratio:${w}/${h};background-image:url(${IMG(sh[i % sh.length].img)})"></span><b>${x[0]}</b><small>${x[1]}</small></label>`; }).join('')}</div>
    <div class="row mt">${pr.livraison ? done(`Livré à ${CLIENTS[f.c].who}, ${Object.values(pr.fmt).filter(Boolean).length} formats`) : `<button class="btn red" onclick="livrerN()">Livrer à ${c}</button>`}</div>`; }
  return '';
}
function crewAllN() { const pr = P(); pr.crew = pr.crew || {}; CREWN.forEach(x => pr.crew[x[0]] = 1); log('Encore', 'Besoins envoyés aux six chefs de poste', 'WhatsApp'); v2Render(); CREWN.forEach((x, i) => setTimeout(() => { pr.crew[x[0]] = 2; if (CREWN.every(y => pr.crew[y[0]] === 2)) { pr.chefs = 1; log('Encore', 'Les six chefs de poste ont confirmé', 'WhatsApp'); toast('Les six chefs de poste ont confirmé.'); v2Nav(); } if (SP === 'production') v2Render(); }, 500 + i * 450)); }
function sendLoueursN() { const pr = P(); pr.lsent = 1; log('Encore', 'Demandes de devis envoyées aux trois loueurs', 'Gmail'); toast('Les trois demandes sont parties.'); v2Render(); setTimeout(() => { pr.lq = 1; toast('Les trois devis sont arrivés. Encore les a comparés.'); if (SP === 'production') v2Render(); }, 2200); }
function sendV1N() { const pr = P(), c = CLI(); pr.v1 = 1; log('Vous', `V1 envoyée à ${c}`, 'Espace client'); toast(`${c} reçoit un lien vers sa page de revue.`); v2Render(); v2Nav(); setTimeout(() => { pr.cm = 2; log(c, 'Deux commentaires sur la V1', 'Revue vidéo'); toast(`${c} a laissé deux commentaires.`); if (SP === 'production') v2Render(); }, 2600); }
function sendV2N() { const pr = P(), c = CLI(); pr.v2 = 1; log('Vous', `V2 envoyée à ${c}`, 'Espace client'); v2Render(); setTimeout(() => { pr.retours = 1; log(c, 'V2 validée', 'Revue vidéo'); toast(`${c} a validé la V2.`); if (SP === 'production') v2Render(); v2Nav(); }, 2400); }
function livrerN() { const pr = P(), f = FL(); pr.livraison = 1; V().val.production = 4; f.st = 'done'; f.due = 'Livré'; log('Léa Marchand', `Film livré à ${CLIENTS[f.c].who}`, 'Frame.io'); try { confetti(); } catch (e) {} toast('Film livré. Le projet passe dans les livrés, tout reste consultable.'); v2Render(); v2Nav(); }
{ const p0 = spProd; window.spProd = () => isDemo() ? p0() : npProd(curSub()); }

/* Le tournage rejoint la production, entre la préparation et l'après */
SUBS.production.splice(3, 0, ['plateau', 'Tournage']);

/* ---------- Budget : notes de frais et clôture, pour un projet hors démo ---------- */
{ const b0 = spBudget; window.spBudget = () => {
  if (isDemo()) return b0();
  const s = curSub(), v = V(), pr = P();
  if (s === 'frais') { pr.tix = pr.tix || [['Taxi, retour de repérage', 'Régie', 38.4], ['Café et viennoiseries du plateau', 'Régie', 64.2], ['Gaffer et scotch noir', 'Matériel', 27.9]];
    return `<p class="lede">Chacun dépose la photo de son ticket. Encore lit le montant et le range dans la bonne ligne du budget.</p><div class="card mt"><b>Tickets reçus</b><table class="bt mt2"><tr class="th"><td>Ticket</td><td>Ligne de budget</td><td class="n">Montant</td></tr>${pr.tix.map(t => `<tr><td>${esc(t[0])}</td><td>${t[1]}</td><td class="n">${t[2].toFixed(2).replace('.', ',')} €</td></tr>`).join('')}</table></div><div class="row mt"><button class="btn dark" onclick="P().tix.push(['Parking du camion','Régie',18]);log('Encore','Ticket « Parking du camion » rangé dans la ligne Régie','Notes de frais');toast('Ticket lu et rangé dans la ligne Régie.');v2Render()">Déposer un ticket (démo)</button></div>`; }
  if (s === 'cloture') { const rows = bBase(), fin = pr.cloture || pr.livraison;
    return `<p class="lede">Poste par poste : ce qui était prévu, ce qui a été dépensé, ce qui reste. Puis Encore prépare le dossier pour l'expert-comptable.</p><div class="card mt"><table class="bt mt2"><tr class="th"><td>Poste</td><td class="n">Prévu</td><td class="n">Dépensé</td><td class="n">Restant</td></tr>${rows.map((r, i) => { const d = fin ? Math.round(r[2] * (.9 + (i % 3) * .04)) : Math.round(r[2] * (Object.keys(pr).length > 2 ? .4 : 0)); return `<tr><td>${r[1]}</td><td class="n">${eur(r[2], '€')}</td><td class="n">${eur(d, '€')}</td><td class="n">${eur(r[2] - d, '€')}</td></tr>`; }).join('')}</table></div><div class="row mt">${pr.cloture ? '<span class="chip ok">✓ Projet clôturé, dossier envoyé à la comptabilité</span>' : pr.livraison ? `<button class="btn red" onclick="pDo('cloture','Projet clôturé, dossier envoyé à l’expert-comptable','Comptabilité')">Clôturer le projet</button>` : '<span class="sm mute">La clôture s’ouvre une fois le film livré.</span>'}</div>`; }
  return b0();
}; }

/* =====================================================================
   La demande du client, pour un projet créé pendant la démo.
   Vous jouez votre client. Une seule personne de l'agence vous répond : Léa, la productrice.
   Ses phrases s'affichent toujours en sous-titres, même son coupé.
   ===================================================================== */
const LEA = {
  hello: 'Bonjour, merci de prendre le temps. Racontez-moi votre projet : qu’est-ce que vous aimeriez faire ?',
  sujet: 'Dites-m’en un peu plus sur ce que le film doit montrer.',
  duree: 'Vous voyez un film de quelle durée ?',
  diff: 'Il sera diffusé où ? Réseaux sociaux, télévision, site ?',
  due: 'Pour quand vous en avez besoin ?',
  budget: 'Vous avez une enveloppe en tête ?',
  ton: 'Et le ton, vous le voyez comment ? Plutôt émouvant, drôle, élégant ?',
  lieu: 'Vous avez un lieu en tête, ou on vous en propose ?',
  style: 'En génératif on peut aller très loin visuellement. Vous avez un univers en tête ?',
  ok: 'D’accord, c’est noté.',
  done: 'Parfait, j’ai tout ce qu’il me faut. Vous recevez le concept, le storyboard et le budget juste après l’appel.'
};
const MOISR = 'janvier|f[ée]vrier|mars|avril|mai|juin|juillet|ao[uû]t|septembre|octobre|novembre|d[ée]cembre';
const NUMW = {un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, dix: 10, quinze: 15, vingt: 20, trente: 30, quarante: 40, cinquante: 50, soixante: 60, cent: 100};
function extract(t, mode) {
  const F = {}, x = ' ' + t.replace(/\s+/g, ' ') + ' ';
  let m;
  if ((m = x.match(/(\d+)\s*(?:secondes?|sec\b|s\b)/i))) F.duree = m[1] + ' s';
  else if ((m = x.match(/\b(\d+|une|deux|trois|quatre|cinq)\s*(?:minutes?|min\b)/i))) F.duree = (NUMW[m[1].toLowerCase()] || m[1]) + ' min';
  else if ((m = x.match(/\b(dix|quinze|vingt|trente|quarante|cinquante|soixante)\s*secondes/i))) F.duree = NUMW[m[1].toLowerCase()] + ' s';
  if ((m = x.match(/(\d[\d\s.,]*)\s*(k|K)\s*(?:€|euros?)?\b/))) F.budget = Math.round(parseFloat(m[1].replace(/\s/g, '').replace(',', '.')) * 1000);
  else if ((m = x.match(/(\d[\d\s.]*)\s*mille\s*(?:€|euros?)?/i))) F.budget = parseInt(m[1].replace(/\D/g, ''), 10) * 1000;
  else if ((m = x.match(/(\d[\d\s.]{2,})\s*(?:€|euros?)/i))) F.budget = parseInt(m[1].replace(/\D/g, ''), 10);
  else if ((m = x.match(/\b(cent|deux cents?|trois cents?|cinquante|quatre-vingts?|soixante|trente|quarante|vingt)\s*mille\s*(?:€|euros?)?/i))) { const w = m[1].toLowerCase(); F.budget = (/deux cent/.test(w) ? 200 : /trois cent/.test(w) ? 300 : /quatre-vingt/.test(w) ? 80 : NUMW[w] || 100) * 1000; }
  if ((m = x.match(new RegExp(`\\b(\\d{1,2}(?:er)?\\s+(?:${MOISR}))`, 'i')) || x.match(new RegExp(`\\b((?:début|fin|mi)[- ]?(?:${MOISR}))`, 'i')) || x.match(new RegExp(`\\b(?:en|pour)\\s+((?:${MOISR}))`, 'i')) || x.match(/\b(dans (?:\d+|deux|trois|quatre|six) (?:semaines|mois))/i))) F.due = m[1];
  const dif = [...new Set((x.match(/r[ée]seaux sociaux|r[ée]seaux|instagram|tik ?tok|youtube|linkedin|t[ée]l[ée]vision|t[ée]l[ée]|\btv\b|cin[ée]ma|site|salons?|affichage/gi) || []).map(s => s.toLowerCase().replace('reseaux', 'réseaux').replace(/^t[ée]l[ée]$/, 'télévision').replace(/^tv$/, 'télévision').replace('linkedin', 'LinkedIn').replace('instagram', 'Instagram').replace(/tik ?tok/, 'TikTok').replace('youtube', 'YouTube')))];
  if (dif.length) F.diff = dif.join(', ');
  const ton = [...new Set((x.match(/[ée]mouvant|[ée]motion|dr[ôo]le|humour|[ée]l[ée]gant|po[ée]tique|dynamique|[ée]nergique|chaleureux|luxe|minimaliste|sobre|d[ée]cal[ée]|onirique|joyeux|premium|authentique|doux|sensoriel|intime|spectaculaire/gi) || []).map(s => s.toLowerCase()))];
  if (ton.length) F.ton = ton.slice(0, 2).join(' et ');
  if (mode === 'gen') { const st = [...new Set((x.match(/\b3d\b|animation|anim[ée]|r[ée]aliste|photor[ée]aliste|illustr[ée]e?|illustration|aquarelle|r[ée]tro|futuriste|surr[ée]aliste|pastel|noir et blanc|n[ée]on|onirique|dessin[ée]?|graphique|organique|macro/gi) || []).map(s => s.toLowerCase()))]; if (st.length) F.style = st.slice(0, 3).join(', '); }
  else if ((m = x.match(/\b((?:dans|à|au|en)\s+(?:(?:un|une|le|la|les|l['’])\s*)?(?:studio|appartement|usine|atelier|boutique|for[êe]t|plage|mer|montagne|ville|rue|bureaux?|restaurant|h[ôo]tel|maison|jardin|parc|campagne|ext[ée]rieur|d[ée]sert|entrep[ôo]t|magasin|cuisine|ch[âa]teau|[A-ZÉ][a-zéèêàç-]{2,})(?:\s+(?:de|du|des|à|en)\s+[\wéèêàç'’-]+)?)/))) F.lieu = m[1];
  return F;
}
const ORDER = mode => ['sujet', 'duree', 'diff', 'due', 'budget', 'ton', mode === 'gen' ? 'style' : 'lieu'];
let NCALL = null;
function npDemande() {
  const f = FL(), c = CLIENTS[f.c], v = V(), g = MODE(f) === 'gen', tab = v.dtab || 'appel';
  if (v.pending) return npRecap();
  return `<div class="dem"><div class="demh"><div><div class="kick">Première étape</div><h3 class="serif">La demande de ${esc(c.n)}</h3><p class="mute">Encore part de ce que dit le client. Simulez l'appel en jouant ${esc(c.who)}, ou collez son mail. Encore en tire le concept, le storyboard et le budget${g ? ' d’un projet génératif' : ''}.</p></div></div>
  <div class="seg mt2"><button class="${tab === 'appel' ? 'on' : ''}" onclick="V().dtab='appel';v2Render()">Simuler l'appel</button><button class="${tab === 'mail' ? 'on' : ''}" onclick="V().dtab='mail';v2Render()">Coller un mail ou un brief</button></div>
  ${tab === 'mail' ? `<div class="card mt"><label class="sm mute">Le mail ou le brief du client</label><textarea id="demT" rows="7" placeholder="Bonjour Léa, nous lançons notre nouvelle collection le 15 mai. Nous aimerions un film de 30 secondes pour les réseaux sociaux, élégant et lumineux. Notre budget est d'environ 80 000 euros."></textarea><div class="row mt2"><button class="btn red" onclick="npMail()">Analyser la demande</button></div></div>`
  : `<div class="call3 mt" id="call3">${npCallInner()}</div>`}</div>`;
}
function npCallInner() {
  const f = FL(), c = CLIENTS[f.c], g = MODE(f) === 'gen';
  const SRok = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  if (!NCALL || NCALL.f !== f.id) return `<div class="c3pre"><div class="c3ppl"><span class="c3t"><span class="av" style="background:${c.col}">${esc(c.who.split(' ').map(w => w[0]).join('').slice(0, 2))}</span><b>Vous jouez ${esc(c.who)}</b><small>${esc(c.role)}, ${esc(c.n)}</small></span><span class="c3t"><span class="av" style="background:#a3121e">L</span><b>Léa Marchand</b><small>Productrice, elle vous répond</small></span></div>
    <ol class="c3how"><li>Montez le son : Léa parle à voix haute. Ses phrases s'affichent aussi en sous-titres.</li><li>Parlez comme le client : ce que vous voulez faire, la durée, la diffusion, la date, le budget, le ton${g ? ', l’univers visuel' : ', le lieu'}.</li><li>${SRok ? 'Encore transcrit en direct.' : 'Ce navigateur ne transcrit pas en direct : tapez vos réponses, ou parlez et Encore relira l’enregistrement à la fin.'} Vous pouvez aussi taper à tout moment.</li></ol>
    <div class="row mt2"><button class="btn red" onclick="npCallStart()">Commencer l'appel</button><button class="btn" onclick="leaSay('hello',1)">Tester le son</button></div></div>`;
  const F = NCALL.facts, ord = ORDER(MODE(f));
  return `<div class="c3live"><div class="c3main"><div class="c3ppl"><span class="c3t ${NCALL.who === 'c' ? 'sp' : ''}"><span class="av" style="background:${c.col}">${esc(c.who.split(' ').map(w => w[0]).join('').slice(0, 2))}</span><b>Vous, ${esc(c.who)}</b><small id="c3mic">${NCALL.mic ? 'Micro ouvert' : 'Micro fermé, tapez vos réponses'}</small><span class="c3lvl"><i id="c3lvl"></i></span></span><span class="c3t ${NCALL.who === 'l' ? 'sp' : ''}"><span class="av" style="background:#a3121e">L</span><b>Léa Marchand</b><small>Productrice</small></span><span class="c3time" id="c3time">00:00</span></div>
    <div class="c3sub" id="c3sub">${NCALL.sub ? `<b>Léa</b> ${esc(NCALL.sub)}` : '<span class="mute">Les phrases de Léa s’affichent ici.</span>'}</div>
    ${NCALL.hint ? `<p class="c3hint">${NCALL.hint}</p>` : ''}
    <div class="c3tr" id="c3tr">${NCALL.lines.map(l => `<p class="${l[0] === 'Léa' ? 'l' : 'c'}"><span class="ts">${l[2]}</span><b>${esc(l[0])}</b><span>${esc(l[1])}</span></p>`).join('')}<p class="c" id="c3int"><span class="ts"></span><b>${esc(c.who.split(' ')[0])}</b><span class="mute"><i>${NCALL.interim ? esc(NCALL.interim) : 'À l’écoute…'}</i></span></p></div>
    <div class="c3in"><input id="c3txt" placeholder="Ou tapez ce que dit le client, puis Entrée" onkeydown="if(event.key==='Enter'&&this.value.trim()){npHear(this.value.trim());this.value=''}"><button class="btn sm" onclick="const i=$('#c3txt');if(i.value.trim()){npHear(i.value.trim());i.value=''}">Envoyer</button></div>
    <div class="row mt2"><button class="btn dark" onclick="npCallEnd()">Terminer l'appel</button><button class="btn ghost" onclick="npCallStop()">Annuler</button></div></div>
    <aside class="c3side"><b>Ce qu'Encore note</b>${ord.map(k => `<div class="${F[k] ? 'ok' : ''}"><i>${F[k] ? '✓' : ''}</i><span><small>${FLBL[k]}</small>${esc(fmtF(k, F[k]) || '…')}</span></div>`).join('')}</aside></div>`;
}
function c3paint() { const b = $('#call3'); if (!b) return; const y = scrollY; b.innerHTML = npCallInner(); const tr = $('#c3tr'); if (tr) tr.scrollTop = tr.scrollHeight; scrollTo(0, y); const i = $('#c3txt'); if (i && NCALL && NCALL.focus) i.focus(); }
function leaSay(k, test) {
  return new Promise(res => {
    const txt = LEA[k] || k;
    if (!test && NCALL) { NCALL.sub = txt; NCALL.who = 'l'; NCALL.lines.push(['Léa', txt, tc((Date.now() - NCALL.t0) / 1000)]); NCALL.talk = 1; try { NCALL.sr && NCALL.sr.stop(); } catch (e) {} c3paint(); }
    const end = () => { if (!test && NCALL) { NCALL.talk = 0; NCALL.who = 'c'; c3paint(); if (NCALL.sr && NCALL.mic) try { NCALL.sr.start(); } catch (e) {} } setTimeout(res, 200); };
    const a = new Audio(`audio/lea/${k}.mp3`); let used = 0;
    a.onended = end; a.onerror = () => { if (used) return; used = 1; speak(); };
    const speak = () => { if (!window.speechSynthesis) { setTimeout(end, 600 + txt.length * 45); return; } const u = new SpeechSynthesisUtterance(txt), vs = speechSynthesis.getVoices().filter(v => /^fr/i.test(v.lang)); const best = vs.find(v => /premium|enhanced|natural|neural|am[ée]lie|audrey|marie|google/i.test(v.name)) || vs[0]; if (best) u.voice = best; u.lang = 'fr-FR'; u.rate = 1.02; u.onend = end; u.onerror = end; speechSynthesis.cancel(); speechSynthesis.speak(u); setTimeout(() => { if (NCALL && NCALL.talk) end(); }, 3000 + txt.length * 85); };
    a.play().catch(() => { if (!used) { used = 1; speak(); } });
  });
}
async function npCallStart() {
  const f = FL();
  NCALL = {f: f.id, t0: Date.now(), lines: [], facts: {}, who: '', sub: '', mic: 0, chunks: [], finals: 0, heard: 0, hint: '', q: []};
  c3paint();
  try {
    const st = await navigator.mediaDevices.getUserMedia({audio: true}); NCALL.stream = st; NCALL.mic = 1;
    try { NCALL.rec = new MediaRecorder(st); NCALL.rec.ondataavailable = e => e.data.size && NCALL.chunks.push(e.data); NCALL.rec.start(); } catch (e) {}
    try { const ac = new (window.AudioContext || window.webkitAudioContext)(), an = ac.createAnalyser(); ac.createMediaStreamSource(st).connect(an); an.fftSize = 256; const d = new Uint8Array(an.frequencyBinCount); NCALL.ac = ac;
      const loop = () => { if (!NCALL || !NCALL.mic) return; an.getByteTimeDomainData(d); let m = 0; for (const x of d) m = Math.max(m, Math.abs(x - 128)); const e = $('#c3lvl'); if (e) e.style.width = Math.min(100, m * 2.2) + '%'; if (m > 18 && !NCALL.talk) { NCALL.heard++; if (NCALL.heard > 140 && !NCALL.finals && !NCALL.hint) { NCALL.hint = 'On vous entend, mais la transcription en direct ne répond pas dans ce navigateur. Continuez : Encore relira l’enregistrement à la fin. Vous pouvez aussi taper vos réponses.'; c3paint(); } } requestAnimationFrame(loop); }; loop(); } catch (e) {}
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) { const sr = new SR(); sr.lang = 'fr-FR'; sr.continuous = true; sr.interimResults = true; NCALL.sr = sr;
      sr.onresult = e => { if (!NCALL || NCALL.talk) return; let it = ''; for (let i = e.resultIndex; i < e.results.length; i++) { if (e.results[i].isFinal) { const t = e.results[i][0].transcript.trim(); if (t) { NCALL.finals++; NCALL.interim = ''; npHear(t.charAt(0).toUpperCase() + t.slice(1)); } } else it += e.results[i][0].transcript; } if (it) { NCALL.interim = it; const s = $('#c3int span:last-child'); if (s) s.innerHTML = `<i>${esc(it)}</i>`; } };
      sr.onend = () => { if (NCALL && NCALL.mic && !NCALL.talk) try { sr.start(); } catch (e) {} };
      sr.onerror = ev => { if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') { NCALL.hint = 'La transcription en direct est bloquée dans ce navigateur. Tapez vos réponses, ou continuez à parler : Encore relira l’enregistrement à la fin.'; c3paint(); } };
    } else NCALL.hint = 'Ce navigateur ne transcrit pas en direct. Tapez vos réponses, ou parlez : Encore relira l’enregistrement à la fin.';
  } catch (e) { NCALL.hint = 'Le micro n’est pas autorisé. Tapez les réponses du client dans le champ ci-dessous.'; NCALL.focus = 1; }
  NCALL.tm = setInterval(() => { const e = $('#c3time'); if (!NCALL) return; if (e) e.textContent = tc((Date.now() - NCALL.t0) / 1000); }, 500);
  c3paint(); await leaSay('hello');
}
let leaBusy = Promise.resolve();
function npHear(t) {
  if (!NCALL) return; const f = FL(), mode = MODE(f), c = CLIENTS[f.c];
  NCALL.lines.push([c.who.split(' ')[0], t, tc((Date.now() - NCALL.t0) / 1000)]);
  const before = Object.keys(NCALL.facts).length, got = extract(t, mode);
  if (!NCALL.facts.sujet && t.split(/\s+/).length >= 5 && !/^(oui|non|alors|euh)\b/i.test(t)) { const u = cleanS(t); got.sujet = u.length > 160 ? u.slice(0, 157) + '…' : u; }
  Object.entries(got).forEach(([k, x]) => { if (!NCALL.facts[k]) NCALL.facts[k] = x; });
  c3paint();
  const miss = ORDER(mode).find(k => !NCALL.facts[k]), gotNew = Object.keys(NCALL.facts).length > before;
  leaBusy = leaBusy.then(async () => { if (!NCALL) return; if (!miss) { await leaSay('done'); return; } if (gotNew && Math.random() < .5) await leaSay('ok'); await leaSay(miss); });
}
function npCallStop() { if (!NCALL) return; try { NCALL.sr && (NCALL.sr.onend = null, NCALL.sr.stop()); } catch (e) {} try { NCALL.rec && NCALL.rec.state !== 'inactive' && NCALL.rec.stop(); } catch (e) {} try { NCALL.stream && NCALL.stream.getTracks().forEach(t => t.stop()); } catch (e) {} try { NCALL.ac && NCALL.ac.close(); } catch (e) {} try { speechSynthesis.cancel(); } catch (e) {} clearInterval(NCALL.tm); const c = NCALL; NCALL = null; v2Render(); return c; }
async function npCallEnd() {
  const C = NCALL; if (!C) return; C.mic = 0; const f = FL(), v = V();
  const chunks = C.chunks, rec = C.rec;
  npCallStop();
  let lines = C.lines.filter(l => l[0] !== 'Léa' || 1);
  if (!C.finals && chunks.length) {
    toast('Encore relit l’enregistrement de l’appel…');
    try { await new Promise(r => setTimeout(r, 400)); const fd = new FormData(); fd.append('file', new Blob(chunks, {type: (rec && rec.mimeType) || 'audio/webm'}), 'appel.webm'); const r = await fetch(RELAIS + '/transcrire', {method: 'POST', body: fd}); const d = await r.json(); if (r.ok && d.texte) { const ex = extract(d.texte, MODE(f)); Object.entries(ex).forEach(([k, x]) => { if (!C.facts[k]) C.facts[k] = x; }); if (!C.facts.sujet) C.facts.sujet = d.texte.slice(0, 160); lines.push([CLIENTS[f.c].who.split(' ')[0], d.texte, '00:00']); } } catch (e) { toast('La relecture de l’enregistrement n’a pas abouti. Complétez ce qui manque à la main.'); }
  }
  v.pending = {facts: C.facts, src: 'appel', lines: lines.map(l => [l[0], l[1]])};
  log('Vous', `Appel simulé avec ${CLIENTS[f.c].who}, ${tc((Date.now() - C.t0) / 1000)}`, 'Visio');
  v2Render();
}
function npMail() { const t = ($('#demT').value || '').trim(); if (!t) { toast('Collez le mail ou le brief du client.'); return; } const f = FL(), v = V(), F = extract(t, MODE(f)); const s1 = t.replace(/^(bonjour|hello|salut)[^,.\n]*[,.\n]\s*/i, '').split(/(?<=[.!?])\s+/)[0]; const s2 = cleanS(s1); F.sujet = s2.length > 160 ? s2.slice(0, 157) + '…' : s2; v.pending = {facts: F, src: 'mail', txt: t}; log('Vous', 'Mail du client collé dans le projet', 'Gmail'); v2Render(); }
function npRecap() {
  const f = FL(), v = V(), F = v.pending.facts;
  return `<div class="dem"><div class="kick">Ce qu'Encore a compris</div><h3 class="serif">Vérifiez avant qu'Encore prépare la suite</h3><p class="mute">Corrigez ce qui ne va pas et complétez ce qui manque. Tout reste modifiable ensuite.</p>
  <div class="fgrid mt">${ORDER(MODE(f)).map(k => `<label class="fld ${F[k] ? '' : 'miss'}"><span>${FLBL[k]}${F[k] ? '' : ' (à préciser)'}</span><input id="pf-${k}" value="${esc(k === 'budget' && F[k] ? String(F[k]) : F[k] || '')}" placeholder="${{sujet: 'Ce que le film doit montrer', duree: 'Ex. : 30 s', diff: 'Ex. : réseaux sociaux', due: 'Ex. : 15 mai', budget: 'Ex. : 80000', ton: 'Ex. : élégant', lieu: 'Ex. : dans un atelier à Lyon', style: 'Ex. : 3D douce, pastel'}[k]}"></label>`).join('')}</div>
  <div class="row mt"><button class="btn red" onclick="npGenerate()">Préparer concept, storyboard et budget</button><button class="btn ghost" onclick="V().pending=null;v2Render()">Recommencer</button></div></div>`;
}
function npGenerate() {
  const f = FL(), v = V(), P0 = v.pending, F = {};
  ORDER(MODE(f)).forEach(k => { const x = ($('#pf-' + k).value || '').trim(); if (x) F[k] = k === 'budget' ? (parseInt(x.replace(/\D/g, ''), 10) || 0) : x; });
  if (!F.sujet) F.sujet = f.t; F.obj = F.obj || (F.sujet.match(/(?:notre|nos|le|la|les|un|une)\s+([\wéèêàç'’-]+(?:\s+[\wéèêàç'’-]+)?)/i) || [0, 'le sujet'])[0];
  v.brief = {facts: F, src: P0.src, lines: P0.lines, txt: P0.txt}; v.pending = null; v.gen = 1; v.entries = [];
  if (F.budget) f.b = F.budget; if (F.due) f.due = F.due; if (F.duree) f.k = `${MODE(f) === 'gen' ? 'Film génératif' : 'Film publicitaire'}, ${F.duree}`;
  f.n = 1; f.step = 'Concept à relire';
  v.texts = null; v.shots = null; v.bud = null; v.npi = 0; V();
  log('Encore', 'Concept, storyboard de 6 plans et budget préparés à partir de la demande', 'Encore');
  toast('Encore a préparé le concept, un storyboard de 6 plans et le budget. À vous de relire.');
  if (MODE(f) === 'gen') npGenImages();
  npSave(); go(`#/${f.id}/concept`); v2Render(); v2Nav();
}
/* Images générées par l'IA pour un projet génératif, quand le relais répond */
async function npGenImages() {
  const f = FL(), sh = v2Shots(), F = npFacts(f);
  for (let i = 0; i < sh.length; i++) {
    try { const r = await fetch(RELAIS + '/image', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({prompt: `Cinematic still, ${F.style || 'soft 3D render'}, ${sh[i].t}: ${sh[i].d}, subject: ${F.sujet}, consistent art direction, no text`})}); const d = await r.json(); if (!r.ok || !d.image) break; const k = `as-np-${f.id}-${i}`; GEN[k] = d.image; sh[i].img = k; sh[i].st = ''; if (SP === 'storyboard' && S.film === f.id) v2Render(); } catch (e) { break; }
  }
}
{ const c0 = spConcept; window.spConcept = () => { if (isDemo()) return c0(); const v = V(); if (!v.brief || v.pending) return npDemande(); return c0(); }; }

/* La prochaine étape, toujours visible dans un projet hors démo */
function npNext() {
  const f = FL(), v = V(), pr = v.prod || {}, c = CLI(), g = MODE(f) === 'gen', h = x => `#/${f.id}/${x}`;
  if (!v.brief) return ['Recueillir la demande du client', `Simulez l'appel avec ${c} ou collez son mail.`, h('concept')];
  for (const k of ['concept', 'storyboard', 'budget']) { const s = v.val[k] || 0; if (s === 0) return [`Faire valider le ${spName(k).toLowerCase()} par Hugo et Léa`, `Relisez ce qu’Encore a préparé dans l’espace ${spName(k)}, puis demandez leur avis.`, h(k)]; if (s === 2) return [`Envoyer le ${spName(k).toLowerCase()} à ${c}`, 'L’équipe a validé. Le client relit depuis son espace.', h(k)]; }
  const seq = g ? [['v1', 'retours', 'Envoyer la première version générée'], ['retours', 'retours', 'Faire valider la version'], ['livraison', 'livraison', 'Livrer le film']] : [['plan', 'plan', 'Envoyer le plan de travail'], ['chefs', 'chefs', 'Confirmer les besoins des chefs de poste'], ['loueur', 'loueurs', 'Choisir un loueur'], ['plateau', 'plateau', 'Suivre le tournage'], ['rushes', 'rushes', 'Envoyer l’assemblage au monteur'], ['v1', 'retours', 'Envoyer la V1 au client'], ['retours', 'retours', 'Faire valider la version'], ['livraison', 'livraison', 'Livrer le film']];
  const nx = seq.find(x => !pr[x[0]]); if (nx) return [nx[2], {plan: 'Encore l’a préparé à partir du storyboard, il reste à l’envoyer à l’équipe.', chefs: 'Chaque chef de poste confirme ses besoins, Encore fait la liste.', loueurs: 'Trois devis reçus, Encore a comparé les prix.', plateau: 'Cocher les plans tournés et clore la journée.', rushes: 'Les prises sont rangées par plan, choisir celles du monteur.', retours: 'Le client commente sur l’image, à la seconde près.', livraison: 'Les formats sont prêts : 16:9, 9:16, 1:1, 4:5.'}[nx[1]] || 'Espace Production', h('production/' + nx[1])];
  if (!pr.cloture) return ['Clôturer le projet', 'Le film est livré. Encore prépare le dossier comptable.', h('budget/cloture')];
  return null;
}
{ const r0 = window.v2Render; window.v2Render = () => { r0(); if (isDemo() || !SP) return; const b = $('#v2b'), n = npNext(); if (!b || !n) return; const here = location.hash === n[2] || location.hash.startsWith(n[2] + '/'); b.insertAdjacentHTML('afterbegin', `<div class="npnext ${here ? 'here' : ''}"><span class="kick">Prochaine étape</span><b>${n[0]}</b><small>${n[1]}</small>${here ? '' : `<a class="btn sm dark" href="${n[2]}">Y aller →</a>`}</div>`); }; }

/* ---------- Slack, espace client et historique pour un projet hors démo ---------- */
const npChan = () => { const v = V(); v.slack = v.slack || {ch: 'projet', msg: {}}; return v.slack; };
function npSlackSeed(f) {
  const v = V(), c = CLIENTS[f.c], n = c.who.split(' ')[0], pr = v.prod || {}, m = [];
  m.push(['Léa', `Bienvenue ${n} ! Ce canal réunit votre équipe et la nôtre pour « ${f.t} ». Encore y poste chaque étape.`]);
  if (v.brief) m.push(['enc', `Récap de l'appel : ${fmtF('duree', npFacts(f).duree) || 'durée à préciser'}, ${npFacts(f).diff || 'diffusion à préciser'}, livraison ${f.due}. Le concept, le storyboard et le budget sont dans votre espace.`, 'Ouvrir l’espace client', 'espace']);
  if ((v.val.storyboard || 0) >= 4) m.push([n, 'Storyboard validé de notre côté, merci pour la réactivité.']);
  if (pr.plan) m.push(['Hugo', 'Plan de travail envoyé à l’équipe technique.']);
  if (pr.plateau) m.push(['Léa', 'Tournage terminé, tous les plans sont dans la boîte.']);
  if (pr.v1) m.push(['enc', `La V1 est en ligne. ${n}, vous pouvez commenter directement sur l'image.`, 'Voir la V1', 'production/retours']);
  if (pr.livraison) m.push(['Léa', `Le film est livré dans tous les formats. Merci ${n} !`]);
  return m;
}
function npSlack() {
  const f = FL(), sl = npChan(), c = CLIENTS[f.c], chs = [['projet', '# ' + slug(f.t), 'Client et équipe'], ['interne', '# prod-interne', 'Équipe Facteur Humain'], ['encore', 'Encore', 'Message privé']];
  const seed = sl.ch === 'projet' ? npSlackSeed(f) : sl.ch === 'interne' ? [['Hugo', 'Je repasse sur le storyboard demain matin.'], ['Léa', `Budget envoyé à ${c.who}, on attend son retour.`], ['enc', 'Rappel : la règle de la maison est une marge de 15 % au moins. Ce projet la respecte.']] : [['enc', 'Bonjour. Je suis Encore. Demandez-moi où en est le projet, ce qui attend une décision, ou le détail du budget.']];
  const msgs = seed.concat(sl.msg[sl.ch] || []);
  const who = w => w === 'enc' ? ['Encore', '#a3121e', 'E'] : w === 'Léa' ? ['Léa Marchand', '#3f63b0', 'LM'] : w === 'Hugo' ? ['Hugo Berthier', '#2f8a57', 'HB'] : w === 'Vous' ? ['Vous', '#1f1b17', 'V'] : [c.who, c.col, c.who.split(' ').map(x => x[0]).join('')];
  return `<div class="nslk"><aside class="nslkl"><b class="nslkw">Facteur Humain</b>${chs.map(x => `<button class="${sl.ch === x[0] ? 'on' : ''}" onclick="npChan().ch='${x[0]}';npTab()"><b>${x[1]}</b><small>${x[2]}</small></button>`).join('')}</aside>
  <div class="nslkm"><div class="nslkh"><b>${chs.find(x => x[0] === sl.ch)[1]}</b><small>${sl.ch === 'projet' ? `${c.who}, Léa, Hugo et Encore` : sl.ch === 'interne' ? 'Léa, Hugo et Encore' : 'Votre assistant de production'}</small></div>
  <div class="nslkf" id="nslkf">${msgs.map(x => { const w = who(x[0]); return `<div class="nslkmsg"><span class="av" style="background:${w[1]}">${w[2]}</span><div><b>${w[0]}</b>${x[0] === 'enc' ? '<span class="tag ai">IA</span>' : ''}<p>${esc(x[1])}</p>${x[2] ? `<a class="btn sm" href="#/${f.id}/${x[3]}">${x[2]}</a>` : ''}</div></div>`; }).join('')}</div>
  <div class="nslki"><input id="nslkT" placeholder="Écrire dans ${chs.find(x => x[0] === sl.ch)[1]}" onkeydown="if(event.key==='Enter')npPost()"><button class="btn sm dark" onclick="npPost()">Envoyer</button></div></div></div>`;
}
function npPost() {
  const t = ($('#nslkT').value || '').trim(); if (!t) return; const sl = npChan(), f = FL(); (sl.msg[sl.ch] = sl.msg[sl.ch] || []).push(['Vous', t]); log('Vous', 'Message Slack : ' + t.slice(0, 60), 'Slack'); npTab();
  setTimeout(() => { const n = npNext(); (sl.msg[sl.ch] = sl.msg[sl.ch] || []).push(['enc', /budget|prix|co[uû]t|combien/i.test(t) ? `Le budget client est de ${eur(f.b || 0, '€')} HT, marge de ${Math.round(V().marge)} % comprise. Le détail ligne par ligne est dans l'espace Budget.` : n ? `Prochaine étape pour « ${f.t} » : ${n[0].toLowerCase()}. ${n[1]}` : `« ${f.t} » est livré et clôturé. Tout reste consultable.`, n ? 'Y aller' : '', n ? n[2].split('/').slice(2).join('/') : '']); npTab(); }, 900);
}
function npClient() {
  const f = FL(), v = V(), c = CLIENTS[f.c], sh = v2Shots(), pr = v.prod || {}, rows = bBase().map(r => [r[0], r[1], Math.round(r[2] * (1 + v.marge / 100) / 50) * 50]), tot = rows.reduce((a, r) => a + r[2], 0);
  const st = k => { const s = v.val[k] || 0; return s >= 4 ? '<span class="chip ok">Validé</span>' : s === 3 ? `<button class="btn sm ok" onclick="V().val['${k}']=4;log('${esc(c.who)}','${spName(k)} validé','Espace client');toast('Validé par ${esc(c.who.split(' ')[0])}.');npTab();v2Nav()">✓ Valider</button>` : '<span class="chip">En préparation</span>'; };
  if (!v.brief) return `<div class="card"><b>L'espace de ${esc(c.n)} est prêt</b><p class="sm mute">Il se remplit dès que la demande du client est recueillie : concept, storyboard, budget, puis les versions du film.</p><a class="btn dark mt2" href="#/${f.id}/concept">Recueillir la demande</a></div>`;
  return `<div class="prevbar row sp"><span>Espace client de ${esc(c.n)}, tel que ${esc(c.who)} le voit, sans compte, par un lien.</span><button class="btn sm" onclick="navigator.clipboard&&navigator.clipboard.writeText(location.href.split('#')[0]+'#/vue/${f.id}');toast('Lien client copié.')">Copier le lien</button></div>
  <div class="cvh mt"><div><div class="kick">${esc(c.n)}</div><h2 class="serif">${esc(f.t)}</h2><p class="mute">${esc(f.k)}. ${f.due === 'Livré' ? 'Film livré.' : 'Livraison : ' + esc(f.due) + '.'}</p></div></div>
  <div class="cvs mt">${['concept', 'storyboard', 'budget'].map(k => `<div class="card"><div class="row sp"><b>${spName(k)}</b>${st(k)}</div>${k === 'concept' ? `<p class="sm mt2">${esc(dText('concept'))}</p>` : k === 'storyboard' ? `<div class="cvsb mt2">${sh.map((s, i) => `<span style="background-image:url(${IMG(s.img)});${s.st}"><i>${i + 1}</i></span>`).join('')}</div>` : `<p class="mt2"><b class="serif" style="font-size:28px">${eur(tot, '€')}</b> <span class="sm mute">HT</span></p><table class="bt mt2">${rows.map(r => `<tr><td>${r[1]}</td><td class="n">${eur(r[2], '€')}</td></tr>`).join('')}</table>`}</div>`).join('')}</div>
  ${pr.v1 ? `<div class="card mt"><div class="row sp"><b>Versions du film</b>${pr.retours ? '<span class="chip ok">V2 validée</span>' : ''}</div><p class="sm mute">Commentez directement sur l'image, à la seconde près.</p><a class="btn sm mt2" href="#/${f.id}/production/retours">Voir les versions</a></div>` : ''}
  ${pr.livraison ? `<div class="card mt"><div class="row sp"><b>Livraisons</b><span class="chip ok">Livré</span></div><p class="sm mute">${Object.keys(pr.fmt || {}).filter(k => pr.fmt[k]).join(', ')}. Les fichiers restent téléchargeables.</p></div>` : ''}`;
}
function npTab() { const t = $('#ptab'); if (!t) return; if (PT === 'slack') t.innerHTML = npSlack(); else if (PT === 'espace') t.innerHTML = npClient(); else buildJournal(); const fd = $('#nslkf'); if (fd) fd.scrollTop = fd.scrollHeight; npSave(); }
{ const bp = window.buildProject; window.buildProject = sid => { bp(sid); if (!PT || isDemo()) return; const st = $('#stage'); if (!st) return; const cr = st.querySelector('.crumbs'); st.innerHTML = (cr ? cr.outerHTML : '') + '<div id="ptab"></div>'; npTab(); }; }

/* Pendant la demande du client, pas de validation ni d'onglets : une seule chose à faire */
{ const r1 = window.v2Render; window.v2Render = () => { r1(); if (isDemo() || SP !== 'concept') return; const v = V(); if (v.brief && !v.pending) return; $$('#v2b .vbar, #v2b .subt').forEach(e => e.remove()); }; }

/* Une sélection de projets complets, aucune fonctionnalité retirée */
{ const keep = ['miroir', 'assort', 'peau', 'nuit', 'origines', 'atelier']; const fs = FILMS.filter(f => keep.includes(f.id) || f.np); FILMS.length = 0; FILMS.push(...fs);
  Object.keys(CLIENTS).forEach(k => { if (!CLIENTS[k].np && !FILMS.some(f => f.c === k)) delete CLIENTS[k]; }); }

/* Agent : répond sur le vrai état des projets quand on cite un film ou un client */
function agentSmart(q, n) {
  const t = n(q), f = FILMS.find(f => t.includes(n(f.t)) || n(f.t).split(/\s+/).filter(w => w.length > 4).some(w => t.includes(w))) || FILMS.find(f => n(CLIENTS[f.c].n).split(/\s+/).some(w => w.length > 3 && new RegExp('\\b' + w + '\\b').test(t)));
  if (f) { const c = spCount(f), nx = spNextT(f), cl = CLIENTS[f.c];
    if (/budget|cout|prix|combien|marge/.test(t)) return [`« ${f.t} » pour ${cl.n} : ${eur(fb(f), DATA[f.id] && f.c === 'assort' ? '$' : '€')} HT au budget client. Le détail ligne par ligne, le budget réel et la marge sont dans l'espace Budget.`, ['Ouvrir le budget', `go('#/${f.id}/budget')`]];
    return [c[0] === c[1] ? `« ${f.t} » pour ${cl.n} est livré. Les ${c[1]} espaces sont validés et gardent tout leur contenu : l'appel, les textes, les plans, le budget, les retours et les livraisons.` : `« ${f.t} » pour ${cl.n} : ${c[0]} espace${c[0] > 1 ? 's' : ''} validé${c[0] > 1 ? 's' : ''} sur ${c[1]}. La suite se passe dans ${nx}. Livraison prévue : ${f.due}. Contact : ${cl.who}.`, ['Ouvrir ' + (c[0] === c[1] ? 'le projet' : nx), `go('#/${f.id}${c[0] === c[1] ? '' : '/' + (spacesOf(f).find(s => s.t === nx) || {id: ''}).id}')`]]; }
  if (/nouveau projet|creer un projet|nouveau client/.test(t)) return ['Je vous ouvre le formulaire. Choisissez le client, ou créez-le, puis tournage réel ou génératif.', ['Créer le projet', "toggleChat();newProj2()"]];
  if (/combien de projets|mes projets|en cours/.test(t)) { const run = FILMS.filter(f => spCount(f)[0] < spCount(f)[1]); return [`${run.length} projets en cours : ${run.map(f => `${f.t} (${spNextT(f)})`).join(', ')}.`, ['Voir tous les projets', "toggleChat();go('#/');setTimeout(()=>crmJump('projets'),300)"]]; }
  return null;
}
/* ---------- Ajouts de la réunion du 23/12 : outils du producteur, maquette IA des retours, dossiers, prises ---------- */
const DOCS = [['service', 'Feuille de service', 'Horaires, adresses, équipe et plans du jour, tirés du plan de travail.'], ['presence', 'Feuilles de présence', 'Une ligne par technicien et comédien, à signer sur le plateau.'], ['droits', 'Autorisations de droit à l’image', 'Une par personne filmée, prête à signer en ligne.']];
function prodDoc(k) {
  const f = FL(), d = DOCS.find(x => x[0] === k), c = CLIENTS[f.c];
  const body = k === 'service' ? `<table class="bt mt2"><tr><td>Rendez-vous</td><td class="n">7 h 00</td></tr><tr><td>Prêt à tourner</td><td class="n">8 h 30</td></tr><tr><td>Pause déjeuner</td><td class="n">13 h 00</td></tr><tr><td>Fin prévue</td><td class="n">19 h 00</td></tr></table><p class="sm mute mt2">Équipe : Hugo Berthier (réalisation), Léa Marchand (production), Inès Garnier (image), et les chefs de poste du plan de travail.</p>`
    : k === 'presence' ? `<table class="bt mt2">${['Hugo Berthier, réalisateur', 'Inès Garnier, directrice photo', 'Karim Benali, chef électricien', 'Lou Martin, cheffe déco', 'Comédienne principale'].map(n => `<tr><td>${n}</td><td class="n mute">Arrivée ____ Départ ____ Signature ________</td></tr>`).join('')}</table>`
    : `<p class="mt2">Je soussigné(e) ____________ autorise ${esc(c.n)} et sa société de production à utiliser mon image dans le film « ${esc(f.t)} », pour une diffusion ${esc((npFacts(f).diff) || 'sur tous supports')}, pour une durée de 5 ans.</p><p class="sm mute mt2">Envoyée par lien, signée sur téléphone.</p>`;
  modal(`<div class="kick">${esc(f.t)}</div><h3 class="serif">${d[1]}</h3><span class="tag ai">Préparé par Encore</span>${body}<div class="row mt"><button class="btn dark" onclick="closeModal();log('Vous','${d[1]} envoyée à l’équipe','Encore');toast('${d[1]} envoyée à l’équipe (démo).')">Envoyer à l’équipe</button><button class="btn" onclick="closeModal();toast('${d[1]} téléchargée en PDF (démo).')">PDF</button></div>`, 'form');
}
const FOLD = [['V1 et V2', 'Versions envoyées au réalisateur et au client', ['V1_montage.mov', 'V2_montage.mov', 'V2_notes_client.pdf']], ['Rushes', 'Rangés par plan, prises retenues en premier', ['P01_prise3.mov', 'P02_prise1.mov', 'P04_prise2.mov', '…']], ['Effets (FX)', 'Plans truqués et maquettes IA', ['P05_reflet_retire.mov', 'P03_ralenti_test.mov']], ['Son', 'Voix off, musique, mixage', ['VO_master.wav', 'musique_v2.wav']], ['Livrables', 'Tous les formats livrés', ['16x9.mp4', '9x16.mp4', '1x1.mp4', '4x5.mp4']]];
let foldOpen = -1, mockQ = '', mockOut = null;
function postTools() {
  return `<div class="card mt"><div class="row sp"><b>Maquetter un retour avec l'IA</b><span class="tag ai">IA</span></div><p class="sm mute">Décrivez le changement. Encore repère le plan et vous montre une maquette avant de déranger le monteur.</p>
  <div class="row mt2"><input id="mockQ" class="inp" style="flex:1" placeholder="Ex. : retirer le reflet de l'équipe en haut à gauche du plan 4" value="${esc(mockQ)}" onkeydown="if(event.key==='Enter')mockFix()"><button class="btn dark" onclick="mockFix()">Maquetter</button></div>
  ${mockOut ? `<div class="mock mt2"><figure><span style="background-image:url(${IMG(mockOut.img)})"></span><figcaption>Avant</figcaption></figure><figure><span class="${mockOut.fx}" style="background-image:url(${IMG(mockOut.img)})"></span><figcaption>Maquette IA, à valider</figcaption></figure><div><b>Plan ${mockOut.n}</b><p class="sm">${esc(mockOut.q)}</p><div class="row mt2"><button class="btn sm ok" onclick="log('Vous','Maquette du plan ${mockOut.n} envoyée au monteur','Retours');toast('Envoyée au monteur avec la maquette.')">Envoyer au monteur</button><button class="btn sm" onclick="mockOut=null;v2Render()">Écarter</button></div></div></div>` : ''}</div>
  <div class="card mt"><b>Fichiers du projet</b><p class="sm mute">Reliés à votre Drive, rangés comme dans le Finder.</p><div class="fold mt2">${FOLD.map((d, i) => `<button class="${foldOpen === i ? 'on' : ''}" onclick="foldOpen=foldOpen===${i}?-1:${i};v2Render()"><i></i><b>${d[0]}</b><small>${d[1]}</small></button>`).join('')}</div>${foldOpen >= 0 ? `<ul class="flist">${FOLD[foldOpen][2].map(x => `<li>${x}</li>`).join('')}</ul>` : ''}</div>`;
}
function mockFix() {
  const q = ($('#mockQ').value || '').trim(); if (!q) { toast('Décrivez le changement voulu.'); return; } mockQ = q;
  const sh = v2Shots(), m = q.match(/plan\s*(\d+)/i), n = m ? Math.min(+m[1], sh.length || 1) : 1, s = sh[n - 1] || {img: GENIMG[0]};
  const fx = /ralenti|lent/i.test(q) ? 'fx-slow' : /retir|supprim|efface|enl[eè]v/i.test(q) ? 'fx-clean' : /lumi|clair|sombre|couleur|chaud|froid/i.test(q) ? 'fx-grade' : 'fx-clean';
  mockOut = {q, n, img: s.img, fx}; log('Encore', `Maquette IA du plan ${n} : ${q.slice(0, 60)}`, 'Retours'); v2Render();
}
{ const r2 = window.v2Render; window.v2Render = () => { r2(); const b = $('#v2b'); if (!b || SP !== 'production') return; const s = curSub(), f = FL();
  if (s === 'plan' && MODE(f) === 'real') b.insertAdjacentHTML('beforeend', `<div class="card mt"><b>Documents de tournage</b><p class="sm mute">Encore les prépare à partir du plan de travail. Vous relisez, puis vous envoyez.</p><div class="docs3 mt2">${DOCS.map(d => `<button onclick="prodDoc('${d[0]}')"><b>${d[1]}</b><small>${d[2]}</small></button>`).join('')}</div></div>`);
  if (s === 'retours') b.insertAdjacentHTML('beforeend', postTools()); }; }
function addTake(i) { const s = v2Shots()[i]; s.takes = (s.takes || 1) + 1; log('Vous', `Plan ${i + 1} : prise ${s.takes} ajoutée`, 'Storyboard'); toast(`Plan ${i + 1} : ${s.takes} prises prévues.`); v2Render(); }

/* Hiérarchie : le suivi pendant le tournage reste là, mais en retrait */
{ const r3 = window.v2Render; window.v2Render = () => { r3(); $$('#v2b .subt a, #v2b .subt button').forEach(a => { if (/plateau/.test(a.getAttribute('href') || a.getAttribute('onclick') || '')) { a.classList.add('minor'); if (a.textContent.trim() === 'Tournage') a.textContent = 'Suivi du tournage'; } }); }; }
/* ---------- Ce que voit le client, élément par élément (droits façon document partagé) ---------- */
const VISK = [['recap', 'Récap de l’appel', 1], ['concept', 'Concept', 1], ['intention', 'Note d’intention', 0], ['deroule', 'Déroulé', 0], ['vo', 'Voix off', 0], ['storyboard', 'Storyboard', 1], ['budget', 'Budget client', 1], ['reel', 'Budget réel et marge', 0]];
const VIS = () => { const v = V(); v.vis = v.vis || Object.fromEntries(VISK.map(x => [x[0], x[2]])); return v.vis; };
function visBlock() { const vs = VIS(); return `<div class="mt"><b>Ce que voit le client</b><p class="sm mute">Par défaut : le récap de l’appel, le storyboard et le budget client. Vous choisissez le reste.</p><div class="visl mt2">${VISK.map(x => `<label class="${x[0] === 'reel' ? 'lock' : ''}"><input type="checkbox" ${vs[x[0]] ? 'checked' : ''} onchange="VIS()['${x[0]}']=this.checked?1:0;npSave();toast('${x[1].replace(/'/g, '’')} : ' + (this.checked ? 'visible par le client.' : 'masqué au client.'))"> ${x[1]}</label>`).join('')}</div></div>`; }
{ const nc = window.npClient; window.npClient = () => { let h = nc(); const vs = VIS(), f = FL();
  const keep = k => vs[k];
  const d = document.createElement('div'); d.innerHTML = h; const cards = d.querySelectorAll('.cvs > .card');
  const map = ['concept', 'storyboard', 'budget']; cards.forEach((c, i) => { if (!keep(map[i])) c.remove(); });
  const extra = ['recap', 'intention', 'deroule', 'vo'].filter(keep).map(k => { const t = k === 'recap' ? (() => { const F = npFacts(f); return ORDER(MODE(f)).filter(x => F[x] && (x !== 'budget' || vs.budget)).map(x => `${FLBL[x]} : ${fmtF(x, F[x])}`).join('. ') + '.'; })() : dText(k); return t ? `<div class="card"><div class="row sp"><b>${VISK.find(x => x[0] === k)[1]}</b><span class="chip">Partagé</span></div><p class="sm mt2" style="white-space:pre-line">${esc(t)}</p></div>` : ''; }).join('');
  const grid = d.querySelector('.cvs'); if (grid && extra) grid.insertAdjacentHTML('afterbegin', extra);
  if (d.querySelector('.prevbar')) d.querySelector('.prevbar').insertAdjacentHTML('beforeend', `<button class="btn sm" onclick="vShare('concept')">Ce que voit le client</button>`);
  return d.innerHTML; }; }

/* ---------- Lire le storyboard comme un film ---------- */
let sbPlay = null;
function playSB() {
  const sh = v2Shots(); if (!sh.length) return; const vo = V().deliv.includes('vo') ? dText('vo').split(/\n+/).filter(Boolean) : [];
  modal(`<div class="sbp"><div class="sbpv" id="sbpv"></div><div class="sbpc"><button class="btn sm dark" id="sbpb" onclick="sbToggle()">Pause</button><div class="sbpbar">${sh.map((s, i) => `<i data-i="${i}" onclick="sbGo(${i})"></i>`).join('')}</div><span class="sm mute" id="sbpn"></span></div></div>`, 'wide');
  let i = 0; const show = () => { const s = sh[i]; $('#sbpv').innerHTML = `<span class="sbpi" style="background-image:url(${IMG(s.img)});${s.st}"></span><div class="sbps">${esc(vo[i] || s.d || s.t)}</div><b class="sbpt">${i + 1}. ${esc(s.t)}</b>`; $$('.sbpbar i').forEach((x, k) => x.className = k < i ? 'd' : k === i ? 'on' : ''); $('#sbpn').textContent = `Plan ${i + 1} sur ${sh.length}`; };
  window.sbGo = k => { i = k; show(); }; window.sbToggle = () => { if (sbPlay) { clearInterval(sbPlay); sbPlay = null; $('#sbpb').textContent = 'Lire'; } else { sbPlay = setInterval(() => { if (!$('#sbpv') || !$('#modal').classList.contains('on')) { clearInterval(sbPlay); sbPlay = null; return; } i = (i + 1) % sh.length; show(); }, 2800); $('#sbpb').textContent = 'Pause'; } };
  show(); clearInterval(sbPlay); sbPlay = null; sbToggle();
}
{ const r4 = window.v2Render; window.v2Render = () => { r4(); if (SP !== 'storyboard') return; const t = document.querySelector('#v2b .sbtool .row'); if (t && !t.querySelector('.sbplay')) t.insertAdjacentHTML('afterbegin', '<button class="btn sm dark sbplay" onclick="playSB()">▶ Lire le storyboard</button>'); }; }

route();
