/* Helpers shared by every page: safe text, glossary links, progress sums, option buttons, mark tick-boxes. */
var UI = (function () {
  'use strict';
  var byId = {}, topicById = {}, sessById = {}, termMap = {}, lawById = {}, mcqById = {}, walkById = {};
  DB.questions.forEach(function (q) { byId[q.id] = q; });
  DB.topics.forEach(function (t) { topicById[t.id] = t; });
  DB.sessions.forEach(function (s) { sessById[s.id] = s; });
  DB.laws.forEach(function (l) { lawById[l.id] = l; });
  DB.mcqs.forEach(function (m) { mcqById[m.id] = m; });
  DB.walks.forEach(function (w) { walkById[w.id] = w; });
  DB.terms.forEach(function (t) { termMap[t.t.toLowerCase()] = t; });

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function term(name) { return termMap[String(name).toLowerCase()]; }
  function rich(html) { // [[Term]] or [[shown words|Term]] becomes a button that opens the meaning
    return String(html).replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, function (_, shown, t) {
      var x = term(t || shown); return x ? '<button type="button" class="term" data-term="' + esc(x.t) + '">' + shown + '</button>' : shown;
    });
  }
  function plain(html) { return String(html).replace(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g, '$1').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(); }
  var KIND = { applied: 'Practice question', critical: 'Discussion question', activity: 'Activity', essay: 'Case essay' };
  function readyTopics() { return DB.topics; }
  function questionsOf(topic) { return DB.questions.filter(function (q) { return q.topic === topic; }); }
  function mcqsOf(topic) { return DB.mcqs.filter(function (m) { return m.topic === topic; }); }

  // ---- progress ----
  function topicProgress(id) {
    var s = Store.get(), st = s.stage[id] || {}, qs = questionsOf(id), done = qs.filter(function (q) { return s.q[q.id]; }).length;
    var total = qs.length + 2, got = done + (st.read ? 1 : 0) + (st.pass ? 1 : 0);
    return { read: !!st.read, pass: !!st.pass, best: st.best || 0, lessons: done, of: qs.length, pct: Math.round(100 * got / total) };
  }
  var PARTS = { 1: 'Foundations', 2: 'Predicting behaviour and deciding well', 3: 'The law', 4: 'Property, contracts and AI' };
  function partOf(t) { return Math.ceil(t.session / 3); }
  function nextTopic() { // carry on from the last page visited; otherwise the first topic not yet passed
    var s = Store.get(), p = (s.last || '').split('/'), id = p[0] === 'topic' ? p[1] : p[0] === 'q' && byId[p[1]] ? byId[p[1]].topic : '', from = DB.topics.indexOf(topicById[id]), todo = function (t) { return !topicProgress(t.id).pass; };
    return DB.topics.slice(Math.max(0, from)).filter(todo)[0] || DB.topics.filter(todo)[0];
  }
  function isOpen(id) {
    var i = DB.topics.map(function (t) { return t.id; }).indexOf(id), st = Store.get().stage;
    if (i < 0) return false; if (!i || partOf(DB.topics[i]) !== partOf(DB.topics[i - 1])) return true;   // the first topic of every part is always open
    return !!((st[id] || {}).open || (st[id] || {}).pass || (st[DB.topics[i - 1].id] || {}).pass);
  }
  function accuracyOf(id) { // how well the objective questions of a topic are going
    var s = Store.get(), n = 0, ok = 0;
    mcqsOf(id).forEach(function (m) { var r = s.mcq[m.id]; if (r) { n += r.n; ok += r.ok; } });
    return { n: n, ok: ok, pct: n ? Math.round(100 * ok / n) : null };
  }
  function logMcq(id, ok) {
    Store.set(function (s) {
      s.seen[id] = 1; if (!mcqById[id]) return;
      var r = s.mcq[id] || (s.mcq[id] = { n: 0, ok: 0, last: 0 }); r.n++; if (ok) r.ok++; r.last = ok ? 1 : 0;
    });
  }

  // ---- small pieces of page ----
  function bar(p) { return '<div class="bar" role="img" aria-label="' + p + '% done"><i style="width:' + p + '%"></i></div>'; }
  function star(key) { var on = !!Store.get().marks[key]; return '<button type="button" class="star' + (on ? ' on' : '') + '" data-star="' + esc(key) + '" aria-pressed="' + on + '" aria-label="Bookmark this page">' + (on ? '★' : '☆') + '</button>'; }
  function head(title, key, crumbs) { return (crumbs ? '<div class="crumbs">' + crumbs + '</div>' : '') + '<div class="head"><h1>' + title + '</h1>' + (key ? star(key) : '') + '</div>'; }
  function link(href, text, cls) { return '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="#/' + href + '">' + text + '</a>'; }
  function crumbsFor(topicId) { var t = topicById[topicId], s = sessById[t.session]; return link('path', 'Checklist') + ' › Session ' + s.id + ' › ' + link('topic/' + t.id, t.id + ' ' + t.title); }

  // Options with an answer: choosing one shows at once whether it is right, and why every option is right or wrong.
  function optionsHtml(d) {
    return '<div class="opts">' + d.opts.map(function (o, i) { return '<button type="button" class="opt" data-i="' + i + '"><span class="l">' + 'ABCD'[i] + '</span><span>' + esc(o.t) + '</span></button>'; }).join('') + '</div><div class="fb" aria-live="polite"></div>';
  }
  function reveal(box, d, chosen) {
    box.querySelectorAll('.opt').forEach(function (b, i) {
      var o = d.opts[i]; b.disabled = true;
      if (o.ok) b.classList.add('right'); else if (i === chosen) b.classList.add('wrong');
      b.children[1].insertAdjacentHTML('beforeend', '<span class="why">' + (o.ok ? '✔ ' : i === chosen ? '✘ ' : '') + o.why + '</span>');
    });
    var r = Core.rightIndex(d), fb = box.querySelector('.fb');
    fb.innerHTML = '<p class="' + (chosen === r ? 'good' : 'badbox') + '"><b>' + (chosen === r ? 'Right.' : 'Not this one. The answer is ' + 'ABCD'[r] + '.') + '</b>' + (d.tip ? ' <b>Remember:</b> ' + d.tip : '') + ' <span class="muted small">Source: ' + d.src + '</span></p>';
  }
  function bindOptions(box, d, after) {
    box.querySelectorAll('.opt').forEach(function (b) {
      b.onclick = function () { var i = +b.dataset.i, ok = d.opts[i].ok; reveal(box, d, i); logMcq(d.id, ok); if (after) after(ok); };
    });
  }

  // The model answer as tick-boxes. Used by the lessons and the mock review, so marks are counted the same way.
  function markRows(q, ticks) {
    return q.model.map(function (p, i) {
      return '<label class="mk"><input type="checkbox" data-m="' + i + '"' + (ticks && ticks[i] ? ' checked' : '') + '><span>' + rich(p[1]) + '<em>Why it earns marks: ' + p[2] + '</em></span><span class="m">' + p[0] + (p[0] === 1 ? ' mark' : ' marks') + '</span></label>';
    }).join('');
  }
  function sumTicks(q, ticks) { return q.model.reduce(function (s, p, i) { return s + (ticks && ticks[i] ? p[0] : 0); }, 0); }
  function clock(sec) { sec = Math.max(0, Math.ceil(sec)); var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (s < 10 ? '0' : '') + s; }
  function date(iso) { var d = new Date(iso); return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); }

  return { byId: byId, topic: topicById, session: sessById, law: lawById, mcq: mcqById, walk: walkById, term: term, esc: esc, rich: rich, plain: plain, KIND: KIND, readyTopics: readyTopics,
    questionsOf: questionsOf, mcqsOf: mcqsOf, topicProgress: topicProgress, isOpen: isOpen, PARTS: PARTS, partOf: partOf, nextTopic: nextTopic, accuracyOf: accuracyOf, logMcq: logMcq, bar: bar, star: star, head: head, link: link, crumbsFor: crumbsFor,
    optionsHtml: optionsHtml, reveal: reveal, bindOptions: bindOptions, markRows: markRows, sumTicks: sumTicks, clock: clock, date: date };
})();

/* Page registry. A page function returns { title, html, init? }, or null when the thing asked for does not exist. */
var PAGES = {};
var TIMER = { id: null, start: function (fn, ms) { TIMER.stop(); TIMER.id = setInterval(fn, ms || 500); }, stop: function () { if (TIMER.id) clearInterval(TIMER.id); TIMER.id = null; } };
function seedNow() { return (Date.now() ^ Math.floor(Math.random() * 4294967296)) >>> 0; }
