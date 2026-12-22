/* Fairness audit drill: new test tables every time. The numbers, answers and working all come from core.js. */
(function () {
  'use strict';
  var U = UI, L = U.link, N = 5, MINS = 10;
  var LEVEL = { 1: 'Accuracy and the hidden gap', 2: 'Two kinds of error' };

  function table(x) {
    return x.level === 2 ? T(['Group', 'Really yes, model said yes', 'Really yes, model said no', 'Really no, model said yes', 'Really no, model said no'], x.groups.map(function (g) { return ['<b>' + g.name + '</b>', g.tp, g.fn, g.fp, g.tn]; }))
      : T(['Group', 'Cases', 'Correct'], x.groups.map(function (g) { return ['<b>' + g.name + '</b>', g.n, g.right]; }));
  }
  PAGES._audit = function () {
    var past = Store.get().drills.filter(function (d) { return d.kind === 'audit'; }).slice(-5).reverse();
    var html = U.head('Fairness audit drill') + '<div id="run"><p>You get the test results of a model for two groups. You calculate four numbers. The numbers change every time, and every answer is a whole number.</p><div class="card"><h2>Choose a level</h2><div class="row"><button type="button" class="btn main" data-level="1">Level 1: accuracy and the hidden gap</button><button type="button" class="btn" data-level="2">Level 2: two kinds of error</button></div><p class="muted small">Five tables, two minutes each. A calculator is fine. Level 2 uses the false positive and false negative rates, which your slide names but does not define.</p></div>' +
      '<div class="card"><h2>The formulas</h2>' + T(['Number', 'Formula'], [['Accuracy', 'correct ÷ all cases in the group'], ['Overall accuracy', 'all correct ÷ all cases, <b>not</b> the middle of the two percentages'], ['Gap below the overall figure', 'overall − weaker group'], ['False negative rate', 'wrong “no” ÷ all who are <b>really yes</b>'], ['False positive rate', 'wrong “yes” ÷ all who are <b>really no</b>']]) + '<p>' + L('topic/11B', 'Notes 11B') + ' · ' + L('walk/audit', 'See one example built step by step') + '</p></div>' +
      (past.length ? '<h2>Your last drills</h2>' + T(['Date', 'Level', 'Numbers right', 'Tables all right'], past.map(function (d) { return [U.date(d.at), LEVEL[d.set] || '', d.a + '/' + d.n, d.b + '/' + N]; })) : '') + '</div>';
    return { title: 'Fairness audit drill', html: html, init: function (m) {
      m.querySelectorAll('[data-level]').forEach(function (b) { b.onclick = function () { run(m.querySelector('#run'), +b.dataset.level); }; });
    } };
  };

  function run(root, level) {
    var r = Core.rng(seedNow()), items = [], k = 0, a = 0, b = 0, done = 0, bad = [], end = Date.now() + MINS * 60000, i;
    for (i = 0; i < N; i++) items.push(Core.auditItem(r, level));
    root.innerHTML = '<div class="timer"><span id="pos"></span><span id="clk"></span></div><div id="item"></div>';
    function tick() { var left = (end - Date.now()) / 1000, c = root.querySelector('#clk'); if (!c) return TIMER.stop(); c.textContent = U.clock(left); root.querySelector('.timer').classList.toggle('low', left < 60); if (left <= 0) finish(true); }
    TIMER.start(tick); tick();
    function show() {
      var x = items[k], parts = Core.auditParts(x); root.querySelector('#pos').textContent = 'Table ' + (k + 1) + ' of ' + N;
      root.querySelector('#item').innerHTML = '<div class="card"><p class="qt">You test ' + x.setting + ' on two groups.</p>' + (x.level === 2 ? '<p>Here “yes” means “' + x.yes + '”.</p>' : '') + table(x) + '</div><div class="card" id="parts">' +
        parts.map(function (p, j) { return '<p><label><b>' + (j + 1) + '. ' + p.label + '</b><br><input class="btn" data-n="' + j + '" inputmode="decimal" autocomplete="off" style="width:120px;text-align:left;margin-top:6px"> ' + p.unit + '</label></p>'; }).join('') + '</div><div class="row"><button type="button" class="btn main" id="chk">Check</button></div><div id="fb" aria-live="polite"></div>';
      var ins = [].slice.call(root.querySelectorAll('[data-n]')); ins[0].focus({ preventScroll: true });
      ins.forEach(function (el, j) { el.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); if (ins[j + 1]) ins[j + 1].focus(); else check(); } }; });
      root.querySelector('#chk').onclick = check;
      function check() {
        var fb = root.querySelector('#fb');
        if (ins.some(function (el) { return !/\d/.test(el.value); })) { fb.innerHTML = '<p class="badbox">Write a number in every box first.</p>'; return; }
        var ok = parts.map(function (p, j) { return Core.numberOk(ins[j].value, p.ans); }), all = ok.every(Boolean);
        ins.forEach(function (el) { el.disabled = true; }); a += ok.filter(Boolean).length; done++; if (all) b++; else bad.push(x);
        root.querySelector('#chk').parentNode.hidden = true;
        fb.innerHTML = '<div class="' + (all ? 'good' : 'badbox') + '"><p>' + parts.map(function (p, j) { return (ok[j] ? '✔ ' : '✘ ') + p.label + ': ' + p.work + ' = <b>' + p.ans + (p.unit === '%' ? '%' : ' ' + p.unit) + '</b>'; }).join('<br>') + '</p><p><b>What it means:</b> ' + Core.auditMeaning(x) + '</p></div><div class="row"><button type="button" class="btn main" id="nx">' + (k + 1 < N ? 'Next table' : 'See your result') + '</button></div>';
        var nb = root.querySelector('#nx'); nb.focus({ preventScroll: true }); nb.scrollIntoView({ block: 'nearest' });
        nb.onclick = function () { k++; if (k < N) { show(); window.scrollTo(0, 0); } else finish(false); };
      }
    }
    function finish(late) {
      TIMER.stop(); Store.set(function (s) { s.drills.push({ at: new Date().toISOString(), kind: 'audit', mode: 'type', set: String(level), a: a, b: b, n: N * 4 }); s.drills = s.drills.slice(-30); });
      root.innerHTML = '<div class="card">' + (late ? '<p class="badbox"><b>Time is up.</b> You finished ' + done + ' of ' + N + ' tables.</p>' : '') + '<div class="grid"><div><p class="stat">' + a + ' / ' + N * 4 + '</p>numbers right</div><div><p class="stat">' + b + ' / ' + N + '</p>tables all right</div></div>' +
        (bad.length ? '<h2>Calculate these again on paper</h2>' + bad.map(function (x) { return table(x) + '<details><summary>Working</summary><p>' + Core.auditParts(x).map(function (p) { return p.label + ': ' + p.work + ' = <b>' + p.ans + '</b>'; }).join('<br>') + '</p></details>'; }).join('') : done ? '<p class="good">No mistakes in the tables you finished.' + (level === 1 ? ' Try level 2.' : '') + '</p>' : '') + '</div><div class="row"><button type="button" class="btn main" id="again">New drill</button>' + L('topic/11B', 'Notes 11B', 'btn') + '</div>';
      root.querySelector('#again').onclick = APP.refresh; window.scrollTo(0, 0);
    }
    show();
  }
})();
