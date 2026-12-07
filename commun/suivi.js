/* Suivi ntfy : prévient le formateur quand un apprenant commence ou termine.
   Best-effort : si l'envoi échoue (hors ligne, bloqué), le jeu continue normalement.
   Pour être prévenu : s'abonner au canal ci-dessous dans l'appli ntfy (ntfy.sh). */
(function () {
  const CANAL = 'ntc-epreuves-66a2fff7f456';
  const URL = 'https://ntfy.sh/' + CANAL;

  // Les en-têtes ntfy doivent rester en ASCII ; le corps accepte l'UTF-8.
  function ascii(s) { return String(s).normalize('NFKD').replace(/[^\x20-\x7E]/g, ''); }

  function envoyer(titre, corps) {
    try {
      fetch(URL, {
        method: 'POST',
        headers: { 'Title': ascii(titre) },
        body: corps,
      }).catch(function () {});
    } catch (e) { /* ignoré */ }
  }

  window.Suivi = {
    debut: function (dossier, equipe) {
      envoyer('NTC - debut', '▶️ ' + dossier + ' — Équipe « ' + (equipe || '?') + ' » a commencé.');
    },
    fin: function (dossier, equipe, score, niveau) {
      envoyer('NTC - termine', '✅ ' + dossier + ' — Équipe « ' + (equipe || '?') + ' » : ' + score + ' pts (' + niveau + ').');
    },
  };
})();
