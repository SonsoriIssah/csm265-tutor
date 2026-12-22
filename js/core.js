/* Shared logic: used by the quizzes, the drill, the mock exam and the test script, so they always agree. */
(function (root) {
  'use strict';
  function rng(seed) { // small seeded generator, so a paper can be rebuilt exactly
    var s = seed >>> 0;
    return function () { s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function shuffle(a, r) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function pick(a, r) { return a[Math.floor(r() * a.length)]; }
  function dealMcq(m, r) {
    var o = m.opts.map(function (x, i) { return { t: x[0], why: x[1], ok: i === 0 }; });
    return { id: m.id, topic: m.topic, src: m.src, q: m.q, tip: m.tip, opts: shuffle(o, r) };
  }
  function rightIndex(d) { for (var i = 0; i < d.opts.length; i++) if (d.opts[i].ok) return i; return -1; }
  // Prefer questions not seen recently, then fill up from the rest.
  function choose(pool, n, r, seen) {
    seen = seen || {};
    var fresh = shuffle(pool.filter(function (x) { return !seen[x.id]; }), r), old = shuffle(pool.filter(function (x) { return seen[x.id]; }), r);
    return fresh.concat(old).slice(0, n);
  }
  // ---- law drill -------------------------------------------------------------------------
  var FILL = {
    A: ['An IT officer', 'A system administrator', 'A contractor', 'A final-year student', 'A help-desk assistant', 'A branch manager', 'A database developer'],
    O: ['a bank in Kumasi', 'a private clinic', 'a university', 'a mobile-money firm', 'an insurance company', 'a transport company', 'a shipping agent in Tema'],
    D: ['customer records', 'student records', 'patient records', 'staff salary files', 'loan applications'],
    N: ['Ama', 'Kojo', 'Efua', 'Yaw', 'Abena', 'Kwabena']
  };
  function fill(t, r) {
    var used = {};
    return t.replace(/\{([AODN])\}/g, function (_, k, at) {
      var v = used[k] || (used[k] = pick(FILL[k], r)), start = !at || /[.?!]”? $/.test(t.slice(0, at));   // capital letter only at the start of a sentence
      return k === 'N' ? v : (start ? v[0].toUpperCase() : v[0].toLowerCase()) + v.slice(1);
    });
  }
  function lawLabel(l) { return l.act + ' ' + l.sec; }
  function drillItem(laws, r, avoid) {
    var able = laws.filter(function (l) { return l.cases && l.cases.length && !(avoid && avoid[l.id]); });
    if (!able.length) able = laws.filter(function (l) { return l.cases && l.cases.length; });
    var law = pick(able, r), clash = {};
    clash[law.id] = 1; (law.near || []).forEach(function (x) { clash[x] = 1; });   // "near" laws could also be argued, so never offer them as wrong
    var others = shuffle(laws.filter(function (l) { return !clash[l.id] && l.head !== law.head; }), r).slice(0, 3);
    var set = [law].concat(others);
    return {
      id: 'law-' + law.id, key: law.id, topic: law.topic, src: law.src, story: fill(pick(law.cases, r), r), name: lawLabel(law), second: law.head,
      ask: 'Which provision fits best?', ask2: 'What is its heading?', one: shuffle(set.map(function (l) { return { t: lawLabel(l), ok: l === law, why: l === law ? law.why : lawLabel(l) + ' is about “' + l.head + '”, which is not what happened here.' }; }), r),
      two: shuffle(set.map(function (l) { return { t: l.head, ok: l === law }; }), r), why: law.why
    };
  }
  function lawMcq(laws, r, avoid) { return asMcq(drillItem(laws, r, avoid), 'heading: '); }
  function asMcq(d, word) { return { id: d.id, topic: d.topic, src: d.src, q: d.story + ' ' + d.ask, opts: d.one, tip: word + d.second }; }   // a drill item in objective form, for the mock
  // ---- theory drill: the same shape as a law item, so the drill page and the mock treat both alike ----
  function ideaItem(db, r, avoid, session) {
    var all = db.ideas.filter(function (x) { return !session || sessionOf(db, x) === session; }), able = all.filter(function (x) { return !(avoid && avoid[x.id]); });
    var it = pick(able.length ? able : all, r), fam = db.fams.filter(function (f) { return f.id === it.fam; })[0];
    var set = shuffle(db.ideas.filter(function (x) { return x.fam === it.fam && x !== it && it.near.indexOf(x.id) < 0; }), r).slice(0, 3).map(function (x) { return { t: x.name, fix: x.fix, why: 'Not this one. ' + x.why }; });
    shuffle(fam.decoys, r).slice(0, 3 - set.length).forEach(function (d) { set.push({ t: d[0], fix: d[1], why: d[2] }); });
    set.push({ t: it.name, fix: it.fix, why: it.why, ok: true });
    return {
      id: 'idea-' + it.id, key: it.id, topic: fam.topic, src: it.src, story: fill(pick(it.cases, r), r), name: it.name, second: it.fix, ask: fam.ask, ask2: fam.ask2,
      one: shuffle(set.map(function (o) { return { t: o.t, ok: !!o.ok, why: o.why }; }), r), two: shuffle(set.map(function (o) { return { t: o.fix, ok: !!o.ok }; }), r), why: it.why
    };
  }
  function sessionOf(db, idea) { var f = db.fams.filter(function (x) { return x.id === idea.fam; })[0]; return parseInt(f.topic, 10); }
  function ideaMcq(db, r, avoid) { return asMcq(ideaItem(db, r, avoid), 'what goes with it: '); }
  // ---- mock exam -------------------------------------------------------------------------
  var MOCKS = { short: { name: 'Short paper', mins: 35, obj: 10, law: 2, idea: 1, theory: 1 }, long: { name: 'Long paper', mins: 100, obj: 20, law: 3, idea: 3, theory: 3 } };
  function marksOf(q) { return q.model.reduce(function (s, p) { return s + p[0]; }, 0); }
  function makeMock(db, mode, seed, seen) {
    var spec = MOCKS[mode], r = rng(seed), used = {}, obj = [], i;
    var nLaw = Math.min(spec.law, db.laws.filter(function (l) { return l.cases; }).length);
    for (i = 0; i < nLaw; i++) { var l = lawMcq(db.laws, r, used); used[l.id.slice(4)] = 1; obj.push(l); }
    for (i = 0; i < Math.min(spec.idea, db.ideas.length); i++) { var x = ideaMcq(db, r, used); used[x.id.slice(5)] = 1; obj.push(x); }
    var need = spec.obj - obj.length, byTopic = {}, topics;
    choose(db.mcqs, db.mcqs.length, r, seen).forEach(function (m) { (byTopic[m.topic] = byTopic[m.topic] || []).push(m); });
    topics = shuffle(Object.keys(byTopic), r);
    for (i = 0; need > 0; i++) { var t = byTopic[topics[i % topics.length]]; if (t.length) { obj.push(dealMcq(t.shift(), r)); need--; } if (i > 5000) break; }
    var th = [], sess = {};
    choose(db.questions.filter(function (q) { return q.kind === 'applied'; }), 999, r, seen).forEach(function (a) {
      if (th.length >= spec.theory || sess[a.session]) return;
      var b = choose(db.questions.filter(function (q) { return q.kind === 'critical' && q.session === a.session; }), 1, r, seen)[0];
      if (!b) return; sess[a.session] = 1; th.push({ a: a.id, b: b.id });
    });
    var byId = {}; db.questions.forEach(function (q) { byId[q.id] = q; });
    var total = obj.length + th.reduce(function (s, x) { return s + marksOf(byId[x.a]) + marksOf(byId[x.b]); }, 0);
    return { mode: mode, seed: seed, mins: spec.mins, obj: shuffle(obj, r), theory: th, total: total };
  }
  function scoreMock(mock, ans) { // ans.obj = chosen index per objective; ans.theory = marks the student gave each part
    var o = 0; mock.obj.forEach(function (d, i) { if (ans.obj[i] != null && d.opts[ans.obj[i]] && d.opts[ans.obj[i]].ok) o++; });
    var t = 0; Object.keys(ans.theory || {}).forEach(function (k) { t += ans.theory[k]; });
    return { obj: o, theory: t, got: o + t, total: mock.total, pct: mock.total ? Math.round(100 * (o + t) / mock.total) : 0 };
  }
  // ---- typed citations: the Act and the section are marked separately ----
  function citesOf(law) { // every { act, sec } that counts as this provision, e.g. "ss.17 to 26" is 17, 18 … 26
    var out = [], parts = (law.act + ' ' + law.sec).split(/ with /);
    parts.forEach(function (p) {
      var act = actOf(p), rest = p.replace(/act \d+/i, ''), range = rest.match(/(\d+) to (\d+)/), i, m;
      if (range) for (i = +range[1]; i <= +range[2]; i++) out.push({ act: act, sec: String(i) });
      else { var re = /\d+(?:\.\d+)?(?:\([0-9a-z]+\))*/gi; while ((m = re.exec(rest))) out.push({ act: act, sec: m[0].toLowerCase() }); }
    });
    return out;
  }
  var ACT = /act\s*(843|1038|772|29)\b/;   // only real Act numbers, so that “cybersecurity act 94” still means section 94
  function actOf(s) {
    s = String(s).toLowerCase(); var m = s.match(ACT); if (m) return m[1];
    if (/const|\bart\b|article/.test(s)) return 'con'; if (/csa|directive/.test(s)) return 'csa';
    var names = [[/data protection/, '843'], [/cyber/, '1038'], [/electronic trans/, '772'], [/criminal off/, '29']];
    for (var i = 0; i < names.length; i++) if (names[i][0].test(s)) return names[i][1];
    return '';
  }
  function checkCite(text, law, laws) { // returns which parts are right; near = another provision that could also be argued
    var s = String(text).toLowerCase().replace(/\s+\(/g, '('), act = actOf(s), rest = s.replace(new RegExp(ACT.source, 'g'), ' '), re = /\d+(?:\.\d+)?(?:\([0-9a-z]+\))*/g, typed = rest.match(re) || [];
    typed = typed.filter(function (x) { return !/^(19|20)\d\d$/.test(x); });   // ignore a year such as 2012
    function hit(l) {
      var c = citesOf(l), secs = c.map(function (x) { return x.sec; });
      var a = c.some(function (x) { return x.act === act; }), b = typed.length > 0 && typed.every(function (t) { return secs.indexOf(t) >= 0 || secs.some(function (x) { return x.replace(/\(.*$/, '') === t; }); });
      // "Act 29 s.107" uses two right pieces that do not belong together, so the section is marked wrong
      if (a && b) b = c.some(function (x) { return x.act === act && (typed.indexOf(x.sec) >= 0 || typed.indexOf(x.sec.replace(/\(.*$/, '')) >= 0); });
      return { act: a, sec: b };
    }
    var h = hit(law), near = null;
    if (!(h.act && h.sec)) (law.near || []).forEach(function (id) { var l = laws.filter(function (x) { return x.id === id; })[0], n = l && hit(l); if (n && n.act && n.sec) near = l; });
    return { act: h.act, sec: h.sec, near: near };
  }
  // ---- search ------------------------------------------------------------------------------
  function norm(s) { return String(s).toLowerCase().replace(/<[^>]*>/g, ' ').replace(/\[\[([^\]|]*)\|?[^\]]*\]\]/g, '$1').replace(/[^a-z0-9(). ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function search(index, query) {
    var words = norm(query).split(' ').filter(Boolean); if (!words.length) return [];
    return index.map(function (x) {
      var title = norm(x.title), body = x._b || (x._b = norm(x.body)), s = 0;
      for (var i = 0; i < words.length; i++) { var a = title.indexOf(words[i]) >= 0, b = body.indexOf(words[i]) >= 0; if (!a && !b) return null; s += (a ? 5 : 0) + (b ? 1 : 0); }
      return { x: x, s: s };
    }).filter(Boolean).sort(function (p, q) { return q.s - p.s; }).map(function (p) { return p.x; });
  }
  // ---- study plan --------------------------------------------------------------------------
  function daysBetween(a, b) { return Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5); }
  function studyPlan(topics, days) { // spread topics over the days, keeping the last quarter (at least one day) for mocks
    if (days < 1) return [];
    var rev = days >= 4 ? Math.max(1, Math.round(days / 4)) : (days > 1 ? 1 : 0), learn = Math.max(1, days - rev), out = [], i;
    for (i = 0; i < learn; i++) out.push({ day: i + 1, topics: [] });
    topics.forEach(function (t, k) { out[Math.min(learn - 1, Math.floor(k * learn / topics.length))].topics.push(t); });
    for (i = learn; i < days; i++) out.push({ day: i + 1, topics: [], mock: true });
    out = out.filter(function (d) { return d.mock || d.topics.length; });
    out.forEach(function (d, k) { d.to = out[k + 1] ? out[k + 1].day - 1 : days; });   // each entry runs until the next one, so no day is left out
    return out;
  }
  var api = { rng: rng, shuffle: shuffle, pick: pick, dealMcq: dealMcq, rightIndex: rightIndex, choose: choose, fill: fill, FILL: FILL, lawLabel: lawLabel, drillItem: drillItem, lawMcq: lawMcq, ideaItem: ideaItem, ideaMcq: ideaMcq, MOCKS: MOCKS, makeMock: makeMock, scoreMock: scoreMock, marksOf: marksOf, norm: norm, search: search, daysBetween: daysBetween, studyPlan: studyPlan, citesOf: citesOf, checkCite: checkCite };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Core = api;
})(this);
