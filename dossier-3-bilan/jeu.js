/* =====================================================================
   LE DOSSIER MOVÉO — épreuve blanche NTC, Bloc 1 (synthèse)
   Une équipe aux résultats CONTRASTÉS : un élément fort, un à corriger,
   un talent à développer. L'équipe est globalement dans ses objectifs,
   mais il faut lire au-delà de la moyenne.
   Tout le contenu modifiable est dans le bloc CONFIG ci-dessous.
   ===================================================================== */

const CONFIG = {
  objectifCA: 200000,
  tauxMarqueCible: 0.32,
  coutCommercial: 30000,

  commerciaux: [
    { nom: 'Inès',  brut: 232000, avoirs: 2000, visites: 100, devis: 60, commandes: 36, marge: 78200, caNetN1: 213000 },
    { nom: 'Hakim', brut: 214000, avoirs: 4000, visites: 120, devis: 70, commandes: 49, marge: 54600, caNetN1: 202000 },
    { nom: 'Léa',   brut: 166000, avoirs: 1000, visites: 60,  devis: 36, commandes: 27, marge: 59400, caNetN1: 137500 },
  ],

  // Phase 1 : constats (3 vrais + 5 pièges). Ici, forces ET faiblesses.
  constats: [
    { t: "Inès dépasse ses deux objectifs : CA à 115 % et marge à 34 % (au-dessus de la cible de 32 %). Sa méthode mérite d'être partagée.", bon: true, e: "Une force à diffuser." },
    { t: "Hakim atteint son CA (105 %) mais avec la marge la plus faible (26 %, sous la cible) : ses remises rognent la rentabilité.", bon: true, e: "Bon volume, marge à encadrer." },
    { t: "Léa est sous l'objectif de CA (82 %) mais a la meilleure marge (36 %), le meilleur CA par visite et bondit de +20 % : un talent à développer.", bon: true, e: "Peu de volume, mais de la qualité et de l'élan." },
    { t: "Dans l'ensemble, l'équipe est en échec ce trimestre.", bon: false, e: "Faux : CA et marge d'équipe sont à ~101 % ; les difficultés sont individuelles, pas globales." },
    { t: "Léa est la moins performante, c'est elle qu'il faut recadrer.", bon: false, e: "Meilleure marge et plus forte progression : à développer, pas recadrer." },
    { t: "Hakim est le meilleur élément : il signe le plus de commandes.", bon: false, e: "Le plus de volume, mais il détruit de la marge." },
    { t: "Pour progresser, il faut aligner toute l'équipe sur la méthode de Hakim (faire du volume).", bon: false, e: "Généraliser ses remises aggraverait la marge." },
    { t: "La marge de l'équipe s'effondre : il faut revoir les prix d'achat.", bon: false, e: "Faux : l'équipe est à 101 % de son objectif de marge. Le souci est localisé (Hakim)." },
  ],

  // Phase 2 : pour chaque commercial, la bonne posture managériale.
  postures: [
    { qui: "Inès — forte partout (CA 115 %, marge 34 %)", options: [
        { t: "Consolider et diffuser sa méthode à l'équipe", bon: true },
        { t: "Corriger : sa marge est trop faible", bon: false },
        { t: "Développer : lui donner plus de prospects", bon: false },
      ] },
    { qui: "Hakim — CA atteint (105 %) mais marge faible (26 %)", options: [
        { t: "Consolider : rien à changer", bon: false },
        { t: "Corriger : encadrer ses remises pour remonter la marge", bon: true },
        { t: "Développer : lui donner plus de prospects", bon: false },
      ] },
    { qui: "Léa — sous l'objectif de CA (82 %) mais marge 36 % et +20 %", options: [
        { t: "Corriger : elle vend mal", bon: false },
        { t: "Recadrer : elle est sous l'objectif", bon: false },
        { t: "Développer : lui donner plus de volume pour transformer son élan", bon: true },
      ] },
  ],

  // Phase 3 : plan mixte (corriger + diffuser + développer), budget en points.
  budget: 6,
  actionsPlan: [
    { t: "Atelier interne : Inès partage sa méthode de vente à l'équipe", cible: "diffuser une force", cout: 2, type: 'bon' },
    { t: "Cadre de remise pour Hakim : remise seulement contre contrepartie", cible: "marge ↑", cout: 2, type: 'bon' },
    { t: "Confier plus de prospects à Léa pour muscler son volume", cible: "CA de Léa ↑", cout: 2, type: 'bon' },
    { t: "Sanctionner Léa pour son CA sous objectif", cible: "—", cout: 1, type: 'piege' },
    { t: "Généraliser les remises de Hakim pour booster le volume", cible: "—", cout: 2, type: 'piege' },
    { t: "Prime au plus gros CA brut de l'équipe", cible: "—", cout: 2, type: 'piege' },
  ],

  pts: { case: 20, constatBon: 100, constatFaux: -60, posture: 60, actionBon: 120, actionPiege: -80 },
  seuils: { maitrise: 850, acquis: 650 },
};

/* ---------- Corrigé calculé ---------- */
const OBJ = CONFIG.objectifCA, COUT = CONFIG.coutCommercial;
const round1 = n => Math.round(n * 10) / 10;
function indicateurs(c) {
  const net = c.brut - c.avoirs;
  return { net,
    real: round1(net / OBJ * 100),
    evol: round1((net - c.caNetN1) / c.caNetN1 * 100),
    marque: round1(c.marge / net * 100),
    transfo: round1(c.commandes / c.devis * 100),
    caVisite: Math.round(net / c.visites),
    renta: c.marge - COUT };
}
const CALC = CONFIG.commerciaux.map(indicateurs);
const EQ = (() => {
  const net = CALC.reduce((s, x) => s + x.net, 0);
  const marge = CONFIG.commerciaux.reduce((s, c) => s + c.marge, 0);
  const objMarge = OBJ * 3 * CONFIG.tauxMarqueCible;
  return { net, real: round1(net / (OBJ * 3) * 100), marque: round1(marge / net * 100), realMarge: round1(marge / objMarge * 100) };
})();
const COLS = [
  { k: 'net', lib: 'CA net', u: '€', type: 'eur' },
  { k: 'real', lib: 'Réalisation CA', u: '%', type: 'pct' },
  { k: 'evol', lib: 'Évolution N/N-1', u: '%', type: 'pct' },
  { k: 'marque', lib: 'Taux de marque', u: '%', type: 'pct' },
  { k: 'transfo', lib: 'Transformation', u: '%', type: 'pct' },
  { k: 'caVisite', lib: 'CA net / visite', u: '€', type: 'eur' },
  { k: 'renta', lib: 'Rentabilité', u: '€', type: 'eur' },
];
const COLS_EQ = [
  { k: 'net', lib: "CA net de l'équipe", u: '€', type: 'eur' },
  { k: 'real', lib: 'Réalisation CA équipe', u: '%', type: 'pct' },
  { k: 'marque', lib: "Taux de marque de l'équipe", u: '%', type: 'pct' },
  { k: 'realMarge', lib: "Réalisation objectif marge", u: '%', type: 'pct' },
];

/* ---------- État ---------- */
const DOSSIER = 'Dossier Movéo';
const CLE = 'moveo-partie';
let S = charger() || { equipe: '', ecran: 'accueil', score: 0, faites: {} };
function charger() { try { return JSON.parse(localStorage.getItem(CLE)); } catch (e) { return null; } }
function sauver() { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) {} }
function majScore(d) { S.score = Math.max(0, S.score + d); document.getElementById('score').textContent = S.score; sauver(); }

const app = document.getElementById('app');
function nombre(t) { return parseFloat(String(t).replace(/\s|€|%/g, '').replace(',', '.')); }
function compare(saisie, bon, type) {
  const v = nombre(saisie); if (isNaN(v)) return false;
  const tol = type === 'pct' ? 0.15 : (bon >= 10000 ? 50 : 2);
  return Math.abs(v - bon) <= tol;
}
function fmtEur(n) { return n.toLocaleString('fr-FR') + ' €'; }
function fb(id, txt, ok) { const e = document.getElementById(id); e.textContent = txt; e.className = 'feedback ' + (ok ? 'ok' : 'ko'); }

function fil() {
  const etapes = [['accueil', 'Accueil'], ['p1', '1. Tableau de bord'], ['p2', '2. Diagnostic'], ['p3', '3. Plan'], ['p4', '4. Jury']];
  document.getElementById('ou').textContent = (etapes.find(e => e[0] === S.ecran) || etapes[0])[1];
  return `<div class="fil">${etapes.map(e => `<span class="${e[0] === S.ecran ? 'actif' : (S.faites[e[0]] ? 'fait' : '')}">${e[1]}</span>`).join('')}</div>`;
}
function aller(ecran) { S.ecran = ecran; sauver(); rendre(); window.scrollTo(0, 0); }
function rendre() { ({ accueil, p1, p2, p3, p4 }[S.ecran] || accueil)(); }

/* --- Accueil --- */
function accueil() {
  app.innerHTML = `
    <p class="sous-titre">Épreuve blanche · Analyser, décider, développer son équipe</p>
    <h1 class="titre-dossier">Le dossier<br>Movéo</h1>
    <section class="ordre">
      <dl class="ordre-entete">
        <div><dt>Entreprise</dt><dd>Movéo</dd></div>
        <div><dt>Secteur</dt><dd>Mobilier professionnel</dd></div>
        <div><dt>Région</dt><dd>Nouvelle-Aquitaine</dd></div>
        <div><dt>Donneur d'ordre</dt><dd>Mme Fabre, directrice</dd></div>
      </dl>
      <div class="ordre-corps">
        <p><b>Movéo</b> équipe les bureaux et les collectivités en mobilier professionnel. Trois commerciaux,
        trois profils très différents. Vue de loin, l'équipe tient ses objectifs — mais la moyenne cache
        des réalités opposées. On vous demande d'y voir clair et de fixer le cap.</p>
        <div class="mail">
          <div class="de">Message de Mme Fabre, directrice</div>
          <p>« Sur le papier, l'équipe est dans les clous. Mais je sens que ça se joue ailleurs : qui est vraiment
          performant, qui a un problème, qui a du potentiel ? Donnez-moi un diagnostic honnête et un plan. »</p>
        </div>
        <h3 style="margin-bottom:.3rem">Comme à l'examen, en 4 phases</h3>
        <ol class="phases">
          <li class="en-cours"><h3>Le tableau de bord</h3><span class="duree">40 min</span><p>Calculez les indicateurs. Ici la moyenne est trompeuse : lisez chaque commercial.</p></li>
          <li><h3>Le diagnostic</h3><span class="duree">20 min</span><p>Pour chacun : consolider, corriger ou développer ? La bonne posture, pas la même pour tous.</p></li>
          <li><h3>Le plan</h3><span class="duree">30 min</span><p>Budget limité. Diffuser une force, corriger une faiblesse, faire grandir un talent.</p></li>
          <li><h3>Le jury</h3><span class="duree">oral</span><p>Vous présentez votre lecture de l'équipe et votre plan à la directrice.</p></li>
        </ol>
        <p class="regle">Chaque bonne réponse rapporte des points, chaque erreur en coûte. Une équipe « dans la moyenne » peut cacher le meilleur comme le pire.</p>
        <div class="depart">
          <label class="champ">Nom de votre équipe
            <input type="text" id="equipe" placeholder="Ex. : Équipe 2" value="${S.equipe || ''}" autocomplete="off">
          </label>
          <button class="bouton" id="ouvrir">${S.score > 0 ? 'Reprendre le dossier' : 'Ouvrir le dossier'}</button>
          ${S.score > 0 ? '<button class="bouton discret" id="raz">Tout recommencer</button>' : ''}
        </div>
      </div>
    </section>`;
  document.getElementById('ouvrir').onclick = () => {
    const nom = document.getElementById('equipe').value.trim();
    if (!nom) { document.getElementById('equipe').focus(); return; }
    S.equipe = nom;
    if (window.Suivi && !S.faites.notifDebut) { Suivi.debut(DOSSIER, nom); S.faites.notifDebut = true; }
    sauver(); aller('p1');
  };
  const raz = document.getElementById('raz');
  if (raz) raz.onclick = () => { localStorage.removeItem(CLE); S = { equipe: '', ecran: 'accueil', score: 0, faites: {} }; document.getElementById('score').textContent = 0; rendre(); };
}

/* --- Phase 1 : tableau de bord + constats --- */
function p1() {
  const donnees = [
    ['Visites', ...CONFIG.commerciaux.map(c => c.visites)],
    ['Devis', ...CONFIG.commerciaux.map(c => c.devis)],
    ['Commandes', ...CONFIG.commerciaux.map(c => c.commandes)],
    ['CA brut', ...CONFIG.commerciaux.map(c => fmtEur(c.brut))],
    ['Avoirs / retours', ...CONFIG.commerciaux.map(c => fmtEur(c.avoirs))],
    ['Marge', ...CONFIG.commerciaux.map(c => fmtEur(c.marge))],
    ['CA net N-1', ...CONFIG.commerciaux.map(c => fmtEur(c.caNetN1))],
  ];
  app.innerHTML = fil() + `
    <div class="carte">
      <span class="minuteur" id="chrono">40:00</span>
      <h2>Phase 1 — Le tableau de bord</h2>
      <p class="consigne">Objectif par commercial : <b>${fmtEur(OBJ)}</b> de CA net, taux de marque cible <b>32 %</b>.
      Coût d'un commercial : <b>${fmtEur(COUT)}</b>. <b>CA net = CA brut − avoirs.</b> Pourcentages à une décimale, montants à l'euro. +20 par case juste.</p>
      <h3>Les données brutes</h3>
      <div class="tableau-defile"><table>
        <thead><tr><th class="texte">3ᵉ trimestre</th>${CONFIG.commerciaux.map(c => `<th>${c.nom}</th>`).join('')}</tr></thead>
        <tbody>${donnees.map(l => `<tr><th class="texte">${l[0]}</th>${l.slice(1).map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody>
      </table></div>
      <h3>Votre tableau de bord</h3>
      <div class="tableau-defile"><table class="grille">
        <thead><tr><th class="texte"></th>${COLS.map(c => `<th>${c.lib}<span class="unite">${c.u}</span></th>`).join('')}</tr></thead>
        <tbody>
          ${CONFIG.commerciaux.map((c, i) => `<tr><th class="texte">${c.nom}</th>${COLS.map(col =>
            `<td><input class="case" inputmode="decimal" data-l="${i}" data-c="${col.k}" data-t="${col.type}"></td>`).join('')}</tr>`).join('')}
          <tr><th class="texte">Équipe</th>${COLS_EQ.map(col =>
            `<td><input class="case" inputmode="decimal" data-l="eq" data-c="${col.k}" data-t="${col.type}"></td>`).join('')}
            ${'<td></td>'.repeat(COLS.length - COLS_EQ.length)}</tr>
        </tbody>
      </table></div>
      <button class="bouton" id="verif">Vérifier mes calculs</button>
      <p class="feedback" id="fb1"></p>
      <h3>Les 3 constats à présenter</h3>
      <p class="consigne">Cochez exactement 3 constats. +100 par constat juste, −60 par constat faux. Il y a des forces à repérer, pas seulement des problèmes.</p>
      <ul class="constats" id="constats">
        ${CONFIG.constats.map((c, i) => `<li><input type="checkbox" id="c${i}"><label for="c${i}">${c.t}<span class="expl" id="e${i}"></span></label></li>`).join('')}
      </ul>
      <div class="actions-bas">
        <button class="bouton" id="valC">Valider nos 3 constats</button>
        <button class="bouton discret" id="suite1" hidden>Passer au diagnostic →</button>
      </div>
      <p class="feedback" id="fb1b"></p>
    </div>`;
  chrono('chrono', 40 * 60);

  document.getElementById('verif').onclick = () => {
    let justes = 0, total = 0;
    document.querySelectorAll('.case').forEach(inp => {
      const l = inp.dataset.l, k = inp.dataset.c, t = inp.dataset.t;
      const bon = l === 'eq' ? EQ[k] : CALC[+l][k];
      total++;
      if (compare(inp.value, bon, t)) { inp.classList.add('juste'); inp.classList.remove('faux'); justes++; }
      else if (inp.value.trim() !== '') { inp.classList.add('faux'); inp.classList.remove('juste'); }
    });
    const prev = S.faites.p1cases || 0;
    if (justes > prev) { majScore((justes - prev) * CONFIG.pts.case); S.faites.p1cases = justes; }
    document.getElementById('fb1').textContent = `${justes} / ${total} cases justes.` + (justes === total ? ' Parfait !' : ' Les cases rouges sont à revoir.');
    document.getElementById('fb1').className = 'feedback ' + (justes === total ? 'ok' : 'ko');
  };

  document.getElementById('valC').onclick = () => {
    const coches = [...document.querySelectorAll('.constats input')].map((x, i) => x.checked ? i : -1).filter(i => i >= 0);
    if (coches.length !== 3) { fb('fb1b', 'Cochez exactement 3 constats.', false); return; }
    if (S.faites.p1constats) return;
    let d = 0;
    CONFIG.constats.forEach((c, i) => {
      if (!coches.includes(i)) return;
      const el = document.getElementById('e' + i), li = document.getElementById('c' + i).closest('li');
      if (c.bon) { d += CONFIG.pts.constatBon; el.textContent = '✓ ' + c.e; el.className = 'expl v'; li.classList.add('bon'); }
      else { d += CONFIG.pts.constatFaux; el.textContent = '✗ ' + c.e; el.className = 'expl f'; li.classList.add('mauvais'); }
    });
    majScore(d); S.faites.p1constats = true; S.faites.p1 = true; sauver();
    fb('fb1b', (d > 0 ? '+' : '') + d + ' points.', d > 0);
    document.getElementById('suite1').hidden = false;
    document.querySelectorAll('.constats input').forEach(x => x.disabled = true);
  };
  document.getElementById('suite1').onclick = () => aller('p2');
}

/* --- Phase 2 : diagnostic (posture par commercial) --- */
function p2() {
  app.innerHTML = fil() + `
    <div class="carte">
      <h2>Phase 2 — Le diagnostic</h2>
      <p class="consigne">Pour chaque commercial, choisissez la bonne posture managériale : <b>consolider</b> une force, <b>corriger</b> une faiblesse, ou <b>développer</b> un potentiel. +60 par bonne réponse.</p>
      ${CONFIG.postures.map((q, i) => `<div class="enquete-q"><p>${q.qui}</p>
        ${q.options.map((o, j) => `<label><input type="radio" name="p${i}" value="${j}"> ${o.t}</label>`).join('')}</div>`).join('')}
      <div class="actions-bas">
        <button class="bouton" id="valD">Valider le diagnostic</button>
        <button class="bouton discret" id="suite2" hidden>Passer au plan →</button>
      </div>
      <p class="feedback" id="fb2"></p>
    </div>`;
  if (S.faites.p2) document.getElementById('suite2').hidden = false;
  document.getElementById('valD').onclick = () => {
    if (S.faites.p2) { aller('p3'); return; }
    if (CONFIG.postures.some((q, i) => !document.querySelector(`input[name=p${i}]:checked`))) { fb('fb2', 'Répondez pour les trois commerciaux.', false); return; }
    let justes = 0;
    CONFIG.postures.forEach((q, i) => { const j = +document.querySelector(`input[name=p${i}]:checked`).value; if (q.options[j].bon) justes++; });
    majScore(justes * CONFIG.pts.posture); S.faites.p2 = true; sauver();
    fb('fb2', `${justes} / 3 bonnes postures (+${justes * CONFIG.pts.posture}).`, justes === 3);
    document.getElementById('suite2').hidden = false;
  };
  document.getElementById('suite2').onclick = () => aller('p3');
}

/* --- Phase 3 : plan mixte --- */
function p3() {
  app.innerHTML = fil() + `
    <div class="carte">
      <h2>Phase 3 — Le plan</h2>
      <p class="consigne">Trois leviers pour le 4ᵉ trimestre : diffuser une force, corriger une faiblesse, développer un talent. Budget : <b>${CONFIG.budget} points d'effort</b>. Chaque action doit traiter le bon profil.</p>
      <p class="budget">Budget utilisé : <b id="bud">0</b> / ${CONFIG.budget}</p>
      <ul class="actions" id="actions">
        ${CONFIG.actionsPlan.map((a, i) => `<li>
          <input type="checkbox" id="a${i}" data-cout="${a.cout}">
          <label for="a${i}"><b>${a.t}</b>${a.cible !== '—' ? `<br><span class="retour">Vise : ${a.cible}</span>` : ''}</label>
          <span class="cout">${a.cout} pt${a.cout > 1 ? 's' : ''}</span>
        </li>`).join('')}
      </ul>
      <div class="actions-bas">
        <button class="bouton" id="valP">Valider le plan</button>
        <button class="bouton discret" id="suite3" hidden>Préparer l'oral →</button>
      </div>
      <p class="feedback" id="fb3"></p>
    </div>`;
  const boxes = [...document.querySelectorAll('#actions input')];
  const maj = () => {
    const used = boxes.filter(b => b.checked).reduce((s, b) => s + (+b.dataset.cout), 0);
    document.getElementById('bud').textContent = used;
    boxes.forEach(b => { if (!b.checked) b.disabled = used + (+b.dataset.cout) > CONFIG.budget; });
  };
  boxes.forEach(b => b.onchange = maj);
  if (S.faites.p3) document.getElementById('suite3').hidden = false;
  document.getElementById('valP').onclick = () => {
    if (S.faites.p3) { aller('p4'); return; }
    let d = 0, bons = 0;
    boxes.forEach((b, i) => { if (!b.checked) return; const a = CONFIG.actionsPlan[i]; if (a.type === 'bon') { d += CONFIG.pts.actionBon; bons++; } else if (a.type === 'piege') d += CONFIG.pts.actionPiege; });
    majScore(d); S.faites.p3 = true; sauver();
    fb('fb3', `${bons} / 3 bonnes actions. ${(d >= 0 ? '+' : '') + d} points.`, bons === 3 && d > 0);
    document.getElementById('suite3').hidden = false;
    boxes.forEach(b => b.disabled = true);
  };
  document.getElementById('suite3').onclick = () => aller('p4');
}

/* --- Phase 4 : jury --- */
function p4() {
  const niveau = S.score >= CONFIG.seuils.maitrise ? "Maîtrise visée — prêt pour l'examen"
    : S.score >= CONFIG.seuils.acquis ? 'Acquis, à consolider'
    : 'Fragile — à refaire avec le formateur';
  S.faites.p4 = true;
  if (window.Suivi && !S.faites.notifFin) { Suivi.fin(DOSSIER, S.equipe, S.score, niveau); S.faites.notifFin = true; }
  sauver();
  app.innerHTML = fil() + `
    <div class="carte">
      <h2>Phase 4 — Le jury</h2>
      <p class="consigne">Présentez votre lecture de l'équipe et votre plan à la directrice, et défendez vos choix.</p>
      <div class="resultat">
        <div class="gros">${S.score}</div>
        <div class="niveau">${niveau}</div>
        <p>Équipe ${S.equipe || '—'}</p>
      </div>
      <h3>À dire devant le jury</h3>
      <ul class="bilan">
        <li>Vue globale, l'équipe tient ses objectifs (CA et marge à ~101 %). Mais la moyenne masque trois réalités opposées.</li>
        <li><b>Inès</b> : forte partout. C'est la référence — sa méthode doit profiter aux autres.</li>
        <li><b>Hakim</b> : fait le volume mais casse la marge. À corriger (cadre de remise), pas à imiter.</li>
        <li><b>Léa</b> : peu de volume mais la meilleure marge et +20 % : un talent à développer, surtout pas à sanctionner.</li>
        <li>Plan : diffuser (Inès), corriger (Hakim), développer (Léa) — un levier par profil.</li>
      </ul>
      <p class="consigne">Questions possibles : « L'équipe est à 101 %, où est le problème ? » · « Léa est sous l'objectif, pourquoi la garder ? » · « Hakim signe le plus, pourquoi le corriger ? »</p>
      <div class="actions-bas"><button class="bouton" id="rejouer">Rejouer le dossier</button></div>
    </div>`;
  document.getElementById('rejouer').onclick = () => {
    const eq = S.equipe; localStorage.removeItem(CLE);
    S = { equipe: eq, ecran: 'accueil', score: 0, faites: {} };
    document.getElementById('score').textContent = 0; aller('accueil');
  };
}

function chrono(id, sec) {
  const el = document.getElementById(id); if (!el) return;
  let t = sec;
  (function tick() { if (!document.getElementById(id)) return; const m = Math.floor(t / 60), s = t % 60; el.textContent = `${m}:${String(s).padStart(2, '0')}`; if (t > 0) { t--; setTimeout(tick, 1000); } })();
}

document.getElementById('score').textContent = S.score;
rendre();
