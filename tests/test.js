/* Run with:  node tests/test.js
   Loads the same files as the site, then checks the content, the shared logic and every page. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0; const fails = [];
const ok = (c, m) => { if (c) pass++; else fails.push(m); };
const group = (name, fn) => { const f = fails.length, p = pass, t = Date.now(); try { fn(); } catch (e) { fails.push(name + ' crashed: ' + e.stack.split('\n').slice(0, 3).join(' | ')); } console.log((fails.length === f ? 'PASS ' : 'FAIL ') + name + ' (' + (pass - p) + ' checks, ' + (Date.now() - t) + ' ms)'); };

// ---- a very small stand-in for the browser, enough to build every page ----
const el = () => { const o = { dataset: {}, style: {}, classList: { toggle() {}, add() {}, remove() {}, contains: () => false }, children: [], innerHTML: '', value: '', setAttribute() {}, focus() {}, scrollIntoView() {}, insertAdjacentHTML() {}, addEventListener() {}, querySelectorAll: () => [], querySelector: () => el() }; o.parentNode = { hidden: false }; return o; };
const store = {}, main = el();
const ctx = vm.createContext({ console, Math, Date, JSON, setInterval: () => 1, clearInterval() {}, localStorage: { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = v; } }, location: { hash: '' },
  document: { title: '', documentElement: el(), addEventListener() {}, getElementById: id => id === 'main' ? main : el() } });
ctx.window = { addEventListener() {}, scrollTo() {} };
const html = read('index.html'), scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
scripts.forEach(f => vm.runInContext(read(f), ctx, { filename: f }));
const { DB, Core, UI, PAGES, Store } = ctx, T = id => DB.topics.find(t => t.id === id), Q = id => DB.questions.find(q => q.id === id);
const plain = s => String(s).replace(/<[^>]*>/g, ' ');

group('files and privacy', () => {
  ['js', 'data'].forEach(d => fs.readdirSync(path.join(ROOT, d)).forEach(f => ok(scripts.includes(d + '/' + f), d + '/' + f + ' is not loaded by index.html')));
  ok(/<meta name="robots" content="noindex/.test(html), 'noindex tag is missing');
  ok(fs.existsSync(path.join(ROOT, '.nojekyll')), '.nojekyll is missing');
  const banned = new Set(BANNED());
  const walk = d => fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }).flatMap(e => e.name === '.git' ? [] : e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  walk('.').forEach(f => {
    ok(/\.(js|css|html|md|nojekyll)$/.test(f), 'unexpected file type: ' + f);
    const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    ok(!/[\w.+-]+@[\w-]+\.[a-z]{2,}/i.test(t), 'an email address is in ' + f);
    (t.toLowerCase().match(/[a-z]+/g) || []).filter((w, i, a) => a.indexOf(w) === i).forEach(w => { if (banned.has(crypto.createHash('sha256').update(w).digest('hex').slice(0, 16))) fails.push('a private name is in ' + f); });
    if (!f.includes('test')) ok(!/PLACEHOLDER|TODO|FIXME|lorem/.test(t), 'unfinished text in ' + f);
  });
});
// scrambled forms of private names, so that the names themselves are not in this file
function BANNED() { return ['7dd99cfa77dfad3e', '198d8a9d4fd6fe02', '6f9edcd3408cbda1', '71a475980ba4b899', '3cfa96e957643b61', 'd44b334ede7e48e0', '4fedbf7ed5030851']; }

group('every question has a full lesson', () => {
  const ids = [...DB.questions, ...DB.mcqs, ...DB.laws, ...DB.walks, ...DB.topics].map(x => x.id);
  ok(new Set(ids).size === ids.length, 'an id is used twice');
  DB.questions.forEach(q => {
    const n = q.id, has = (k, min) => ok(Array.isArray(q[k]) ? q[k].length >= (min || 1) : !!(q[k] && plain(q[k]).trim()), n + ' has no ' + k);
    ['title', 'text', 'ask', 'idea', 'tip', 'src'].forEach(k => has(k)); has('need', 2); has('steps', 3); has('model', 4); has('weak', 3);
    ok(q.practice && q.practice.q && q.practice.hint && q.practice.sol, n + ' practice question is incomplete');
    ok(T(q.topic) && T(q.topic).session === q.session, n + ' topic does not match its session');
    ok(UI.KIND[q.kind], n + ' unknown kind');
    const total = q.model.reduce((s, p) => s + p[0], 0); ok(total === (q.kind === 'applied' ? 5 : 10), n + ' marks add up to ' + total);
    q.model.forEach(p => ok(p.length === 3 && p[0] > 0 && p[1] && p[2], n + ' has a broken mark point'));
    q.weak.forEach(p => ok(p.length === 2 && p[1], n + ' has a weak answer with no reason'));
    ok(q.src.startsWith('Session ' + q.session + ','), n + ' source is not in its session');
    if (q.walk) ok(UI.walk[q.walk], n + ' points to a missing walkthrough');
  });
  // every question slot on the slides must be covered once (typed by hand from the slides)
  const slots = { 7: ['slide 19, question 1', 'slide 19, question 2', 'slide 19, question 3', 'slide 19, question 4', 'slide 19, question 5'], 8: [1, 2, 3, 4, 5].map(i => 'slide 18, question ' + i).concat([1, 2, 3, 4].map(i => 'slide 19, question ' + i), ['activity 1', 'activity 2', 'activity 3', 'slide 20']), 9: [1, 2, 3, 4, 5].map(i => 'slide 31, question ' + i).concat([1, 2, 3, 4].map(i => 'slide 32, question ' + i), ['slide 26, activity 1', 'activity 2', 'activity 3', 'activity 4', 'slide 33']) };
  Object.keys(slots).forEach(s => slots[s].forEach(x => { const hit = DB.questions.filter(q => [q.src].concat(q.also || []).some(y => y.startsWith('Session ' + s + ',') && y.includes(x))); ok(hit.length === 1, 'Session ' + s + ', ' + x + ' is covered by ' + hit.length + ' lessons'); }));
  DB.sessions.filter(s => s.ready).forEach(s => { const merged = DB.questions.filter(q => q.session === s.id && (q.also || []).some(a => a.startsWith('Session ' + s.id + ',') && /activity \d/.test(a))).length; const n = DB.questions.filter(q => q.session === s.id).length; ok(n + merged === s.count, 'Session ' + s.id + ' has ' + n + ' lessons and ' + merged + ' merged, but the slides have ' + s.count); });
});

group('objective questions', () => {
  let longest = 0;
  DB.mcqs.forEach(m => {
    ok(T(m.topic), m.id + ' has no topic'); ok(m.src && m.opts.length === 4, m.id + ' needs a source and four options');
    ok(new Set(m.opts.map(o => o[0].toLowerCase())).size === 4, m.id + ' repeats an option');
    m.opts.forEach(o => ok(o[1] && o[1].length > 10, m.id + ' has an option with no reason'));
    ok(/^Right\b/.test(m.opts[0][1]), m.id + ' first option is not explained as right'); m.opts.slice(1).forEach(o => ok(!/^Right\b/.test(o[1]), m.id + ' explains a wrong option as right'));
    const L = m.opts.map(o => o[0].length); if (L[0] > Math.max(...L.slice(1))) longest++;
  });
  ok(longest / DB.mcqs.length <= 0.4, 'the right option is the longest too often: ' + longest + '/' + DB.mcqs.length);
  ok(new Set(DB.mcqs.map(m => m.q)).size === DB.mcqs.length, 'two objective questions are the same');
  DB.topics.forEach(t => ok(DB.mcqs.filter(m => m.topic === t.id).length >= 8, t.id + ' has fewer than 8 objective questions'));
});

group('glossary links, tables and walkthroughs', () => {
  const names = DB.terms.map(t => t.t.toLowerCase()); ok(new Set(names).size === names.length, 'a term is defined twice: ' + names.filter((x, i) => names.indexOf(x) !== i));
  const all = [...DB.topics.flatMap(t => t.sections.map(s => [t.id, s.body])), ...DB.questions.flatMap(q => [q.ask, q.idea, ...q.need, ...q.steps].map(x => [q.id, x]))];
  all.forEach(([id, x]) => [...x.matchAll(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g)].forEach(m => ok(UI.term(m[2] || m[1]), id + ' links to a missing term: ' + m[0])));
  DB.questions.forEach(q => [q.title, q.text, q.tip, q.flag, q.added, q.practice.q, q.practice.hint, q.practice.sol, ...q.weak.flat(), ...q.model.map(p => p[1])].forEach(x => ok(!/\[\[/.test(x || ''), q.id + ' has a term link where the page cannot show one')));
  all.concat(DB.terms.map(t => ['term ' + t.t, t.d])).forEach(([id, x]) => ['b', 'p', 'ul', 'ol', 'li', 'td', 'tr', 'table', 'div', 'span'].forEach(t => { const o = (x.match(new RegExp('<' + t + '(?=[ >])', 'g')) || []).length, c = (x.match(new RegExp('</' + t + '>', 'g')) || []).length; ok(o === c, id + ' has an unclosed <' + t + '>'); }));
  DB.walks.forEach(w => { const seen = {}; w.steps.forEach((s, i) => { ok(s.ask && s.hint && s.why && s.set.length, w.id + ' step ' + (i + 1) + ' is incomplete'); s.set.forEach(c => { const k = c[0] + '-' + c[1]; ok(!seen[k] && c[0] < w.rows && c[1] < w.cols.length, w.id + ' step ' + (i + 1) + ' has a bad cell'); seen[k] = 1; }); }); ok(Object.keys(seen).length === w.rows * w.cols.length, w.id + ' leaves a cell empty at the end'); ok(T(w.topic), w.id + ' has no topic'); });
  DB.issues.forEach(x => { ok(x.what && x.did && x.where, 'an issue is incomplete'); if (x.ref) ok(Q(x.ref), 'an issue links to a missing lesson'); });
  DB.questions.filter(q => q.flag).forEach(q => ok(DB.issues.some(i => i.ref === q.id || i.s === q.session), q.id + ' has a flag but is not on the problems page'));
});

// Typed by hand from Session 7 slides 3 to 10, Session 8 slides 5 to 10 and Session 9 slide 19. A second source for the law table.
const SLIDES = { 'Constitution Art. 18(2)': /privacy/i, 'Act 843 s.3': /functions/i, 'Act 843 ss.17 to 26': /principles/i, 'Act 843 s.18(2)': /foreign data subject/i, 'Act 843 s.28': /security measures/i, 'Act 843 s.30': /processor/i, 'Act 843 s.31': /security compromises/i, 'Act 843 ss.32 and 35': /access/i, 'Act 843 ss.33 and 44': /correction/i, 'Act 843 s.39': /prevent processing/i, 'Act 843 s.41': /automated/i, 'Act 843 s.43': /compensation/i, 'Act 843 s.45(1)': /applies/i, 'Act 843 s.45(4)': /transit/i, 'Act 843 s.46': /register/i, 'Act 1038 s.35': /designation/i, 'Act 1038 s.39(1)': /24 hours/i, 'CSA directive s.5.3(d)': /72 hours/i, 'Act 1038 s.66': /^sexual extortion$/i, 'Act 1038 s.67': /non-consensual sharing/i, 'Act 1038 s.68': /threat to distribute/i, 'Act 1038 s.87': /blocking/i, 'Act 1038 s.94': /^unlawful access$/i, 'Act 772 s.107 with Act 29 s.124': /stealing/i, 'Act 29 s.172': /unlawful damage/i };
group('law table against the slides', () => {
  ok(DB.laws.length === Object.keys(SLIDES).length, 'the law table and the hand-typed list differ in length');
  DB.laws.forEach(l => { const e = SLIDES[Core.lawLabel(l)]; ok(e && e.test(l.head), Core.lawLabel(l) + ' has an unexpected heading: ' + l.head); ok(T(l.topic) && l.src && l.why, l.id + ' is incomplete'); l.near.forEach(n => { const o = DB.laws.find(x => x.id === n); ok(o && o.near.includes(l.id), l.id + ' and ' + n + ' are not marked as close to each other'); }); });
  // wrong citations the lecturer corrected must never be taught as true
  const text = DB.questions.map(q => q.model.map(p => p[1]).join(' ')).join(' ');
  ok(!/unlawful access[^.]{0,30}(section|s\.) ?66/i.test(text) && !/(section|s\.) ?66[^.]{0,20}unlawful access/i.test(text), 'a model answer ties section 66 to unlawful access');
  ok(!/years in prison|penalty units|GH¢[\d,]+ fine/i.test(text), 'a model answer quotes a penalty');
});

group('law drill: 6,000 random stories', () => {
  const by = Object.fromEntries(DB.laws.map(l => [l.id, l])), seen = {};
  for (let s = 0; s < 6000; s++) {
    const d = Core.drillItem(DB.laws, Core.rng(s * 7919 + 1)), law = by[d.law], bad = m => fails.length < 40 && fails.push('drill seed ' + s + ': ' + m); seen[d.law] = 1;
    if (d.secs.length !== 4 || d.heads.length !== 4 || new Set(d.secs.map(x => x.t)).size !== 4 || new Set(d.heads.map(x => x.t)).size !== 4) bad('options are not four different ones');
    if (d.secs.filter(x => x.ok).length !== 1 || d.heads.filter(x => x.ok).length !== 1) bad('not exactly one right answer');
    if (/[{}]/.test(d.story)) bad('unfilled story');
    // independent answer: find the law whose case pattern matches the story, without using the ok flags
    const m = DB.laws.filter(l => (l.cases || []).some(c => new RegExp('^' + c.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{[AODN]\}/g, '.+?') + '$').test(d.story)));
    if (m.length !== 1 || m[0].act + ' ' + m[0].sec !== d.secs.find(x => x.ok).t || m[0].head !== d.heads.find(x => x.ok).t) bad('the marked answer differs from the independent one');
    d.secs.filter(x => !x.ok).forEach(x => { const o = DB.laws.find(l => l.act + ' ' + l.sec === x.t); if (law.near.includes(o.id)) bad('offers a provision that could also be right: ' + x.t); if (!x.why.includes(o.head)) bad('wrong reason'); });
    pass++;
  }
  ok(Object.keys(seen).length === DB.laws.filter(l => l.cases).length, 'some provisions never appear in the drill');
});

group('typed citations', () => {
  const good = { cy94: ['Act 1038 s.94', 'section 94 of the Cybersecurity Act, 2020 (Act 1038)', 'ACT 1038 S 94', 'cybersecurity act 94'], dp17: ['Act 843 ss.17 to 26', 'Act 843 s.20'], dp454: ['Act 843 s.45(4)', 'act 843 s 45 (4)'], st107: ['Act 772 s.107', 'Act 29 s.124', 'Act 29 s.124 via Act 772 s.107'], con18: ['Article 18(2)', 'Constitution art 18(2)'], csa72: ['CSA directive s.5.3(d)'], dp32: ['Act 843 s.32', 'Act 843 ss.32 and 35'], cy39: ['Act 1038 s.39(1)', 'Act 1038 s.39'] };
  const bad = { cy94: ['Act 1038 s.66', 'Act 843 s.94', 's.94', '', 'Act 1038', 'Act 1038 s.94 and s.66'], st107: ['Act 29 s.107', 'Act 772 s.124', 'Act 29 s.172'], dp454: ['Act 843 s.45(1)'], cd172: ['Act 29 s.124'] };
  const L = id => DB.laws.find(l => l.id === id), full = (t, id) => { const r = Core.checkCite(t, L(id), DB.laws); return r.act && r.sec; };
  Object.keys(good).forEach(id => good[id].forEach(t => ok(full(t, id), 'should accept “' + t + '” for ' + id)));
  Object.keys(bad).forEach(id => bad[id].forEach(t => ok(!full(t, id), 'should reject “' + t + '” for ' + id)));
  DB.laws.forEach(a => DB.laws.forEach(b => { const r = full(Core.lawLabel(b), a.id); if (a === b) ok(r, 'rejects its own label: ' + a.id); else if (!(a.id === 'dp17' && b.id === 'dp18')) ok(!r, Core.lawLabel(b) + ' is accepted for ' + a.id); }));
});

group('mock exam: 1,000 random papers', () => {
  const SPEC = { short: { obj: 10, law: 3, theory: 1, total: 25 }, long: { obj: 20, law: 6, theory: 3, total: 65 } };
  for (let s = 0; s < 1000; s++) {
    const mode = s % 2 ? 'long' : 'short', e = SPEC[mode], k = Core.makeMock(DB, mode, s * 104729 + 3, {}), bad = m => fails.length < 40 && fails.push(mode + ' paper ' + s + ': ' + m);
    if (k.obj.length !== e.obj || k.theory.length !== e.theory || k.total !== e.total) bad('wrong size or total');
    if (new Set(k.obj.map(o => o.id)).size !== e.obj) bad('repeats an objective question');
    if (k.obj.filter(o => o.id.startsWith('law-')).length !== e.law) bad('wrong number of law stories');
    if (new Set(k.theory.map(t => Q(t.a).session)).size !== e.theory || k.theory.some(t => Q(t.a).session !== Q(t.b).session || Q(t.a).kind !== 'applied' || Q(t.b).kind !== 'critical')) bad('written questions are badly matched');
    if (JSON.stringify(k) !== JSON.stringify(Core.makeMock(DB, mode, s * 104729 + 3, {}))) bad('the same seed gives another paper');
    // score random answers twice: once with the site's code, once with separate code that looks the answers up in the content
    const r = Core.rng(s + 5), ans = { obj: k.obj.map(() => r() < 0.1 ? null : Math.floor(r() * 4)), theory: {} }; let sum = 0, n = 0;
    k.theory.forEach((t, i) => ['a', 'b'].forEach(p => { const x = Math.floor(r() * (p === 'a' ? 6 : 11)); ans.theory[i + p] = x; sum += x; }));
    k.obj.forEach((o, i) => { if (ans.obj[i] === null) return; const chosen = o.opts[ans.obj[i]].t, m = DB.mcqs.find(x => x.id === o.id), l = DB.laws.find(x => 'law-' + x.id === o.id); if (chosen === (m ? m.opts[0][0] : l.act + ' ' + l.sec)) n++; });
    const sc = Core.scoreMock(k, ans); if (sc.obj !== n || sc.got !== n + sum || sc.pct !== Math.round((n + sum) / e.total * 100)) bad('score differs from the independent one');
    pass++;
  }
  // a second paper should prefer questions that were not in the first
  for (let s = 0; s < 100; s++) { const a = Core.makeMock(DB, 'long', s, {}), seen = {}; a.obj.forEach(o => { seen[o.id] = 1; }); a.theory.forEach(t => { seen[t.a] = seen[t.b] = 1; }); const b = Core.makeMock(DB, 'long', s + 9999, seen); ok(!b.obj.some(o => !o.id.startsWith('law-') && seen[o.id]) && !b.theory.some(t => seen[t.a] || seen[t.b]), 'paper ' + s + ' repeats questions while unseen ones remain'); }
  const spread = [0, 0, 0, 0]; for (let s = 0; s < 4000; s++) spread[Core.rightIndex(Core.dealMcq(DB.mcqs[s % DB.mcqs.length], Core.rng(s * 31)))]++; ok(spread.every(x => x > 850 && x < 1150), 'the right answer favours one letter: ' + spread);
});

group('study plan and dates', () => {
  for (let d = 1; d <= 200; d++) { const p = Core.studyPlan(DB.topics, d); ok(JSON.stringify(p.flatMap(x => x.topics.map(t => t.id))) === JSON.stringify(DB.topics.map(t => t.id)), 'plan of ' + d + ' days loses or reorders a topic'); ok(p.every((x, i) => x.day <= d && (!i || x.day > p[i - 1].day)), 'plan of ' + d + ' days has bad day numbers'); ok(p[0].day === 1 && p[p.length - 1].to === d && p.every((x, i) => !i || x.day === p[i - 1].to + 1), 'plan of ' + d + ' days leaves a day out'); ok(d === 1 || p[p.length - 1].mock, 'plan of ' + d + ' days has no revision'); }
  ok(Core.daysBetween(new Date(2027, 0, 1), new Date(2027, 0, 31)) === 30 && Core.daysBetween(new Date(2026, 11, 31, 23), new Date(2027, 0, 1, 1)) === 1, 'day count is wrong');
});

group('every page builds and every link works', () => {
  const go = h => { ctx.location.hash = '#/' + h; ctx.APP.render(false); return main.innerHTML; }, done = {}, queue = ['', 'guide', 'path', 'bank', 'bank/objective/all', 'quiz/all', 'quiz/weak', 'drill', 'walks', 'mock', 'law', 'glossary', 'bookmarks', 'issues', 'search/consent', 'search/zzz'];
  const crawl = () => { while (queue.length) { const h = queue.shift(); if (done[h]) continue; const x = go(h); done[h] = 1; ok(!/Page not found/.test(x), 'broken link: #/' + h); ok(!/undefined|NaN|\[object|\[\[/.test(x), 'broken text on #/' + h + ': ' + (x.match(/.{30}(undefined|NaN|\[object|\[\[).{20}/) || [''])[0]); ok((x.match(/<h1/g) || []).length === 1, 'page #/' + h + ' needs one main heading'); [...x.matchAll(/href="#\/([^"]*)"/g)].forEach(m => { if (!done[m[1]]) queue.push(m[1]); }); } };
  crawl();                                                              // first visit: later topics are closed
  Store.set(s => { DB.topics.forEach(t => { s.stage[t.id] = { open: 1, read: 1, pass: 1, best: 6 }; }); s.exam = new Date(Date.now() + 20 * 864e5).toISOString().slice(0, 10); s.last = 'q/s8-a1'; s.marks['q/s8-a1'] = 1; const k = Core.makeMock(DB, 'long', 5, {}); s.mocks.push({ at: new Date().toISOString(), mock: k, ans: { obj: [0, null, 1], text: { '0a': '<b>x</b>' } }, ticks: { '0a': { 0: true } }, score: Core.scoreMock(k, { obj: [0, null, 1], theory: {} }), marked: true, used: 5 }); DB.mcqs.slice(0, 5).forEach(m => { s.mcq[m.id] = { n: 1, ok: 0, last: 0 }; }); });
  Object.keys(done).forEach(k => { delete done[k]; queue.push(k); }); DB.topics.forEach(t => queue.push('topic/' + t.id, 'test/' + t.id, 'quiz/' + t.id)); crawl();   // second visit: everything open, one paper saved
  DB.questions.forEach(q => ok(done['q/' + q.id], 'no page links to lesson ' + q.id)); DB.walks.forEach(w => ok(done['walk/' + w.id], 'no page links to walkthrough ' + w.id));
  ok(!/<b>x<\/b>/.test(go('review/0')) && /&lt;b&gt;x/.test(go('review/0')), 'typed text is not made safe on the review page');
  ['nope', 'q/none', 'topic/99', 'review/77', 'constructor', '_questionList', 'walk/none', 'quiz/none'].forEach(h => ok(/Page not found/.test(go(h)), '#/' + h + ' should say page not found'));
  ok(!/<img/.test(go('search/' + encodeURIComponent('<img src=x>'))), 'search text is not made safe');
  ['s.94', 'DPIA', 'deepfake', 'safe harbour', 'compatibility'].forEach(w => ok(/class="item"/.test(go('search/' + encodeURIComponent(w))), 'search finds nothing for ' + w));
  console.log('     ' + Object.keys(done).length + ' different pages visited');
});

group('colours are readable in both themes', () => {
  const css = read('css/styles.css'), vars = b => Object.fromEntries([...b.matchAll(/--([\w-]+):(#[0-9a-f]{3,6})/g)].map(m => [m[1], m[2]])), light = vars(css.match(/:root\{([^}]*)\}/)[1]), dark = Object.assign({}, light, vars(css.match(/\[data-theme=dark\]\{([^}]*)\}/)[1]));
  const lum = h => { h = h.slice(1); if (h.length === 3) h = h.replace(/./g, '$&$&'); const c = [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  [['light', light], ['dark', dark]].forEach(([n, v]) => [['ink', 'bg'], ['ink', 'panel'], ['ink', 'soft'], ['ink', 'ok-soft'], ['ink', 'bad-soft'], ['ink', 'warn-soft'], ['muted', 'bg'], ['muted', 'panel'], ['muted', 'soft'], ['muted', 'ok-soft'], ['muted', 'bad-soft'], ['accent', 'bg'], ['accent', 'panel'], ['accent', 'soft'], ['accent', 'warn-soft'], ['accent-ink', 'accent'], ['ok', 'ok-soft'], ['bad', 'panel'], ['warn', 'warn-soft'], ['mark-ink', 'mark']].forEach(([a, b]) => { const x = lum(v[a]), y = lum(v[b]), r = (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); ok(r >= 4.5, n + ': ' + a + ' on ' + b + ' has contrast ' + r.toFixed(2)); }));
});

console.log('\n' + (fails.length ? fails.length + ' PROBLEMS\n- ' + fails.slice(0, 40).join('\n- ') : 'ALL PASSED: ' + pass + ' checks, ' + DB.questions.length + ' lessons, ' + DB.mcqs.length + ' objective questions, ' + DB.laws.length + ' provisions, ' + DB.terms.length + ' terms'));
process.exit(fails.length ? 1 : 0);
