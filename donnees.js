// Données de Mémo : copie locale, changements en attente, échanges avec le script Google privé.
// Le lien secret est saisi au premier lancement et reste sur cet appareil : il n'est jamais dans ce dépôt.
const Donnees = (() => {
  const lis = (k, d) => { try { return JSON.parse(localStorage.getItem('memo.' + k)) ?? d; } catch { return d; } };
  const garde = (k, v) => { try { v === null ? localStorage.removeItem('memo.' + k) : localStorage.setItem('memo.' + k, JSON.stringify(v)); } catch {} };
  const vide = () => ({ dates: {}, courses: {}, historique: {}, taches: {}, recettes: {}, propositions: {}, reglages: {}, proches: {}, agenda: [], push: null });
  const RE = /^(https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec)#([\w-]{30,})$/;
  let lien = lis('lien', null), etat = Object.assign(vide(), lis('etat', {})), file = lis('file', []);
  let enCours = null, minuteur = 0, vu = 0, hors = false, ecoute = () => {}, alerte = () => {};

  const applique = (e, o) => { if (o.v) e[o.t][o.id] = o.v; else delete e[o.t][o.id]; };
  async function appel(ops, l, plus) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 45000);
    try {
      const r = await fetch(l.url, { method: 'POST', body: JSON.stringify({ k: l.k, ops, ...plus }), signal: c.signal, credentials: 'omit' });
      return await r.json();
    } finally { clearTimeout(t); }
  }
  async function synchro() {
    if (!lien) return;
    if (enCours) return enCours;
    clearTimeout(minuteur);
    enCours = (async () => {
      const envoi = file.slice(0, 200);
      try {
        const j = await appel(envoi, lien);
        if (!j.ok) {
          if (j.cle) { lien = null; garde('lien', null); location.reload(); return; }
          throw new Error(j.erreur);
        }
        file = file.slice(envoi.length); garde('file', file);
        etat = Object.assign(vide(), j.etat);
        file.forEach((o) => applique(etat, o)); // ce qui a changé pendant l'échange reste affiché
        garde('etat', etat); vu = Date.now(); hors = false;
        (j.alertes || []).forEach((a) => alerte(a));
      } catch { hors = true; }
    })();
    await enCours; enCours = null;
    ecoute();
    if (file.length || hors) minuteur = setTimeout(synchro, hors ? 20000 : 50);
  }
  return {
    get etat() { return etat; },
    get relie() { return !!lien; },
    get hors() { return hors; },
    get attente() { return file.length; },
    get charge() { return vu > 0 || !!lis('etat', null); },
    id: () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    // ops : [{ t: table, id, v: contenu ou null pour supprimer }]
    change(ops) {
      ops.forEach((o) => { applique(etat, o); file.push(o); });
      garde('etat', etat); garde('file', file); ecoute();
      clearTimeout(minuteur); minuteur = setTimeout(synchro, 500);
    },
    // Notifications : enregistre cet appareil, le retire ou lui envoie un essai
    async action(plus) {
      if (!lien) return null;
      try { const j = await appel([], lien, plus); if (!j.ok) return null; if (j.etat) { etat.push = j.etat.push; garde('etat', etat); } hors = false; return j; } catch { return null; }
    },
    synchro, frais() { if (Date.now() - vu > 20000) synchro(); },
    surChange(f, a) { ecoute = f; alerte = a; },
    async relier(texte) {
      const m = RE.exec(texte.trim());
      if (!m) return 'Ce lien n’est pas complet. Copie-le en entier, avec la partie après #.';
      const l = { url: m[1], k: m[2] };
      try {
        const j = await appel([], l);
        if (!j.ok) return j.erreur || 'Le script Google a refusé la demande.';
        lien = l; garde('lien', l); etat = Object.assign(vide(), j.etat); garde('etat', etat); vu = Date.now(); hors = false;
        return '';
      } catch { return 'Impossible de joindre ton script Google. Vérifie ta connexion et réessaie.'; }
    }
  };
})();
window.addEventListener('online', () => Donnees.synchro());
document.addEventListener('visibilitychange', () => { if (!document.hidden) Donnees.frais(); });
