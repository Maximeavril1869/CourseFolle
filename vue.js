/* CourseFolle — affichage. */
(function () {
  'use strict';
  var J = window.Jeu, CO = J.CO;
  function A(a) { return window.Noyau.act(a); } function Se(s) { return window.Noyau.sel(s); }
  function fiche(k, x, at) { var t = at ? 'button' : 'div'; return '<' + t + ' class="fiche ' + (x || '') + '"' + (at || '') + '><span class="em">' + CO[k].e + '</span><span class="tx"><b>' + CO[k].n + '</b><small>' + CO[k].d + '</small></span></' + t + '>'; }
  function rend(c) {
    var G = c.G, R = c.R, me = c.me, S = c.S, o = '', t = '', ac = '', mine = '', h = '', msg, course = R.co.length > 0;
    G.seats.forEach(function (s, p) { if (p !== me) o += '<div class="opp' + (c.attend.indexOf(p) >= 0 ? ' turn' : '') + '"><div class="nm"><span><i class="pt j' + p + '"></i>' + c.nom(p) + '</span><em>' + G.totals[p] + ' pt' + (G.totals[p] > 1 ? 's' : '') + '</em></div><div class="inf">' + (course ? R.co.filter(function (x) { return x.o === p; }).map(function (x) { return CO[x.k].e + ' ' + CO[x.k].n; }).join(', ') : G.mem.eq[p].map(function (k) { return '<span' + (G.mem.use[p].indexOf(k) >= 0 ? ' class="use"' : '') + '>' + CO[k].e + '</span>'; }).join(' ')) + '</div></div>'; });
    if (course) {
      var i; h = '';
      for (i = 0; i <= J.FIN; i++) {
        var lg = Math.floor(i / 6), col = lg % 2 ? 5 - i % 6 : i % 6; if (i === J.FIN) { lg = 5; col = 5; }
        var sp = R.sauv && J.SAUV[i], l = R.co.filter(function (x) { return !x.out && x.pos === i; });
        h += '<div class="cs' + (i === 0 ? ' dep' : i === J.FIN ? ' arr' : '') + (sp ? ' sp' : '') + '" style="grid-row:' + (lg + 1) + ';grid-column:' + (i === J.FIN ? '4 / span 3' : col + 1) + '"><small>' + (i === 0 ? 'Départ' : i === J.FIN ? '🏁 Arrivée' : sp ? (sp === 'x' ? '🪨' : sp === '★' ? '⭐' : (sp > 0 ? '+' : '−') + Math.abs(sp)) : i) + '</small><span class="gens n' + Math.min(4, l.length) + '">' + l.map(function (x) { return '<i class="co j' + x.o + (R.co[R.cur] === x && R.phase !== 'over' ? ' act' : '') + (x.tr ? ' tr' : '') + '">' + CO[x.k].e + '</i>'; }).join('') + '</span></div>';
      }
      t = '';
      if (R.phase !== 'over' && R.cur >= 0) { var cc = R.co[R.cur], k2 = J.pouv(R, R.cur); t += fiche(cc.k, 'seule j' + cc.o) + (k2 !== cc.k && CO[k2] ? '<small class="doux">Pouvoir actuel : ' + CO[k2].n + ', ' + CO[k2].d.toLowerCase() + '</small>' : ''); }
    }
    if (course) t += '<div class="piste">' + h + '</div>';
    if (R.phase === 'recrute') { t = '<div class="fiches">' + R.dispo.map(function (k) { return fiche(k, c.actif ? 'can' : '', c.actif ? A({ t: 'prend', k: k }) : ''); }).join('') + '</div>'; }
    if (R.phase === 'over') msg = 'Course terminée';
    else if (!c.actif) msg = R.phase === 'aligne' ? 'On attend les autres…' : 'Au tour de ' + c.nom(R.turn) + '…';
    else msg = { recrute: 'Recrute un coureur (' + (G.mem.eq[me].length + 1) + ')', aligne: J.parCourse(G) === 2 ? 'Choisis tes 2 coureurs pour cette course' : 'Quel coureur pour cette course ?', prep: 'Choisis un pouvoir', avant: R.cur >= 0 && J.pouv(R, R.cur) === 'voyant' ? 'Annonce ton dé, ou lance sans rien dire' : 'À toi de jouer', de: 'Tu as fait ' + R.de }[R.phase];
    if (me >= 0) {
      if (R.phase === 'aligne') {
        var l2 = S.l || [], q = J.parCourse(G);
        mine = '<div class="fiches">' + (R.choix[me] || J.reste(G, me)).map(function (k) { return fiche(k, (c.actif ? 'can ' : '') + (l2.indexOf(k) >= 0 ? 'choisi' : ''), c.actif ? (q === 1 ? A({ t: 'aligne', k: [k] }) : Se(k)) : ''); }).join('') + '</div>';
        if (c.actif && q === 2) ac = '<button class="btn sun"' + (l2.length === 2 ? '' : ' disabled') + A({ t: 'aligne', k: l2 }) + '>Aligner ces 2 coureurs</button>';
      } else if (!course) mine = '<div class="titreMain">Ton équipe : ' + (G.mem.eq[me].map(function (k) { return CO[k].e + ' ' + CO[k].n; }).join(', ') || 'personne encore') + '</div>';
      else mine = '<div class="titreMain"><i class="pt j' + me + '"></i>' + R.co.filter(function (x) { return x.o === me; }).map(function (x) { return CO[x.k].e + ' ' + CO[x.k].n + (x.pts ? ' (' + x.pts + ' pt' + (x.pts > 1 ? 's' : '') + ')' : '') + (x.out ? ' éliminé' : ''); }).join(', ') + ' · total ' + G.totals[me] + '</div>';
      if (c.actif && R.phase === 'prep') mine = '<div class="fiches">' + R.prep[0].l.map(function (k) { return fiche(k, 'can', A({ t: 'prep', k: k })); }).join('') + '</div>';
      if (c.actif && R.phase === 'avant') ac = '<button class="btn sun"' + A({ t: 'lance' }) + '>Lancer le dé</button>' + J.pouvoirs(G).map(function (x) { var an = x.l.indexOf('Annoncer') === 0; return '<button class="btn ghost' + (an ? ' an' : '') + '"' + A({ t: 'pouvoir', x: x.x }) + '>' + (an ? '= ' + x.x : x.l) + '</button>'; }).join('');
      if (c.actif && R.phase === 'de') ac = '<button class="btn sun"' + A({ t: 'garde' }) + '>Avancer de ' + R.de + '</button>' + J.apres(G).map(function (x) { return '<button class="btn ghost"' + A({ t: x.t }) + '>' + x.l + '</button>'; }).join('');
    }
    var no = G.roundNo - 1;
    return { titre: 'Course ' + G.roundNo + ' sur 4', sous: (R.sauv ? 'Piste sauvage' : 'Piste calme') + ' · 1er ' + J.OR[no] + ' pts, 2e ' + J.ARG[no] + ' pt' + (J.ARG[no] > 1 ? 's' : ''), opps: o, table: t, msg: msg, mine: mine, actions: ac,
      bilan: R.phase === 'over' ? '<ul>' + R.arr.slice(0, 2).map(function (i, r) { var x = R.co[i]; return '<li>' + (r ? '🥈 ' : '🥇 ') + CO[x.k].e + ' ' + CO[x.k].n + ' (' + c.nom(x.o) + ')</li>'; }).join('') + '</ul>' : '' };
  }
  window.Vue = { rend: rend, sel: function (S, s) { S.l = S.l || []; var i = S.l.indexOf(s); if (i >= 0) S.l.splice(i, 1); else { S.l.push(s); if (S.l.length > 2) S.l.shift(); } },
    hero: function () { return '<span class="defile">🚀 🐘 🐇 🥚 🦩</span>'; },
    regles: '<h4>But</h4><p>Marquer le plus de points en quatre courses. Seuls les deux premiers de chaque course marquent, et les dernières courses valent plus.</p><h4>Recrutement</h4><p>Chacun recrute quatre coureurs, un à la fois, l\'ordre s\'inversant à chaque passage. Un coureur ne court qu\'une fois.</p><h4>Une course</h4><p>Lance le dé et avance d\'autant. Les pouvoirs font le reste. La course s\'arrête dès que deux coureurs ont franchi l\'arrivée.</p><ul><li><b>Trébucher</b> : au prochain tour, le coureur se relève au lieu d\'avancer.</li><li><b>Dépasser</b> : passer devant quelqu\'un, sans s\'arrêter sur sa case.</li></ul><h4>À deux</h4><p>Chacun recrute huit coureurs et en aligne deux par course.</p><h4>Les 36 coureurs</h4><ul>' + Object.keys(CO).map(function (k) { return '<li>' + CO[k].e + ' <b>' + CO[k].n + '</b> : ' + CO[k].d.charAt(0).toLowerCase() + CO[k].d.slice(1) + '.</li>'; }).join('') + '</ul>' };
})();
