/* =====================================================================
   LE DOSSIER DUROC — épreuve blanche NTC, Bloc 1
   Tout le contenu modifiable est dans le bloc CONFIG ci-dessous.
   Le corrigé (espace formateur) est calculé à partir des mêmes chiffres :
   changez une donnée ici, le corrigé et la correction suivent.
   ===================================================================== */

const CONFIG = {
  objectifCA: 260000,      // CA net visé par commercial / trimestre
  tauxMarqueCible: 0.30,   // taux de marque cible
  coutCommercial: 32000,   // coût d'un commercial / trimestre

  // Données brutes fournies aux stagiaires
  commerciaux: [
    { nom: 'Sophie',   brut: 306000, avoirs: 46000, visites: 205, devis: 84, commandes: 42, marge: 68120, caNetN1: 252000 },
    { nom: 'Malik',    brut: 214000, avoirs: 4000,  visites: 150, devis: 70, commandes: 31, marge: 63000, caNetN1: 241000 },
    { nom: 'Bertrand', brut: 278000, avoirs: 6000,  visites: 235, devis: 95, commandes: 58, marge: 65280, caNetN1: 249000 },
  ],

  // Phase 2 : documents (3 utiles, 2 inutiles). 4 jetons disponibles.
  jetons: 4,
  documents: [
    { id: 'sav',         titre: 'Registre du SAV',            contenu: "Sophie promet des délais courts et des références sans vérifier le stock. 14 commandes retournées ce trimestre pour délai non tenu ou produit non conforme.", utile: 'sophie' },
    { id: 'crm',         titre: 'Agenda / CRM de Malik',      contenu: "Un gros compte en litige occupe Malik presque à plein temps depuis juillet. Zéro demi-journée de prospection planifiée depuis deux mois.", utile: 'malik' },
    { id: 'remises',     titre: 'Historique des remises',     contenu: "Bertrand accorde une remise dès le premier « c'est trop cher », sans contrepartie. Remise moyenne : 9 % sur le tarif.", utile: 'bertrand' },
    { id: 'fournisseur', titre: 'Note du fournisseur',        contenu: "Les prix d'achat sont stables depuis 18 mois. Aucune hausse de tarif côté fournisseur.", utile: null },
    { id: 'meteo',       titre: 'Météo commerciale régionale', contenu: "Le marché du bâtiment dans la région est stable : ni envolée, ni effondrement de la demande.", utile: null },
  ],

  // Phase 2 : une cause à trouver par problème (la bonne pointe vers le bon document)
  enquete: [
    { pb: "Sophie : 15 % d'avoirs, un CA net gonflé et une marge entamée (26 %)",
      options: [
        { t: "Elle survend : promesses de délais et de produits non vérifiés, d'où les retours", bon: true },
        { t: "Le fournisseur a augmenté ses prix d'achat", bon: false },
        { t: "Elle ne décroche pas assez de rendez-vous", bon: false },
      ] },
    { pb: "Malik : CA net en recul (−13 %) et le moins de visites de l'équipe",
      options: [
        { t: "Il transforme mal ses devis en commandes", bon: false },
        { t: "Un litige client le monopolise, il ne prospecte plus", bon: true },
        { t: "Son secteur est en crise", bon: false },
      ] },
    { pb: "Bertrand : meilleure transformation (61 %) mais taux de marque le plus faible (24 %)",
      options: [
        { t: "Il casse les prix par des remises systématiques sans contrepartie", bon: true },
        { t: "Il vend des produits à faible marge imposés par la direction", bon: false },
        { t: "Le fournisseur a augmenté ses prix d'achat", bon: false },
      ] },
  ],

  // Phase 3 : budget de 6 points d'effort
  budget: 6,
  actionsPlan: [
    { t: "Procédure : vérifier stock et délai avant toute promesse client (Sophie)", cible: "avoirs ↓, marge ↑", cout: 2, type: 'bon' },
    { t: "Confier le litige au support, bloquer 1 journée de prospection/semaine (Malik)", cible: "visites ↑, CA ↑", cout: 2, type: 'bon' },
    { t: "Cadre de négociation : remise seulement contre contrepartie (Bertrand)", cible: "taux de marque ↑", cout: 2, type: 'bon' },
    { t: "Prime sur le CA brut de toute l'équipe", cible: "—", cout: 2, type: 'piege' },
    { t: "Remise générale pour relancer le volume", cible: "—", cout: 2, type: 'piege' },
    { t: "Changer de fournisseur", cible: "—", cout: 1, type: 'neutre' },
  ],

  // Barème
  pts: { case: 20, constatBon: 100, constatFaux: -60, cause: 60, jetonGache: -20, actionBon: 120, actionPiege: -80 },
  seuils: { maitrise: 850, acquis: 650 },
};

/* ---------- Calcul du corrigé à partir des données ---------- */
const OBJ = CONFIG.objectifCA, COUT = CONFIG.coutCommercial;
const round1 = n => Math.round(n * 10) / 10;

function indicateurs(c) {
  const net = c.brut - c.avoirs;
  return {
    net,
    real: round1(net / OBJ * 100),
    evol: round1((net - c.caNetN1) / c.caNetN1 * 100),
    marque: round1(c.marge / net * 100),
    transfo: round1(c.commandes / c.devis * 100),
    caVisite: Math.round(net / c.visites),
    renta: c.marge - COUT,
  };
}
const CALC = CONFIG.commerciaux.map(indicateurs);
const EQ = (() => {
  const net = CALC.reduce((s, x) => s + x.net, 0);
  const marge = CONFIG.commerciaux.reduce((s, c) => s + c.marge, 0);
  const objMarge = OBJ * 3 * CONFIG.tauxMarqueCible;
  return { net, real: round1(net / (OBJ * 3) * 100), marque: round1(marge / net * 100), realMarge: round1(marge / objMarge * 100) };
})();

// Colonnes de la grille : clé, libellé, unité, type (pct/eur)
const COLS = [
  { k: 'net',      lib: 'CA net',            u: '€',  type: 'eur' },
  { k: 'real',     lib: 'Réalisation CA',    u: '%',  type: 'pct' },
  { k: 'evol',     lib: 'Évolution N/N-1',   u: '%',  type: 'pct' },
  { k: 'marque',   lib: 'Taux de marque',    u: '%',  type: 'pct' },
  { k: 'transfo',  lib: 'Transformation',    u: '%',  type: 'pct' },
  { k: 'caVisite', lib: 'CA net / visite',   u: '€',  type: 'eur' },
  { k: 'renta',    lib: 'Rentabilité',       u: '€',  type: 'eur' },
];
const COLS_EQ = [
  { k: 'net',       lib: "CA net de l'équipe",          u: '€', type: 'eur' },
  { k: 'real',      lib: 'Réalisation CA équipe',       u: '%', type: 'pct' },
  { k: 'marque',    lib: "Taux de marque de l'équipe",  u: '%', type: 'pct' },
  { k: 'realMarge', lib: "Réalisation objectif marge",  u: '%', type: 'pct' },
];

// Constats : 3 vrais + 5 pièges
const CONSTATS = [
  { t: "Sophie paraît en tête (306 000 € de CA) mais après 15 % d'avoirs son CA net tombe à 260 000 € : elle atteint tout juste l'objectif et ses retours plombent sa marge.", bon: true, e: "Il faut raisonner en CA net." },
  { t: "Malik a le moins de visites de l'équipe (150) et son CA net recule de 13 % : la panne est en amont. Quand il vend, il vend bien (meilleur CA par visite, marge à 30 %).", bon: true, e: "Le problème est l'activité, pas la vente." },
  { t: "Bertrand fait du volume (meilleure transformation, 61 %) mais sa marge est la plus faible de l'équipe : taux de marque à 24 %, bien sous la cible de 30 %, ce qui tire la marge de tous vers le bas.", bon: true, e: "Volume ≠ marge." },
  { t: "Sophie est la meilleure commerciale : elle dépasse largement son objectif de CA.", bon: false, e: "Vrai sur le brut seulement ; en net elle est pile à l'objectif." },
  { t: "Le problème de Malik, c'est qu'il transforme mal ses devis en commandes.", bon: false, e: "Sa panne est en amont (prospection) ; son CA/visite est le meilleur." },
  { t: "L'équipe atteint 95 % de son objectif : les résultats sont globalement satisfaisants.", bon: false, e: "La marge n'est qu'à 84 % de l'objectif — c'est là que ça fait mal." },
  { t: "La marge baisse parce que le fournisseur a augmenté ses prix d'achat.", bon: false, e: "Causes internes (avoirs, remises), pas le fournisseur." },
  { t: "Bertrand est le moteur de l'équipe : il faut généraliser sa méthode.", bon: false, e: "Sa méthode détruit la marge ; à ne surtout pas généraliser." },
];

/* ---------- État de la partie ---------- */
const DOSSIER = 'Dossier Duroc';
const CLE = 'duroc-partie';
let S = charger() || { equipe: '', ecran: 'accueil', score: 0, faites: {}, jetonsRestants: CONFIG.jetons, docsOuverts: [] };

function charger() { try { return JSON.parse(localStorage.getItem(CLE)); } catch (e) { return null; } }
function sauver() { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) {} }
function majScore(d) { S.score = Math.max(0, S.score + d); document.getElementById('score').textContent = S.score; sauver(); }

/* ---------- Utilitaires ---------- */
const app = document.getElementById('app');
function nombre(txt) { return parseFloat(String(txt).replace(/\s|€|%/g, '').replace(',', '.')); }
function compare(saisie, bon, type) {
  const v = nombre(saisie);
  if (isNaN(v)) return false;
  const tol = type === 'pct' ? 0.15 : (bon >= 10000 ? 50 : 2);
  return Math.abs(v - bon) <= tol;
}
function fmtEur(n) { return n.toLocaleString('fr-FR') + ' €'; }

/* ---------- Fil des phases ---------- */
function fil() {
  const etapes = [['accueil', 'Accueil'], ['p1', '1. Tableau de bord'], ['p2', '2. Enquête'], ['p3', '3. Plan'], ['p4', '4. Jury']];
  document.getElementById('ou').textContent = (etapes.find(e => e[0] === S.ecran) || etapes[0])[1];
  return `<div class="fil">${etapes.map(e =>
    `<span class="${e[0] === S.ecran ? 'actif' : (S.faites[e[0]] ? 'fait' : '')}">${e[1]}</span>`).join('')}</div>`;
}

/* ====================== ÉCRANS ====================== */
function aller(ecran) { S.ecran = ecran; sauver(); rendre(); window.scrollTo(0, 0); }

function rendre() {
  const f = { accueil, p1, p2, p3, p4 }[S.ecran] || accueil;
  f();
}

/* --- Accueil --- */
function accueil() {
  app.innerHTML = `
    <p class="sous-titre">Épreuve blanche · Analyser ses performances et proposer des actions correctives</p>
    <h1 class="titre-dossier">Le dossier<br>Duroc</h1>
    <section class="ordre">
      <dl class="ordre-entete">
        <div><dt>Entreprise</dt><dd>Duroc Matériaux</dd></div>
        <div><dt>Secteur</dt><dd>Négoce bâtiment</dd></div>
        <div><dt>Région</dt><dd>Grand Est</dd></div>
        <div><dt>Donneur d'ordre</dt><dd>M. Vaillant, DG</dd></div>
      </dl>
      <div class="ordre-corps">
        <p><b>Duroc Matériaux</b> vend aux artisans et aux entreprises du bâtiment : bois, isolation,
        menuiseries, outillage. Trois commerciaux couvrent chacun un département. Le 3ᵉ trimestre vient
        de se terminer ; le directeur vous confie le pilotage de l'équipe pour la journée.</p>
        <div class="mail">
          <div class="de">Message de M. Vaillant, directeur général</div>
          <p>« Le chiffre a l'air de tenir, mais la marge fond et deux commerciaux sur trois décrochent.
          Je veux savoir ce qui se passe pour chacun, et un plan d'actions chiffré pour le 4ᵉ trimestre.
          Présentez-moi tout ça ce soir. »</p>
        </div>
        <h3 style="margin-bottom:.3rem">Comme à l'examen, en 4 phases</h3>
        <ol class="phases">
          <li class="en-cours"><h3>Le tableau de bord</h3><span class="duree">40 min</span><p>Calculez les indicateurs, repérez les vrais constats. Méfiez-vous des chiffres trop beaux.</p></li>
          <li><h3>L'enquête</h3><span class="duree">30 min</span><p>Les chiffres disent où ça va mal, pas pourquoi. 4 jetons pour ouvrir des documents.</p></li>
          <li><h3>Le plan d'actions</h3><span class="duree">30 min</span><p>Budget limité. Chaque action vise un indicateur et doit traiter une vraie cause.</p></li>
          <li><h3>Le jury</h3><span class="duree">oral</span><p>Vous présentez au directeur (votre formateur) et répondez à ses questions.</p></li>
        </ol>
        <p class="regle">Chaque bonne réponse rapporte des points, chaque erreur en coûte. Une action ne rapporte que si elle traite la vraie cause.</p>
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
  if (raz) raz.onclick = () => { localStorage.removeItem(CLE); S = { equipe: '', ecran: 'accueil', score: 0, faites: {}, jetonsRestants: CONFIG.jetons, docsOuverts: [] }; document.getElementById('score').textContent = 0; rendre(); };
}

/* --- Phase 1 : tableau de bord + constats --- */
function p1() {
  const donnees = [
    ['Appels / visites', ...CONFIG.commerciaux.map(c => c.visites)],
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
      <p class="consigne">Objectif par commercial : <b>${fmtEur(OBJ)}</b> de CA net, taux de marque cible <b>30 %</b>.
      Coût d'un commercial : <b>${fmtEur(COUT)}</b>. <b>CA net = CA brut − avoirs.</b> Pourcentages à une décimale, montants arrondis à l'euro. Une case juste passe au vert (+20).</p>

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
      <p class="consigne">Cochez exactement 3 constats. +100 par constat juste, −60 par constat faux. Vérifiez chaque phrase avec vos chiffres.</p>
      <ul class="constats" id="constats">
        ${CONSTATS.map((c, i) => `<li><input type="checkbox" id="c${i}"><label for="c${i}">${c.t}<span class="expl" id="e${i}"></span></label></li>`).join('')}
      </ul>
      <div class="actions-bas">
        <button class="bouton" id="valC">Valider nos 3 constats</button>
        <button class="bouton discret" id="suite1" hidden>Passer à l'enquête →</button>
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
    CONSTATS.forEach((c, i) => {
      const el = document.getElementById('e' + i), li = document.getElementById('c' + i).closest('li');
      if (!coches.includes(i)) return;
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

/* --- Phase 2 : enquête --- */
function p2() {
  app.innerHTML = fil() + `
    <div class="carte">
      <h2>Phase 2 — L'enquête</h2>
      <p class="consigne">Les chiffres disent <i>où</i> ça va mal, pas <i>pourquoi</i>. Ouvrez des documents pour trouver la cause de chaque problème. Attention : <b>chaque document ouvert coûte un jeton</b>, et certains ne servent à rien (−20 par jeton gâché).</p>
      <p class="jetons">Jetons restants : <b id="jet">${S.jetonsRestants}</b> / ${CONFIG.jetons}</p>
      <div class="docs">
        ${CONFIG.documents.map(d => {
          const ouvert = S.docsOuverts.includes(d.id);
          return `<div class="doc ${ouvert ? 'ouvert' : ''}" id="doc-${d.id}">
            <h4>${d.titre}</h4>
            ${ouvert ? `<div class="contenu">${d.contenu}</div>` : `<button data-doc="${d.id}">Ouvrir (−1 jeton)</button>`}
          </div>`;
        }).join('')}
      </div>
      <h3>La cause de chaque problème</h3>
      ${CONFIG.enquete.map((q, i) => `<div class="enquete-q"><p>${q.pb}</p>
        ${q.options.map((o, j) => `<label><input type="radio" name="q${i}" value="${j}"> ${o.t}</label>`).join('')}</div>`).join('')}
      <div class="actions-bas">
        <button class="bouton" id="valE">Valider l'enquête</button>
        <button class="bouton discret" id="suite2" hidden>Passer au plan →</button>
      </div>
      <p class="feedback" id="fb2"></p>
    </div>`;

  document.querySelectorAll('.doc button').forEach(b => b.onclick = () => {
    if (S.jetonsRestants <= 0) { fb('fb2', "Plus de jetons.", false); return; }
    const id = b.dataset.doc;
    S.jetonsRestants--; S.docsOuverts.push(id);
    const d = CONFIG.documents.find(x => x.id === id);
    if (!d.utile) majScore(CONFIG.pts.jetonGache);
    sauver();
    const box = document.getElementById('doc-' + id);
    box.classList.add('ouvert');
    box.querySelector('button').outerHTML = `<div class="contenu">${d.contenu}</div>`;
    document.getElementById('jet').textContent = S.jetonsRestants;
  });

  if (S.faites.p2) document.getElementById('suite2').hidden = false;
  document.getElementById('valE').onclick = () => {
    if (S.faites.p2) { aller('p3'); return; }
    let manque = false;
    CONFIG.enquete.forEach((q, i) => { if (!document.querySelector(`input[name=q${i}]:checked`)) manque = true; });
    if (manque) { fb('fb2', 'Répondez aux trois questions.', false); return; }
    let justes = 0;
    CONFIG.enquete.forEach((q, i) => {
      const j = +document.querySelector(`input[name=q${i}]:checked`).value;
      if (q.options[j].bon) justes++;
    });
    majScore(justes * CONFIG.pts.cause);
    S.faites.p2 = true; sauver();
    fb('fb2', `${justes} / 3 causes justes (+${justes * CONFIG.pts.cause}).`, justes === 3);
    document.getElementById('suite2').hidden = false;
  };
  document.getElementById('suite2').onclick = () => aller('p3');
}

/* --- Phase 3 : plan d'actions --- */
function p3() {
  app.innerHTML = fil() + `
    <div class="carte">
      <h2>Phase 3 — Le plan d'actions</h2>
      <p class="consigne">Choisissez vos actions pour le 4ᵉ trimestre. Budget : <b>${CONFIG.budget} points d'effort</b>. Une action ne rapporte que si elle traite une vraie cause et vise le bon indicateur.</p>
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
    boxes.forEach((b, i) => {
      if (!b.checked) return;
      const a = CONFIG.actionsPlan[i];
      if (a.type === 'bon') { d += CONFIG.pts.actionBon; bons++; }
      else if (a.type === 'piege') d += CONFIG.pts.actionPiege;
    });
    majScore(d);
    S.faites.p3 = true; sauver();
    fb('fb3', `${bons} / 3 bonnes actions. ${(d >= 0 ? '+' : '') + d} points.`, bons === 3 && d > 0);
    document.getElementById('suite3').hidden = false;
    boxes.forEach(b => b.disabled = true);
  };
  document.getElementById('suite3').onclick = () => aller('p4');
}

/* --- Phase 4 : jury / bilan --- */
function p4() {
  const niveau = S.score >= CONFIG.seuils.maitrise ? 'Maîtrise visée — prêt pour l\'examen'
    : S.score >= CONFIG.seuils.acquis ? 'Acquis, à consolider'
    : 'Fragile — à refaire avec le formateur';
  S.faites.p4 = true;
  if (window.Suivi && !S.faites.notifFin) { Suivi.fin(DOSSIER, S.equipe, S.score, niveau); S.faites.notifFin = true; }
  sauver();
  app.innerHTML = fil() + `
    <div class="carte">
      <h2>Phase 4 — Le jury</h2>
      <p class="consigne">Dernière étape : vous présentez votre analyse et votre plan à la directrice (votre formateur) et répondez à ses questions. Appuyez-vous sur votre tableau de bord et vos 3 constats.</p>
      <div class="resultat">
        <div class="gros">${S.score}</div>
        <div class="niveau">${niveau}</div>
        <p>Équipe ${S.equipe || '—'}</p>
      </div>
      <h3>À dire devant le jury</h3>
      <ul class="bilan">
        <li>Le CA de l'équipe « tient » (95 % de l'objectif) mais la <b>marge décroche à 84 %</b> : c'est le vrai problème du trimestre.</li>
        <li><b>Sophie</b> : pas la star qu'elle paraît. Son CA brut est gonflé par 15 % d'avoirs ; en net elle est pile à l'objectif. Cause : elle survend.</li>
        <li><b>Malik</b> : bon vendeur mais il ne prospecte plus (litige client). Son activité, pas sa vente, est en panne.</li>
        <li><b>Bertrand</b> : fait du volume en cassant les prix. À encadrer, pas à imiter.</li>
        <li>Plan : procédure anti-survente (Sophie), temps de prospection rendu (Malik), cadre de remise (Bertrand).</li>
      </ul>
      <p class="consigne">Questions que le jury peut poser : « Pourquoi ne pas citer Sophie en modèle ? » · « Malik transforme mal, vous maintenez ? » · « Combien coûte votre plan, et quel indicateur chaque action fait-elle bouger ? »</p>
      <div class="actions-bas">
        <button class="bouton" id="rejouer">Rejouer le dossier</button>
      </div>
    </div>`;
  document.getElementById('rejouer').onclick = () => {
    localStorage.removeItem(CLE);
    S = { equipe: S.equipe, ecran: 'accueil', score: 0, faites: {}, jetonsRestants: CONFIG.jetons, docsOuverts: [] };
    document.getElementById('score').textContent = 0; aller('accueil');
  };
}

/* ---------- Helpers UI ---------- */
function fb(id, txt, ok) { const e = document.getElementById(id); e.textContent = txt; e.className = 'feedback ' + (ok ? 'ok' : 'ko'); }
function chrono(id, sec) {
  const el = document.getElementById(id); if (!el) return;
  let t = sec;
  const tick = () => {
    if (!document.getElementById(id)) return;
    const m = Math.floor(t / 60), s = t % 60;
    el.textContent = `${m}:${String(s).padStart(2, '0')}`;
    if (t > 0) { t--; setTimeout(tick, 1000); }
  };
  tick();
}

/* ---------- Démarrage ---------- */
document.getElementById('score').textContent = S.score;
rendre();
