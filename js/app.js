/* Dashboard, guide, look-up pages, menu, search and routing. */
var APP = (function () {
  'use strict';
  var U = UI, L = U.link, main = document.getElementById('main'), side = document.getElementById('side'), pop = document.getElementById('pop'), menuBtn = document.getElementById('menuBtn');

  function examDays() { var e = Store.get().exam; if (!e) return null; var p = e.split('-'); return Core.daysBetween(new Date(), new Date(+p[0], p[1] - 1, +p[2])); }
  function examBox(onGuide) {
    var d = examDays(), e = Store.get().exam;
    return '<div class="card"><h2>Exam date</h2>' + (d == null ? '<p>Your materials say “end of semester”, with no date. Add it when the timetable comes out, and the study plan will follow it.</p>' : '<p class="stat">' + (d > 1 ? d + ' days to go' : d === 1 ? 'Tomorrow' : d === 0 ? 'Today. Good luck!' : 'This date has passed') + '</p>') +
      '<div class="row"><label>Date <input type="date" id="exam" value="' + U.esc(e) + '"></label>' + (d > 0 && !onGuide ? L('guide', 'See the study plan', 'btn') : '') + '</div></div>';
  }
  function bindExam(m) { var i = m.querySelector('#exam'); if (i) i.onchange = function () { Store.set(function (s) { s.exam = i.value; }); refresh(); }; }
  function labelOf(route) { // words for a saved link
    var p = route.split('/'), id = p[1];
    return p[0] === 'q' && U.byId[id] ? U.byId[id].title : p[0] === 'topic' && U.topic[id] ? id + ' ' + U.topic[id].title : p[0] === 'walk' && U.walk[id] ? U.walk[id].title : route === 'law' ? 'Law table' : route === 'theory' ? 'Ideas sheet' : null;
  }

  // ---- dashboard ----
  PAGES[''] = function () {
    var s = Store.get(), tops = DB.topics, prog = tops.map(function (t) { return U.topicProgress(t.id); });
    var all = Math.round(prog.reduce(function (x, p) { return x + p.pct; }, 0) / tops.length), next = U.nextTopic(), html = U.head('CSM 265: study dashboard');
    html += '<p>Learn computing ethics, law and professional practice from zero, one topic at a time.</p>';
    if (s.live) html += '<div class="flag"><b>You have a mock exam in progress.</b> ' + L('mock', 'Go back to it') + '</div>';
    html += '<div class="row">' + (next ? L('topic/' + next.id, (prog[tops.indexOf(next)].read ? 'Continue: ' : 'Start: ') + next.id + ' ' + next.title, 'btn main') : L('mock', 'All topics passed. Sit a mock exam', 'btn main')) + (s.last && labelOf(s.last) && !(next && s.last === 'topic/' + next.id) ? L(s.last, 'Resume: ' + labelOf(s.last), 'btn') : '') + '</div>';
    var ms = s.mocks.filter(function (x) { return x.marked; }), lastM = ms[ms.length - 1], done = DB.questions.filter(function (q) { return s.q[q.id]; }).length;
    html += '<div class="grid"><div class="card"><p class="stat">' + all + '%</p>of all topics' + U.bar(all) + '</div><div class="card"><p class="stat">' + done + ' / ' + DB.questions.length + '</p>lessons done</div><div class="card"><p class="stat">' + (lastM ? lastM.score.pct + '%' : '–') + '</p>last mock exam</div></div>' + examBox();
    html += '<h2>Your topics</h2><ul class="list">' + tops.map(function (t, i) { return '<li>' + L('topic/' + t.id, '<b>' + t.id + ' ' + t.title + '</b> ' + (prog[i].pass ? '<span class="pill ok">✔ Passed</span>' : '') + U.bar(prog[i].pct) + '<span class="muted small">' + prog[i].lessons + ' of ' + prog[i].of + ' lessons</span>', 'item') + '</li>'; }).join('') + '</ul>';
    var weak = tops.map(function (t) { return { t: t, a: U.accuracyOf(t.id) }; }).filter(function (x) { return x.a.n >= 4 && x.a.pct < 75; }).sort(function (a, b) { return a.a.pct - b.a.pct; });
    var miss = DB.mcqs.filter(function (m) { return s.mcq[m.id] && !s.mcq[m.id].last; }).length;
    html += '<h2>Work on these</h2>' + (weak.length || miss ? '<ul>' + weak.map(function (x) { return '<li>' + L('topic/' + x.t.id, x.t.id + ' ' + x.t.title) + ': ' + x.a.pct + '% right so far</li>'; }).join('') + (miss ? '<li>' + L('quiz/weak', 'Try again the ' + miss + ' objective ' + (miss > 1 ? 'questions' : 'question') + ' you missed') + '</li>' : '') + '</ul>' : '<p class="muted">Your weak spots appear here after a few quizzes.</p>');
    html += '<h2>Your data</h2><details><summary>Where your progress is saved, and how to delete it</summary><p>Your progress is saved in this browser only. Nothing is sent anywhere. It will not appear on another phone or computer, and clearing your browser data deletes it.</p><div class="row"><button type="button" class="btn" id="reset">Delete my progress</button></div><div id="rask"></div></details>';
    return { title: 'Dashboard', html: html, init: function (m) {
      bindExam(m);
      m.querySelector('#reset').onclick = function () { var b = m.querySelector('#rask'); b.innerHTML = '<p>Delete all answers, scores and bookmarks? This cannot be undone.</p><div class="row"><button type="button" class="btn main" id="ry">Delete everything</button><button type="button" class="btn" id="rn">Keep it</button></div>'; b.querySelector('#ry').onclick = function () { Store.reset(); refresh(); }; b.querySelector('#rn').onclick = function () { b.innerHTML = ''; }; };
    } };
  };

  function dayName(start, n) { var x = new Date(start); x.setDate(x.getDate() + n - 1); return x.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); }

  // ---- guide ----
  PAGES.guide = function () {
    var d = examDays(), html = U.head('Exam guide', null), n = DB.questions.length;
    html += '<h2>What we know about the exam</h2>' + T(['Part', 'Worth', 'Notes'], [['Final examination', '<b>70%</b>', 'At the end of the semester. The date, length and format are not in the materials.'], ['Mid-semester examination', '15%', 'The outline places it around weeks 7 and 8.'], ['Quizzes, assignments and lab sessions', '15%', '']]) +
      '<p class="muted small">Source: course outline, Assessment.</p><div class="flag"><b>No marking rules were given.</b> Marks on this site are suggestions: usually 1 mark per clear point in a short question, and 2 per developed point in a discussion. If your lecturer gives rules, follow those.</div>';
    html += '<h2>What the exam covers</h2><p>There are slides for 12 sessions. All of them can be examined.</p>' + T(['Session', 'Topics', 'On this site'], DB.sessions.slice().sort(function (a, b) { return a.id - b.id; }).map(function (s) { return [s.id + '. ' + s.title, s.about, s.ready ? '<span class="pill ok">Ready</span>' : '<span class="pill">Batch ' + s.batch + '</span>']; }));
    var gap = DB.outlineOnly; html += '<h2>Week ' + gap.week + ' of the outline has no slides</h2><div class="flag"><b>Something is missing in the materials.</b> The course outline lists a last week, “' + gap.title + '”. No slides for it were in the folder. So this site has no lecturer’s questions about it, and no lessons. Ask your lecturer whether it will be examined.</div><p>Until then, know what its subjects mean:</p>' + T(['Subject', 'In plain words', 'Nearest practice here'], gap.items.map(function (x) { return ['<b>' + x[0] + '</b>', x[1], x[2]]; })) + ADDED('The subjects are from the outline. The plain words are not. For model cards and datasheets they follow summaries of the two papers that the outline names: Mitchell and others (2019), and Gebru and others (2021).');
    html += '<h2>What the lecturer’s questions usually ask</h2><p>There were no past papers in the materials. So this section looks at the 153 questions and activities on the slides. Almost every session follows the same pattern:</p>' + T(['Type', 'How many', 'What it wants from you'], [
      ['Practice questions', '53', 'A short case. Name the rule, apply it to the facts, give the next step.'],
      ['Discussion questions', '54', '“Argue both sides”, “evaluate”, “discuss”. Two reasons for, two against, then a judgement.'],
      ['Activities', '35', 'Build something: a table, a policy, a checklist, a memo.'],
      ['Case essays', '11', 'Thesis, two arguments, an objection, a reply, a conclusion.']]) +
      '<p>If past papers turn up, they can be added to the question bank.</p>';
    html += '<h2>How to answer each type</h2><div class="card"><h3>A short case (law)</h3><ol class="steps"><li><b>Rule:</b> name the Act and the section.</li><li><b>Reason:</b> say which fact in the story triggers it.</li><li><b>Result:</b> criminal, civil or regulatory?</li><li><b>Next step:</b> what should the person do now?</li></ol></div><div class="card"><h3>A discussion or essay</h3><ol class="steps"><li><b>Answer first.</b> One sentence that takes a position.</li><li><b>Two reasons</b> for it, each with a law, a code or an example.</li><li><b>The best objection.</b> Make it strong.</li><li><b>Your reply</b> to it.</li><li><b>Close</b> with a condition: “This holds only if…”</li></ol></div>';
    html += '<h2>Your study plan</h2>' + examBox(true);
    if (d > 0) {
      var span = Math.min(d, 28), plan = Core.studyPlan(DB.topics, span), start = new Date(); start.setDate(start.getDate() + (d - span));
      if (d > span) html += '<p>You have time. Read each topic once before then. The plan below is for the last ' + span + ' days.</p>';
      html += T(['Date', 'What to do'], plan.map(function (p) { return [dayName(start, p.day) + (p.to > p.day ? ' to ' + dayName(start, p.to) : ''), p.mock ? 'Mock exam or a drill, then repeat what you missed: ' + L('mock', 'mock') + ', ' + L('drill/law', 'law drill') + ', ' + L('drill/theory', 'ideas drill') + ', ' + L('drill/audit', 'fairness audit drill') + ', ' + L('quiz/weak', 'missed questions') : p.topics.map(function (t) { return L('topic/' + t.id, t.id + ' ' + t.title); }).join('<br>')]; })) + '<p class="muted small">The plan covers all the topics of the 12 sessions, in order.</p>';
    } else html += '<p>With a date, this page builds a day-by-day plan. Without one, use this order: read the notes, do the lessons, pass the test, then move on. Keep the last quarter of your time for mock exams.</p>';
    html += '<h2>Three things to know about this course’s materials</h2><ul><li>Old citations are still in the outline. Use section 94 for unlawful access, not section 66. ' + L('q/s8-a5', 'See why') + '.</li><li>Many slides say “to check”. Do not quote a fine or prison term unless your lecturer confirms it.</li><li>A few slides contradict each other. ' + L('issues', 'See the full list') + '.</li></ul><p class="muted small">This is an unofficial study site for revision. It is not legal advice.</p>';
    return { title: 'Exam guide', html: html, init: bindExam };
  };

  // ---- look-up pages ----
  PAGES.glossary = function () {
    var a = DB.terms.slice().sort(function (x, y) { return x.t.localeCompare(y.t, 'en', { sensitivity: 'base' }); });
    return { title: 'Glossary', html: U.head('Glossary') + '<p><input id="gf" class="btn" type="search" style="width:100%;text-align:left" placeholder="Filter ' + a.length + ' terms…" aria-label="Filter the glossary"></p><dl id="gl">' + a.map(function (t) { return '<div class="card" data-g="' + U.esc((t.t + ' ' + t.d).toLowerCase()) + '"><dt><b>' + t.t + '</b> ' + L('topic/' + t.topic, t.topic, 'small') + '</dt><dd style="margin:4px 0 0">' + t.d + (t.added ? '<br><span class="muted small">' + t.added + '</span>' : '') + '</dd></div>'; }).join('') + '</dl><p id="gn" class="muted" hidden>No term matches.</p>', init: function (m) {
      m.querySelector('#gf').oninput = function () { var v = this.value.toLowerCase().trim(), n = 0; m.querySelectorAll('[data-g]').forEach(function (c) { var on = c.dataset.g.indexOf(v) >= 0; c.hidden = !on; if (on) n++; }); m.querySelector('#gn').hidden = n > 0; };
    } };
  };
  PAGES.bookmarks = function () {
    var keys = Object.keys(Store.get().marks).filter(function (k) { return Store.get().marks[k] && labelOf(k); });
    return { title: 'Bookmarks', html: U.head('Bookmarks') + (keys.length ? '<ul class="list">' + keys.map(function (k) { return '<li>' + L(k, '<b>' + labelOf(k) + '</b><br><span class="muted small">' + ({ q: 'Lesson', topic: 'Topic notes', walk: 'Step by step', law: 'Table', theory: 'Table' })[k.split('/')[0]] + '</span>', 'item') + '</li>'; }).join('') + '</ul>' : '<div class="card"><p>Nothing here yet. Tap the ☆ at the top of a topic or lesson to keep it here.</p></div>') };
  };
  PAGES.issues = function () {
    return { title: 'Problems in the materials', html: U.head('Problems in the materials') + '<p>These are places where the slides or outline contradict each other, leave something out, or differ from the law itself. Nothing was corrected silently.</p>' + DB.issues.slice().sort(function (a, b) { return a.s - b.s; }).map(function (x) { return '<div class="card"><p class="muted small">' + x.where + '</p><p><b>What is wrong:</b> ' + x.what + '</p><p><b>What this site does:</b> ' + x.did + '</p>' + (x.ref ? L('q/' + x.ref, 'See the lesson') : '') + '</div>'; }).join('') + '<h2>What could not be checked</h2><ul><li>The full text of Act 843, Act 1038 and Act 772 could not be opened. Their sections are taught from the headings and descriptions on your slides.</li><li>The ACM Code of Ethics could not be opened on its own website. Its points are quoted as they appear on your slides.</li><li>The text of a code of conduct of IIPGH was not found. What the slides leave out about the BCS Code comes from published copies and pages, and is labelled as added.</li><li>The Whistleblower Act, 2006 (Act 720) is not on your slides. The added notes about it rest on published summaries, not on the full text.</li><li>Technology transfer: the GIPA Act, 2026 (Act 1173) was not read. The five-year period comes from a law firm’s guide to it.</li><li>The timetable of the EU AI Act changed in July 2026. The new date comes from a law firm’s summary, and not from the regulation itself.</li></ul><h2>What was read in published copies</h2><ul><li>Acts 690, 657 and 664 (the sections used in Sessions 9 and 10), sections 124, 172 and 173 of Act 29, and Article 18(2) of the Constitution.</li><li>The IEEE Code of Ethics of 2020, on the website of an IEEE society.</li><li>Section 29(2) of Act 29, on ignorance of the law, only in published extracts.</li><li>Maslow’s article of 1943, for the added note in topic 3B.</li><li>The Free Software Foundation’s list of licences, and Annex III of the EU AI Act on the European Commission’s website.</li></ul>' };
  };
  var INDEX = null;
  function index() {
    if (INDEX) return INDEX; INDEX = [];
    DB.topics.forEach(function (t) { t.sections.forEach(function (s) { INDEX.push({ href: 'topic/' + t.id, kind: 'Notes ' + t.id, title: s.h, body: t.title + ' ' + s.body }); }); });
    DB.questions.forEach(function (q) { INDEX.push({ href: 'q/' + q.id, kind: 'Lesson', title: q.title, body: [q.text, q.ask, q.idea, q.steps.join(' '), q.model.map(function (p) { return p[1]; }).join(' '), q.tip].join(' ') }); });
    DB.laws.forEach(function (l) { INDEX.push({ href: 'law', kind: 'Law', title: Core.lawLabel(l) + ': ' + l.head, body: l.why + ' section ' + l.sec }); });
    DB.ideas.forEach(function (x) { INDEX.push({ href: 'theory', kind: 'Ideas sheet', title: x.name, body: x.why + ' ' + x.fix }); });
    DB.terms.forEach(function (t) { INDEX.push({ href: 'topic/' + t.topic, kind: 'Term', title: t.t, body: t.d }); });
    DB.walks.forEach(function (w) { INDEX.push({ href: 'walk/' + w.id, kind: 'Step by step', title: w.title, body: w.story }); });
    return INDEX;
  }
  PAGES.search = function (q) {
    q = q || ''; var hits = Core.search(index(), q), shown = hits.slice(0, 40);
    return { title: 'Search', html: U.head('Search') + '<p>' + (q ? (hits.length ? hits.length + (hits.length === 1 ? ' result' : ' results') : 'Nothing found') + ' for “' + U.esc(q) + '”.' : 'Type a word in the box at the top.') + '</p>' + (q && !hits.length ? '<div class="card"><p>Try one word, such as “consent”, or a section, such as “s.94”.</p></div>' : '') + '<ul class="list">' + shown.map(function (h) { var b = U.plain(h.body); return '<li>' + L(h.href, '<span class="pill">' + h.kind + '</span> <b>' + h.title + '</b><br><span class="muted small">' + b.slice(0, 140) + (b.length > 140 ? '…' : '') + '</span>', 'item') + '</li>'; }).join('') + '</ul>' + (hits.length > 40 ? '<p class="muted">Showing the first 40. Add a word to narrow it down.</p>' : '') };
  };

  // ---- menu ----
  function nav() {
    var here = location.hash.replace(/^#\/?/, '');
    function a(h, t, n) { var on = h === '' ? here === '' : here === h || here.indexOf(h + '/') === 0; return '<a href="#/' + h + '"' + (on ? ' class="on" aria-current="page"' : '') + '><span>' + t + '</span>' + (n ? '<span class="n">' + n + '</span>' : '') + '</a>'; }
    side.innerHTML = a('', 'Dashboard') + a('guide', 'Exam guide') + a('path', 'Checklist') + '<h2>Practise</h2>' + a('bank', 'Question bank') + a('quiz/all', 'Mixed quiz') + a('drill/law', 'Law drill') + a('drill/theory', 'Ideas drill') + a('drill/audit', 'Fairness audit drill') + a('walks', 'Step by step') + a('mock', 'Mock exam', Store.get().live ? 'in progress' : '') +
      DB.sessions.filter(function (s) { return s.ready; }).map(function (s) { return '<h2>Session ' + s.id + '</h2>' + DB.topics.filter(function (t) { return t.session === s.id; }).map(function (t) { var p = U.topicProgress(t.id); return a('topic/' + t.id, t.id + ' ' + t.title, p.pass ? '✔' : p.pct ? p.pct + '%' : ''); }).join(''); }).join('') +
      '<h2>Look up</h2>' + a('law', 'Law table') + a('theory', 'Ideas sheet') + a('glossary', 'Glossary') + a('bookmarks', 'Bookmarks') + a('issues', 'Problems in the materials');
  }
  function menu(open) { side.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); }

  // ---- routing ----
  function render(keep) {
    TIMER.stop(); hidePop(); menu(false);
    var parts = location.hash.replace(/^#\/?/, '').split('/').map(function (x) { try { return decodeURIComponent(x); } catch (e) { return x; } }), fn = Object.prototype.hasOwnProperty.call(PAGES, parts[0]) && parts[0][0] !== '_' ? PAGES[parts[0]] : null, page = fn && fn.apply(null, parts.slice(1));
    if (!page) page = { title: 'Page not found', html: U.head('Page not found') + '<div class="card"><p>This link does not lead anywhere. The page may have been renamed.</p>' + L('', 'Go to the dashboard', 'btn main') + '</div>' };
    document.title = page.title + ' · CSM 265 Tutor'; main.innerHTML = page.html; if (page.init) page.init(main); nav();
    if (!keep) { window.scrollTo(0, 0); main.focus({ preventScroll: true }); }
  }
  function refresh() { render(true); }

  // ---- things that work on every page ----
  function hidePop() { pop.hidden = true; }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-term]'), st = e.target.closest('[data-star]'), op = e.target.closest('[data-open]');
    if (t) { e.preventDefault(); var x = U.term(t.dataset.term); pop.innerHTML = '<b>' + x.t + '</b><br>' + x.d; pop.hidden = false; return; }
    if (!e.target.closest('#pop')) hidePop();
    if (st) { Store.set(function (s) { if (s.marks[st.dataset.star]) delete s.marks[st.dataset.star]; else s.marks[st.dataset.star] = 1; }); st.outerHTML = U.star(st.dataset.star); return; }
    if (op) { Store.set(function (s) { (s.stage[op.dataset.open] = s.stage[op.dataset.open] || {}).open = 1; }); location.hash === '#/topic/' + op.dataset.open ? refresh() : (location.hash = '#/topic/' + op.dataset.open); return; }
    if (side.classList.contains('open') && !e.target.closest('#side') && !e.target.closest('#menuBtn')) menu(false);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { hidePop(); if (side.classList.contains('open')) { menu(false); menuBtn.focus(); } } });
  menuBtn.onclick = function () { menu(!side.classList.contains('open')); };
  document.getElementById('themeBtn').onclick = function () { var d = document.documentElement, n = d.dataset.theme === 'dark' ? 'light' : 'dark'; d.dataset.theme = n; Store.set(function (s) { s.theme = n; }); };
  document.getElementById('searchForm').onsubmit = function (e) { e.preventDefault(); var v = document.getElementById('search').value.trim(); if (v) location.hash = '#/search/' + encodeURIComponent(v); };
  window.addEventListener('hashchange', function () { render(false); });
  return { refresh: refresh, nav: nav, render: render, index: index };
})();
APP.render(false);
