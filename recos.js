// Recos magiques : un simple calcul de fréquence sur les courses passées.
const Recos = (() => {
  const net = (n) => n.trim().toLowerCase().replace(/œ/g, 'oe').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’]/g, ' ').split(/\s+/).map((m) => m.length > 3 ? m.replace(/[sx]$/, '') : m).join(' ');
  const BASE = ['Poulet', 'Steaks hachés', 'Pâtes', 'Riz', 'Sauce tomate', 'Œufs', 'Lait', 'Pain de mie', 'Bananes', 'Thon', 'Emmental', 'Yaourts'];
  const REPAS = [
    ['Pâtes bolo', ['Steaks hachés', 'Pâtes', 'Sauce tomate', 'Emmental']],
    ['Poulet, riz, sauce tomate', ['Poulet', 'Riz', 'Sauce tomate']],
    ['Omelette au fromage', ['Œufs', 'Emmental', 'Lait']],
    ['Burger maison', ['Steaks hachés', 'Pains à burger', 'Cheddar', 'Tomates']],
    ['Pâtes au thon', ['Pâtes', 'Thon', 'Sauce tomate']],
    ['Riz sauté aux œufs', ['Riz', 'Œufs', 'Sauce soja', 'Oignons']],
    ['Poulet, pommes de terre au four', ['Poulet', 'Pommes de terre', 'Oignons']],
    ['Steak purée', ['Steaks hachés', 'Pommes de terre', 'Lait', 'Beurre']],
    ['Croque-monsieur', ['Pain de mie', 'Jambon', 'Emmental']],
    ['Wrap poulet', ['Tortillas', 'Poulet', 'Fromage frais', 'Tomates']],
    ['Pâtes jambon fromage', ['Pâtes', 'Jambon', 'Emmental', 'Crème fraîche']],
    ['Chili sans chichi', ['Steaks hachés', 'Haricots rouges', 'Riz', 'Sauce tomate']],
    ['Pâtes au poulet', ['Pâtes', 'Poulet', 'Crème fraîche']],
    ['Bowl petit-déj', ['Flocons d’avoine', 'Lait', 'Bananes']],
    ['Riz au thon', ['Riz', 'Thon', 'Tomates', 'Œufs']]
  ];
  const jours = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
  function produits(historique, auj) {
    const p = {};
    Object.values(historique).forEach((h) => {
      if (!/^\d{4}-\d\d-\d\d$/.test(h.date)) return;
      const c = net(h.nom), x = p[c] || (p[c] = { c, nom: h.nom, dates: new Set(), der: '' });
      x.dates.add(h.date); if (h.date >= x.der) { x.der = h.date; x.nom = h.nom; }
    });
    return Object.values(p).map((x) => {
      const d = [...x.dates].sort(), e = d.slice(1).map((v, i) => jours(d[i], v)).slice(-6).sort((a, b) => a - b), m = e.length >> 1;
      return { c: x.c, nom: x.nom, fois: d.length, depuis: jours(x.der, auj), rythme: e.length ? (e.length % 2 ? e[m] : (e[m - 1] + e[m]) / 2) : 0 };
    });
  }
  function calcule(historique, courses, auj) {
    const liste = new Set(Object.values(courses).map((x) => net(x.nom))), p = produits(historique, auj);
    const libre = p.filter((x) => !liste.has(x.c));
    // On ne propose plus un produit abandonné depuis plus de 4 fois son rythme.
    const racheter = libre.filter((x) => x.rythme && x.depuis >= x.rythme * 0.8 && x.depuis <= Math.max(x.rythme * 4, 30)).sort((a, b) => b.fois - a.fois || b.depuis / b.rythme - a.depuis / a.rythme).slice(0, 8);
    const pris = new Set(racheter.map((x) => x.c));
    const souvent = libre.filter((x) => !pris.has(x.c)).sort((a, b) => b.fois - a.fois || a.depuis - b.depuis).slice(0, 10).map((x) => x.nom);
    const vus = new Set(p.map((x) => x.c)), sorties = new Set(Object.values(historique).map((h) => h.date)).size;
    const base = sorties < 4 ? BASE.filter((n) => !liste.has(net(n)) && !vus.has(net(n))) : [];
    const poids = Object.fromEntries(p.map((x) => [x.c, x.fois]));
    const repas = REPAS.map(([n, aj], i) => ({ n, aj, s: aj.reduce((t, a) => t + (poids[net(a)] ? 1 : 0), 0) / aj.length, i })).sort((a, b) => b.s - a.s || a.i - b.i);
    return { racheter, souvent, base, repas, liste };
  }
  function suggere(texte, historique, courses, auj) {
    const q = net(texte); if (!q) return [];
    const liste = new Set(Object.values(courses).map((x) => net(x.nom))), vus = new Set();
    return produits(historique, auj).sort((a, b) => b.fois - a.fois).map((x) => x.nom).concat(BASE, REPAS.flatMap((r) => r[1])).filter((n) => {
      const c = net(n); if (vus.has(c) || liste.has(c) || c === q || !c.split(' ').some((m, i, t) => t.slice(i).join(' ').startsWith(q))) return false;
      vus.add(c); return true;
    }).slice(0, 4);
  }
  return { net, calcule, suggere };
})();
