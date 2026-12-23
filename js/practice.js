/* Learning pages: checklist, topic notes, lessons, question bank, quizzes, law table and drill, step-by-step tables. */
(function () {
  'use strict';
  var U = UI, L = U.link;

  // ---- checklist ----------------------------------------------------------------------------
  PAGES.path = function () {
    var html = U.head('Checklist', null) + '<p>Work through one topic at a time. Read the notes, do the lessons, then pass the short test (5 out of 6) to open the next topic. The first topic of each part is always open. In a hurry? You can open any topic early.</p>', part = 0;
    DB.topics.forEach(function (t) {
      var p = U.topicProgress(t.id), open = U.isOpen(t.id), k = U.partOf(t);
      if (k !== part) { html += (part ? '</ol>' : '') + '<h2>Part ' + k + ': ' + U.PARTS[k] + '</h2><ol class="steps">'; part = k; }
      html += '<li class="card" style="padding-left:52px"><h3>' + (open ? L('topic/' + t.id, t.id + ' ' + t.title) : t.id + ' ' + t.title) + '</h3><p class="muted small">Session ' + t.session + ' · about ' + t.mins + ' minutes · ' + t.goal + '</p>' + U.bar(p.pct) +
        '<p><span class="pill ' + (p.read ? 'ok' : '') + '">' + (p.read ? '✔ ' : '') + 'Notes read</span><span class="pill ' + (p.lessons === p.of ? 'ok' : '') + '">' + p.lessons + ' of ' + p.of + ' lessons done</span><span class="pill ' + (p.pass ? 'ok' : '') + '">' + (p.pass ? '✔ Test passed, best ' + p.best + '/6' : p.best ? 'Best test ' + p.best + '/6' : 'Test not taken') + '</span></p>' +
        '<div class="row">' + (open ? L('topic/' + t.id, 'Study', 'btn' + (p.read ? '' : ' main')) + L('test/' + t.id, p.pass ? 'Take the test again' : 'Take the test', 'btn' + (p.read && !p.pass ? ' main' : '')) : '<span class="muted">Opens when you pass the test before it.</span><button type="button" class="btn" data-open="' + t.id + '">Open it early</button>') + '</div></li>';
    });
    var later = DB.sessions.filter(function (s) { return !s.ready; }); html += '</ol>';
    if (later.length) html += '<h2>Coming in later batches</h2><p class="muted">These sessions are part of the exam too. Until their lessons are here, study them from your slides.</p><ul class="list">' +
      later.map(function (s) { return '<li><div style="padding:12px 14px"><b>Session ' + s.id + ': ' + s.title + '</b> <span class="pill">Batch ' + s.batch + '</span><br><span class="muted small">' + s.about + '</span></div></li>'; }).join('') + '</ul>';
    return { title: 'Checklist', html: html };
  };

  // ---- notes for one topic ------------------------------------------------------------------
  PAGES.topic = function (id) {
    var t = U.topic[id]; if (!t) return null;
    var crumbs = L('path', 'Checklist') + ' › Session ' + t.session;
    if (!U.isOpen(id)) return { title: t.title, html: U.head(t.id + ' ' + t.title, null, crumbs) + '<div class="card"><h2>This topic is not open yet</h2><p>It opens when you pass the test for the topic before it. If you want to study in a different order, open it now.</p><div class="row"><button type="button" class="btn main" data-open="' + id + '">Open it early</button>' + L('path', 'Back to the checklist', 'btn') + '</div></div>' };
    var p = U.topicProgress(id), i = DB.topics.indexOf(t), nx = DB.topics[i + 1], pv = DB.topics[i - 1];
    var html = U.head(t.id + ' ' + t.title, 'topic/' + id, crumbs) + '<p class="muted">About ' + t.mins + ' minutes. Tap any <span class="term" style="cursor:default">dotted word</span> to see its meaning.</p><div class="good"><b>After this page you can:</b> ' + t.goal + '</div>';
    t.sections.forEach(function (s) { html += '<section class="card"><h2>' + s.h + '</h2><p class="muted small">From ' + s.src + '</p>' + U.rich(s.body) + '</section>'; });
    var terms = DB.terms.filter(function (x) { return x.topic === id; });
    html += '<h2>Key terms</h2><details><summary>Show ' + terms.length + ' terms</summary><dl>' + terms.map(function (x) { return '<dt><b>' + x.t + '</b></dt><dd>' + x.d + (x.added ? ' <span class="muted small">(' + x.added + ')</span>' : '') + '</dd>'; }).join('') + '</dl></details>';
    html += '<div class="row"><button type="button" class="btn' + (p.read ? '' : ' main') + '" id="readBtn">' + (p.read ? '✔ Notes read' : 'I have read these notes') + '</button>' + L('quiz/' + id, 'Practise 8 quick questions', 'btn') + L('test/' + id, 'Take the test', 'btn') + '</div>';
    var ws = DB.walks.filter(function (w) { return w.topic === id; });
    if (ws.length) html += '<h2>Build it step by step</h2><ul class="list">' + ws.map(function (w) { return '<li>' + L('walk/' + w.id, '<b>' + w.title + '</b><br><span class="muted small">' + w.src + '</span>', 'item') + '</li>'; }).join('') + '</ul>';
    html += '<h2>Lessons: your lecturer’s questions</h2>' + questionList(U.questionsOf(id)) + '<div class="navback">' + (pv ? L('topic/' + pv.id, '← ' + pv.id, 'btn') : '<span></span>') + (nx ? L('topic/' + nx.id, nx.id + ' ' + nx.title + ' →', 'btn') : L('mock', 'Mock exam →', 'btn')) + '</div>';
    return { title: t.id + ' ' + t.title, html: html, init: function (m) {
      Store.set(function (s) { s.last = 'topic/' + id; });
      m.querySelector('#readBtn').onclick = function () { Store.set(function (s) { var x = s.stage[id] || (s.stage[id] = {}); x.read = !x.read; }); APP.refresh(); };
    } };
  };
  function questionList(qs) {
    var s = Store.get();
    return '<ul class="list">' + qs.map(function (q) {
      var r = s.q[q.id];
      return '<li>' + L('q/' + q.id, '<b>' + q.title + '</b><br><span class="muted small">' + U.KIND[q.kind] + ' · ' + q.src + '</span><br>' + (r ? '<span class="pill ok">✔ ' + (r.got == null ? 'Lesson read' : r.got + '/' + r.of + ' marks') + '</span>' : '<span class="pill">Not done</span>') + (q.also ? '<span class="pill acc">Asked ' + (q.also.length + 1) + ' times</span>' : '') + (q.flag ? '<span class="pill warn">Problem in the materials</span>' : ''), 'item') + '</li>';
    }).join('') + '</ul>';
  }

  // ---- lesson for one question ---------------------------------------------------------------
  PAGES.q = function (id) {
    var q = U.byId[id]; if (!q) return null;
    var s = Store.get(), total = Core.marksOf(q), list = DB.questions, i = list.indexOf(q), rec = s.q[id], ticks = rec && rec.ticks || {};
    var html = U.head(q.title, 'q/' + id, U.crumbsFor(q.topic)) + '<p><span class="pill">' + U.KIND[q.kind] + '</span><span class="pill">' + total + ' marks suggested</span>' + (q.flag ? '<span class="pill warn">Problem in the materials</span>' : '') + (q.added ? '<span class="pill">Contains an added point</span>' : '') + '</p>' +
      '<div class="card"><p class="qt">' + q.text + '</p><p class="muted small">Source: ' + q.src + ', in this site’s own words.' + (q.also ? ' The same idea also appears in: ' + q.also.join('; ') + '.' : '') + '</p></div>' +
      '<div id="try"><h2>Write your answer first</h2><p>Even three rough lines will help you remember more than reading alone. Your writing stays in this browser.</p><textarea id="ans" aria-label="Your answer" placeholder="Write your answer here…">' + U.esc(s.notes[id] || '') + '</textarea><div class="row"><button type="button" class="btn main" id="cmp">Compare with the model answer</button><button type="button" class="btn" id="learn">Teach me first</button></div></div>' +
      '<div id="lesson" hidden></div><div class="navback">' + (i ? L('q/' + list[i - 1].id, '← Previous question', 'btn') : '<span></span>') + (list[i + 1] ? L('q/' + list[i + 1].id, 'Next question →', 'btn') : L('bank', 'Question bank →', 'btn')) + '</div>';
    function teach() {
      return '<h2>What the question is really asking</h2><p>' + U.rich(q.ask) + '</p><h2>What you need to know first</h2><ul>' + q.need.map(function (x) { return '<li>' + U.rich(x) + '</li>'; }).join('') + '</ul><h2>The idea, from the beginning</h2>' + U.rich(q.idea) +
        '<h2>Step by step</h2><ol class="steps">' + q.steps.map(function (x) { return '<li>' + U.rich(x) + '</li>'; }).join('') + '</ol>';
    }
    function model() {
      return '<h2>Model answer, and where the marks come from</h2><p>Tick each point that your answer already makes. Be honest: it only helps you.</p><div class="card" id="marks">' + U.markRows(q, ticks) + '<p id="sum" aria-live="polite" class="stat"></p></div>' +
        '<p class="muted small">Your lecturer has not published a marking scheme. This split into marks is this site’s suggestion.</p>' +
        (q.flag ? '<div class="flag"><b>Problem in the materials.</b> ' + q.flag + '</div>' : '') + (q.added ? '<div class="added"><b>Added, not from your slides.</b> ' + q.added + '</div>' : '');
    }
    function rest() {
      return '<h2>Answers that lose marks</h2><ul>' + q.weak.map(function (w) { return '<li><b>' + w[0] + '</b> ' + w[1] + '</li>'; }).join('') + '</ul><div class="good"><b>Tip to remember:</b> ' + q.tip + '</div>' +
        (q.walk ? '<p>' + L('walk/' + q.walk, 'Build this one step by step', 'btn') + '</p>' : '') +
        '<h2>Now try a new one</h2><div class="card"><p class="qt">' + q.practice.q + '</p><textarea id="pr" aria-label="Your answer to the practice question" placeholder="Write your answer here…">' + U.esc(s.notes[id + '-p'] || '') + '</textarea><details><summary>Hint</summary><p>' + q.practice.hint + '</p></details><details><summary>Solution</summary><p>' + q.practice.sol + '</p></details><p class="muted small">This practice question was written for this site.</p></div>';
    }
    return { title: q.title, html: html, init: function (m) {
      var box = m.querySelector('#lesson'), ans = m.querySelector('#ans');
      Store.set(function (x) { x.last = 'q/' + id; });
      ans.oninput = function () { Store.set(function (x) { x.notes[id] = ans.value; }); };
      function count() {
        var n = U.sumTicks(q, ticks); m.querySelector('#sum').textContent = n + ' / ' + total + ' marks';
        return n;
      }
      function show(order) {
        m.querySelector('#cmp').parentNode.hidden = true; box.hidden = false;
        box.innerHTML = order === 'teach' ? teach() + model() + rest() : model() + teach() + rest();
        box.querySelectorAll('#marks input').forEach(function (c) { c.onchange = function () { ticks[c.dataset.m] = c.checked; var n = count(); Store.set(function (x) { x.q[id] = { got: n, of: total, ticks: ticks }; }); }; });
        count(); var pr = m.querySelector('#pr'); pr.oninput = function () { Store.set(function (x) { x.notes[id + '-p'] = pr.value; }); };
        Store.set(function (x) { x.seen[id] = 1; if (!x.q[id]) x.q[id] = { got: null, of: total, ticks: {} }; }); APP.nav();
        box.setAttribute('tabindex', '-1'); box.focus({ preventScroll: true }); box.scrollIntoView();
      }
      m.querySelector('#cmp').onclick = function () { show('model'); };
      m.querySelector('#learn').onclick = function () { show('teach'); };
    } };
  };

  // ---- question bank -------------------------------------------------------------------------
  PAGES.bank = function (kind, topic) {
    kind = kind === 'objective' ? 'objective' : 'written'; topic = U.topic[topic] ? topic : 'all';
    var tops = DB.topics.filter(function (t) { return topic === 'all' || t.id === topic; }), r = Core.rng(seedNow()), dealt = {};
    var html = U.head('Question bank') + '<p>Every question, grouped by topic. Repeated questions appear once, and the page tells you where else they were asked.</p><div class="row" role="group" aria-label="Kind of question">' +
      L('bank/written/' + topic, 'Lecturer’s questions (' + DB.questions.length + ')', 'btn' + (kind === 'written' ? ' main' : '')) + L('bank/objective/' + topic, 'Objective questions (' + DB.mcqs.length + ')', 'btn' + (kind === 'objective' ? ' main' : '')) + '</div>' +
      '<p><label>Topic: <select id="tp" class="btn"><option value="all">All topics</option>' + DB.topics.map(function (t) { return '<option value="' + t.id + '"' + (t.id === topic ? ' selected' : '') + '>' + t.id + ' ' + t.title + '</option>'; }).join('') + '</select></label></p>' +
      (kind === 'objective' ? '<p class="muted small">Your slides have no objective questions, so these were written for this site from the slides. Choose an option and you see at once whether it is right, and why.</p>' : '');
    tops.forEach(function (t) {
      html += '<h2>' + t.id + ' ' + t.title + '</h2>';
      if (kind === 'written') html += questionList(U.questionsOf(t.id));
      else html += U.mcqsOf(t.id).map(function (m, k) { var d = dealt[m.id] = Core.dealMcq(m, r); return '<div class="card" data-m="' + m.id + '"><p class="qt">' + (k + 1) + '. ' + U.esc(d.q) + '</p>' + U.optionsHtml(d) + '</div>'; }).join('');
    });
    return { title: 'Question bank', html: html, init: function (m) {
      m.querySelector('#tp').onchange = function () { location.hash = '#/bank/' + kind + '/' + this.value; };
      m.querySelectorAll('[data-m]').forEach(function (b) { U.bindOptions(b, dealt[b.dataset.m]); });
    } };
  };

  // ---- quiz and stage test: one question at a time, feedback at once ------------------------------
  function runQuiz(root, items, onDone) {
    var i = 0, res = [];
    function dots() { return '<div class="dots" aria-hidden="true">' + items.map(function (_, k) { return '<i class="' + (k < res.length ? (res[k] ? 'ok' : 'no') : k === i ? 'cur' : '') + '"></i>'; }).join('') + '</div>'; }
    function show() {
      var d = items[i];
      root.innerHTML = '<p class="muted">Question ' + (i + 1) + ' of ' + items.length + '</p>' + dots() + '<div class="card"><p class="qt" tabindex="-1">' + U.esc(d.q) + '</p>' + U.optionsHtml(d) + '</div><div class="row"><button type="button" class="btn main" id="nxt" hidden>' + (i + 1 < items.length ? 'Next question' : 'See your result') + '</button></div>';
      U.bindOptions(root, d, function (ok) { res.push(ok); root.querySelector('.dots').outerHTML = dots(); var n = root.querySelector('#nxt'); n.hidden = false; n.focus({ preventScroll: true }); });
      root.querySelector('#nxt').onclick = function () { i++; if (i < items.length) { show(); root.querySelector('.qt').focus({ preventScroll: true }); window.scrollTo(0, 0); } else onDone(res); };
    }
    show();
  }
  function missed(items, res) {
    var bad = items.filter(function (_, k) { return !res[k]; });
    return bad.length ? '<h2>Look at these again</h2><ul>' + bad.map(function (d) { var r = d.opts[Core.rightIndex(d)]; return '<li><b>' + U.esc(d.q) + '</b><br>Answer: ' + U.esc(r.t) + '. ' + r.why + ' ' + L('topic/' + d.topic, 'Read the notes for ' + d.topic) + '</li>'; }).join('') + '</ul>' : '<p class="good">No mistakes. Well done.</p>';
  }
  PAGES.quiz = function (which) {
    which = which || 'all'; if (which !== 'all' && which !== 'weak' && !U.topic[which]) return null;
    var st = Store.get(), pool = which === 'all' ? DB.mcqs : which === 'weak' ? DB.mcqs.filter(function (m) { return st.mcq[m.id] && !st.mcq[m.id].last; }) : U.mcqsOf(which);
    var name = which === 'all' ? 'Mixed quiz' : which === 'weak' ? 'Questions you missed' : 'Practise: ' + U.topic[which].title;
    if (!pool.length) return { title: name, html: U.head(name) + '<div class="card"><p>You have no missed questions at the moment. Try a mixed quiz to find your weak spots.</p>' + L('quiz/all', 'Start a mixed quiz', 'btn main') + '</div>' };
    return { title: name, html: U.head(name, null, U.topic[which] ? U.crumbsFor(which) : '') + '<div id="run"></div>', init: function (m) {
      var r = Core.rng(seedNow()), items = Core.choose(pool, which === 'all' || which === 'weak' ? 10 : 8, r, st.seen).map(function (x) { return Core.dealMcq(x, r); }), root = m.querySelector('#run');
      runQuiz(root, items, function (res) {
        var ok = res.filter(Boolean).length;
        root.innerHTML = '<div class="card"><p class="stat">' + ok + ' out of ' + items.length + '</p>' + missed(items, res) + '</div><div class="row"><button type="button" class="btn main" id="again">New quiz</button>' + L('', 'Dashboard', 'btn') + '</div>';
        root.querySelector('#again').onclick = APP.refresh; window.scrollTo(0, 0);
      });
    } };
  };
  PAGES.test = function (id) {
    var t = U.topic[id]; if (!t) return null; if (!U.isOpen(id)) return PAGES.topic(id);
    return { title: 'Test: ' + t.title, html: U.head('Test: ' + t.id + ' ' + t.title, null, U.crumbsFor(id)) + '<p>Six questions. Five right answers open the next topic.</p><div id="run"></div>', init: function (m) {
      var r = Core.rng(seedNow()), items = Core.choose(U.mcqsOf(id), 6, r, {}).map(function (x) { return Core.dealMcq(x, r); }), root = m.querySelector('#run'), nx = DB.topics[DB.topics.indexOf(t) + 1];
      runQuiz(root, items, function (res) {
        var ok = res.filter(Boolean).length, pass = ok >= 5;
        Store.set(function (s) { var x = s.stage[id] || (s.stage[id] = {}); x.best = Math.max(x.best || 0, ok); if (pass) x.pass = 1; }); APP.nav();
        root.innerHTML = '<div class="card"><p class="stat">' + ok + ' out of 6</p><p class="' + (pass ? 'good' : 'badbox') + '">' + (pass ? '<b>Passed.</b> ' + (nx ? 'Topic ' + nx.id + ' is open.' : 'That was the last topic so far.') : '<b>Not yet.</b> You need 5. Read the points below and try again: the questions will change order.') + '</p>' + missed(items, res) + '</div><div class="row">' + (pass ? (nx ? L('topic/' + nx.id, 'Go to ' + nx.id + ' ' + nx.title, 'btn main') : L('mock', 'Try a mock exam', 'btn main')) : L('topic/' + id, 'Read the notes', 'btn main')) + '<button type="button" class="btn" id="again">Take the test again</button></div>';
        root.querySelector('#again').onclick = APP.refresh; window.scrollTo(0, 0);
      });
    } };
  };

  // ---- table of laws and timed drill ---------------------------------------------------------------
  PAGES.law = function () {
    var acts = []; DB.laws.forEach(function (l) { if (acts.indexOf(l.act) < 0) acts.push(l.act); });
    var full = { 'Constitution': 'The 1992 Constitution', 'Act 843': 'Act 843: Data Protection Act, 2012', 'Act 1038': 'Act 1038: Cybersecurity Act, 2020', 'CSA directive': 'CSA directive on critical information infrastructure', 'Act 772': 'Act 772: Electronic Transactions Act, 2008', 'Act 29': 'Act 29: Criminal Offences Act, 1960', 'Act 690': 'Act 690: Copyright Act, 2005', 'Act 657': 'Act 657: Patents Act, 2003', 'Act 664': 'Act 664: Trade Marks Act, 2004' };
    var html = U.head('Law table', 'law') + '<p>The provisions from Sessions 7 to 12, in one place. Learn the number, the subject and one story for each.</p><div class="row">' + L('drill/law', 'Test yourself with the timed drill', 'btn main') + '</div><div class="flag"><b>No penalties here.</b> Your lecturer marks the penalty amounts “to check”, so this site does not give any. Do not guess a fine or a prison term in the exam.</div><p class="muted small">For Acts 690, 657 and 664, the words in the second column describe the rule in simple English. They are not the official headings.</p>';
    acts.forEach(function (a) {
      html += '<h2>' + full[a] + '</h2>' + T(['Section', 'Heading or subject', 'Use it when', 'Source'], DB.laws.filter(function (l) { return l.act === a; }).map(function (l) { return [l.sec, l.head, l.why, '<span class="small muted">' + l.src + '</span>']; }));
    });
    html += '<h2>Other instruments on the slides</h2>' + T(['Instrument', 'What it is', 'Source'], [['ECOWAS Supplementary Act A/SA.1/01/10', 'The West African data protection rules, 2010', 'Session 7'], ['Malabo Convention', 'The African Union treaty on cybersecurity and personal data', 'Session 7'], ['Budapest Convention', 'The Council of Europe treaty on cybercrime, 2001', 'Session 8, slide 8'], ['Act 1038 ss.62, 63 and 65', 'Child sexual abuse material and related offences', 'Session 9, slide 11'], ['L.I. 1547', 'The Technology Transfer Regulations, 1992', 'Session 10, slide 14'], ['UNESCO Recommendation on the Ethics of AI', 'Ten principles, 2021. Not binding', 'Session 11, slide 13; Session 12, slide 4'], ['OECD AI Principles', '2019, updated 2024. Not binding', 'Session 12, slide 4'], ['NIST AI RMF', 'A voluntary risk process, 2023', 'Session 12, slides 4 and 5'], ['ISO/IEC 42001', 'A standard for an AI management system, 2023', 'Session 12, slides 4 and 6'], ['EU AI Act: Regulation (EU) 2024/1689', 'Risk tiers. Binding in the EU, not in Ghana', 'Session 12, slides 4, 7 and 8'], ['AU Continental AI Strategy', 'A policy framework, 2024', 'Session 12, slide 10'], ['Ghana’s National AI Strategy, 2025 to 2035', 'Policy, not a statute', 'Session 12, slide 11']]);
    return { title: 'Law table', html: html };
  };
  function ideaSessions() { var o = []; DB.fams.forEach(function (f) { var n = parseInt(f.topic, 10); if (o.indexOf(n) < 0) o.push(n); }); return o; }
  PAGES.theory = function () { // everything the ideas drill can ask, on one page
    return { title: 'Ideas sheet', html: U.head('Ideas sheet', 'theory') + '<p>The ideas from Sessions ' + ideaSessions().join(', ') + ' that are easy to mix up, side by side. Cover the last column and test yourself.</p><div class="row">' + L('drill/theory', 'Test yourself with the timed drill', 'btn main') + '</div>' + DB.fams.map(function (f) {
      return '<h2>' + f.name + '</h2><p class="small">' + L('topic/' + f.topic, 'Notes ' + f.topic) + ' · Session ' + parseInt(f.topic, 10) + '</p>' + T(['Idea', 'How to recognise it', f.col2], DB.ideas.filter(function (x) { return x.fam === f.id; }).map(function (x) { return [x.name, x.why, x.fix]; }));
    }).join('') };
  };
  var DRILL = {
    law: { name: 'Law drill', intro: 'You read a short story. You name the provision, then its heading or subject.', one: 'Provision', two: 'Heading', sheet: ['law', 'Law table'], make: function (r, used, set) { return Core.drillItem(Core.lawSet(DB.laws, set), r, used); } },
    theory: { name: 'Ideas drill', intro: 'You read a short story. You name the idea, then what goes with it, such as the control or the question.', one: 'Idea', two: 'What goes with it', sheet: ['theory', 'Ideas sheet'], make: function (r, used, set) { return Core.ideaItem(DB, r, used, +set || 0); } }
  };
  PAGES.drill = function (kind) {
    if (kind === 'audit') return PAGES._audit();
    var k = kind || 'law', D = Object.prototype.hasOwnProperty.call(DRILL, k) && DRILL[k]; if (!D) return null;
    var best = Store.get().drills.filter(function (d) { return (d.kind || 'law') === k; }).slice(-5).reverse();
    var html = U.head(D.name) + '<div id="run"><p>' + D.intro + ' Each part is marked separately. The stories change every time.</p><div class="card">' + (k === 'law' ?
      '<p><label>Provisions from: <select id="ls" class="btn"><option value="">All sessions</option><option value="7-9">Sessions 7 to 9</option><option value="10-12">Sessions 10 to 12</option></select></label></p><h2>Choose how to answer</h2><div class="row"><button type="button" class="btn main" data-mode="pick">Choose from four (45 seconds each)</button><button type="button" class="btn" data-mode="type">Type from memory (60 seconds each)</button></div><p class="muted small">Start with the first. Move to typing once you score 8 or more, because the exam may not give you options.</p>' :
      '<h2>Choose what to practise</h2><div class="row"><button type="button" class="btn main" data-mode="pick">All ideas</button>' + ideaSessions().map(function (n) { return '<button type="button" class="btn" data-mode="pick" data-set="' + n + '">Session ' + n + '</button>'; }).join('') + '</div><p class="muted small">Ten stories, 45 seconds each. Study the ' + L('theory', 'ideas sheet') + ' first if you are new to these.</p>') + '</div>' +
      (best.length ? '<h2>Your last drills</h2>' + T(['Date', 'Way', D.one, D.two], best.map(function (d) { return [U.date(d.at), k === 'law' ? (d.mode === 'type' ? 'Typed' : 'Chosen') + (d.set ? ', Sessions ' + d.set.replace('-', ' to ') : '') : d.set ? 'Session ' + d.set : 'All ideas', d.a + '/' + d.n, d.b + '/' + d.n]; })) : '') + '</div>';
    return { title: D.name, html: html, init: function (m) {
      m.querySelectorAll('[data-mode]').forEach(function (b) { b.onclick = function () { var ls = m.querySelector('#ls'); run(m.querySelector('#run'), k, b.dataset.mode, ls ? ls.value : b.dataset.set || ''); }; });
    } };
  };
  function run(root, kind, mode, set) {
    var D = DRILL[kind], N = 10, r = Core.rng(seedNow()), used = {}, items = [], i, k = 0, a = 0, b = 0, over = false, log = [];
    for (i = 0; i < N; i++) { var d = D.make(r, used, set); used[d.key] = 1; items.push(d); }
    var end = Date.now() + N * (mode === 'type' ? 60 : 45) * 1000;
    root.innerHTML = '<div class="timer"><span id="pos"></span><span id="clk"></span></div><div id="item"></div>';
    function tick() { var left = (end - Date.now()) / 1000, c = root.querySelector('#clk'); if (!c) return TIMER.stop(); c.textContent = U.clock(left); root.querySelector('.timer').classList.toggle('low', left < 30); if (left <= 0) { over = true; finish(); } }
    TIMER.start(tick); tick();
    function group(name, list, label) { return '<fieldset class="card" style="border-radius:10px"><legend><b>' + label + '</b></legend><div class="opts" data-g="' + name + '">' + list.map(function (o, j) { return '<button type="button" class="opt" data-i="' + j + '" aria-pressed="false"><span class="l">' + 'ABCD'[j] + '</span><span>' + U.esc(o.t) + '</span></button>'; }).join('') + '</div></fieldset>'; }
    function show() {
      var d = items[k], sel = {}; root.querySelector('#pos').textContent = 'Story ' + (k + 1) + ' of ' + N;
      root.querySelector('#item').innerHTML = '<div class="card"><p class="qt">' + U.esc(d.story) + '</p></div>' + (mode === 'type' ? '<div class="card"><label><b>Part 1. Type the Act and the section</b><br><input id="cite" class="btn" style="width:100%;text-align:left;margin-top:6px" autocomplete="off" autocapitalize="off" placeholder="For example: Act 843 s.1"></label></div>' : group('a', d.one, 'Part 1. ' + d.ask)) + group('b', d.two, 'Part 2. ' + d.ask2) + '<div class="row"><button type="button" class="btn main" id="chk">Check both parts</button></div><div id="fb" aria-live="polite"></div>';
      root.querySelectorAll('[data-g]').forEach(function (g) { g.querySelectorAll('.opt').forEach(function (o) { o.onclick = function () { g.querySelectorAll('.opt').forEach(function (x) { x.classList.toggle('sel', x === o); x.setAttribute('aria-pressed', x === o); }); sel[g.dataset.g] = +o.dataset.i; }; }); });
      var ci = root.querySelector('#cite'); if (ci) { ci.focus({ preventScroll: true }); ci.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); check(); } }; }
      root.querySelector('#chk').onclick = check;
      function check() {
        var fb = root.querySelector('#fb'), msg = [], okA, okB;
        if (sel.b == null || (mode === 'type' ? !ci.value.trim() : sel.a == null)) { fb.innerHTML = '<p class="badbox">Answer both parts first. A guess is fine.</p>'; return; }
        if (mode === 'type') {
          var c = Core.checkCite(ci.value, U.law[d.key], DB.laws); okA = c.act && c.sec; ci.disabled = true;
          msg.push(okA ? '✔ Provision: right.' : '✘ Provision: the Act is ' + (c.act ? 'right' : 'missing or wrong') + ', and the section is ' + (c.sec ? 'right' : 'wrong') + '. The answer is <b>' + d.name + '</b>.' + (c.near ? ' Your answer, ' + Core.lawLabel(c.near) + ' (' + c.near.head + '), could be argued too, but this one is more direct.' : ''));
        } else { okA = d.one[sel.a].ok; msg.push(okA ? '✔ ' + D.one + ': right.' : '✘ ' + D.one + ': ' + d.one[sel.a].why + ' The answer is <b>' + d.name + '</b>.'); }
        okB = d.two[sel.b].ok; msg.push(okB ? '✔ ' + D.two + ': right.' : '✘ ' + D.two + ': the answer is <b>' + d.second + '</b>.');
        root.querySelectorAll('[data-g]').forEach(function (g) { var list = g.dataset.g === 'a' ? d.one : d.two; g.querySelectorAll('.opt').forEach(function (o, j) { o.disabled = true; o.classList.remove('sel'); if (list[j].ok) o.classList.add('right'); else if (j === sel[g.dataset.g]) o.classList.add('wrong'); }); });
        if (okA) a++; if (okB) b++; log.push({ d: d, okA: okA, okB: okB });
        root.querySelector('#chk').parentNode.hidden = true;
        fb.innerHTML = '<div class="' + (okA && okB ? 'good' : 'badbox') + '"><p>' + msg.join('<br>') + '</p><p><b>Why:</b> ' + d.why + ' <span class="muted small">' + d.src + '</span></p></div><div class="row"><button type="button" class="btn main" id="nx">' + (k + 1 < N ? 'Next story' : 'See your result') + '</button></div>';
        var nb = root.querySelector('#nx'); nb.focus({ preventScroll: true }); nb.scrollIntoView({ block: 'nearest' });
        nb.onclick = function () { k++; if (k < N) { show(); window.scrollTo(0, 0); } else finish(); };
      }
    }
    function finish() {
      TIMER.stop(); Store.set(function (s) { s.drills.push({ at: new Date().toISOString(), kind: kind, mode: mode, set: set, a: a, b: b, n: N }); s.drills = s.drills.slice(-30); });
      var bad = log.filter(function (x) { return !x.okA || !x.okB; });
      root.innerHTML = '<div class="card">' + (over ? '<p class="badbox"><b>Time is up.</b> You answered ' + log.length + ' of ' + N + '.</p>' : '') + '<div class="grid"><div><p class="stat">' + a + ' / ' + N + '</p>part 1: ' + D.one.toLowerCase() + '</div><div><p class="stat">' + b + ' / ' + N + '</p>part 2: ' + D.two.toLowerCase() + '</div></div>' +
        (bad.length ? '<h2>Learn these again</h2><ul>' + bad.map(function (x) { return '<li><b>' + x.d.name + ': ' + x.d.second + '.</b> ' + x.d.why + '</li>'; }).join('') + '</ul>' : log.length ? '<p class="good">No mistakes in the stories you answered.</p>' : '') + '</div><div class="row"><button type="button" class="btn main" id="again">New drill</button>' + L(D.sheet[0], D.sheet[1], 'btn') + '</div>';
      root.querySelector('#again').onclick = APP.refresh; window.scrollTo(0, 0);
    }
    show();
  }

  // ---- build it step by step ----------------------------------------------------------------------------
  PAGES.walks = function () {
    return { title: 'Build it step by step', html: U.head('Build it step by step') + '<p>Some answers are tables that grow one part at a time. Think first, then open one more part. The new part is highlighted.</p><ul class="list">' + DB.walks.map(function (w) { return '<li>' + L('walk/' + w.id, '<b>' + w.title + '</b><br><span class="muted small">' + w.src + ' · ' + w.steps.length + ' steps</span>', 'item') + '</li>'; }).join('') + '</ul>' };
  };
  PAGES.walk = function (id) {
    var w = U.walk[id]; if (!w) return null;
    return { title: w.title, html: U.head(w.title, 'walk/' + id, L('walks', 'Build it step by step') + ' › ' + L('topic/' + w.topic, w.topic)) + '<div class="card"><p>' + w.story + '</p><p class="muted small">Based on ' + w.src + '.</p></div><div id="board"></div>', init: function (m) {
      var n = 0, board = m.querySelector('#board');
      function draw(focus) {
        var grid = [], fresh = {}, i, s; for (i = 0; i < w.rows; i++) grid.push(w.cols.map(function () { return ''; }));
        for (i = 0; i < n; i++) w.steps[i].set.forEach(function (c) { grid[c[0]][c[1]] = c[2]; if (i === n - 1) fresh[c[0] + '-' + c[1]] = 1; });
        var rows = grid.map(function (r, y) { return r.map(function (c, x) { return c ? (fresh[y + '-' + x] ? '<span class="new-part" style="display:block"><span class="muted small" style="color:inherit">New: </span>' + c + '</span>' : c) : '<span class="muted">…</span>'; }); });
        if (id !== 'matrix') rows = rows.filter(function (_, y) { return grid[y].some(Boolean); });
        else if (!n) rows = [];
        s = w.steps[n];
        board.innerHTML = (rows.length ? T(w.cols, rows) : '<p class="muted">Your table is empty. Answer the first question to begin.</p>') + (n ? '<div class="good" tabindex="-1" id="why"><b>Why:</b> ' + w.steps[n - 1].why + '</div>' : '') +
          (s ? '<div class="card"><p class="muted small">Step ' + (n + 1) + ' of ' + w.steps.length + '</p><p class="qt">' + s.ask + '</p><textarea aria-label="Your idea" placeholder="Think, and write your idea here…" style="min-height:80px"></textarea><details><summary>Hint</summary><p>' + s.hint + '</p></details><div class="row"><button type="button" class="btn main" id="more">Show this part</button>' + (n ? '<button type="button" class="btn" id="back">Back one step</button>' : '') + '</div></div>'
            : '<div class="card"><h2>Finished</h2><p>Now cover the screen and rebuild the whole table on paper. That is what the exam will ask of you.</p><div class="row"><button type="button" class="btn main" id="over">Start again</button>' + L('topic/' + w.topic, 'Back to the notes', 'btn') + '</div></div>');
        var g = function (q) { return board.querySelector(q); };
        if (g('#more')) g('#more').onclick = function () { n++; if (n === w.steps.length) Store.set(function (x) { x.walks[id] = 1; }); draw(true); };
        if (g('#back')) g('#back').onclick = function () { n--; draw(true); };
        if (g('#over')) g('#over').onclick = function () { n = 0; draw(true); };
        if (focus) { var f = g('.new-part') || board; f.scrollIntoView({ block: 'center' }); if (g('#why')) g('#why').focus({ preventScroll: true }); }
      }
      draw(false);
    } };
  };
  PAGES._questionList = questionList;
})();
