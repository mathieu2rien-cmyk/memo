(() => {
  const $ = (s, r = document) => r.querySelector(s), vue = $('#vue'), dlg = $('#dlg'), nav = $('#nav');
  const h = (x) => String(x ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  const T = { maison: 'M4 11l8-7 8 7v8a1.5 1.5 0 0 1-1.5 1.500h-13A1.5 1.5 0 0 1 4 19z', anniv: 'M12 12a4 4 0 1 0 0-8a4 4 0 1 0 0 8M4 20c.4-3.800 3.800-5.500 8-5.500s7.600 1.700 8 5.500', copie: 'M9 9h10v11H9zM15 9V4H5v11h4', courses: 'M4 9h16l-1.8 11H5.800zM8 9l3-5M16 9l-3-5', taches: 'M12 3.500a8.500 8.500 0 1 0 0 17a8.500 8.500 0 1 0 0-17M8.300 12.300l2.600 2.600 4.900-5.400', plus: 'M12 5v14M5 12h14', x: 'M6 6l12 12M18 6L6 18', fl: 'M9 5l7 7-7 7', magie: 'M10 4l1.700 4.800L16.500 10.500l-4.800 1.700L10 17l-1.700-4.800L3.500 10.500l4.800-1.700zM18 14l.9 2.600 2.600.9-2.600.9L18 21l-.9-2.600-2.600-.9 2.600-.9z', cloche: 'M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4', mail: 'M4 6h16v12H4zM4 7l8 6 8-6', prise: 'M5 9h14M5 15h14', bin: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13' };
  const ic = (k, z = 24) => `<svg class="t i-${k}" width="${z}" height="${z}" viewBox="0 0 24 24" aria-hidden="true">${(k === 'taches' ? T[k].split(/(?=M8\.300)/) : k === 'magie' ? T[k].split(/(?=M18)/) : [T[k]]).map((d) => `<path d="${d}" pathLength="1"/>`).join('')}</svg>`;
  const im = (k, z = 26) => `<svg class="p" width="${z}" height="${z}" aria-hidden="true"><use href="#s-${k}"/></svg>`;
  const logo = (z) => `<svg class="logo" width="${z}" height="${z}" viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" rx="34" fill="#2F86FF"/><g transform="rotate(-8 60 60)"><rect class="feuille" x="25" y="25" width="70" height="70" rx="18" fill="#FFFFFF"/><path class="coche" pathLength="1" d="M44 62l12 12 21-26" fill="none" stroke="#FF2A1F" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`;
  const MOTS = [['anniversaire', 'cadeau'], ['colis', 'colis'], ['cadeau', 'cadeau'], ['dentiste', 'dent'], ['diner', 'assiette'], ['dejeuner', 'assiette'], ['resto', 'assiette'], ['restaurant', 'assiette'], ['brunch', 'assiette'], ['steak', 'steak'], ['viande', 'steak'], ['boeuf', 'steak'], ['jambon', 'steak'], ['poulet', 'poulet'], ['dinde', 'poulet'], ['pate', 'pates'], ['spaghetti', 'pates'], ['riz', 'riz'], ['avoine', 'riz'], ['sauce', 'sauce'], ['tomate', 'sauce'], ['lait', 'lait'], ['oeuf', 'oeuf'], ['banane', 'banane'], ['pain', 'pain'], ['tortilla', 'pain'], ['cafe', 'cafe'], ['the', 'cafe'], ['emmental', 'fromage'], ['fromage', 'fromage'], ['cheddar', 'fromage'], ['mozzarella', 'fromage'], ['thon', 'thon'], ['saumon', 'thon'], ['poisson', 'thon'], ['yaourt', 'yaourt'], ['skyr', 'yaourt'], ['creme', 'yaourt']];
  const icone = (n, d) => { const t = Recos.net(n).split(' '); const m = MOTS.find((x) => t.some((w) => w === x[0])); return m ? m[1] : d; };

  /* ---------- dates ---------- */
  const d2 = (n) => String(n).padStart(2, '0');
  const auj = () => { const d = new Date(); return d.getFullYear() + '-' + d2(d.getMonth() + 1) + '-' + d2(d.getDate()); };
  const jours = (d) => Math.round((Date.parse(d) - Date.parse(auj())) / 864e5);
  const fmt = (d, o) => new Intl.DateTimeFormat('fr-FR', { timeZone: 'UTC', ...o }).format(new Date(d + 'T00:00:00Z')).replace(/(^| )1 (?=[a-zéû])/, '$11er ');
  const long = (d) => fmt(d, { weekday: 'long', day: 'numeric', month: 'long', ...(d.slice(0, 4) !== auj().slice(0, 4) && jours(d) > 330 ? { year: 'numeric' } : {}) });
  const hr = (x) => { const [a, b] = x.split(':'); return +a + ' h' + (b === '00' ? '' : ' ' + b); };
  // Jusqu'à 1 mois : J-12. Au-delà : arrondi au mois le plus proche.
  const loin = (n) => n > 31, jj = (n) => n === 0 ? 'Jour J' : loin(n) ? 'dans ' + Math.max(1, Math.round(n / 30.44)) + ' mois' : 'J-' + n;
  const cj = (n) => `<span class="j${loin(n) ? ' lo' : ''}">${jj(n).replace(/^dans /, '<i>dans </i>')}</span>`;
  const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const bissextile = (a) => a % 4 === 0 && (a % 100 !== 0 || a % 400 === 0);
  const prochain = (md) => { const a = +auj().slice(0, 4), f = (y) => y + '-' + (md === '02-29' && !bissextile(y) ? '02-28' : md); return f(a) >= auj() ? f(a) : f(a + 1); };
  const annivs = () => Object.entries(Donnees.etat.dates).filter(([, x]) => x.type === 'anniv').map(([id, x]) => { const d = prochain(x.date), n = jours(d), age = x.naissance ? +d.slice(0, 4) - +x.naissance : 0; return { id, x, d, n, age, info: (age > 0 ? age + ' an' + (age > 1 ? 's' : '') + ' le ' : 'Le ') + fmt(d, { day: 'numeric', month: 'long' }) }; }).sort((a, b) => a.n - b.n || a.x.nom.localeCompare(b.x.nom));
  const de = (n) => (/^[aeiouyhàâéèêëîïôöûü]/i.test(n) ? 'd’' : 'de ') + n;
  // L'accueil ne montre que les anniversaires des 3 prochains mois ; les autres sont dans Proches
  const dans3mois = () => { const [a, m, j] = auj().split('-').map(Number), f = new Date(Date.UTC(a, m + 2, 1)), max = new Date(Date.UTC(a, m + 3, 0)).getUTCDate(); return f.toISOString().slice(0, 8) + d2(Math.min(j, max)); };
  const avenir = () => annivs().filter((a) => a.d <= dans3mois()).map((a) => ({ id: a.id, t: 'Anniversaire ' + de(a.x.nom), d: a.d, h: '', an: true, age: a.age, ic: 'cadeau' }))
    .concat(Object.entries(Donnees.etat.dates).filter(([, x]) => x.type !== 'anniv').map(([id, x]) => ({ id, t: x.nom, d: x.date, h: x.heure, ic: icone(x.nom, 'epingle'), x })),
      (Donnees.etat.agenda || []).map((x) => ({ t: x.nom, d: x.date, h: x.heure, ic: icone(x.nom, 'epingle'), g: true })))
    .filter((e) => jours(e.d) >= 0).sort((a, b) => (a.d + a.h).localeCompare(b.d + b.h));
  const infoDate = (e) => { const x = long(e.d) + (e.h ? ' à ' + hr(e.h) : '') + (e.age > 0 ? ` · ${e.age}\u00a0an${e.age > 1 ? 's' : ''}` : ''); return x[0].toUpperCase() + x.slice(1); };

  /* ---------- trajets ---------- */
  const chez = () => Donnees.etat.reglages?.domicile?.nom || '';
  const trajet = (x) => { try { const t = JSON.parse(x.trajet); return t.vers === x.adresse ? t : null; } catch { return null; } };
  const dureeT = (m) => m < 60 ? m + '\u00a0min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + d2(m % 60) : '');
  // Heure de départ à moto, avec 10 minutes de marge, arrondie aux 5 minutes
  const depart = (t, heure) => { if (!t || !t.moto || t.de !== chez() || !/^\d\d:\d\d$/.test(heure || '')) return ''; const m = Math.floor((+heure.slice(0, 2) * 60 + +heure.slice(3) - t.moto - 10) / 5) * 5; return m < 0 ? '' : hr(d2(Math.floor(m / 60)) + ':' + d2(m % 60)); };
  function liens(x, t, nom) {
    const e = encodeURIComponent, waze = (N.ios ? 'waze://?' : 'https://waze.com/ul?') + (t && t.ll ? 'll=' + e(t.ll) : 'q=' + e(x.adresse)) + '&navigate=yes', at = N.ios ? '' : ' target="_blank"';
    return `<a class="puce" href="${h(waze)}"${at} rel="noopener noreferrer">Waze</a>` + (t && t.ll ? `<a class="puce" href="${h((N.ios ? 'citymapper://' : 'https://citymapper.com/') + 'directions?endcoord=' + e(t.ll) + '&endname=' + e(nom) + '&endaddress=' + e(x.adresse))}"${at} rel="noopener noreferrer">Citymapper</a>` : '');
  }
  // Adresse et trajet, montrés seulement dans une fiche ouverte
  function cAdresse(x, nom, heure) {
    if (!x || !x.adresse) return '';
    const t = trajet(x), ok = t && t.de === chez() && t.moto, dep = depart(t, heure), mode = (k, m, l) => `<span class="mode" role="img" aria-label="${dureeT(m)} ${l}">${im(k, 34)}${dureeT(m)}</span>`;
    return `<button type="button" class="adr" data-a="copie" data-n="${h(x.adresse)}" aria-label="Copier l’adresse ${h(x.adresse)}"><span>${h(x.adresse)}</span>${ic('copie', 20)}</button>${dep ? `<p class="dep">Pars à ${dep}</p>` : ''}${ok ? `<div class="modes">${mode('moto', t.moto, 'à moto')}${t.velo && t.velo <= 60 ? mode('velo', t.velo, 'à vélo') : ''}${t.pied && t.pied <= 25 ? mode('pied', t.pied, 'à pied') : ''}</div>` : t && !t.ll ? '<p class="err">Adresse introuvable, vérifie-la.</p>' : ''}<div class="puces traj">${liens(x, t, nom)}${chez() ? '' : '<button type="button" class="puce" data-a="chezMoi">Voir le temps de trajet</button>'}</div>`;
  }

  /* ---------- proches ---------- */
  const ENTREE = [['code', 'Code de porte'], ['batiment', 'Bâtiment'], ['etage', 'Étage'], ['interphone', 'Interphone']];
  const proches = () => Object.entries(Donnees.etat.proches || {}).map(([id, x]) => ({ id, x })).sort((a, b) => a.x.nom.localeCompare(b.x.nom));
  const cEntree = (x) => { const l = ENTREE.filter(([k]) => x[k]); return l.length || x.note ? `<div class="entree">${l.map(([k, n]) => `<div><small>${n}</small><b>${h(x[k])}</b></div>`).join('')}${x.note ? `<div class="large"><small>Note</small><p>${h(x.note)}</p></div>` : ''}</div>` : ''; };
  // « Dîner chez Karim » : retrouve Karim, par son nom entier ou son prénom s'il est le seul à le porter
  function procheDans(texte) {
    const t = ' ' + Recos.net(texte) + ' ', l = proches().filter((p) => p.x.adresse), pre = (p) => Recos.net(p.x.nom).split(' ')[0];
    return l.find((p) => t.includes(' ' + Recos.net(p.x.nom) + ' ')) || l.find((p) => pre(p).length > 2 && t.includes(' ' + pre(p) + ' ') && l.filter((q) => pre(q) === pre(p)).length === 1);
  }
  const memeAdresse = (a) => a && proches().find((p) => p.x.adresse && Recos.net(p.x.adresse) === Recos.net(a));

  /* ---------- fiche ouverte au toucher ---------- */
  let Vu = null;
  function voir(t, id) { Vu = { t, id, html: '' }; montre(); }
  function montre() {
    const { t, id } = Vu, E = Donnees.etat, x = E[t][id], pr = E.proches?.[id]; if (!x && !pr) return ferme();
    let titre = (x || pr).nom, corps = '';
    if (t === 'taches') corps = cAdresse(x, x.nom, '') ;
    else if (t === 'dates' && x && x.type !== 'anniv') { const p = memeAdresse(x.adresse); corps = `<p class="quand">${infoDate({ d: x.date, h: x.heure })}</p>${cAdresse(x, x.nom, x.heure)}${p ? cEntree(p.x) : ''}`; }
    else {
      const a = annivs().find((y) => y.id === id), i = a ? idees(a.x.idees) : [];
      corps = (a ? `<p class="quand">Anniversaire le ${fmt(a.d, { day: 'numeric', month: 'long' })}${a.age > 0 ? ` · ${a.age} an${a.age > 1 ? 's' : ''}` : ''}<span>${jj(a.n)}</span></p><div class="cad"><small>${i.length ? 'Idées cadeaux · touche celui que tu as acheté' : 'Idées cadeaux'}</small>${i.map((y, k) => `<button type="button" class="kdo" data-a="cadeau" data-id="${h(id)}" data-k2="${k}" aria-pressed="${y.ok}"><span class="ick">${y.ok ? '<svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="15" fill="#1E8E4E"/><path class="coche" pathLength="1" d="M8.500 15.500l4.500 4.500 8.500-10" fill="none" stroke="#fff" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/></svg>' : im('cadeau', 30)}</span><span class="x"><b>${h(y.n)}</b><small>${y.ok ? 'Acheté' : h(y.p) || 'À acheter'}</small></span>${y.ok && y.p ? `<span class="prix">${h(y.p)}</span>` : ''}</button>`).join('')}${i.length ? '' : `<button type="button" class="puce" data-a="modifie" data-id="${h(id)}">Ajouter une idée</button>`}</div>` : '') + (pr ? cAdresse(pr, pr.nom, '') + cEntree(pr) : '');
    }
    const html = `${tete(h(titre))}<div class="corps vue">${corps || '<p class="quand">Rien d’autre pour l’instant.</p>'}</div>${t === 'taches' ? '<div class="pied"></div>' : `<div class="pied"><button class="btn" data-a="modifie" data-id="${h(id)}">Modifier</button></div>`}`;
    if (html === Vu.html) return; Vu.html = html;
    const haut = $('.corps', dlg)?.scrollTop || 0; dlg.className = ''; dlg.setAttribute('aria-label', titre); dlg.innerHTML = html; ouvreDlg(); $('.corps', dlg).scrollTop = haut;
  }
  function chezMoi() {
    Vu = null; dlg.className = 'haut'; dlg.setAttribute('aria-label', 'Chez toi');
    dlg.innerHTML = `<form data-f="chez" style="display:contents">${tete('Chez toi')}<div class="corps"><p>Mémo calcule tes temps de trajet depuis cette adresse. Elle reste dans ton Google Sheets privé.</p><input class="champ" data-k="chez" name="search-chez" maxlength="200" autocomplete="off" aria-label="Lieu de départ" placeholder="12 rue de Paris, 92110 Clichy" value="${h(chez())}"><p class="err" role="alert"></p></div><div class="pied"><button class="btn">Enregistrer</button></div></form>`;
    ouvreDlg(); vise('chez');
  }

  /* ---------- mouvement ---------- */
  const calme = matchMedia('(prefers-reduced-motion: reduce)'), grand = matchMedia('(min-width: 900px)');
  const DOUX = 'cubic-bezier(.22,1,.36,1)', RESSORT = 'cubic-bezier(.34,1.5,.5,1)';
  const anime = (el, k, o) => { if (el && el.animate && !calme.matches) return el.animate(k, { easing: DOUX, fill: 'backwards', ...o }); };
  const joue = (el) => { if (!el || calme.matches) return; el.classList.remove('joue'); void el.getBoundingClientRect(); el.classList.add('joue'); };
  // Les blocs visibles arrivent l'un après l'autre, dans le sens de la navigation
  function entree(dx, dy = 0) {
    if (grand.matches && dx) { dy = Math.abs(dx) / 2; dx = 0; }
    const E = [...vue.children].flatMap((x) => x.matches('.gr') ? [...x.children].flatMap((c) => c.matches('.col') ? [...c.children].flatMap((y) => y.matches('.col') ? [...y.children] : [y]) : [c]) : [x]).filter((x) => !x.classList.contains('top') && x.offsetParent !== null).slice(0, 12);
    anime($('h1', vue), [{ opacity: 0, transform: `translateX(${dx / 3}px)` }, { opacity: 1, transform: 'none' }], { duration: 260 });
    E.forEach((x, i) => anime(x, [{ opacity: 0, transform: `translate(${dx}px,${dy}px)` }, { opacity: 1, transform: 'none' }], { duration: 380, delay: i * 35 }));
    vue.querySelectorAll('.barres i').forEach((x, i) => anime(x, [{ transform: 'scaleX(0)' }, { transform: 'none' }], { duration: 420, delay: 160 + i * 45 }));
    [...vue.querySelectorAll('.date .ic, .li input')].filter((x) => x.offsetParent).slice(0, 14).forEach((x, i) => anime(x, [{ transform: 'scale(.4)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, delay: 120 + i * 30, easing: RESSORT }));
    joue($('.magie .i-magie', vue));
    // Le compte à rebours défile jusqu'au bon jour
    const n = $('[data-n]', vue); if (n && !calme.matches) { const fin = +n.dataset.n, saut = Math.min(12, fin), t0 = performance.now(), pas = (t) => { if (!n.isConnected) return; const k = Math.min(1, Math.max(0, (t - t0) / 700)); n.textContent = 'J-' + Math.round(fin + saut * (1 - k) ** 3); if (k < 1) requestAnimationFrame(pas); }; n.textContent = 'J-' + (fin + saut); requestAnimationFrame(pas); }
  }
  // Une ligne qui change de place glisse jusqu'à la nouvelle
  const lignes = () => new Map([...vue.querySelectorAll('.li')].filter((x) => x.offsetParent).map((x) => [x.dataset.t + x.dataset.id, x]));
  function glissements(avant) {
    lignes().forEach((x, k) => { const a = avant.get(k), y = x.getBoundingClientRect().top; if (a === undefined) anime(x, [{ opacity: 0, transform: 'translateY(-14px)' }, { opacity: 1, transform: 'none' }], { duration: 320 }); else if (Math.abs(a - y) > 1) anime(x, [{ transform: `translateY(${a - y}px)` }, { transform: 'none' }], { duration: 380 }); });
  }

  /* ---------- écrans ---------- */
  let ecran = ['anniv', 'courses', 'taches'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'maison', saisie = '';
  const lignesIdees = (t) => String(t || '').split('\n').map((l) => l.trim()).filter(Boolean);
  // Une ligne qui commence par ✓ est un cadeau déjà acheté
  const idees = (t) => lignesIdees(t).map((b) => { const ok = /^✓/.test(b), l = b.replace(/^✓\s*/, ''), m = /^(.*?)[\s,:-]*?(\d+(?:[.,]\d{1,2})?)\s*(?:€|euros?)$/i.exec(l); return m && m[1].trim() ? { ok, n: m[1].trim(), p: m[2].replace('.', ',') + ' €' } : { ok, n: l, p: '' }; });
  const article = (id, x, t, z, pr) => `<div class="li${x.fait ? ' fait' : ''}" data-t="${t}" data-id="${h(id)}"><div class="bin">${ic('bin')}</div><label class="gl"><input type="checkbox" data-coche ${x.fait ? 'checked' : ''}>${x.adresse && !x.fait ? `<button type="button" class="nomt" data-a="voirTache" data-id="${h(id)}"><span>${h(x.nom)}</span>${ic('fl', 18)}</button>` : `<span>${h(x.nom)}</span>`}${z ? im(icone(x.nom, 'sac')) : ''}<button class="sup" data-a="sup" aria-label="Supprimer ${h(x.nom)}">${ic('bin', 20)}</button>${pr ? `<button class="prise" aria-label="Déplacer ${h(x.nom)} : flèches haut et bas">${ic('prise', 20)}</button>` : ''}</label></div>`;
  const parDate = (t, f) => Object.entries(Donnees.etat[t]).filter(([, x]) => f(x)).sort((a, b) => String(b[1].cree).localeCompare(String(a[1].cree)));
  const listeCourses = () => parDate('courses', (x) => !x.fait).concat(parDate('courses', (x) => x.fait));
  // Les tâches suivent l'ordre choisi. Sans ordre, les plus récentes sont en haut.
  const rang = (x) => +x.ordre || Date.parse(x.cree) || 0;
  const enSursis = new Map(); // tâches cochées, encore visibles quelques secondes
  const aFaire = () => parDate('taches', (x) => !x.fait).concat(parDate('taches', (x) => x.fait).filter(([id]) => enSursis.has(id))).sort((a, b) => rang(b[1]) - rang(a[1]));
  const cAFaire = () => { const l = aFaire(); return l.length ? `<section class="carte"><h2>À faire</h2>${l.map(([id, x]) => article(id, x, 'taches')).join('')}</section>` : ''; };
  const cCourses = () => { const l = listeCourses(); return `<section class="carte mac"><h2>Courses</h2>${l.length ? l.map(([id, x]) => article(id, x, 'courses', 1)).join('') : '<p class="vide">Ta liste est vide.</p>'}</section>`; };
  const cMagie = (c = '') => `<button class="magie ${c}" data-a="magie">${ic('magie', 30)}<span><b>Recos magiques</b>Ce que tu rachètes d’habitude</span>${ic('fl', 22)}</button>`;
  const ligneDate = (e) => `<button class="date" aria-label="${h(e.t)}, ${infoDate(e)}" ${e.g ? `data-a="google" data-t2="${h(e.t)}" data-i2="${h(infoDate(e))}"` : `data-a="ouvre" data-id="${h(e.id)}"`}><span class="ic${e.an ? ' an' : ''}">${im(e.ic)}</span><span class="x"><b>${h(e.t)}</b><small class="quand2">${infoDate(e)}</small></span>${cj(jours(e.d))}</button>`;
  const props = () => Object.entries(Donnees.etat.propositions || {}).filter(([, x]) => !x.etat && (x.type === 'colis' && !x.date || x.date >= auj())).sort((a, b) => (a[1].type === 'colis' ? 0 : 1) - (b[1].type === 'colis' ? 0 : 1) || (a[1].date + a[1].heure).localeCompare(b[1].date + b[1].heure));
  const infoProp = (x) => x.type === 'colis' ? x.info || 'Prêt à retirer' : infoDate({ d: x.date, h: x.heure });
  const cMails = () => { const l = props(); return l.length ? `<section class="carte"><h2>Vu dans tes mails</h2>${l.slice(0, 5).map(([id, x]) => `<div class="prop" data-id="${h(id)}"><span class="ic">${im(x.type === 'colis' ? 'colis' : icone(x.nom, 'epingle'))}</span><div><b>${h(x.nom)}</b><small>${h(infoProp(x))}</small><span class="puces"><button class="puce fort" data-a="prendMail" data-id="${h(id)}">Ajouter</button><button class="puce" data-a="ignoreMail" data-id="${h(id)}">Ignorer</button></span></div></div>`).join('')}</section>` : ''; };
  const statut = () => Donnees.hors ? `<span class="etat">Hors connexion${Donnees.attente ? '<br>changements gardés ici' : ''}</span>` : '';
  const titre = (t, l) => `<header class="top">${l ? logo(44) : ''}<h1>${t}</h1>${statut()}</header>`;

  /* ---------- notifications ---------- */
  const N = {
    possible: 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window, sub: null, vu: false, occupe: false,
    ios: /iPhone|iPad/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1),
    installee: matchMedia('(display-mode: standalone)').matches || navigator.standalone === true,
    get active() { return !!(N.possible && N.sub && Notification.permission === 'granted' && (Donnees.etat.push?.appareils || []).includes(N.sub.endpoint)); },
    fiche(s, ancien) { const j = s.toJSON(); return { endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth, ancien }; },
    cle: (t) => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)),
    async abonne() {
      const pub = Donnees.etat.push?.cle; if (!pub) return false;
      const r = await navigator.serviceWorker.ready, k = N.cle(pub); let s = await r.pushManager.getSubscription();
      const ancien = s?.endpoint;
      if (s && s.options.applicationServerKey && String(new Uint8Array(s.options.applicationServerKey)) !== String(k)) { await s.unsubscribe(); s = null; }
      s = s || await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: k });
      N.sub = s; return !!(await Donnees.action({ a: 'abonne', sub: N.fiche(s, ancien) })) && N.active;
    },
    // À chaque ouverture : si l'accord est donné mais que l'appareil n'est plus enregistré, on le remet sans rien demander.
    async verifie() {
      if (!N.possible || N.occupe || !Donnees.relie) return; N.occupe = true;
      try { if (Notification.permission === 'granted') { const r = await navigator.serviceWorker.ready; N.sub = await r.pushManager.getSubscription(); if (!N.active && Donnees.etat.push && !Donnees.hors && !coupe()) await N.abonne(); } } catch {}
      N.vu = true; N.occupe = false; rend();
    },
    async active_() {
      const p = await Notification.requestPermission(); if (p !== 'granted') { rend(); return toast('Notifications non autorisées.'); }
      N.occupe = true; let ok = false;
      try { if (!Donnees.etat.push) await Donnees.synchro(); ok = await N.abonne(); } catch {}
      N.occupe = false; rend(); if (ok) N.test(); else toast('Impossible d’activer les notifications. Réessaie dans un instant.');
    },
    async test() { toast('Envoi d’une notification d’essai…'); const j = await Donnees.action({ a: 'test', endpoint: N.sub.endpoint }); rend(); toast(j && j.test ? 'Envoyée. Elle arrive dans quelques secondes.' : 'L’essai n’est pas parti. Réessaie dans un instant.'); }
  };
  const coupe = () => { try { return localStorage.getItem('memo.sansnotif') === '1'; } catch { return false; } };
  function cNotif() {
    const c = (t, x, b) => `<section class="carte notif">${ic('cloche', 26)}<div><b>${t}</b><p>${x}</p>${b || ''}</div></section>`;
    if (N.ios && !N.installee) return c('Pour recevoir tes rappels', 'Ajoute Mémo à ton écran d’accueil : Partager, puis « Sur l’écran d’accueil ». Ouvre-la ensuite depuis son icône.');
    if (!N.possible || coupe() || (Notification.permission === 'granted' && !N.vu)) return '';
    if (N.active) return '';
    if (Notification.permission === 'denied') return c('Notifications bloquées', N.ios ? 'Va dans Réglages, Notifications, Mémo, puis active « Autoriser les notifications ».' : 'Autorise Mémo dans les réglages de notifications de ton navigateur et de ton Mac.');
    return c('Active tes rappels', 'Mémo te prévient ici, même quand l’appli est fermée.', `<div class="puces"><button class="puce fort" data-a="notif">Activer</button><button class="puce" data-a="sansnotif">Pas sur cet appareil</button></div>`);
  }
  const piedNotif = () => N.active ? '<p class="pn">Notifications activées <button class="lien" data-a="essai">Tester</button></p>' : N.possible && coupe() ? '<p class="pn">Pas de notifications sur cet appareil <button class="lien" data-a="notif">Activer</button></p>' : '';

  const V = {
    maison() {
      const l = avenir(), p = l[0], n = p ? jours(p.d) : 0, mot = p && (n === 0 ? (p.h ? hr(p.h) : 'Jour J') : n === 1 ? 'Demain' : loin(n) ? jj(n).replace('d', 'D') : '');
      const hero = p ? `<button class="hero" ${p.g ? `data-a="google" data-t2="${h(p.t)}" data-i2="${h(infoDate(p))}"` : `data-a="ouvre" data-id="${h(p.id)}"`}><span class="s">${n === 0 ? 'Aujourd’hui' : 'Prochaine date'}</span><span class="g${mot && mot !== 'Jour J' ? ' mot' : ''}"${mot ? '' : ` data-n="${n}"`}>${mot || jj(n)}</span><b>${h(p.t)}</b><small>${infoDate(p)}</small>${n > 1 && n <= 14 ? `<span class="barres" aria-hidden="true">${'<i></i>'.repeat(n)}</span>` : ''}</button>`
        : `<button class="hero" data-a="plus"><span class="s">Prochaine date</span><span class="g mot">Rien de prévu</span><small>Touche ici pour ajouter un rendez-vous ou un anniversaire.</small></button>`;
      const suite = l.slice(1);
      return titre('À venir', 1) + cNotif() + `<div class="gr"><div class="col">${hero}${cMails()}<div class="col tel">${cAFaire()}</div>${suite.length ? `<section class="carte"><h2>Ensuite</h2>${suite.slice(0, 30).map(ligneDate).join('')}</section>` : ''}</div><div class="col mac">${cAFaire()}${cCourses()}${cMagie()}</div></div>` + piedNotif();
    },
    anniv() {
      const l = annivs(), p = l[0], ad = proches();
      const suite = (ad.length ? `<section class="carte"><h2>Adresses</h2>${ad.map(({ id, x }) => `<button class="date" data-a="ouvre" data-id="${h(id)}"><span class="ic">${im('epingle')}</span><span class="x"><b>${h(x.nom)}</b><small>${h(x.adresse || 'Infos d’entrée')}</small></span>${ic('fl', 20)}</button>`).join('')}</section>` : '')
        + `<p class="pn">${ad.length ? '' : 'Ajoute l’adresse et le code de porte d’un proche en touchant son nom.'}${chez() ? ' Trajets depuis chez toi <button class="lien" data-a="chezMoi">Modifier</button>' : ''}</p>`;
      if (!p) return titre('Proches') + `<button class="hero" data-a="plus"><span class="g mot">${ad.length ? 'Aucun anniversaire' : 'Personne pour l’instant'}</span><small>Touche ici pour ajouter un proche.</small></button>` + suite;
      return titre('Proches') + `<button class="hero a" data-a="ouvre" data-id="${h(p.id)}"><span class="duo"><span>${h(p.x.nom)}</span><span${loin(p.n) ? ' class="lo"' : ''}>${jj(p.n)}</span></span><small>${p.info}</small></button>`
        + (l.length > 1 ? `<section class="carte anniv"><h2>Anniversaires</h2>${l.slice(1).map((a) => `<button class="date" data-a="ouvre" data-id="${h(a.id)}"><span class="x"><b>${h(a.x.nom)}</b><small>${a.info}</small></span>${cj(a.n)}</button>`).join('')}</section>` : '') + suite;
    },
    courses() {
      const l = listeCourses(), s = Recos.suggere(saisie, Donnees.etat.historique, Donnees.etat.courses, auj());
      return titre('Courses') + `<form data-f="courses"><input class="champ" id="saisie" name="search-saisie" autocomplete="off" enterkeyhint="done" maxlength="120" aria-label="Ajouter un article" placeholder="Ajouter un article" value="${h(saisie)}"></form>${s.length ? `<div class="puces">${s.map((n) => `<button class="puce" data-a="prend" data-n="${h(n)}">${h(n)}</button>`).join('')}</div>` : ''}${cMagie()}`
        + (l.length ? `<section class="carte">${l.map(([id, x]) => article(id, x, 'courses', 1)).join('')}</section>` : '<p class="vide" style="padding:8px 4px">Ta liste est vide.</p>') + (l.some(([, x]) => x.fait) ? '<button class="btn" data-a="finir">Courses terminées</button>' : '');
    },
    taches() {
      const l = aFaire(), lim = Date.now() - 30 * 864e5, f = Object.entries(Donnees.etat.taches).filter(([id, x]) => x.fait && !enSursis.has(id) && Date.parse(x.fait) > lim).sort((a, b) => b[1].fait.localeCompare(a[1].fait));
      return titre('Tâches') + `<form data-f="taches"><input class="champ" id="saisie" name="search-saisie" autocomplete="off" enterkeyhint="done" maxlength="200" aria-label="Ajouter une tâche" placeholder="Ajouter une tâche" value="${h(saisie)}"></form>`
        + (l.length ? `<section class="carte">${l.map(([id, x]) => article(id, x, 'taches', 0, l.length > 1)).join('')}</section>` : '<p class="vide" style="padding:8px 4px">Rien à faire.</p>') + (f.length ? `<section class="carte"><h2>Terminées</h2>${f.map(([id, x]) => article(id, x, 'taches')).join('')}</section>` : '');
    }
  };
  const ONG = [['maison', 'Accueil'], ['anniv', 'Proches'], ['courses', 'Courses'], ['taches', 'Tâches']];
  function rend() {
    document.body.classList.toggle('sansnav', !Donnees.relie);
    if (!Donnees.relie) { if (!$('#lien')) { vue.className = 'accueil'; vue.innerHTML = `${logo(120)}<h1>Mémo</h1><form data-f="lien"><label for="lien">Colle ton lien secret pour relier Mémo à ton compte Google.</label><input class="champ" id="lien" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="https://script.google.com/…"><button class="btn">Relier</button><p class="err" role="alert"></p></form>`; } return; }
    if (glisse || tri) { (tri || glisse).apres = true; return; }
    const a = document.activeElement, id = a && a.id === 'saisie', sel = id && a.selectionStart;
    const html = V[ecran]();
    if (html !== rendu.html || ecran !== rendu.ecran) {
      const avant = ecran === rendu.ecran && !lance ? new Map([...lignes()].map(([k, x]) => [k, x.getBoundingClientRect().top])) : null;
      vue.className = ecran === 'maison' ? '' : 'seul'; vue.innerHTML = html; rendu = { html, ecran };
      if (id && $('#saisie')) { const s = $('#saisie'); s.focus({ preventScroll: true }); s.setSelectionRange(sel, sel); }
      if (avant) glissements(avant);
    }
    menu(); if (Vu && dlg.open && !partant) montre();
  }
  let rendu = {}, lance = true;
  function menu() {
    if (!$('#bulle')) nav.innerHTML = `<i id="bulle"></i><button class="marque" data-a="logo" aria-label="Mémo">${logo(46).replace('class="logo"', 'class="lg"')}<b>Mémo</b></button>` + ONG.map(([k, l], i) => `${i === 2 ? `<button class="plus" data-a="plus" aria-label="Ajouter">${ic('plus', 28)}<span>Ajouter</span></button>` : ''}<button data-e="${k}"><i>${ic(k)}</i>${l}</button>`).join('');
    nav.querySelectorAll('[data-e]').forEach((b) => {
      const on = b.dataset.e === ecran; b.classList.toggle('on', on); on ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current');
      if (on) { const c = grand.matches ? b : $('i', b), r = c.getBoundingClientRect(), n = nav.getBoundingClientRect(), u = $('#bulle'); u.style.width = c.offsetWidth + 'px'; u.style.height = c.offsetHeight + 'px'; u.style.transform = `translate(${r.left - n.left - nav.clientLeft}px,${r.top - n.top - nav.clientTop}px)`; }
    });
  }
  addEventListener('resize', () => { if (Donnees.relie) menu(); });
  let tt = 0;
  function toast(m, annule) {
    const t = $('#toast'); clearTimeout(tt); t.textContent = m;
    if (annule) { const b = document.createElement('button'); b.textContent = 'Annuler'; b.onclick = () => { t.classList.remove('on'); annule(); }; t.append(b); }
    if (dlg.open && !partant) dlg.append(t); else document.body.append(t);
    t.classList.add('on'); tt = setTimeout(() => t.classList.remove('on'), annule ? 5500 : 3200);
  }

  /* ---------- actions ---------- */
  const op = (t, id, v) => ({ t, id, v });
  const cree = () => new Date().toISOString();
  function ajouteCourses(noms) {
    const ops = [], deja = [];
    let k = noms.length;
    noms.forEach((n) => {
      const nom = n.trim().replace(/\s+/g, ' ').slice(0, 120); if (!nom) return; const joli = nom[0].toUpperCase() + nom.slice(1), c = Recos.net(nom);
      const e = Object.entries(Donnees.etat.courses).find(([, x]) => Recos.net(x.nom) === c);
      if (e && !e[1].fait) { deja.push(e[1].nom); return; }
      if (ops.some((o) => Recos.net(o.v.nom) === c)) return;
      ops.push(op('courses', e ? e[0] : Donnees.id(), { nom: e ? e[1].nom : joli, fait: '', cree: new Date(Date.now() + k--).toISOString() }));
    });
    if (ops.length) Donnees.change(ops);
    return { n: ops.length, deja };
  }
  function coche(t, id, on) {
    const x = Donnees.etat[t][id]; if (!x) return;
    if (t === 'courses') { Donnees.change([op(t, id, { ...x, fait: on ? '1' : '' })]); return; }
    clearTimeout(enSursis.get(id)); enSursis.delete(id);
    if (on) { enSursis.set(id, setTimeout(() => { enSursis.delete(id); rend(); }, 4000)); toast('Tâche terminée', () => coche(t, id, false)); }
    Donnees.change([op(t, id, { ...x, fait: on ? cree() : '' })]);
  }
  const classe = (id, e) => { const x = Donnees.etat.propositions[id]; return x ? [op('propositions', id, { ...x, etat: e })] : []; };
  function prendMail(id) {
    const x = Donnees.etat.propositions[id]; if (!x) return;
    if (x.type !== 'colis') { F = { type: 'rdv', nom: x.nom, date: x.date, heure: x.heure, jour: 1, mois: 1, naissance: '', idees: '', rappels: DEF.rdv, adresse: x.adresse || '', prop: id }; return fiche(); }
    const t = Donnees.id(), nom = (x.nom + (x.info ? ' : ' + x.info : '')).slice(0, 200);
    Donnees.change([op('taches', t, { nom, fait: '', cree: cree(), ordre: '', adresse: x.adresse || '' }), ...classe(id, 'oui')]);
    toast('Ajouté à tes tâches', () => Donnees.change([op('taches', t, null), op('propositions', id, x)]));
  }
  function ignoreMail(id) { const x = Donnees.etat.propositions[id]; if (!x) return; Donnees.change(classe(id, 'non')); toast('Suggestion ignorée', () => Donnees.change([op('propositions', id, x)])); }
  function supprime(t, id) { const x = Donnees.etat[t][id]; if (!x) return; Donnees.change([op(t, id, null)]); toast('« ' + x.nom + ' » supprimé', () => Donnees.change([op(t, id, x)])); }
  function finir() {
    const f = Object.entries(Donnees.etat.courses).filter(([, x]) => x.fait), histo = f.map(([, x]) => op('historique', Donnees.id(), { date: auj(), nom: x.nom }));
    Donnees.change([...histo, ...f.map(([id]) => op('courses', id, null))]);
    toast(f.length + (f.length > 1 ? ' articles rangés' : ' article rangé') + ' dans ton historique', () => Donnees.change([...f.map(([id, x]) => op('courses', id, x)), ...histo.map((o) => op('historique', o.id, null))]));
  }

  /* ---------- fiche : ajouter ou modifier ---------- */
  const RAP = { rdv: [['sem', '1 semaine avant'], ['2j', '2 jours avant'], ['veille', 'La veille'], ['2h', '2 h avant'], ['heure', 'À l’heure']], anniv: [['mois', '1 mois avant'], ['sem', '1 semaine avant'], ['2j', '2 jours avant'], ['veille', 'La veille'], ['jour', 'Le jour même']] };
  const DEF = { rdv: ['veille', '2h'], anniv: ['mois', 'sem', 'jour'] };
  let F = null;
  const clavier = matchMedia('(hover: hover) and (pointer: fine)'), vise = (k) => { if (clavier.matches) $(`[data-k=${k}]`, dlg)?.focus(); };
  dlg.tabIndex = -1;
  let partant = null;
  const ouvreDlg = () => {
    if (partant) { partant.cancel(); partant = null; dlg.classList.remove('part'); } else if (dlg.open) return;
    if (!dlg.open) { dlg.showModal(); dlg.focus({ preventScroll: true }); }
    anime(dlg, grand.matches ? [{ transform: 'translateY(18px) scale(.97)', opacity: 0 }, { transform: 'none', opacity: 1 }] : [{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: grand.matches ? 260 : 400 });
    [...dlg.querySelectorAll('.puce, .tuile, .plat')].slice(0, 16).forEach((x, i) => anime(x, [{ opacity: 0, transform: 'scale(.86)' }, { opacity: 1, transform: 'none' }], { duration: 300, delay: 110 + i * 18, easing: RESSORT }));
  };
  const range = () => { const t = $('#toast'); if (dlg.contains(t)) document.body.append(t); dlg.innerHTML = ''; dlg.className = ''; dlg.style.transform = ''; F = R = Vu = null; };
  function ferme() {
    if (!dlg.open || partant) return;
    const de = dlg.style.transform || 'none', a = anime(dlg, [{ transform: de }, grand.matches ? { transform: 'translateY(12px) scale(.98)', opacity: 0 } : { transform: `translateY(${dlg.offsetHeight}px)` }], { duration: grand.matches ? 160 : 230, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' });
    if (!a) { dlg.close(); return range(); }
    partant = a; dlg.classList.add('part'); a.onfinish = () => { partant = null; dlg.close(); range(); a.cancel(); };
  }
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); ferme(); });
  const tete = (t) => `<i class="poignee"></i><div class="tete"><h2>${t}</h2><button type="button" class="rond" data-a="ferme" aria-label="Fermer">${ic('x', 20)}</button></div>`;
  function plus() {
    const d = new Date(Date.now() + 864e5), t = { maison: 'rdv', anniv: 'anniv', courses: 'courses', taches: 'taches' }[ecran];
    F = { type: t, nom: '', date: d.getFullYear() + '-' + d2(d.getMonth() + 1) + '-' + d2(d.getDate()), heure: '15:00', jour: '', mois: '', naissance: '', idees: '', adresse: '', rappels: DEF[t] || [] }; fiche(1);
  }
  const VIDE = { adresse: '', code: '', batiment: '', etage: '', interphone: '', note: '' };
  function modifie(id) {
    const x = Donnees.etat.dates[id], pr = Donnees.etat.proches?.[id]; if (!x && !pr) return;
    if (x && x.type !== 'anniv') F = { id, type: x.type, nom: x.nom, date: x.date, heure: x.heure, jour: '', mois: '', naissance: '', idees: '', adresse: x.adresse || '', rappels: x.rappels.split(',').filter(Boolean) };
    else F = { ...VIDE, ...pr, id, type: 'anniv', nom: (x || pr).nom, date: auj(), heure: '', jour: x ? +x.date.slice(3) : '', mois: x ? +x.date.slice(0, 2) : '', naissance: x ? x.naissance : '', idees: x ? x.idees : '', rappels: x ? x.rappels.split(',').filter(Boolean) : DEF.anniv };
    fiche();
  }
  function fiche(focus) {
    Vu = null; const a = F.type === 'anniv', fete = a && (F.jour || F.mois), r = F.type === 'rdv', pl = { rdv: 'Dentiste', anniv: 'Karim', courses: 'Article', taches: 'À faire' }[F.type], haut = $('.corps', dlg)?.scrollTop || 0;
    dlg.className = 'haut'; dlg.setAttribute('aria-label', F.id ? 'Modifier' : 'Ajouter');
    dlg.innerHTML = `<form data-f="fiche" style="display:contents">${tete(F.id ? 'Modifier' : 'Ajouter')}<div class="corps">
      ${F.id ? '' : `<div class="seg">${[['rdv', 'Rendez-vous'], ['anniv', 'Proche'], ['courses', 'Course'], ['taches', 'Tâche']].map(([k, l]) => `<button type="button" data-ty="${k}" aria-pressed="${k === F.type}">${l}</button>`).join('')}</div>`}
      <input class="champ" data-k="nom" name="search-nom" maxlength="200" autocomplete="off" aria-label="Intitulé" placeholder="${pl}" value="${h(F.nom)}">
      ${r ? `<div class="duo2"><input class="champ" type="date" data-k="date" name="search-date" aria-label="Date" value="${F.date}"><input class="champ" type="time" data-k="heure" name="search-heure" aria-label="Heure" value="${F.heure}"></div><input class="champ" data-k="adresse" name="search-adresse" maxlength="200" autocomplete="off" aria-label="Lieu, facultatif" placeholder="Lieu (facultatif)" value="${h(F.adresse)}"><p class="aide" ${F.auto ? '' : 'hidden'}>${h(F.auto || '')}</p>` : ''}
      ${a ? `<div class="et">Anniversaire, facultatif<div class="trio"><select class="champ" data-k="jour" name="search-jour" aria-label="Jour"><option value="">Jour</option>${Array.from({ length: 31 }, (_, i) => `<option${i + 1 === +F.jour ? ' selected' : ''}>${i + 1}</option>`).join('')}</select><select class="champ" data-k="mois" name="search-mois" aria-label="Mois"><option value="">Mois</option>${MOIS.map((m, i) => `<option value="${i + 1}"${i + 1 === +F.mois ? ' selected' : ''}>${m}</option>`).join('')}</select><input class="champ" data-k="naissance" name="search-naissance" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="Année de naissance, facultative" placeholder="Année" value="${h(F.naissance)}"></div></div>` : ''}
      ${fete || r ? `<div class="et">Me prévenir<div class="puces">${RAP[F.type].map(([k, l]) => `<button type="button" class="puce" data-r="${k}" aria-pressed="${F.rappels.includes(k)}">${l}</button>`).join('')}</div></div>` : ''}
      ${fete ? `<label class="et">Idées cadeaux, une par ligne<textarea class="champ" data-k="idees" name="search-idees" rows="2" maxlength="1500" placeholder="Moulin à café 45 €">${h(F.idees)}</textarea></label>` : ''}
      ${a ? `<div class="et">Adresse et entrée<input class="champ" data-k="adresse" name="search-adresse" maxlength="200" autocomplete="off" aria-label="Lieu" placeholder="12 rue de Paris, 92110 Clichy" value="${h(F.adresse)}"><div class="quatre">${ENTREE.map(([k, n]) => `<input class="champ" data-k="${k}" name="search-${k}" maxlength="60" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${n}" placeholder="${n}" value="${h(F[k] || '')}">`).join('')}</div><textarea class="champ" data-k="note" name="search-note" rows="2" maxlength="600" aria-label="Note" placeholder="Note : 2e porte à gauche au fond de la cour">${h(F.note || '')}</textarea></div>` : ''}
      <p class="err" role="alert"></p></div>
      <div class="pied"><button class="btn">${F.id ? 'Enregistrer' : 'Ajouter'}</button>${F.id ? '<button type="button" class="lien non" data-a="supDate">Supprimer</button>' : ''}</div></form>`;
    ouvreDlg(); $('.corps', dlg).scrollTop = haut; if (focus) vise('nom');
  }
  function valide() {
    const er = (m) => { $('.err', dlg).textContent = m; }, nom = F.nom.trim();
    if (!nom) return er(F.type === 'anniv' ? 'Il manque le prénom.' : 'Il manque le nom.');
    const vu = F.prop ? classe(F.prop, 'oui') : [];
    if (F.type === 'courses') { const r = ajouteCourses([nom]); if (vu.length) Donnees.change(vu); ferme(); aller('courses'); if (r.deja.length) toast('Déjà dans ta liste'); return; }
    if (F.type === 'taches') { Donnees.change([op('taches', Donnees.id(), { nom, fait: '', cree: cree(), ordre: '' }), ...vu]); ferme(); if (ecran !== 'maison') aller('taches'); return; }
    const v = { type: F.type, nom, date: F.date, heure: F.heure, rappels: RAP[F.type].map((x) => x[0]).filter((k) => F.rappels.includes(k)).join(','), naissance: '', idees: '', adresse: F.type === 'rdv' ? F.adresse.trim() : '' };
    if (F.type === 'anniv') {
      if (!F.jour !== !F.mois) return er('Choisis le jour et le mois, ou laisse les deux vides.');
      const max = new Date(Date.UTC(2024, F.mois || 1, 0)).getUTCDate(); if (+F.jour > max) return er(`Il n’y a que ${max} jours en ${MOIS[F.mois - 1]}.`);
      if (F.naissance && (!/^\d{4}$/.test(F.naissance) || +F.naissance < 1900 || +F.naissance > +auj().slice(0, 4))) return er('Vérifie l’année de naissance, ou laisse-la vide.');
      Object.assign(v, { date: d2(F.mois) + '-' + d2(F.jour), heure: '', naissance: F.naissance, idees: F.idees.trim() });
    } else {
      if (!/^\d{4}-\d\d-\d\d$/.test(F.date)) return er('Il manque la date.'); if (!F.heure) return er('Il manque l’heure.');
      if (F.date < auj()) return er('Cette date est déjà passée.');
    }
    const neuf = !F.id;
    if (F.type === 'anniv') {
      const id = F.id || Donnees.id(), p = Object.fromEntries(Object.keys(VIDE).map((k) => [k, String(F[k] || '').trim()])), ops = [...vu], E = Donnees.etat;
      if (F.jour) ops.push(op('dates', id, v)); else if (E.dates[id]) ops.push(op('dates', id, null));
      if (Object.values(p).some(Boolean) || !F.jour) ops.push(op('proches', id, { nom, ...p })); else if (E.proches?.[id]) ops.push(op('proches', id, null));
      Donnees.change(ops); ferme(); toast(neuf ? 'Ajouté' : 'Enregistré'); return;
    }
    Donnees.change([op('dates', F.id || Donnees.id(), v), ...vu]); ferme(); toast(neuf ? (!v.rappels ? 'Ajouté' : (Donnees.etat.push?.appareils || []).length ? 'Ajouté, avec ses rappels' : 'Ajouté. Active les notifications sur l’accueil pour être prévenu.') : 'Enregistré');
  }

  /* ---------- recos magiques ---------- */
  let R = null;
  const ouvreMagie = () => { R = { choix: new Set(), plats: new Set(), chez: new Set(), nb: 3, url: '', lit: false, colle: null, c: Recos.calcule(Donnees.etat.historique, Donnees.etat.courses, auj()) }; magie(); };
  const BASIQUES = new Set(['sel', 'poivre']);
  const recettes = () => Object.entries(Donnees.etat.recettes || {}).sort((a, b) => String(b[1].cree).localeCompare(String(a[1].cree))).map(([id, x]) => ({ n: x.nom, k: id, lien: /^https?:\/\//.test(x.lien) ? x.lien : '', aj: x.ingredients.split('\n').filter(Boolean), perso: true }));
  const plats = () => recettes().concat(R.c.repas.map((p) => ({ ...p, k: p.n })));
  function gardeRecette(nom, lien, l) {
    const aj = Recos.ingredients(l); if (!aj.length) return false;
    const deja = lien && recettes().find((x) => x.lien === lien), id = deja ? deja.k : Donnees.id();
    Donnees.change([op('recettes', id, { nom: (nom || 'Ma recette').slice(0, 120), lien, ingredients: aj.join('\n').slice(0, 1900), cree: cree() })]);
    aj.forEach((a) => { const c = Recos.net(a); if (BASIQUES.has(c)) R.chez.add(c); });
    R.plats.add(id); R.url = ''; R.colle = null; magie();
    const p = cible('p', id)[0]; if (p) p.closest('.plat').scrollIntoView({ block: 'start', behavior: calme.matches ? 'auto' : 'smooth' });
    return true;
  }
  async function litRecette() {
    if (R.lit) return; const ici = R, m = /https?:\/\/\S+/.exec(R.url) || /^(?:www\.)?[\w-]+(?:\.[\w-]+)+\/\S+$/.exec(R.url.trim());
    if (!m) { R.er = 'Colle le lien complet de la recette.'; return magie(); }
    const url = (/^http/.test(m[0]) ? '' : 'https://') + m[0]; R.lit = true; R.er = ''; magie();
    const j = await Donnees.action({ a: 'recette', url }); if (R !== ici) return; R.lit = false;
    if (j && j.recette && gardeRecette(j.recette.nom, url, j.recette.ingredients)) return;
    if (!j) { R.er = 'Pas de connexion. Réessaie dans un instant.'; return magie(); }
    R.colle = { lien: url, nom: '', liste: '' }; magie(); $('[data-k=rliste]', dlg)?.scrollIntoView({ block: 'center' });
  }
  const cRecette = () => R.colle ? `<form data-f="colle" class="recette"><p>Ce site ne laisse pas lire sa recette. Copie sa liste d’ingrédients et colle-la ici.</p><input class="champ" data-k="rnom" name="search-rnom" maxlength="120" autocomplete="off" aria-label="Titre de la recette" placeholder="Titre de la recette" value="${h(R.colle.nom)}"><textarea class="champ" data-k="rliste" name="search-rliste" rows="4" maxlength="3000" aria-label="Ingrédients, un par ligne" placeholder="Un ingrédient par ligne">${h(R.colle.liste)}</textarea><p class="err" role="alert">${h(R.er || '')}</p><div class="puces"><button class="puce fort">Garder la recette</button><button type="button" class="puce" data-a="annuleRecette">Annuler</button></div></form>`
    : `<form data-f="recette" class="recette"><div class="lr"><input class="champ" data-k="rurl" name="search-rurl" type="text" inputmode="url" enterkeyhint="go" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="600" aria-label="Lien de la recette" placeholder="Lien Marmiton, 750g…" value="${h(R.url)}"><button class="puce fort" ${R.lit ? 'disabled' : ''}>${R.lit ? 'Lecture…' : 'Lire'}</button></div><p class="err" role="alert">${h(R.er || '')}</p></form>`;
  const choisis = () => { const m = new Map(); R.choix.forEach((n) => m.set(Recos.net(n), n)); plats().filter((p) => R.plats.has(p.k)).forEach((p) => p.aj.forEach((a) => { const c = Recos.net(a); if (!R.chez.has(c) && !R.c.liste.has(c) && !m.has(c)) m.set(c, a); })); return [...m.values()]; };
  function magie() {
    const haut = $('.corps', dlg)?.scrollTop || 0, { racheter, souvent, base, repas, liste } = R.c, n = choisis().length;
    const puces = (l) => `<div class="puces">${l.map((x) => `<button class="puce" data-c="${h(x)}" aria-pressed="${R.choix.has(x)}">${h(x)}</button>`).join('')}</div>`;
    const plat = (p) => { const on = R.plats.has(p.k); return `<label class="plat"><input type="checkbox" data-p="${h(p.k)}" ${on ? 'checked' : ''}><span><b>${h(p.n)}</b><small>${on ? 'Enlève ce que tu as déjà' : h(p.aj.map((a, i) => i ? a.toLowerCase() : a).join(', '))}</small></span></label>${on ? `<div class="ings"><div class="puces">${p.aj.map((a) => { const c = Recos.net(a), note = liste.has(c), oui = !note && !R.chez.has(c); return `<button class="puce${oui ? '' : ' off'}" data-i="${h(a)}" aria-pressed="${oui}" ${note ? 'disabled' : ''}>${h(a)}${note ? ' (déjà noté)' : ''}</button>`; }).join('')}</div>${p.perso ? `<div class="lr2">${p.lien ? `<a class="lien" href="${h(p.lien)}" target="_blank" rel="noopener noreferrer">Voir la recette</a>` : ''}<button class="lien" data-a="supRecette" data-id="${h(p.k)}">Supprimer</button></div>` : ''}</div>` : ''}`; };
    dlg.setAttribute('aria-label', 'Recos magiques'); dlg.className = 'mag';
    dlg.innerHTML = `${tete('Recos magiques')}<div class="corps">
      ${racheter.length ? `<section><div class="entete"><h3>Sûrement à racheter</h3><button class="lien" data-a="tout">Tout prendre</button></div><div class="tuiles">${racheter.map((x) => `<button class="tuile" data-c="${h(x.nom)}" aria-pressed="${R.choix.has(x.nom)}">${im(icone(x.nom, 'sac'), 32)}<span>${h(x.nom)}<small>il y a ${x.depuis} jour${x.depuis > 1 ? 's' : ''}</small></span></button>`).join('')}</div></section>` : ''}
      ${base.length ? `<section><h3 style="padding-bottom:10px">${souvent.length || racheter.length ? 'Les classiques' : 'Pour démarrer, les classiques'}</h3>${puces(base)}</section>` : ''}
      <section><h3 style="padding-bottom:10px">Depuis une recette</h3>${cRecette()}${recettes().map(plat).join('')}</section>
      <section><h3 style="padding-bottom:4px">Repas simples et pas chers</h3>${repas.slice(0, R.nb).map((p) => plat({ ...p, k: p.n })).join('')}${R.nb < repas.length ? '<button class="lien" data-a="encore">Voir d’autres idées</button>' : ''}</section>
      ${souvent.length ? `<section><h3 style="padding-bottom:10px">Tu en prends souvent</h3>${puces(souvent)}</section>` : ''}
      </div><div class="pied"><button class="btn" data-a="ajMagie" ${n ? '' : 'disabled'}>${n ? `Ajouter ${n} article${n > 1 ? 's' : ''}` : 'Choisis ce que tu veux'}</button></div>`;
    const foc = dlg.contains(document.activeElement) && document.activeElement.dataset.k;
    ouvreDlg(); $('.corps', dlg).scrollTop = haut; if (foc && $(`[data-k=${foc}]`, dlg)) $(`[data-k=${foc}]`, dlg).focus({ preventScroll: true });
  }
  const bascule = (s, k) => { s.has(k) ? s.delete(k) : s.add(k); };

  /* ---------- gestes ---------- */
  const rebond = (el) => anime(el, [{ transform: 'scale(.9)' }, { transform: 'scale(1.05)' }, { transform: 'none' }], { duration: 280 });
  const cible = (k, v) => [...dlg.querySelectorAll(`[data-${k}]`)].filter((x) => x.dataset[k] === v);
  function aller(e) {
    const de = ecran, rang = (x) => ONG.findIndex((o) => o[0] === x);
    if (e === de && scrollY > 0) return scrollTo({ top: 0, behavior: calme.matches ? 'auto' : 'smooth' });
    ecran = e; saisie = ''; history.replaceState(null, '', e === 'maison' ? location.pathname + location.search : '#' + e); rend(); scrollTo(0, 0);
    if (e !== de) entree(rang(e) > rang(de) ? 34 : -34);
  }
  document.addEventListener('click', (e) => {
    if (e.target === dlg) { const r = dlg.getBoundingClientRect(); if (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right) ferme(); return; }
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.e) { joue($('svg', b)); return aller(d.e); }
    if (d.a === 'plus' || d.a === 'magie') joue($('.i-' + d.a, b));
    if (d.ty) { F.type = d.ty; F.rappels = DEF[d.ty] || []; return fiche(); }
    if (d.r) { F.rappels = F.rappels.includes(d.r) ? F.rappels.filter((x) => x !== d.r) : [...F.rappels, d.r]; b.setAttribute('aria-pressed', F.rappels.includes(d.r)); rebond(b); return; }
    if (d.c) { bascule(R.choix, d.c); magie(); return cible('c', d.c).forEach(rebond); }
    if (d.i) { bascule(R.chez, Recos.net(d.i)); magie(); return cible('i', d.i).forEach(rebond); }
    if (d.a === 'sup') { e.preventDefault(); const l = b.closest('.li'); return supprime(l.dataset.t, l.dataset.id); }
    ({
      cadeau: () => {
        const x = Donnees.etat.dates[d.id], l = lignesIdees(x.idees), k = +d.k2; if (l[k] === undefined) return;
        const ok = !/^✓/.test(l[k]); l[k] = ok ? '✓ ' + l[k] : l[k].replace(/^✓\s*/, '');
        Donnees.change([op('dates', d.id, { ...x, idees: l.join('\n') })]);
        const n = dlg.querySelectorAll('.kdo')[k]; if (n) { n.focus({ preventScroll: true }); rebond(n); if (ok) { n.classList.add('joue'); navigator.vibrate?.(10); } }
      },
      prendMail: () => prendMail(d.id), ignoreMail: () => ignoreMail(d.id),
      annuleRecette: () => { R.colle = null; R.er = ''; magie(); },
      supRecette: () => { const id = d.id, x = Donnees.etat.recettes[id]; R.plats.delete(id); Donnees.change([op('recettes', id, null)]); magie(); toast('Recette supprimée', () => { Donnees.change([op('recettes', id, x)]); if (R) magie(); }); },
      plus, chezMoi, ferme: () => ferme(), ouvre: () => voir('dates', d.id), voirTache: () => voir('taches', d.id), modifie: () => modifie(d.id), copie: async () => { try { await navigator.clipboard.writeText(d.n); toast('Adresse copiée'); } catch { toast(d.n); } }, magie: ouvreMagie, finir,
      notif: () => { try { localStorage.removeItem('memo.sansnotif'); } catch {} N.active_(); }, essai: () => N.test(),
      sansnotif: () => { try { localStorage.setItem('memo.sansnotif', '1'); } catch {} rend(); },
      google: () => { Vu = null; dlg.className = ''; dlg.setAttribute('aria-label', d.t2); dlg.innerHTML = `${tete(h(d.t2))}<div class="corps vue"><p class="quand">${h(d.i2)}</p><p class="aide">Noté dans Google Agenda : c’est là-bas qu’il se modifie.</p></div><div class="pied"></div>`; ouvreDlg(); },
      prend: () => { ajouteCourses([d.n]); saisie = ''; rend(); const s = $('#saisie'); if (s) { s.value = ''; s.focus(); } },
      supDate: () => {
        const id = F.id, E = Donnees.etat, l = [['dates', E.dates[id]], ['proches', E.proches?.[id]]].filter(([, x]) => x), nom = l[0][1].nom;
        ferme(); Donnees.change(l.map(([t]) => op(t, id, null))); toast('« ' + nom + ' » supprimé', () => Donnees.change(l.map(([t, x]) => op(t, id, x))));
      },
      tout: () => { const l = R.c.racheter.map((x) => x.nom), t = l.every((n) => R.choix.has(n)); l.forEach((n) => t ? R.choix.delete(n) : R.choix.add(n)); magie(); },
      encore: () => { const n = R.nb + recettes().length; R.nb += 4; magie(); [...dlg.querySelectorAll('.plat')].slice(n).forEach((x, i) => anime(x, [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 300, delay: i * 40 })); }, logo: () => joue($('.lg', nav)),
      ajMagie: () => { const r = ajouteCourses(choisis()); ferme(); toast(r.n + (r.n > 1 ? ' articles ajoutés' : ' article ajouté')); }
    })[d.a]?.();
  });
  document.addEventListener('change', (e) => {
    const c = e.target;
    if (c.dataset.p) { const p = c.dataset.p; bascule(R.plats, p); magie(); const x = cible('p', p)[0]; rebond(x); const g = x.closest('.plat').nextElementSibling; if (R.plats.has(p) && g) [...g.firstElementChild.children].forEach((y, i) => anime(y, [{ opacity: 0, transform: 'translateY(-10px) scale(.9)' }, { opacity: 1, transform: 'none' }], { duration: 300, delay: i * 40, easing: RESSORT })); return; }
    if ('coche' in c.dataset) { const l = c.closest('.li'); const { t, id } = l.dataset; coche(t, id, c.checked); const n = lignes().get(t + id); if (n) anime($('input', n), [{ transform: 'scale(.7)' }, { transform: 'scale(1.18)' }, { transform: 'none' }], { duration: 340 }); }
  });
  document.addEventListener('input', (e) => {
    const c = e.target; if (c.id === 'saisie') { saisie = c.value; if (ecran === 'courses') rend(); } else if (R && c.dataset.k === 'rurl') R.url = c.value; else if (R && R.colle && c.dataset.k === 'rnom') R.colle.nom = c.value; else if (R && R.colle && c.dataset.k === 'rliste') R.colle.liste = c.value; else if (c.dataset.k && F) { F[c.dataset.k] = c.dataset.k === 'naissance' ? c.value.replace(/\D/g, '') : c.value; if (c.dataset.k === 'naissance') c.value = F.naissance;
      if (F.type === 'anniv' && /^(jour|mois)$/.test(c.dataset.k) && !!(F.jour || F.mois) !== !!$('[data-r]', dlg)) fiche();
      if (F.type === 'rdv' && c.dataset.k === 'adresse') { F.auto = ''; $('.aide', dlg).hidden = true; }
      if (F.type === 'rdv' && c.dataset.k === 'nom' && (!F.adresse || F.auto)) { const p = procheDans(F.nom), a = $('.aide', dlg); F.adresse = p ? p.x.adresse : ''; F.auto = p ? 'Adresse de ' + p.x.nom + ', reprise de tes proches' : ''; $('[data-k=adresse]', dlg).value = F.adresse; a.textContent = F.auto; a.hidden = !p; } }
  });
  document.addEventListener('submit', async (e) => {
    e.preventDefault(); const f = e.target;
    if (f.dataset.f === 'fiche') return valide();
    if (f.dataset.f === 'chez') { const a = $('[data-k=chez]', f).value.trim(); if (!/\p{L}{3}/u.test(a)) { $('.err', f).textContent = 'Écris ton adresse avec la ville.'; return; } Donnees.change([op('reglages', 'domicile', { nom: a })]); ferme(); toast('Adresse enregistrée. Les trajets arrivent.'); return; }
    if (f.dataset.f === 'recette') return litRecette();
    if (f.dataset.f === 'colle') { R.er = ''; if (!gardeRecette(R.colle.nom.trim(), R.colle.lien, R.colle.liste.split('\n'))) { R.er = 'Colle au moins un ingrédient.'; magie(); } return; }
    if (f.dataset.f === 'lien') { const b = $('.btn', f); b.disabled = true; b.textContent = 'Connexion…'; $('.err', f).textContent = ''; const er = await Donnees.relier($('#lien').value); if (er) { $('.err', f).textContent = er; b.disabled = false; b.textContent = 'Relier'; } else { rend(); entree(0, 26); N.verifie(); } return; }
    const n = saisie.trim(); if (!n) return; saisie = ''; $('#saisie').value = '';
    if (f.dataset.f === 'courses') { const r = ajouteCourses([n]); if (!r.n) { rend(); toast('Déjà dans ta liste'); } } else Donnees.change([op('taches', Donnees.id(), { nom: n[0].toUpperCase() + n.slice(1), fait: '', cree: cree(), ordre: '' })]);
  });
  // Déplacer une tâche : appui long au doigt, glisser à la souris, ou par la poignée
  let tri = null, attente = 0;
  const deplacable = (l) => l && l.dataset.t === 'taches' && [...l.parentElement.children].filter((x) => x.matches('.li')).length > 1 && !(l.matches('.fait') && !enSursis.has(l.dataset.id));
  function souleve(l, x, y) {
    glisse = null; const g = $('.gl', l); g.style.transform = '';
    const L = [...l.parentElement.children].filter((e) => e.matches('.li'));
    tri = { l, L, y, cy: y, s0: scrollY, de: L.indexOf(l), a: L.indexOf(l), R: L.map((e) => { const r = e.getBoundingClientRect(); return { t: r.top, h: r.height }; }) };
    l.classList.add('leve'); l.parentElement.classList.add('tri'); document.body.classList.add('entri'); navigator.vibrate?.(10); tri.raf = requestAnimationFrame(defile);
  }
  function pose() {
    const { l, L, R: Z, de } = tri, h0 = Z[de].h, haut = Z[0].t - Z[de].t, bas = Z[L.length - 1].t + Z[L.length - 1].h - Z[de].t - h0;
    const dy = Math.max(haut, Math.min(bas, tri.cy - tri.y + scrollY - tri.s0)), m = Z[de].t + dy + h0 / 2;
    let a = de; L.forEach((e, i) => { const c = Z[i].t + Z[i].h / 2; if (i < de && m < c + h0 / 2) a = Math.min(a, i); if (i > de && m > c - h0 / 2) a = Math.max(a, i); });
    tri.a = a; l.style.transform = `translateY(${dy}px) scale(1.02)`;
    L.forEach((e, i) => { if (i !== de) e.style.transform = i > de && i <= a ? `translateY(${-h0}px)` : i < de && i >= a ? `translateY(${h0}px)` : ''; });
  }
  function defile() { if (!tri) return; const v = tri.cy < 90 ? -7 : tri.cy > innerHeight - (grand.matches ? 60 : 150) ? 7 : 0; if (v) { scrollBy(0, v); pose(); } tri.raf = requestAnimationFrame(defile); }
  function range1(ids, de, a) {
    if (de === a) return; const T = Donnees.etat.taches, o = ids.slice(), id = o.splice(de, 1)[0]; o.splice(a, 0, id);
    const hh = a > 0 ? rang(T[o[a - 1]]) : 0, bb = a < o.length - 1 ? rang(T[o[a + 1]]) : 0;
    const v = !hh ? Math.max(Date.now(), bb + 1000) : !bb ? hh - 60000 : (hh + bb) / 2;
    if ((hh && v >= hh) || (bb && v <= bb)) { const n = Date.now(); return Donnees.change(o.map((k, i) => op('taches', k, { ...T[k], ordre: String(n - i * 60000) }))); }
    Donnees.change([op('taches', id, { ...T[id], ordre: String(v) })]);
  }
  function depose(annule) {
    const t = tri; cancelAnimationFrame(t.raf); bloque = Date.now(); tri = null; document.body.classList.remove('entri');
    const avant = new Map([...lignes()].map(([k, x]) => [k, x.getBoundingClientRect().top]));
    t.L.forEach((e) => { e.style.transition = 'none'; e.style.transform = ''; }); t.l.classList.remove('leve'); t.l.parentElement.classList.remove('tri');
    if (!annule && t.a !== t.de) { t.a > t.de ? t.L[t.a].after(t.l) : t.L[t.a].before(t.l); }
    glissements(avant); t.L.forEach((e) => { e.style.transition = ''; });
    if (!annule) range1(t.L.map((e) => e.dataset.id), t.de, t.a); if (t.apres) setTimeout(rend, 0);
  }
  document.addEventListener('pointerdown', (e) => {
    const l = e.target.closest('.li'); clearTimeout(attente); if (tri || e.button > 0 || !deplacable(l) || e.target.closest('.sup')) return;
    const p = { l, x: e.clientX, y: e.clientY, souris: e.pointerType === 'mouse' }; prise = p;
    if (e.target.closest('.prise')) { e.preventDefault(); return souleve(l, p.x, p.y); }
    if (!p.souris) attente = setTimeout(() => { if (prise === p && l.isConnected && !(glisse && glisse.ok)) souleve(l, p.x, p.y); }, 380);
  });
  let prise = null;
  document.addEventListener('pointermove', (e) => {
    if (tri) { tri.cy = e.clientY; return pose(); }
    if (!prise) return; const d = Math.hypot(e.clientX - prise.x, e.clientY - prise.y);
    if (prise.souris) { if (d > 6 && prise.l.isConnected) { const p = prise; souleve(p.l, p.x, p.y); tri.cy = e.clientY; pose(); } } else if (d > 8) { clearTimeout(attente); prise = null; }
  });
  document.addEventListener('pointerup', () => { clearTimeout(attente); prise = null; if (tri) depose(false); });
  document.addEventListener('pointercancel', () => { clearTimeout(attente); prise = null; if (tri) depose(true); });
  document.addEventListener('touchmove', (e) => { if (tri) e.preventDefault(); }, { passive: false });
  document.addEventListener('contextmenu', (e) => { if (tri || (prise && !prise.souris)) e.preventDefault(); });
  document.addEventListener('dragstart', (e) => { if (e.target.closest?.('.li')) e.preventDefault(); });
  document.addEventListener('keydown', (e) => {
    const b = e.target.closest?.('.prise'); if (!b || !/^Arrow(Up|Down)$/.test(e.key)) return; e.preventDefault();
    const l = b.closest('.li'), ids = [...l.parentElement.children].filter((x) => x.matches('.li')).map((x) => x.dataset.id), i = ids.indexOf(l.dataset.id), a = i + (e.key === 'ArrowUp' ? -1 : 1);
    if (a < 0 || a >= ids.length) return; range1(ids, i, a); $('.prise', lignes().get('taches' + ids[i]))?.focus();
  });
  // Glisser vers la gauche pour supprimer
  let glisse = null, bloque = 0;
  document.addEventListener('pointerdown', (e) => { const g = e.target.closest('.gl'); if (g && !tri && e.pointerType === 'touch') glisse = { g, x: e.clientX, y: e.clientY, dx: 0, ok: false }; });
  document.addEventListener('pointermove', (e) => {
    if (!glisse) return; const dx = e.clientX - glisse.x; if (!glisse.ok) { if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(e.clientY - glisse.y)) return; glisse.ok = true; }
    glisse.dx = Math.min(0, Math.max(-140, dx)); glisse.g.style.transform = `translateX(${glisse.dx}px)`;
  });
  const fin = (e) => { if (!glisse) return; const s = glisse; glisse = null; if (s.ok) { bloque = Date.now(); const l = s.g.closest('.li'); if (e.type === 'pointerup' && s.dx < -88) { const a = anime(s.g, [{ transform: `translateX(${s.dx}px)` }, { transform: 'translateX(-100%)' }], { duration: 170, fill: 'forwards' }), f = () => supprime(l.dataset.t, l.dataset.id); return a ? (a.onfinish = f) : f(); } s.g.style.transition = 'transform .25s'; s.g.style.transform = ''; } if (s.apres) setTimeout(rend, 0); };
  document.addEventListener('pointerup', fin); document.addEventListener('pointercancel', fin);
  document.addEventListener('click', (e) => { if (Date.now() - bloque < 350 && e.target.closest('.li')) { e.preventDefault(); e.stopPropagation(); } }, true);
  // Tirer la fiche vers le bas pour la fermer
  let tire = null;
  dlg.addEventListener('pointerdown', (e) => { if (!grand.matches && e.target.closest('.tete') && !e.target.closest('button')) { tire = { y: e.clientY, d: 0 }; dlg.setPointerCapture(e.pointerId); } });
  dlg.addEventListener('pointermove', (e) => { if (tire) { tire.d = Math.max(0, e.clientY - tire.y); dlg.style.transform = `translateY(${tire.d}px)`; } });
  const lache = () => { if (!tire) return; const d = tire.d; tire = null; if (d > 90) return ferme(); if (d) { anime(dlg, [{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 260 }); dlg.style.transform = ''; } };
  dlg.addEventListener('pointerup', lache); dlg.addEventListener('pointercancel', lache);

  let jour = auj(); setInterval(() => { if (auj() !== jour) { jour = auj(); rend(); } }, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Donnees.relie) { rend(); N.verifie(); } });
  Donnees.surChange(rend, (m) => toast(m));
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
  // Écran de lancement : les lignes tombent, puis l'accueil arrive
  rend(); if (Donnees.relie) Donnees.synchro().then(N.verifie);
  const splash = $('#splash'), debut = performance.now();
  (document.fonts ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]) : Promise.resolve()).then(() => new Promise((r) => setTimeout(r, calme.matches ? 0 : Math.max(0, 1150 - (performance.now() - debut))))).then(() => {
    splash.classList.add('off'); lance = false; if (Donnees.relie) { menu(); entree(0, 26); } requestAnimationFrame(() => document.body.classList.add('pret')); setTimeout(() => splash.remove(), 350);
  });
})();
