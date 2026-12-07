/* =====================================================================
   LE DOSSIER NÉOLUX — épreuve blanche NTC, Bloc 1
   Compétence : organiser et mener une prospection (ciblage, plan, appel).
   Tout le contenu modifiable est dans le bloc CONFIG ci-dessous.
   ===================================================================== */

const CONFIG = {
  // Phase 1 : fichier prospects. Espérance de CA = potentiel × accès (calculée).
  prospects: [
    { nom: 'Mairie de Thann',       secteur: 'Collectivité',        potentiel: 60000,  acces: 0.70 },
    { nom: 'Clinique Belmont',      secteur: 'Santé',               potentiel: 90000,  acces: 0.50 },
    { nom: 'Hyper Est',             secteur: 'Grande distribution', potentiel: 120000, acces: 0.15 },
    { nom: 'Garage Leroy',          secteur: 'Automobile',          potentiel: 8000,   acces: 0.90 },
    { nom: 'Logis 68 (bailleur)',   secteur: 'Immobilier',          potentiel: 75000,  acces: 0.60 },
    { nom: 'Collège Diderot',       secteur: 'Éducation',           potentiel: 40000,  acces: 0.80 },
    { nom: 'Entrepôts Rhin',        secteur: 'Logistique',          potentiel: 100000, acces: 0.20 },
    { nom: "Boulangerie Pain d'Or", secteur: 'Commerce',            potentiel: 5000,   acces: 0.95 },
  ],
  nbCibles: 4, // nombre de prospects prioritaires à retenir

  // Phase 1 : constats de ciblage (3 vrais, 3 pièges)
  constats: [
    { t: "Hyper Est affiche le plus gros potentiel (120 k€) mais 15 % d'accès : son espérance réelle (18 k€) le place en bas de liste.", bon: true, e: "Le potentiel seul trompe ; c'est l'espérance qui compte." },
    { t: "Clinique Belmont et Logis 68 ont la meilleure espérance (45 k€ chacun) : ce sont les deux cibles prioritaires.", bon: true, e: "Potentiel élevé ET accès correct." },
    { t: "Garage Leroy et la boulangerie sont faciles mais à faible potentiel : à traiter en secondaire, pas en priorité.", bon: true, e: "Facile ≠ rentable." },
    { t: "Il faut viser d'abord les plus gros potentiels : Hyper Est et Entrepôts Rhin.", bon: false, e: "Gros potentiel mais accès trop faible : espérance basse." },
    { t: "Autant commencer par les cibles les plus faciles (garage, boulangerie) pour gagner vite.", bon: false, e: "On remplit l'agenda sans remplir le carnet de commandes." },
    { t: "Le collège Diderot est un petit potentiel, à écarter.", bon: false, e: "40 k€ × 80 % = 32 k€ d'espérance : 4ᵉ meilleure cible, à garder." },
  ],

  // Phase 2 : plan de prospection, budget en points d'effort
  budget: 6,
  actionsPlan: [
    { t: "Visites terrain sur les 4 cibles prioritaires", cible: "cibles à fort potentiel", cout: 2, type: 'bon' },
    { t: "Phoning préparé (méthode CROC) sur les cibles prioritaires", cible: "prise de RDV", cout: 1, type: 'bon' },
    { t: "Demander des recommandations à vos clients actuels", cible: "accès facilité", cout: 1, type: 'bon' },
    { t: "Stand sur un salon grand public", cible: "—", cout: 3, type: 'piege' },
    { t: "Mailing de masse sur tout le fichier", cible: "—", cout: 2, type: 'piege' },
    { t: "Relance LinkedIn des cibles prioritaires", cible: "complément utile", cout: 1, type: 'neutre' },
  ],

  // Phase 3a : l'appel à remettre en ordre (méthode CROC)
  croc: [
    { lettre: 'C', titre: 'Contact', txt: "« Bonjour, M. Durand, Marie Léo de Néolux. Vous avez deux minutes ? »", ordre: 1 },
    { lettre: 'R', titre: 'Raison', txt: "« Je vous appelle car beaucoup de bailleurs comme vous réduisent leur facture d'éclairage de 40 % en passant au LED. »", ordre: 2 },
    { lettre: 'O', titre: 'Objectif', txt: "« J'aimerais vous proposer un diagnostic gratuit sur site. Seriez-vous disponible mardi ou jeudi prochain ? »", ordre: 3 },
    { lettre: 'C', titre: 'Conclusion', txt: "« Parfait, je note jeudi 10 h et je vous envoie une confirmation par mail. Bonne journée ! »", ordre: 4 },
  ],

  // Phase 3b : objections, choisir la meilleure réponse
  objections: [
    { obj: "« On a déjà un fournisseur. »", options: [
        { t: "Je comprends, beaucoup de nos clients aussi. Un diagnostic gratuit vous donne juste un point de comparaison, sans engagement.", bon: true },
        { t: "Il est sûrement plus cher que nous, vous perdez de l'argent.", bon: false },
        { t: "Ah, tant pis. Bonne journée.", bon: false },
      ] },
    { obj: "« Envoyez-moi plutôt une doc par mail. »", options: [
        { t: "La doc ne sert à rien tant qu'on ne s'est pas vus.", bon: false },
        { t: "D'accord, je vous l'envoie. Au revoir.", bon: false },
        { t: "Je vous l'envoie, et pour qu'elle soit utile je vous propose 10 min mardi pour l'adapter à vos locaux — ça vous va ?", bon: true },
      ] },
  ],

  pts: { case: 20, cibleBonne: 90, cibleMauvaise: -60, constatBon: 100, constatFaux: -60, crocPos: 40, objection: 60, actionBon: 120, actionPiege: -80 },
  seuils: { maitrise: 900, acquis: 650 },
};

/* ---------- Corrigé calculé ---------- */
const ESP = CONFIG.prospects.map(p => Math.round(p.potentiel * p.acces));
const TOP = ESP.map((e, i) => [e, i]).sort((a, b) => b[0] - a[0]).slice(0, CONFIG.nbCibles).map(x => x[1]);

/* ---------- État ---------- */
const DOSSIER = 'Dossier Néolux';
const CLE = 'neolux-partie';
let S = charger() || { equipe: '', ecran: 'accueil', score: 0, faites: {} };
function charger() { try { return JSON.parse(localStorage.getItem(CLE)); } catch (e) { return null; } }
function sauver() { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) {} }
function majScore(d) { S.score = Math.max(0, S.score + d); document.getElementById('score').textContent = S.score; sauver(); }

const app = document.getElementById('app');
function nombre(t) { return parseFloat(String(t).replace(/\s|€|%/g, '').replace(',', '.')); }
function fmtEur(n) { return n.toLocaleString('fr-FR') + ' €'; }
function fb(id, txt, ok) { const e = document.getElementById(id); e.textContent = txt; e.className = 'feedback ' + (ok ? 'ok' : 'ko'); }

function fil() {
  const etapes = [['accueil', 'Accueil'], ['p1', '1. Ciblage'], ['p2', '2. Plan'], ['p3', "3. L'appel"], ['p4', '4. Jury']];
  document.getElementById('ou').textContent = (etapes.find(e => e[0] === S.ecran) || etapes[0])[1];
  return `<div class="fil">${etapes.map(e => `<span class="${e[0] === S.ecran ? 'actif' : (S.faites[e[0]] ? 'fait' : '')}">${e[1]}</span>`).join('')}</div>`;
}
function aller(ecran) { S.ecran = ecran; sauver(); rendre(); window.scrollTo(0, 0); }
function rendre() { ({ accueil, p1, p2, p3, p4 }[S.ecran] || accueil)(); }

/* --- Accueil --- */
function accueil() {
  app.innerHTML = `
    <p class="sous-titre">Épreuve blanche · Organiser et mener une prospection commerciale</p>
    <h1 class="titre-dossier">Le dossier<br>Néolux</h1>
    <section class="ordre">
      <dl class="ordre-entete">
        <div><dt>Entreprise</dt><dd>Néolux</dd></div>
        <div><dt>Secteur</dt><dd>Éclairage LED pro</dd></div>
        <div><dt>Territoire</dt><dd>Haut-Rhin (neuf)</dd></div>
        <div><dt>Donneur d'ordre</dt><dd>Mme Carré, resp. ventes</dd></div>
      </dl>
      <div class="ordre-corps">
        <p><b>Néolux</b> installe des solutions d'éclairage LED pour les professionnels et les collectivités.
        On vous confie un <b>territoire neuf</b> dans le Haut-Rhin, un fichier de 8 prospects, et un temps limité.
        À vous d'en tirer le maximum de rendez-vous utiles.</p>
        <div class="mail">
          <div class="de">Message de Mme Carré, responsable des ventes</div>
          <p>« Vous ne pourrez pas tout faire. Choisissez les bonnes cibles, bâtissez un plan réaliste
          et décrochez des rendez-vous. Je veux votre stratégie et un appel bien préparé. »</p>
        </div>
        <h3 style="margin-bottom:.3rem">Comme à l'examen, en 4 phases</h3>
        <ol class="phases">
          <li class="en-cours"><h3>Le ciblage</h3><span class="duree">30 min</span><p>Classez les prospects par espérance de CA et retenez les 4 prioritaires. Le plus gros n'est pas le meilleur.</p></li>
          <li><h3>Le plan</h3><span class="duree">30 min</span><p>Budget limité : choisissez les bons canaux de prospection pour vos cibles.</p></li>
          <li><h3>L'appel</h3><span class="duree">20 min</span><p>Remettez un appel dans l'ordre (méthode CROC) et traitez deux objections.</p></li>
          <li><h3>Le jury</h3><span class="duree">oral</span><p>Vous présentez votre stratégie à la responsable (votre formateur).</p></li>
        </ol>
        <p class="regle">Chaque bonne réponse rapporte des points, chaque erreur en coûte. Viser large ne sert à rien : visez juste.</p>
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

/* --- Phase 1 : ciblage --- */
function p1() {
  app.innerHTML = fil() + `
    <div class="carte">
      <span class="minuteur" id="chrono">30:00</span>
      <h2>Phase 1 — Le ciblage</h2>
      <p class="consigne">Pour chaque prospect, calculez l'<b>espérance de CA = potentiel × taux d'accès</b> (arrondie à l'euro). Une case juste passe au vert (+20). Puis cochez les <b>${CONFIG.nbCibles} prospects prioritaires</b>.</p>
      <div class="tableau-defile"><table class="grille">
        <thead><tr><th class="texte">Prospect</th><th class="texte">Secteur</th><th>Potentiel</th><th>Accès</th><th>Espérance de CA</th><th>Cible ?</th></tr></thead>
        <tbody>
          ${CONFIG.prospects.map((p, i) => `<tr>
            <th class="texte">${p.nom}</th>
            <td class="texte">${p.secteur}</td>
            <td>${fmtEur(p.potentiel)}</td>
            <td>${Math.round(p.acces * 100)} %</td>
            <td><input class="case" inputmode="decimal" data-i="${i}"></td>
            <td style="text-align:center"><input type="checkbox" class="cible" data-i="${i}" style="width:1.1rem;height:1.1rem"></td>
          </tr>`).join('')}
        </tbody>
      </table></div>
      <button class="bouton" id="verif">Vérifier mes calculs</button>
      <p class="feedback" id="fb1"></p>

      <h3>Les 3 constats à présenter</h3>
      <p class="consigne">Cochez exactement 3 constats. +100 par constat juste, −60 par constat faux.</p>
      <ul class="constats" id="constats">
        ${CONFIG.constats.map((c, i) => `<li><input type="checkbox" id="c${i}"><label for="c${i}">${c.t}<span class="expl" id="e${i}"></span></label></li>`).join('')}
      </ul>
      <div class="actions-bas">
        <button class="bouton" id="valC">Valider cibles + constats</button>
        <button class="bouton discret" id="suite1" hidden>Passer au plan →</button>
      </div>
      <p class="feedback" id="fb1b"></p>
    </div>`;
  chrono('chrono', 30 * 60);

  document.getElementById('verif').onclick = () => {
    let justes = 0;
    document.querySelectorAll('.case').forEach(inp => {
      const i = +inp.dataset.i, v = nombre(inp.value);
      if (!isNaN(v) && Math.abs(v - ESP[i]) <= 50) { inp.classList.add('juste'); inp.classList.remove('faux'); justes++; }
      else if (inp.value.trim() !== '') { inp.classList.add('faux'); inp.classList.remove('juste'); }
    });
    const prev = S.faites.p1cases || 0;
    if (justes > prev) { majScore((justes - prev) * CONFIG.pts.case); S.faites.p1cases = justes; }
    fb('fb1', `${justes} / ${CONFIG.prospects.length} espérances justes.`, justes === CONFIG.prospects.length);
  };

  document.getElementById('valC').onclick = () => {
    if (S.faites.p1) { aller('p2'); return; }
    const cibles = [...document.querySelectorAll('.cible')].filter(x => x.checked).map(x => +x.dataset.i);
    const constats = [...document.querySelectorAll('.constats input')].map((x, i) => x.checked ? i : -1).filter(i => i >= 0);
    if (cibles.length !== CONFIG.nbCibles) { fb('fb1b', `Cochez exactement ${CONFIG.nbCibles} cibles.`, false); return; }
    if (constats.length !== 3) { fb('fb1b', 'Cochez exactement 3 constats.', false); return; }
    let d = 0, bonnesCibles = 0;
    cibles.forEach(i => { if (TOP.includes(i)) { d += CONFIG.pts.cibleBonne; bonnesCibles++; } else d += CONFIG.pts.cibleMauvaise; });
    CONFIG.constats.forEach((c, i) => {
      if (!constats.includes(i)) return;
      const el = document.getElementById('e' + i), li = document.getElementById('c' + i).closest('li');
      if (c.bon) { d += CONFIG.pts.constatBon; el.textContent = '✓ ' + c.e; el.className = 'expl v'; li.classList.add('bon'); }
      else { d += CONFIG.pts.constatFaux; el.textContent = '✗ ' + c.e; el.className = 'expl f'; li.classList.add('mauvais'); }
    });
    majScore(d); S.faites.p1 = true; sauver();
    fb('fb1b', `${bonnesCibles} / ${CONFIG.nbCibles} bonnes cibles. ${(d >= 0 ? '+' : '') + d} points.`, bonnesCibles === CONFIG.nbCibles);
    document.getElementById('suite1').hidden = false;
    document.querySelectorAll('.cible, .constats input').forEach(x => x.disabled = true);
  };
  document.getElementById('suite1').onclick = () => aller('p2');
}

/* --- Phase 2 : plan de prospection --- */
function p2() {
  app.innerHTML = fil() + `
    <div class="carte">
      <h2>Phase 2 — Le plan de prospection</h2>
      <p class="consigne">Choisissez vos canaux pour toucher les 4 cibles prioritaires. Budget : <b>${CONFIG.budget} points d'effort</b>. Un canal large et mal ciblé coûte cher pour rien.</p>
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
        <button class="bouton discret" id="suite2" hidden>Préparer l'appel →</button>
      </div>
      <p class="feedback" id="fb2"></p>
    </div>`;
  const boxes = [...document.querySelectorAll('#actions input')];
  const maj = () => {
    const used = boxes.filter(b => b.checked).reduce((s, b) => s + (+b.dataset.cout), 0);
    document.getElementById('bud').textContent = used;
    boxes.forEach(b => { if (!b.checked) b.disabled = used + (+b.dataset.cout) > CONFIG.budget; });
  };
  boxes.forEach(b => b.onchange = maj);
  if (S.faites.p2) document.getElementById('suite2').hidden = false;
  document.getElementById('valP').onclick = () => {
    if (S.faites.p2) { aller('p3'); return; }
    let d = 0, bons = 0;
    boxes.forEach((b, i) => { if (!b.checked) return; const a = CONFIG.actionsPlan[i]; if (a.type === 'bon') { d += CONFIG.pts.actionBon; bons++; } else if (a.type === 'piege') d += CONFIG.pts.actionPiege; });
    majScore(d); S.faites.p2 = true; sauver();
    fb('fb2', `${bons} / 3 bons canaux. ${(d >= 0 ? '+' : '') + d} points.`, bons === 3 && d > 0);
    document.getElementById('suite2').hidden = false;
    boxes.forEach(b => b.disabled = true);
  };
  document.getElementById('suite2').onclick = () => aller('p3');
}

/* --- Phase 3 : l'appel (CROC) + objections --- */
function p3() {
  // ordre d'affichage mélangé mais stable
  const ordreAffiche = S.ordreCroc || (S.ordreCroc = [2, 0, 3, 1]);
  app.innerHTML = fil() + `
    <div class="carte">
      <h2>Phase 3 — L'appel</h2>
      <p class="consigne">Remettez les 4 étapes de l'appel dans le bon ordre (méthode <b>CROC</b> : Contact, Raison, Objectif, Conclusion). +40 par étape bien placée.</p>
      <ul class="croc" id="croc">
        ${ordreAffiche.map(idx => { const e = CONFIG.croc[idx]; return `<li data-i="${idx}">
          <select data-i="${idx}"><option value="">—</option>${[1,2,3,4].map(n => `<option value="${n}">${n}</option>`).join('')}</select>
          <span class="etape">${e.txt}</span>
        </li>`; }).join('')}
      </ul>
      <button class="bouton" id="valCroc">Vérifier l'ordre</button>
      <p class="feedback" id="fbc"></p>

      <h3>Deux objections au téléphone</h3>
      <p class="consigne">Choisissez la meilleure réponse. +60 par bonne réponse.</p>
      ${CONFIG.objections.map((o, i) => `<div class="enquete-q"><p>${o.obj}</p>
        ${o.options.map((op, j) => `<label><input type="radio" name="o${i}" value="${j}"> ${op.t}</label>`).join('')}</div>`).join('')}
      <div class="actions-bas">
        <button class="bouton" id="valO">Valider les réponses</button>
        <button class="bouton discret" id="suite3" hidden>Terminer →</button>
      </div>
      <p class="feedback" id="fbo"></p>
    </div>`;

  document.getElementById('valCroc').onclick = () => {
    if (S.faites.croc) return;
    const selects = [...document.querySelectorAll('#croc select')];
    if (selects.some(s => !s.value)) { fb('fbc', 'Attribuez un numéro à chaque étape.', false); return; }
    let justes = 0;
    selects.forEach(s => {
      const idx = +s.dataset.i, li = s.closest('li');
      if (+s.value === CONFIG.croc[idx].ordre) { justes++; li.classList.add('juste'); li.classList.remove('faux'); }
      else { li.classList.add('faux'); li.classList.remove('juste'); }
    });
    majScore(justes * CONFIG.pts.crocPos); S.faites.croc = true; sauver();
    fb('fbc', `${justes} / 4 étapes bien placées (+${justes * CONFIG.pts.crocPos}).`, justes === 4);
    selects.forEach(s => s.disabled = true);
    verifFin();
  };
  document.getElementById('valO').onclick = () => {
    if (S.faites.obj) { verifFin(); return; }
    if (CONFIG.objections.some((o, i) => !document.querySelector(`input[name=o${i}]:checked`))) { fb('fbo', 'Répondez aux deux objections.', false); return; }
    let justes = 0;
    CONFIG.objections.forEach((o, i) => { const j = +document.querySelector(`input[name=o${i}]:checked`).value; if (o.options[j].bon) justes++; });
    majScore(justes * CONFIG.pts.objection); S.faites.obj = true; sauver();
    fb('fbo', `${justes} / 2 bonnes réponses (+${justes * CONFIG.pts.objection}).`, justes === 2);
    verifFin();
  };
  function verifFin() {
    if (S.faites.croc && S.faites.obj) { S.faites.p3 = true; sauver(); document.getElementById('suite3').hidden = false; }
  }
  if (S.faites.p3) document.getElementById('suite3').hidden = false;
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
      <p class="consigne">Présentez votre stratégie de prospection à la responsable (votre formateur) et défendez vos choix.</p>
      <div class="resultat">
        <div class="gros">${S.score}</div>
        <div class="niveau">${niveau}</div>
        <p>Équipe ${S.equipe || '—'}</p>
      </div>
      <h3>À dire devant le jury</h3>
      <ul class="bilan">
        <li>On ne vise pas le plus gros potentiel, mais la meilleure <b>espérance (potentiel × accès)</b> : Belmont, Logis 68, Thann, Diderot.</li>
        <li>Hyper Est et Entrepôts Rhin sont écartés : gros sur le papier, presque inaccessibles.</li>
        <li>Plan : visites ciblées + phoning préparé + recommandations. Pas de salon ni de mailing de masse.</li>
        <li>L'appel suit la méthode <b>CROC</b> et chaque objection ramène vers un rendez-vous.</li>
      </ul>
      <p class="consigne">Questions possibles du jury : « Pourquoi ne pas foncer sur Hyper Est, le plus gros ? » · « Combien coûte votre plan ? » · « Que répondez-vous à "on a déjà un fournisseur" ? »</p>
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
