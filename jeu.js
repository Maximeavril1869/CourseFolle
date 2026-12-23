/* CourseFolle — moteur pur. Quatre courses au dé ; chaque coureur a un pouvoir qui dérègle la course. */
(function (root, f) { var x = f(); if (typeof module !== 'undefined' && module.exports) module.exports = x; else root.Jeu = x; })(this, function () {
  'use strict';
  function rnd(n) { return Math.floor(Math.random() * n); }
  function melange(a) { for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function serie(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
  /* f = force mesurée sur 6 000 parties simulées à 4 (1 à 5), pour les choix de l'ordinateur */
  var CO = {
    alchi: { e: '⚗️', n: 'Chimiste', f: 1.3, d: 'Sur un 1 ou un 2, peut avancer de 4 à la place' }, soupe: { e: '🥣', n: 'Marmite', f: 1.6, d: 'Qui s\'arrête sur sa case trébuche, qui se fait rejoindre par elle aussi' }, savon: { e: '🧼', n: 'Savonnette', f: 1.6, d: 'Qui la dépasse trébuche' },
    ballon: { e: '🎈', n: 'Ballon', f: 1.2, d: '+3 avant la case 15, puis −1' }, cheval: { e: '🐎', n: 'Étalon', f: 1.2, d: 'Chaque coureur qu\'il dépasse recule de 2' }, fan: { e: '📣', n: 'Supporter', f: 2.7, d: 'Avant son dé : peut faire avancer le dernier de 2, puis lui-même de 1' },
    coach: { e: '🧢', n: 'Entraîneur', f: 1.5, d: '+1 au dé pour tous ceux de sa case, lui compris' }, miroir: { e: '🪞', n: 'Miroir', f: 1.9, d: 'A le pouvoir du coureur en tête' }, des: { e: '🎲', n: 'Croupier', f: 2.1, d: 'Chacun peut relancer son dé une fois ; il avance de 1 si c\'est un autre' },
    duel: { e: '🤺', n: 'Escrimeur', f: 1.5, d: 'Sur une case partagée, duel au dé : le plus haut avance de 2, égalité pour lui' }, oeuf: { e: '🥚', n: 'Œuf', f: 2.0, d: 'Avant la course, choisit un pouvoir parmi trois' }, bascule: { e: '🔄', n: 'Bascule', f: 2.5, d: 'Au lieu de lancer, peut échanger sa place avec un autre' },
    voyant: { e: '🔮', n: 'Voyante', f: 1.5, d: 'Annonce son dé : si c\'est juste, elle rejoue' }, glu: { e: '🫠', n: 'Glu', f: 2.0, d: '−1 au déplacement de tous les autres' }, lapin: { e: '🐇', n: 'Lapin', f: 1.8, d: '+2 au dé, mais s\'il est seul en tête au début de son tour, il fait la sieste' },
    ralleur: { e: '😤', n: 'Râleur', f: 3.0, d: 'Avance de 2 quand un coureur finit son tour à une case ou moins de son départ' }, bebe: { e: '🐘', n: 'Bébé éléphant', f: 1.0, d: 'Repousse d\'une case ceux qui partagent la sienne' }, hypno: { e: '🌀', n: 'Hypnotiseur', f: 2.2, d: 'Avant son dé, peut attirer un coureur sur sa case' },
    ver: { e: '🐛', n: 'Chenille', f: 1.7, d: 'Quand un autre fait 1, il n\'avance pas et elle avance de 1' }, valet: { e: '🎩', n: 'Majordome', f: 2.1, d: 'Quand un autre fait 6, il avance de 2' }, puce: { e: '🐸', n: 'Grenouille', f: 2.1, d: 'Saute les cases occupées sans les compter' },
    echasse: { e: '🦩', n: 'Flamant', f: 3.2, d: 'Peut avancer de 5 au lieu de lancer' }, perdant: { e: '🥲', n: 'Bon perdant', f: 5.0, d: 'Seul dernier avant son dé : gagne 1 point' }, mage: { e: '🪄', n: 'Magicienne', f: 1.8, d: 'Peut relancer son dé jusqu\'à deux fois' },
    stratege: { e: '🧠', n: 'Stratège', f: 1.4, d: 'À son premier tour, parie sur le vainqueur : si c\'est juste, il finit deuxième' }, gouffre: { e: '👄', n: 'Grande bouche', f: 2.2, d: 'S\'arrête sur une case avec un seul coureur : il l\'élimine' }, fete: { e: '🥳', n: 'Fêtard', f: 2.2, d: 'Avant son dé, tous avancent d\'une case vers lui ; +1 par coureur sur sa case' },
    fusee: { e: '🚀', n: 'Fusée', f: 1.8, d: 'Peut doubler son dé, puis trébuche' }, coeur: { e: '💘', n: 'Romantique', f: 3.4, d: 'Avance de 2 quand un coureur s\'arrête sur une case avec un seul autre' }, trott: { e: '🛴', n: 'Trottinette', f: 3.9, d: 'Avance de 1 quand un autre utilise son pouvoir' },
    rocher: { e: '🪨', n: 'Rouleur', f: 3.2, d: 'Commence avec 4 points ; sur un 6, retourne au départ et en perd 1' }, sauteur: { e: '⏩', n: 'Resquilleur', f: 2.1, d: 'Quand quelqu\'un fait 1, il joue le tour suivant' }, arbitre: { e: '🧐', n: 'Arbitre', f: 2.1, d: 'Les autres doivent tomber pile sur l\'arrivée' },
    remora: { e: '🐠', n: 'Rémora', f: 2.7, d: 'Suit un coureur qui quitte sa case en avançant' }, roue: { e: '🛞', n: 'Troisième roue', f: 1.2, d: 'Avant son dé, peut rejoindre une case avec exactement deux coureurs' }, jumeau: { e: '👯', n: 'Jumeau', f: 2.2, d: 'Copie le pouvoir d\'un vainqueur précédent' } };
  var K = Object.keys(CO), FIN = 30, OR = [3, 4, 4, 5], ARG = [1, 2, 2, 3], SAUV = { 4: 2, 8: '★', 11: 'x', 16: 3, 20: '★', 23: 'x', 27: -2 };

  /* ---------- Saison : recrutement, puis quatre courses ---------- */
  function newRound(G) {
    var R = G.R = { phase: 'recrute', turn: 0, co: [], cur: -1, ordre: [], log: [], arr: [], sauv: G.roundNo % 2 === 0 && G.opt.piste !== 'calme', choix: G.seats.map(function () { return null; }), prep: [], de: null, dispo: [], bonus: G.seats.map(function () { return 0; }) };
    if (G.roundNo === 1) { G.mem = { sac: melange(K.slice()), eq: G.seats.map(function () { return []; }), use: G.seats.map(function () { return []; }), vainq: [], prem: rnd(G.n), der: null }; propose(G, G.mem.prem, 1); } else R.phase = 'aligne';
  }
  function parCourse(G) { return G.n === 2 ? 2 : 1; }
  function propose(G, s, no) {
    var R = G.R, o = serie(G.n).map(function (i) { return (s + i) % G.n; }); R.dispo = G.mem.sac.splice(0, G.n === 2 ? 8 : 2 * G.n);
    var A = o.concat(o.slice().reverse()); R.ordre = G.n === 2 ? A.concat(A) : A; R.manche2 = no === 2; R.turn = R.ordre[0]; R.prem = s;
  }
  function attend(G) {
    var R = G.R; if (R.phase === 'over') return [];
    if (R.phase === 'aligne') return serie(G.n).filter(function (p) { return !R.choix[p]; });
    return [R.turn];
  }
  function reste(G, p) { return G.mem.eq[p].filter(function (k) { return G.mem.use[p].indexOf(k) < 0; }); }
  function depart(G) {
    var R = G.R, s = G.mem.der == null ? G.mem.prem : G.mem.der, m = parCourse(G), j, i;
    for (j = 0; j < m; j++) for (i = 0; i < G.n; i++) { var p = (s + i) % G.n, k = R.choix[p][j]; G.mem.use[p].push(k); R.co.push({ k: k, o: p, pos: 0, tr: 0, fin: 0, out: 0, pts: k === 'rocher' ? 4 : 0, pari: null, tours: 0 }); }
    R.co.forEach(function (c, i) {
      if (c.k === 'oeuf') R.prep.push({ i: i, l: G.mem.sac.splice(0, 3) });
      if (c.k === 'jumeau') { var v = G.mem.vainq.filter(function (k, x) { return k !== 'jumeau' && k !== 'oeuf' && G.mem.vainq.indexOf(k) === x; }); if (v.length) R.prep.push({ i: i, l: v }); }
    });
    R.cur = 0; prepare(G);
  }
  function prepare(G) { var R = G.R; if (R.prep.length) { R.phase = 'prep'; R.turn = R.co[R.prep[0].i].o; } else debut(G); }

  /* ---------- Course ---------- */
  function nomC(c) { return CO[c.k].e + ' ' + CO[c.k].n; }
  function dit(G, t) { G.R.log.push(t); G.note = G.R.log.slice(-4).join(' · '); }
  function actif(c) { return c && !c.fin && !c.out; }
  function pouv(R, i) { var c = R.co[i], k = c.k2 || c.k; if (k === 'miroir') { var t = null; R.co.forEach(function (x) { if (actif(x) && (!t || x.pos > t.pos)) t = x; }); k = t && t !== c ? t.k2 || t.k : 'miroir'; } return k; }
  function a(R, i, k) { return actif(R.co[i]) && pouv(R, i) === k; }
  function qui(R, k, sauf) { return serie(R.co.length).filter(function (i) { return i !== sauf && a(R, i, k); }); }
  function sert(G, i) {      // un pouvoir vient de servir : la trottinette avance
    var R = G.R; if (R.scoot > 5) return;
    qui(R, 'trott', i).forEach(function (j) { R.scoot++; bouge(G, j, 1); });
  }
  function ici(R, i) { return serie(R.co.length).filter(function (j) { return j !== i && actif(R.co[j]) && R.co[j].pos === R.co[i].pos; }); }
  function trebuche(G, i) { var c = G.R.co[i]; if (!c.tr) { c.tr = 1; dit(G, nomC(c) + ' trébuche'); } }
  function arrivee(G, i) {
    var R = G.R, c = R.co[i]; R.arr.push(i); c.fin = R.arr.length; c.pos = FIN; dit(G, nomC(c) + ' finit ' + (c.fin === 1 ? 'premier' : 'deuxième') + ' !');
    if (c.fin === 1) { var s = serie(R.co.length).filter(function (j) { return j !== i && a(R, j, 'stratege') && R.co[j].pari === i; })[0]; if (s != null) { R.arr.push(s); R.co[s].fin = 2; dit(G, nomC(R.co[s]) + ' avait parié juste : deuxième !'); } }
    if (R.arr.length >= 2) R.finie = 1;
  }
  function bouge(G, i, d) {
    var R = G.R, c = R.co[i], de = c.pos, va = de, j, s;
    if (!actif(c) || R.finie || !d || ++R.nb > 60) return;
    if (d < 0) { c.pos = Math.max(0, de + d); if (c.pos !== de) arrete(G, i); return; }
    if (a(R, i, 'puce')) { s = d; while (s > 0 && va < FIN) { va++; if (va >= FIN || !R.co.some(function (x) { return x !== c && actif(x) && x.pos === va; })) s--; } if (va - de > d) sert(G, i); } else va = de + d;
    if (va > FIN && qui(R, 'arbitre', i).length) { dit(G, nomC(c) + ' dépasse l\'arrivée : l\'arbitre l\'arrête'); sert(G, qui(R, 'arbitre', i)[0]); return; }
    va = Math.min(va, FIN); c.pos = va;
    var suiveurs = qui(R, 'remora', i).filter(function (j) { return R.co[j].pos === de; });
    for (j = 0; j < R.co.length; j++) {
      var x = R.co[j]; if (j === i || !actif(x) || x.pos <= de || x.pos >= va) continue;
      if (a(R, j, 'savon')) { trebuche(G, i); sert(G, j); }
      if (a(R, i, 'cheval')) { dit(G, nomC(x) + ' recule de 2'); bouge(G, j, -2); sert(G, i); }
    }
    if (R.finie) return;
    if (va >= FIN) arrivee(G, i); else arrete(G, i);
    suiveurs.forEach(function (j) { if (R.finie || !actif(R.co[j]) || R.co[j].pos !== de) return; dit(G, nomC(R.co[j]) + ' suit'); if (va >= FIN) { arrivee(G, j); } else { R.co[j].pos = va; arrete(G, j); } sert(G, j); });
  }
  function place(G, i, pos) { var c = G.R.co[i]; if (!actif(c) || c.pos === pos) return; c.pos = pos; if (pos > 0) arrete(G, i); }
  function arrete(G, i) {      // tout ce qui arrive quand un coureur s'arrête sur une case
    var R = G.R, c = R.co[i], p = c.pos, s, l;
    if (R.sauv && SAUV[p] && ++R.nb < 60) { s = SAUV[p]; if (s === '★') { c.pts++; dit(G, nomC(c) + ' gagne 1 point'); } else if (s === 'x') trebuche(G, i); else { dit(G, nomC(c) + (s > 0 ? ' glisse de +' : ' recule de ') + Math.abs(s)); bouge(G, i, s); return; } }
    if (p === 0) return; l = ici(R, i); if (!l.length) return;
    l.forEach(function (j) { if (a(R, j, 'soupe')) { trebuche(G, i); sert(G, j); } if (a(R, i, 'soupe')) { trebuche(G, j); sert(G, i); } });
    if (l.length === 1 && a(R, i, 'gouffre')) { R.co[l[0]].out = 1; dit(G, nomC(c) + ' avale ' + nomC(R.co[l[0]]) + ' !'); sert(G, i); l = []; }
    if (l.length === 1) qui(R, 'coeur').forEach(function (j) { if (c.pos === p) { dit(G, nomC(R.co[j]) + ' s\'émeut : +2'); bouge(G, j, 2); sert(G, j); } });
    if (c.pos !== p || !actif(c)) return;
    ici(R, i).forEach(function (j) { if (!actif(c) || c.pos !== p || R.co[j].pos !== p || R.finie) return;
      if (a(R, j, 'bebe')) { dit(G, nomC(c) + ' est repoussé'); bouge(G, i, -1); sert(G, j); } else if (a(R, i, 'bebe')) { dit(G, nomC(R.co[j]) + ' est repoussé'); bouge(G, j, -1); sert(G, i); } });
    if (c.pos !== p || !actif(c) || R.finie) return; l = ici(R, i); if (!l.length) return;
    var e = a(R, i, 'duel') ? i : l.filter(function (j) { return a(R, j, 'duel'); })[0];
    if (e != null && !R.duelFait) { R.duelFait = 1; var ad = e === i ? l[0] : i, x = 1 + rnd(6), y = 1 + rnd(6), g = x >= y ? e : ad; dit(G, 'Duel ' + nomC(R.co[e]) + ' ' + x + ' – ' + y + ' ' + nomC(R.co[ad])); bouge(G, g, 2); sert(G, e); }
  }
  function tete(R, i) { return R.co.every(function (x, j) { return j === i || !actif(x) || x.pos < R.co[i].pos; }); }
  function dernier(R, i) { return R.co.every(function (x, j) { return j === i || !actif(x) || x.pos > R.co[i].pos; }); }
  function debut(G) {
    var R = G.R, i = R.cur, c = R.co[i], k;
    R.nb = 0; R.scoot = 0; R.duelFait = 0; R.de = null; R.relances = 0; R.predit = null; R.agi = 0; R.passe = 0; R.saut = null; R.encore = 0; R.dep = c.pos; R.turn = c.o; R.log = R.log.slice(-1); c.tours++;
    k = pouv(R, i);
    if (k === 'perdant' && dernier(R, i)) { c.pts++; dit(G, nomC(c) + ' est seul dernier : +1 point'); sert(G, i); }
    if (k === 'lapin' && tete(R, i) && c.pos > 0) { dit(G, nomC(c) + ' fait la sieste'); sert(G, i); finTour(G); return; }
    if (c.tr) { c.tr = 0; dit(G, nomC(c) + ' se relève'); finTour(G); return; }
    if (k === 'fete') { R.co.forEach(function (x, j) { if (j !== i && actif(x) && x.pos !== c.pos) bouge(G, j, x.pos < c.pos ? 1 : -1); }); dit(G, 'Tous se rapprochent de ' + nomC(c)); sert(G, i); }
    if (R.finie || !actif(c)) { finTour(G); return; }
    R.phase = 'avant';
  }
  function options(G) {      // pouvoirs utilisables avant le dé
    var R = G.R, i = R.cur, k = pouv(R, i), c = R.co[i], o = [], j;
    if (R.phase !== 'avant' || R.agi) return o;
    for (j = 0; j < R.co.length; j++) { var x = R.co[j]; if (j !== i && actif(x)) { if (k === 'hypno' && x.pos !== c.pos) o.push({ x: j, l: 'Attirer ' + nomC(x) }); if (k === 'bascule' && x.pos !== c.pos) o.push({ x: j, l: 'Échanger avec ' + nomC(x) + ' (case ' + x.pos + ')' }); if (k === 'stratege' && c.pari == null) o.push({ x: j, l: 'Parier sur ' + nomC(x) }); } }
    if (k === 'stratege' && c.pari == null) o.push({ x: i, l: 'Parier sur lui-même' });
    if (k === 'roue') { var vu = {}; R.co.forEach(function (x) { if (actif(x) && x !== c) vu[x.pos] = (vu[x.pos] || 0) + 1; }); for (j in vu) if (vu[j] === 2 && +j !== c.pos) o.push({ x: +j, l: 'Rejoindre la case ' + j }); }
    if (k === 'fan') o.push({ x: 0, l: 'Encourager : le dernier +2, lui +1' });
    if (k === 'echasse') o.push({ x: 0, l: 'Avancer de 5 sans lancer' });
    if (k === 'voyant') for (j = 1; j <= 6; j++) o.push({ x: j, l: 'Annoncer ' + j });
    return o;
  }
  function apres(G) {      // choix possibles après le dé
    var R = G.R, i = R.cur, k = pouv(R, i), o = [];
    if (R.de == null) return o;
    if (k === 'alchi' && R.de <= 2) o.push({ t: 'alchi', l: 'Transformer en 4' });
    if (k === 'mage' && R.relances < 2) o.push({ t: 'relance', l: 'Relancer (' + (2 - R.relances) + ')' });
    else if (R.relances < 1 && (k === 'des' || qui(R, 'des', i).length)) o.push({ t: 'relance', l: 'Relancer' + (k === 'des' ? '' : ' (le croupier avance de 1)') });
    if (k === 'fusee') o.push({ t: 'fusee', l: 'Doubler (' + R.de * 2 + '), puis trébucher' });
    return o;
  }
  function lance(G) { var R = G.R; R.de = 1 + rnd(6); dit(G, nomC(R.co[R.cur]) + ' fait ' + R.de); if (apres(G).length) R.phase = 'de'; else resout(G, R.de, 1); }
  function resout(G, val, mult) {
    var R = G.R, i = R.cur, c = R.co[i], d = R.de, k = pouv(R, i), m = val * mult, v;
    if (d != null) {
      if (R.predit === d) { R.encore = 1; dit(G, nomC(c) + ' avait vu juste : il rejoue'); sert(G, i); }
      if (d === 1) { v = qui(R, 'sauteur')[0]; if (v != null) { R.saut = v; dit(G, nomC(R.co[v]) + ' jouera juste après'); sert(G, v); } v = qui(R, 'ver', i)[0]; if (v != null) { dit(G, nomC(R.co[v]) + ' profite du 1'); bouge(G, v, 1); sert(G, v); finTour(G); return; } }
      if (d === 6) { v = qui(R, 'valet', i)[0]; if (v != null) { dit(G, nomC(R.co[v]) + ' : +2'); bouge(G, v, 2); sert(G, v); } if (k === 'rocher') { c.pts = Math.max(0, c.pts - 1); c.pos = 0; dit(G, nomC(c) + ' retourne au départ'); sert(G, i); finTour(G); return; } }
    }
    qui(R, 'glu', i).forEach(function (j) { m--; sert(G, j); }); if (R.finie) { finTour(G); return; }
    serie(R.co.length).forEach(function (j) { if (a(R, j, 'coach') && R.co[j].pos === c.pos) { m++; sert(G, j); } });
    if (k === 'ballon') m += c.pos < 15 ? 3 : -1; if (k === 'lapin') m += 2; if (k === 'fete') m += ici(R, i).length;
    if (k === 'ballon' || k === 'lapin') sert(G, i);
    bouge(G, i, Math.max(0, m)); if (mult === 2) trebuche(G, i);
    finTour(G);
  }
  function finTour(G) {
    var R = G.R, i = R.cur, c = R.co[i], n = R.co.length, t = 0;
    if (!R.finie && actif(c) && Math.abs(c.pos - R.dep) <= 1) qui(R, 'ralleur').forEach(function (j) { dit(G, nomC(R.co[j]) + ' râle : +2'); bouge(G, j, 2); sert(G, j); });
    var viv = R.co.filter(actif).length;
    if (R.finie || !viv || R.arr.length + viv < 2 && !viv || ++G.R.nt > 400) return finCourse(G);
    if (R.encore && actif(c)) { debut(G); return; }
    if (R.saut != null && actif(R.co[R.saut])) { R.cur = R.saut; debut(G); return; }
    do { R.cur = (R.cur + 1) % n; } while (!actif(R.co[R.cur]) && t++ < n);
    debut(G);
  }
  function finCourse(G) {
    var R = G.R, no = G.roundNo - 1, g = G.seats.map(function () { return 0; });
    R.arr.slice(0, 2).forEach(function (i, r) { g[R.co[i].o] += (r ? ARG : OR)[no]; }); R.co.forEach(function (c) { g[c.o] += c.pts; });
    if (R.arr.length) G.mem.vainq.push(R.co[R.arr[0]].k);
    R.phase = 'over'; G.rounds.push(g); G.totals = G.totals.map(function (t, p) { return t + g[p]; });
    var m = Math.min.apply(null, g), l = serie(G.n).filter(function (p) { return g[p] === m; }); G.mem.der = l[rnd(l.length)];
    G.over = G.roundNo >= 4;
  }
  function act(G, p, x) {
    var R = G.R, i = R.cur, c = R.co[i], l, d;
    if (!x) return false;
    if (R.phase === 'recrute' && x.t === 'prend') {
      l = R.dispo.indexOf(x.k); if (l < 0) return false; R.dispo.splice(l, 1); G.mem.eq[p].push(x.k); R.ordre.shift(); G.note = G.seats[p].name.replace(/[<&]/g, '') + ' recrute ' + CO[x.k].e + ' ' + CO[x.k].n + '.';
      if (R.ordre.length) R.turn = R.ordre[0]; else if (!R.manche2) propose(G, (R.prem + 1) % G.n, 2); else { R.phase = 'aligne'; G.note = ''; } return true;
    }
    if (R.phase === 'aligne' && x.t === 'aligne') {
      l = reste(G, p); if (!x.k || x.k.length !== parCourse(G) || x.k[0] === x.k[1] || x.k.some(function (k) { return l.indexOf(k) < 0; })) return false;
      R.choix[p] = x.k.slice(); if (!attend(G).length) { R.nt = 0; depart(G); } return true;
    }
    if (R.phase === 'prep' && x.t === 'prep') { l = R.prep[0]; if (l.l.indexOf(x.k) < 0) return false; R.co[l.i].k2 = x.k; if (x.k === 'rocher') R.co[l.i].pts = 4; dit(G, nomC(R.co[l.i]) + ' prend le pouvoir : ' + CO[x.k].n); R.prep.shift(); prepare(G); return true; }
    if (R.phase === 'avant') {
      if (x.t === 'lance') { lance(G); return true; }
      if (x.t !== 'pouvoir' || !options(G).some(function (o) { return o.x === x.x; })) return false;
      var k = pouv(R, i); R.agi = 1;
      if (k === 'stratege') { c.pari = x.x; dit(G, nomC(c) + ' parie sur ' + nomC(R.co[x.x])); }
      if (k === 'voyant') { R.predit = x.x; dit(G, nomC(c) + ' annonce ' + x.x); lance(G); return true; }
      if (k === 'hypno') { dit(G, nomC(c) + ' attire ' + nomC(R.co[x.x])); place(G, x.x, c.pos); }
      if (k === 'roue') { dit(G, nomC(c) + ' s\'incruste case ' + x.x); place(G, i, x.x); }
      if (k === 'fan') { var m = Math.min.apply(null, R.co.filter(actif).map(function (z) { return z.pos; })); dit(G, nomC(c) + ' encourage le dernier'); serie(R.co.length).filter(function (j) { return actif(R.co[j]) && R.co[j].pos === m; }).forEach(function (j) { bouge(G, j, 2); }); bouge(G, i, 1); }
      if (k === 'bascule') { d = R.co[x.x].pos; l = c.pos; dit(G, nomC(c) + ' échange sa place avec ' + nomC(R.co[x.x])); R.co[x.x].pos = l; c.pos = d; arrete(G, i); if (actif(R.co[x.x])) arrete(G, x.x); sert(G, i); finTour(G); return true; }
      if (k === 'echasse') { dit(G, nomC(c) + ' avance de 5'); sert(G, i); resout(G, 5, 1); return true; }
      sert(G, i); if (R.finie || !actif(c)) finTour(G); return true;
    }
    if (R.phase === 'de') {
      if (x.t === 'garde') { resout(G, R.de, 1); return true; }
      if (!apres(G).some(function (o) { return o.t === x.t; })) return false;
      if (x.t === 'alchi') { dit(G, nomC(c) + ' transforme en 4'); sert(G, i); resout(G, 4, 1); }
      if (x.t === 'fusee') { dit(G, nomC(c) + ' double !'); sert(G, i); resout(G, R.de, 2); }
      if (x.t === 'relance') { R.relances++; if (pouv(R, i) === 'mage') sert(G, i); else { d = qui(R, 'des', i)[0]; if (pouv(R, i) !== 'des' && d != null) bouge(G, d, 1); sert(G, d == null ? i : d); } if (R.finie || !actif(c)) finTour(G); else { R.phase = 'avant'; lance(G); } }
      return true;
    }
    return false;
  }
  /* ---------- Ordinateur ---------- */
  function mieux(l, niv) { return l.map(function (k) { return [k, CO[k].f + Math.random() * (niv === 1 ? 6 : niv === 2 ? 2 : .8)]; }).sort(function (x, y) { return y[1] - x[1]; }).map(function (x) { return x[0]; }); }
  /* Niveau fort : tout est public pendant la course, il essaie donc chaque choix sur des fins de course simulées. */
  function bot(G, p) {
    var R = G.R, l; if (G.seats[p].bot < 3 || (R.phase !== 'avant' && R.phase !== 'de')) return simple(G, p);
    l = R.phase === 'avant' ? [{ t: 'lance' }].concat(options(G).map(function (o) { return { t: 'pouvoir', x: o.x }; })) : [{ t: 'garde' }].concat(apres(G).map(function (o) { return { t: o.t }; }));
    if (l.length < 2) return l[0];
    var base = JSON.stringify(G), pts = l.map(function () { return 0; }), i;
    for (i = 0; i < 30; i++) l.forEach(function (x, k) {
      var g = JSON.parse(base), n = 0; g.seats.forEach(function (z) { z.bot = 2; }); act(g, p, x);
      while (g.R.phase !== 'over' && n++ < 300) act(g, g.R.turn, simple(g, g.R.turn));
      if (g.R.phase === 'over') g.rounds[g.rounds.length - 1].forEach(function (v, q) { pts[k] += q === p ? v : -v / (g.n - 1); });
    });
    return l[pts.indexOf(Math.max.apply(null, pts))];
  }
  function simple(G, p) {
    var R = G.R, niv = G.seats[p].bot, i = R.cur, c = R.co[i], o, k, b;
    if (R.phase === 'recrute') return { t: 'prend', k: mieux(R.dispo, niv)[0] };
    if (R.phase === 'aligne') { o = mieux(reste(G, p), niv); return { t: 'aligne', k: o.slice(0, parCourse(G)) }; }
    if (R.phase === 'prep') return { t: 'prep', k: mieux(R.prep[0].l, niv)[0] };
    if (R.phase === 'avant') {
      o = options(G); if (!o.length) return { t: 'lance' }; k = pouv(R, i); b = null;
      if (niv === 1 && Math.random() < .3 && k !== 'stratege') return { t: 'lance' };
      if (k === 'stratege') { b = o.slice().sort(function (x, y) { function s(z) { var r = R.co[z.x]; return r.pos + CO[r.k].f * 2 + (z.x === i ? -3 : 0); } return s(y) - s(x); })[0]; }
      if (k === 'voyant') b = o[2 + rnd(4)]; if (k === 'echasse' || k === 'fan') b = o[0]; if (k === 'fan' && R.co.some(function (z, j) { return j !== i && actif(z) && z.o !== p && z.pos >= FIN - 2 && dernier(R, j); })) b = null;
      if (k === 'echasse' && FIN - c.pos < 5 && qui(R, 'arbitre', i).length) b = null;
      if (k === 'hypno') { o = o.filter(function (z) { return R.co[z.x].o !== p && R.co[z.x].pos > c.pos + 1; }).sort(function (x, y) { return R.co[y.x].pos - R.co[x.x].pos; }); b = o[0]; }
      if (k === 'roue') { o = o.filter(function (z) { return z.x > c.pos; }).sort(function (x, y) { return y.x - x.x; }); b = o[0]; }
      if (k === 'bascule') { o = o.filter(function (z) { return R.co[z.x].pos >= c.pos + 4; }).sort(function (x, y) { return R.co[y.x].pos - R.co[x.x].pos; }); b = o[0]; }
      return b ? { t: 'pouvoir', x: b.x } : { t: 'lance' };
    }
    o = apres(G).map(function (z) { return z.t; });
    if (o.indexOf('alchi') >= 0) return { t: 'alchi' };
    if (o.indexOf('fusee') >= 0 && (R.de >= (niv === 1 ? 2 : 4) || c.pos + R.de * 2 >= FIN && c.pos + R.de < FIN)) return { t: 'fusee' };
    if (o.indexOf('relance') >= 0 && R.de <= (pouv(R, i) === 'mage' || pouv(R, i) === 'des' ? 3 : 2) && c.pos + R.de < FIN) return { t: 'relance' };
    return { t: 'garde' };
  }
  return { id: 'coursefolle', nom: 'CourseFolle', format: 1, CO: CO, FIN: FIN, SAUV: SAUV, OR: OR, ARG: ARG, uneManche: false, bots: function (m) { return m === 'solo' ? [1, 2, 3, 4, 5] : [0, 1, 2, 3, 4]; }, botsDefaut: function (m) { return m === 'solo' ? 3 : 2; },
    texteSolo: '2 à 6 joueurs, trois niveaux', texteOnline: 'À deux, avec des ordinateurs en plus si tu veux', options: [{ k: 'piste', titre: 'Pistes', choix: [['alterne', 'Calme puis sauvage'], ['calme', 'Toujours calme']], def: 'alterne', aide: 'La piste sauvage a des cases qui font glisser, trébucher ou gagner un point.' }],
    delai: function (G) { return { recrute: 700, aligne: 200, prep: 900, avant: 1100, de: 900 }[G.R.phase] || 900; },
    newRound: newRound, attend: attend, act: act, bot: bot, reste: reste, pouvoirs: options, apres: apres, parCourse: parCourse, pouv: pouv,
    winners: function (G) { var m = Math.max.apply(null, G.totals); return serie(G.n).filter(function (p) { return G.totals[p] === m; }); } };
});
