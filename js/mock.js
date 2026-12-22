/* Timed mock exam: set, sit, mark, review. The paper itself is made and scored in core.js. */
(function () {
  'use strict';
  var U = UI, L = U.link;
  function parts(mock) { var o = []; mock.theory.forEach(function (t, i) { o.push({ key: i + 'a', n: i + 1, part: 'a', q: U.byId[t.a] }, { key: i + 'b', n: i + 1, part: 'b', q: U.byId[t.b] }); }); return o; }
  function usable(mock) { return parts(mock).every(function (p) { return p.q; }); } // a saved paper may name a question that was later renamed

  PAGES.mock = function () {
    var s = Store.get();
    if (s.live && usable(s.live.mock)) return sit();
    var html = U.head('Mock exam') + '<p>Sit it in one go, with no notes. The questions change every time.</p><div class="flag"><b>The real format is not announced.</b> Your materials say only that the final exam is worth 70% of the course. So this mock mixes short objective questions with written questions, and comes in two lengths. Change your practice when your lecturer says more.</div><div class="grid">';
    ['short', 'long'].forEach(function (k) {
      var m = Core.MOCKS[k], marks = m.obj + m.theory * 15;
      html += '<div class="card"><h2>' + m.name + '</h2><p class="stat">' + m.mins + ' min</p><p>' + m.obj + ' objective questions, 1 mark each.<br>' + m.theory + ' written ' + (m.theory > 1 ? 'questions' : 'question') + ', 15 marks each: part (a) 5, part (b) 10.<br><b>' + marks + ' marks in total.</b></p><button type="button" class="btn main" data-start="' + k + '">Start the ' + k + ' paper</button></div>';
    });
    html += '</div><p class="muted small">So far the papers draw on Sessions ' + DB.sessions.filter(function (x) { return x.ready; }).map(function (x) { return x.id; }).join(', ') + ' only. More sessions join as they are added.</p>';
    if (s.mocks.length) html += '<h2>Your past papers</h2>' + T(['Date', 'Paper', 'Objective', 'Written', 'Score', 'Review'], s.mocks.map(function (x, i) { return [U.date(x.at), Core.MOCKS[x.mock.mode].name, x.score.obj + '/' + x.mock.obj.length, x.marked ? x.score.theory + '/' + (x.mock.total - x.mock.obj.length) : 'Not marked yet', x.marked ? x.score.pct + '%' : '–', L('review/' + i, 'Open')]; }).reverse());
    return { title: 'Mock exam', html: html, init: function (m) {
      m.querySelectorAll('[data-start]').forEach(function (b) { b.onclick = function () {
        var mock = Core.makeMock(DB, b.dataset.start, seedNow(), Store.get().seen), now = Date.now();
        Store.set(function (x) { x.live = { mock: mock, ans: { obj: [], text: {} }, start: now, end: now + mock.mins * 60000 }; }); APP.refresh(); window.scrollTo(0, 0);
      }; });
    } };
  };

  function sit() {
    var live = Store.get().live, mock = live.mock, html = '<h1>' + Core.MOCKS[mock.mode].name + '</h1><div class="timer"><span id="cnt"></span><span id="clk"></span></div><h2>Section A: objective questions (' + mock.obj.length + ' marks)</h2><p>Choose one answer for each. You can change your mind until you hand in.</p>';
    mock.obj.forEach(function (d, i) {
      html += '<fieldset class="card" data-o="' + i + '"><legend class="qt">' + (i + 1) + '. ' + U.esc(d.q) + '</legend><div class="opts">' + d.opts.map(function (o, j) { var on = live.ans.obj[i] === j; return '<button type="button" class="opt' + (on ? ' sel' : '') + '" aria-pressed="' + on + '" data-i="' + j + '"><span class="l">' + 'ABCD'[j] + '</span><span>' + U.esc(o.t) + '</span></button>'; }).join('') + '</div></fieldset>';
    });
    html += '<h2>Section B: written questions (' + (mock.total - mock.obj.length) + ' marks)</h2><p>Name the Act and the section wherever you can.</p>';
    parts(mock).forEach(function (p) {
      html += '<div class="card"><p class="muted">Question ' + p.n + ' (' + p.part + '), ' + Core.marksOf(p.q) + ' marks</p><p class="qt">' + p.q.text + '</p><textarea data-t="' + p.key + '" aria-label="Your answer to question ' + p.n + p.part + '">' + U.esc(live.ans.text[p.key] || '') + '</textarea></div>';
    });
    html += '<div class="row"><button type="button" class="btn main" id="hand">Hand in</button><button type="button" class="btn" id="quit">Cancel this paper</button></div><div id="ask" aria-live="polite"></div>';
    return { title: 'Mock exam in progress', html: html, init: function (m) {
      function count() { var n = mock.obj.filter(function (_, i) { return live.ans.obj[i] != null; }).length, w = parts(mock), k = w.filter(function (p) { return (live.ans.text[p.key] || '').trim(); }).length; m.querySelector('#cnt').textContent = 'Answered ' + n + '/' + mock.obj.length + ', written ' + k + '/' + w.length; return (mock.obj.length - n) + (w.length - k); }
      function save() { Store.set(function (s) { if (s.live) s.live.ans = live.ans; }); count(); }
      function tick() {
        var left = (live.end - Date.now()) / 1000, c = m.querySelector('#clk'); if (!c) return TIMER.stop();
        c.textContent = U.clock(left); m.querySelector('.timer').classList.toggle('low', left < 300); if (left <= 0) hand(true);
      }
      function hand(late) {
        TIMER.stop(); var score = Core.scoreMock(mock, { obj: live.ans.obj, theory: {} }), at;
        mock.obj.forEach(function (d, i) { U.logMcq(d.id, live.ans.obj[i] != null && d.opts[live.ans.obj[i]].ok); });
        Store.set(function (s) {
          parts(mock).forEach(function (p) { s.seen[p.q.id] = 1; });
          s.mocks.push({ at: new Date().toISOString(), mock: mock, ans: live.ans, ticks: {}, score: score, marked: false, late: !!late, used: Math.round((Math.min(Date.now(), live.end) - live.start) / 60000) });
          s.mocks = s.mocks.slice(-12); s.live = null; at = s.mocks.length - 1;
        });
        location.hash = '#/review/' + at;
      }
      m.querySelectorAll('[data-o]').forEach(function (f) { f.querySelectorAll('.opt').forEach(function (b) { b.onclick = function () { live.ans.obj[+f.dataset.o] = +b.dataset.i; f.querySelectorAll('.opt').forEach(function (x) { x.classList.toggle('sel', x === b); x.setAttribute('aria-pressed', x === b); }); save(); }; }); });
      m.querySelectorAll('[data-t]').forEach(function (t) { t.oninput = function () { live.ans.text[t.dataset.t] = t.value; save(); }; });
      function confirmBox(text, yes, fn) { var a = m.querySelector('#ask'); a.innerHTML = '<div class="card"><p>' + text + '</p><div class="row"><button type="button" class="btn main" id="yes">' + yes + '</button><button type="button" class="btn" id="no">Keep working</button></div></div>'; a.querySelector('#yes').onclick = fn; a.querySelector('#no').onclick = function () { a.innerHTML = ''; }; a.querySelector('#yes').focus(); a.scrollIntoView({ block: 'nearest' }); }
      m.querySelector('#hand').onclick = function () { var n = count(); confirmBox(n ? 'You have <b>' + n + '</b> unanswered ' + (n > 1 ? 'parts' : 'part') + '. Hand in anyway?' : 'Everything is answered. Hand in now?', 'Hand in', function () { hand(false); }); };
      m.querySelector('#quit').onclick = function () { confirmBox('Cancel this paper? Your answers in it will be lost.', 'Cancel the paper', function () { TIMER.stop(); Store.set(function (s) { s.live = null; }); APP.refresh(); window.scrollTo(0, 0); }); };
      count(); TIMER.start(tick); tick();
    } };
  }

  PAGES.review = function (n) {
    var rec = Store.get().mocks[+n]; if (!rec || !usable(rec.mock)) return null;
    var mock = rec.mock, ps = parts(mock), top = {}, i;
    mock.obj.forEach(function (d, k) { var t = top[d.topic] || (top[d.topic] = [0, 0]); t[1]++; if (rec.ans.obj[k] != null && d.opts[rec.ans.obj[k]].ok) t[0]++; });
    var html = U.head('Review: ' + Core.MOCKS[mock.mode].name, null, L('mock', 'Mock exam') + ' › ' + U.date(rec.at)) + '<div class="card" id="score" aria-live="polite"></div>' +
      (rec.late ? '<p class="badbox">Time ran out, so the paper was handed in for you.</p>' : '<p class="muted">You used ' + rec.used + ' of ' + mock.mins + ' minutes.</p>') +
      '<h2>Objective marks by topic</h2>' + T(['Topic', 'Marks', 'Next step'], Object.keys(top).sort().map(function (t) { return [t + ' ' + U.topic[t].title, top[t][0] + '/' + top[t][1], top[t][0] < top[t][1] ? L('topic/' + t, 'Read the notes') : 'Good']; })) +
      '<h2>Section B: mark your written answers</h2><p>Tick every point that your answer makes. The score at the top changes as you tick.</p>';
    ps.forEach(function (p) {
      html += '<div class="card" data-p="' + p.key + '"><p class="muted">Question ' + p.n + ' (' + p.part + '), ' + Core.marksOf(p.q) + ' marks</p><p class="qt">' + p.q.text + '</p><p><b>Your answer</b></p><p style="white-space:pre-wrap">' + (U.esc((rec.ans.text[p.key] || '').trim()) || '<span class="muted">No answer written.</span>') + '</p><p><b>Model answer</b></p>' + U.markRows(p.q, rec.ticks[p.key]) + '<p class="stat" data-sum></p>' + L('q/' + p.q.id, 'Full lesson for this question') + '</div>';
    });
    html += '<div class="row"><button type="button" class="btn main" id="done">' + (rec.marked ? 'Marking saved' : 'I have finished marking') + '</button></div><p class="muted small">The split into marks is this site’s suggestion. Your lecturer has not published a marking scheme.</p><h2>Section A: every question</h2>';
    for (i = 0; i < mock.obj.length; i++) html += '<div class="card" data-r="' + i + '"><p class="qt">' + (i + 1) + '. ' + U.esc(mock.obj[i].q) + '</p>' + (rec.ans.obj[i] == null ? '<p class="badbox">You left this one blank.</p>' : '') + U.optionsHtml(mock.obj[i]) + '</div>';
    html += '<div class="row">' + L('mock', 'Back to mock exams', 'btn main') + '</div>';
    return { title: 'Mock review', html: html, init: function (m) {
      function marks() { var o = {}; ps.forEach(function (p) { o[p.key] = U.sumTicks(p.q, rec.ticks[p.key]); }); return o; }
      function draw() {
        var t = marks(), s = Core.scoreMock(mock, { obj: rec.ans.obj, theory: t }); rec.score = s;
        m.querySelector('#score').innerHTML = '<div class="grid"><div><p class="stat">' + s.obj + ' / ' + mock.obj.length + '</p>objective</div><div><p class="stat">' + (rec.marked ? s.theory + ' / ' + (mock.total - mock.obj.length) : '…') + '</p>written' + (rec.marked ? '' : ', mark it below') + '</div><div><p class="stat">' + (rec.marked ? s.got + ' / ' + mock.total + ' (' + s.pct + '%)' : '…') + '</p>total</div></div>';
        ps.forEach(function (p) { m.querySelector('[data-p="' + p.key + '"] [data-sum]').textContent = t[p.key] + ' / ' + Core.marksOf(p.q); });
      }
      function save() { Store.set(function (x) { x.mocks[+n] = rec; }); }
      m.querySelectorAll('[data-r]').forEach(function (b) { var k = +b.dataset.r; U.reveal(b, mock.obj[k], rec.ans.obj[k] == null ? -1 : rec.ans.obj[k]); if (rec.ans.obj[k] == null) b.querySelector('.fb p').className = ''; });
      m.querySelectorAll('[data-p] input').forEach(function (c) { c.onchange = function () { var key = c.closest('[data-p]').dataset.p; (rec.ticks[key] = rec.ticks[key] || {})[c.dataset.m] = c.checked; rec.marked = true; draw(); save(); }; });
      m.querySelector('#done').onclick = function () { rec.marked = true; draw(); save(); this.textContent = 'Marking saved'; window.scrollTo(0, 0); };
      draw();
    } };
  };
})();
