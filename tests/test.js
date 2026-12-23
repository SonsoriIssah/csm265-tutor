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
  const five = (s, k) => [1, 2, 3, 4, 5].map(i => 'slide ' + s + ', question ' + i).slice(0, k || 5);
  const slots = { 1: [...five(20), 'slide 16, activity 1', 'slide 17, activity 2'], 2: [...five(20), ...five(21), 'slide 21, question 6', 'slide 12, activity 3', 'slide 13, activity 1', 'slide 14, activity 2', 'slide 15'], 3: [...five(15), ...five(16), 'slide 9, activity 1', 'slide 10, activity 2', 'slide 12, activity 3', 'slide 17'], 4: [...five(17), ...five(18), 'slide 6, activity 1', 'slide 9, activity 2', 'slide 11, activity 3', 'slide 13, activity 4', 'slide 19'], 5: [...five(18), ...five(19), 'slide 10, activity 1', 'slide 14, activity 2', 'slide 15, activity 3', 'slide 20'], 6: [...five(21), ...five(22), 'slide 12, activity 1', 'slide 13, activity 2', 'slide 15, activity 3', 'slide 18, activity 4', 'slide 23'], 7: ['slide 19, question 1', 'slide 19, question 2', 'slide 19, question 3', 'slide 19, question 4', 'slide 19, question 5'], 8: [1, 2, 3, 4, 5].map(i => 'slide 18, question ' + i).concat([1, 2, 3, 4].map(i => 'slide 19, question ' + i), ['activity 1', 'activity 2', 'activity 3', 'slide 20']), 9: [1, 2, 3, 4, 5].map(i => 'slide 31, question ' + i).concat([1, 2, 3, 4].map(i => 'slide 32, question ' + i), ['slide 26, activity 1', 'activity 2', 'activity 3', 'activity 4', 'slide 33']),
    10: [...five(21), ...five(22, 4), 'slide 11, activity 1', 'slide 15, activity 2', 'slide 17, activity 3', 'slide 23'], 11: [...five(26, 4), ...five(27, 3), 'slide 23, activity 1', 'slide 28'], 12: [...five(19, 4), ...five(20, 3), 'slide 9, activity 2', 'slide 16, activity 3', 'slide 21'] };
  Object.keys(slots).forEach(s => slots[s].forEach(x => { const hit = DB.questions.filter(q => [q.src].concat(q.also || []).some(y => y.startsWith('Session ' + s + ',') && y.includes(x))); ok(hit.length === 1, 'Session ' + s + ', ' + x + ' is covered by ' + hit.length + ' lessons'); }));
  DB.sessions.filter(s => s.ready).forEach(s => ok(slots[s.id], 'Session ' + s.id + ' is ready but has no hand-typed list of questions'));
  DB.sessions.filter(s => s.ready).forEach(s => { const merged = DB.questions.filter(q => q.session === s.id && (q.also || []).some(a => a.startsWith('Session ' + s.id + ',') && /(activity|question) \d/.test(a))).length; const n = DB.questions.filter(q => q.session === s.id).length; ok(n + merged === s.count, 'Session ' + s.id + ' has ' + n + ' lessons and ' + merged + ' merged, but the slides have ' + s.count); });
});

// Typed by hand from the keyword slides of Sessions 1 to 3 (18 and 19, 18 and 19, 13 and 14)
const KEYWORDS = 'Morals|Ethics|Professional conduct|Law|Policy|Moral claim|Free moral agent|Relativism|Divine command|Euthyphro dilemma|Virtue ethics|Kantianism|Universal law|Utilitarianism|Social contract|Consent|Moderate communitarianism|Inherent dignity|Jurisdiction|Enforceability|Dissemination|Review|Comprehension|Compliance|Uniform enforcement|Divergence|Autonomy|Beneficence|Non-maleficence|Justice|Practitioner obligation|Principle conflict|Paternalism|Informed consent|Reasoned resolution|Stakeholder|Professional code|ACM Code|IEEE Code|BCS Code|IIPGH|General moral imperative|Professional responsibility|Privacy|Confidentiality|Severity of harm|Reversibility|Least harmful option|Public interest|Conflict of interest|Standards-driven|Bias|Whistleblowing|Temperament|Sanguine|Choleric|Melancholic|Phlegmatic|Big Five|Openness (trait)|Conscientiousness|Extraversion|Agreeableness|Neuroticism|Hierarchy of needs|Self-actualisation|Defence mechanism|Denial|Rationalisation|Projection|Intellectualisation|Typology|Stereotyping|Counterproductive work behaviour|Mixed-temperament team|Reporting channel|Anonymous reporting|Retaliation|Escalation path'.split('|');
group('keywords and special answers of Sessions 1 to 3', () => {
  KEYWORDS.forEach(k => ok(UI.term(k), 'a keyword from the slides is not in the glossary: ' + k));
  const words = Q('s2-p2').model.map(p => p[1]).join(' ').split(/\s+/).length; ok(words >= 180 && words <= 220, 'the 200-word answer has ' + words + ' words');
  ok(DB.sessions.every(s => s.ready), 'a session is not ready');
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
  ok(DB.topics.find(t => t.id === '9B').sections.some(s => /cl\. 2.*point 9/.test(s.body)) && !/'IEEE 2'/.test(read('data/s09.js')), 'Session 9 must say that “IEEE cl. 2” is not point 2');
  ok(DB.outlineOnly.items.length === 8 && DB.outlineOnly.items.every(x => x.length === 3 && /href="#\//.test(x[2])), 'the list for the outline week without slides is incomplete');
  ['Algorithmic impact assessment', 'Model card', 'Datasheet', 'Human in the loop', 'Human on the loop', 'Model drift'].forEach(x => ok(DB.terms.some(t => t.t === x && /Added/.test(t.added)), 'a term of the outline week is missing or not labelled: ' + x));
  DB.issues.forEach(x => { ok(x.what && x.did && x.where, 'an issue is incomplete'); if (x.ref) ok(Q(x.ref), 'an issue links to a missing lesson'); });
  DB.questions.filter(q => q.flag).forEach(q => ok(DB.issues.some(i => i.ref === q.id || i.s === q.session), q.id + ' has a flag but is not on the problems page'));
});

// Typed by hand from Session 7 slides 3 to 10, Session 8 slides 5 to 10, Session 9 slide 19, Session 10 slides 4 to 6 and Session 12 slides 12 and 15. A second source for the law table.
const SLIDES = { 'Constitution Art. 18(2)': /privacy/i, 'Act 843 s.3': /functions/i, 'Act 843 ss.17 to 26': /principles/i, 'Act 843 s.18(2)': /foreign data subject/i, 'Act 843 s.28': /security measures/i, 'Act 843 s.30': /processor/i, 'Act 843 s.31': /security compromises/i, 'Act 843 ss.32 and 35': /access/i, 'Act 843 ss.33 and 44': /correction/i, 'Act 843 s.39': /prevent processing/i, 'Act 843 s.41': /automated/i, 'Act 843 s.43': /compensation/i, 'Act 843 s.45(1)': /applies/i, 'Act 843 s.45(4)': /transit/i, 'Act 843 s.46': /register/i, 'Act 1038 s.35': /designation/i, 'Act 1038 s.39(1)': /24 hours/i, 'CSA directive s.5.3(d)': /72 hours/i, 'Act 1038 s.66': /^sexual extortion$/i, 'Act 1038 s.67': /non-consensual sharing/i, 'Act 1038 s.68': /threat to distribute/i, 'Act 1038 s.87': /blocking/i, 'Act 1038 s.94': /^unlawful access$/i, 'Act 772 s.107 with Act 29 s.124': /stealing/i, 'Act 29 s.172': /unlawful damage/i,
  'Act 843 s.1': /establishment.*commission/i, 'Act 843 s.20(2)': /^consent, justification and objection$/i, 'Act 843 s.37': /^processing of special personal data prohibited$/i, 'Act 843 s.75': /^enforcement notice$/i, 'Act 843 s.95': /^general penalty$/i,
  'Act 690 s.1(1)(h)': /software/i, 'Act 690 s.5(a)': /exclusive right to reproduce/i, 'Act 690 s.12': /life plus 70 years/i, 'Act 657 s.1': /invention/i, 'Act 657 s.2(b)': /business.*mental.*games.*excluded/i, 'Act 657 s.12(1)': /20 years from filing/i, 'Act 664 s.1': /trade mark/i, 'Act 664 s.10': /10 years/i, 'Act 664 s.11': /renewal/i };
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
    const d = Core.drillItem(DB.laws, Core.rng(s * 7919 + 1)), law = by[d.key], bad = m => fails.length < 40 && fails.push('drill seed ' + s + ': ' + m); seen[d.key] = 1;
    if (d.one.length !== 4 || d.two.length !== 4 || new Set(d.one.map(x => x.t)).size !== 4 || new Set(d.two.map(x => x.t)).size !== 4) bad('options are not four different ones');
    if (d.one.filter(x => x.ok).length !== 1 || d.two.filter(x => x.ok).length !== 1) bad('not exactly one right answer');
    if (/[{}]/.test(d.story) || !/^[A-Z“]/.test(d.story)) bad('unfilled story, or no capital letter: ' + d.story);
    // independent answer: find the law whose case pattern matches the story, without using the ok flags
    const m = DB.laws.filter(l => (l.cases || []).some(c => new RegExp('^' + c.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{[AODN]\}/g, '.+?') + '$').test(d.story)));
    if (m.length !== 1 || m[0].act + ' ' + m[0].sec !== d.one.find(x => x.ok).t || m[0].head !== d.two.find(x => x.ok).t) bad('the marked answer differs from the independent one');
    d.one.filter(x => !x.ok).forEach(x => { const o = DB.laws.find(l => l.act + ' ' + l.sec === x.t); if (law.near.includes(o.id)) bad('offers a provision that could also be right: ' + x.t); if (!x.why.includes(o.head)) bad('wrong reason'); });
    pass++;
  }
  ok(Object.keys(seen).length === DB.laws.filter(l => l.cases).length, 'some provisions never appear in the drill');
  // the two halves of the drill must not mix, and together they must hold everything
  const a = Core.lawSet(DB.laws, '7-9'), b = Core.lawSet(DB.laws, '10-12');
  ok(a.length + b.length === DB.laws.length && !a.some(l => b.includes(l)) && a.every(l => T(l.topic).session < 10) && Core.lawSet(DB.laws, '').length === DB.laws.length, 'the sets of provisions overlap or lose something');
  [a, b].forEach((set, k) => { ok(set.filter(l => l.cases).length >= 10, 'set ' + k + ' is too small for ten different stories'); for (let s = 0; s < 1500; s++) { const d = Core.drillItem(set, Core.rng(s * 4049 + 7)); ok(d.one.length === 4 && new Set(d.two.map(x => x.t)).size === 4 && d.one.every(x => set.some(l => Core.lawLabel(l) === x.t)), 'set ' + k + ' seed ' + s + ' is badly built'); } });
});

// Typed by hand from Session 4 slides 4, 7, 10 and 12, Session 5 slides 9, 11 and 13, Session 6 slides 6, 8 and 10, Session 10 slides 3, 7, 8, 9 and 16,
// Session 11 slides 5, 7, 14, 15, 19 and 24, and Session 12 slides 4, 5, 8 and 14. A second source for the ideas sheet.
const FAMILIES = {
  // Session 1 slides 4, 9 and 10 to 12, Session 2 slides 4, 6 and 8 to 11, Session 3 slides 4, 5, 7, 8 and 12
  oblig: ['Moral=Personal conscience about right and wrong', 'Ethical=Standards a group expects of its members', 'Professional=The code', 'Legal=Rules enforced by a governing authority'], policy: ['Dissemination=Make the policy readily available', 'Review=Offer it in a form that people can read', 'Comprehension=Check the understanding', 'Compliance=Get an agreement', 'Uniform enforcement=Apply it to everybody'],
  six: ['Relativism=What do this community’s customs say?', 'Divine command=Is this commanded or forbidden by God?', 'Virtue ethics=What would a person of good character do?', 'Kantianism=Could I accept this rule for everyone?', 'Utilitarianism=Which option maximises well-being and minimises harm?', 'Social contract=Would rational people agree to this rule?'],
  prin: ['Autonomy=Respect a person’s informed choices', 'Beneficence=Act to promote others’ well-being', 'Non-maleficence=Do not cause harm', 'Justice=Share benefits and burdens fairly'], clash: ['Autonomy against beneficence=A fitness app overrides', 'Autonomy against non-maleficence=A user insists on sharing data', 'Beneficence against justice=A service helps most users'],
  acmg: ['1.1=Contribute to society and to human well-being', '1.2=Avoid harm', '1.3=Be honest and trustworthy', '1.4=Be fair and take action not to discriminate', '1.5=Respect the work required to produce new ideas, inventions, creative works, and computing artifacts', '1.6=Respect privacy', '1.7=Honor confidentiality'],
  acmp: ['2.1=Strive to achieve high quality in both the processes and products', '2.5=Give comprehensive and thorough evaluations', '2.7=Foster public awareness', '2.8=Access computing and communication resources only when authorized', '2.9=Design and implement systems that are robustly and usably secure'], codes: ['ACM=2018 code: 7 general imperatives and 9', 'IEEE=2020 version: 10 points in three sections', 'BCS=Version 8, approved 8 June 2022: four headings', 'IIPGH=Professional body established on 7 March 2017'],
  temper: ['Sanguine=May downplay risks', 'Choleric=May favour results over process', 'Melancholic=May over-apply rules, or freeze', 'Phlegmatic=May stay silent about wrongdoing'], big5: ['Openness=Can support', 'Conscientiousness=Generally linked with less counterproductive', 'Extraversion=Can help people speak up, or pressure others', 'Agreeableness=Linked with less counterproductive work behaviour, but may resist', 'Neuroticism=Linked with stress'],
  maslow: ['Physiological=Level 1', 'Safety=Level 2', 'Love and belonging=Level 3', 'Esteem=Level 4', 'Self-actualisation=Level 5'], defm: ['Denial=Refuses that harm happened', 'Rationalisation=Invents a good reason', 'Projection=Blames others for one’s own act', 'Intellectualisation=Reduces people to abstractions'], chan: ['Receiver', 'Anonymous option', 'Response time', 'Protection from retaliation', 'Escalation path'],
  tpb: ['Attitude', 'Subjective norm', 'Perceived behavioural control'], rat: ['Motivated offender', 'Suitable target', 'Absence of a capable guardian'], rct: ['effort', 'reward', 'risk'], stt: ['Suppressed tendencies', 'Cyberspace features', 'Movement between spaces'], neut: ['Denial of responsibility', 'Denial of injury', 'Denial of the victim', 'Condemnation of the condemners', 'Appeal to higher loyalties'], fraud: ['Pressure', 'Opportunity', 'Rationalisation'],
  theory: ['Theory of Planned Behaviour=Shape attitudes, norms and perceived control', 'Routine Activity Theory=Break one element, such as adding a guardian', 'Rational Choice Theory=Raise effort and detection; reduce reward', 'Space Transition Theory=Monitor transitions such as remote access', 'Panopticon=Disclosed and proportionate monitoring', 'Neutralisation Theory=Challenge excuses in policy and training', 'Fraud Triangle=Relieve pressure, cut opportunity, counter excuses'],
  mice: ['Money=Does the problem statement consider financial pressure?', 'Ideology=Are all alternatives given a fair hearing?', 'Compromise=Is anyone being pressured, and is a safe route open?', 'Ego=Is the decision driven by recognition rather than duty?'], tests: ['Harm=Who is harmed, and how badly?', 'Publicity=Would I be comfortable if this were reported?', 'Code=Which ACM points apply, and does the option meet them?', 'Fairness=Who bears the cost, and who gains?'],
  grid: ['High power, high interest=Manage closely', 'High power, low interest=Keep satisfied', 'Low power, high interest=Keep informed', 'Low power, low interest=Monitor'],
  ip: ['Copyright=Act 690: the author’s life plus 70 years', 'Patent=Act 657: 20 years from filing', 'Trade mark=Act 664: 10 years, renewable', 'Contract and data protection law'], lic: ['Permissive=Keep the notices', 'Weak copyleft=Keep your changes to the library itself open', 'Strong copyleft=Release the derivatives that you distribute on the same terms', 'No licence=Ask for permission, or replace'],
  hack: ['Pre-existing code and libraries=Licence audit before the event', 'Code written during the event=A clear ownership clause', 'Ideas and prototypes=A confidentiality clause', 'App or brand name=Search the register first', 'Data supplied or used=Data-use terms'],
  branch: ['Machine learning=Learns patterns from data', 'Deep learning=Learns with many-layer neural networks', 'Natural language processing=Understands and generates language', 'Computer vision=Interprets images and video', 'Robotics=Acts in the physical world', 'Generative AI=Creates new text, images, audio or video', 'Expert system=Follows rules written by people'],
  learn: ['Supervised=From examples that already carry the right answer', 'Unsupervised=Finds groups in data with no labels', 'Reinforcement=From rewards and penalties over many trials'], bias: ['Historical bias=Past unfairness', 'Representation bias=A group is under-present', 'Measurement bias=A proxy misstates the real target', 'Deployment bias=Used in a setting that its designers did not test'],
  theme: ['Bias=Fairness and non-discrimination', 'Accountability=Responsibility and accountability', 'Privacy=Right to privacy and data protection', 'Transparency=Transparency and explainability'], actor: ['Developer=Test, document and fix the model', 'Deployer=Check that it fits', 'User=Use the output within its limits; escalate doubts'],
  nist: ['Govern=Set policies, roles and accountability for AI risk', 'Map=Understand the context, purpose and affected people', 'Measure=Assess performance, bias and reliability', 'Manage=Act on risks: mitigate, monitor, and record decisions'], instr: ['UNESCO=Not binding (2021): shared global values', 'OECD=Not binding (2019, updated 2024): policy design', 'NIST=Voluntary (2023): a risk process', 'ISO/IEC 42001=Management standard (2023)', 'EU AI Act=Binding in the EU (2024): risk tiers', 'AU Continental AI Strategy=Policy framework (2024): African context'],
  tier: ['Unacceptable=Prohibited', 'High=Strict controls and documentation', 'Limited=Tell people', 'Minimal=No new duties'], role: ['Data controller=Decides why and how personal data is processed', 'Data processor=Processes data on the controller’s instructions', 'AI developer=Builds and tests the model', 'Affected person=Holds rights to object, to access and to compensation'] };
group('ideas sheet against the slides', () => {
  ok(DB.fams.length === Object.keys(FAMILIES).length, 'the families and the hand-typed list differ in number');
  DB.fams.forEach(f => { const own = DB.ideas.filter(x => x.fam === f.id), want = FAMILIES[f.id] || []; ok(own.length === want.length, f.id + ' has ' + own.length + ' members, the slides have ' + want.length); want.forEach((w, i) => { const [n, fix] = w.split('='); ok(own[i] && own[i].name.toLowerCase().includes(n.toLowerCase()), f.id + ' member ' + (i + 1) + ' should be ' + n); if (fix) ok(own[i].fix.startsWith(fix), n + ' is matched with “' + own[i].fix + '”'); }); ok(T(f.topic) && f.ask && f.ask2 && f.col2, f.id + ' is incomplete');
    own.forEach(x => { ok(x.why && x.src.startsWith('Session ' + T(f.topic).session + ',') && x.cases.length >= 2, x.id + ' is incomplete'); x.near.forEach(n => { const o = DB.ideas.find(y => y.id === n); ok(o && o.fam === x.fam && o.near.includes(x.id), x.id + ' and ' + n + ' are not marked as close to each other'); }); ok(own.length - 1 - x.near.length + f.decoys.length >= 3, x.id + ' cannot get three wrong options'); }); });
});
group('ideas drill: 12,000 random stories', () => {
  const seen = {}, esc = c => c.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{[AODN]\}/g, '.+?'), pats = DB.ideas.flatMap(x => x.cases.map(c => [x, new RegExp('^' + esc(c) + '$')]));
  for (let s = 0; s < 12000; s++) {
    const set = [0, 1, 2, 3, 4, 5, 6, 10, 11, 12][s % 10], d = Core.ideaItem(DB, Core.rng(s * 6151 + 2), {}, set), bad = m => fails.length < 40 && fails.push('theory seed ' + s + ': ' + m); seen[d.key] = 1;
    [d.one, d.two].forEach(o => { if (o.length !== 4 || new Set(o.map(x => x.t)).size !== 4) bad('options are not four different ones'); if (o.filter(x => x.ok).length !== 1) bad('not exactly one right answer'); });
    if (/[{}]/.test(d.story) || !/^[A-Z“]/.test(d.story) || /[a-z,] (A|An) /.test(d.story)) bad('unfilled story, or a wrong capital letter: ' + d.story);
    // independent answer: find the idea whose story pattern matches, without using the ok flags
    const m = [...new Set(pats.filter(p => p[1].test(d.story)).map(p => p[0]))];
    if (m.length !== 1 || m[0].name !== d.one.find(x => x.ok).t || m[0].fix !== d.two.find(x => x.ok).t) bad('the marked answer differs from the independent one: ' + d.story);
    const topic = DB.fams.find(f => f.id === m[0].fam).topic; if (set && T(topic).session !== set) bad('comes from the wrong session');
    d.one.concat(d.two).filter(x => !x.ok).forEach(x => { const o = DB.ideas.find(y => y.fam === m[0].fam && (y.name === x.t || y.fix === x.t)); if (o ? m[0].near.includes(o.id) : !DB.fams.find(f => f.id === m[0].fam).decoys.some(y => y.includes(x.t))) bad('offers an idea that could also be right, or an unknown one: ' + x.t); });
    pass++;
  }
  ok(Object.keys(seen).length === DB.ideas.length, 'some ideas never appear in the drill');
});

group('fairness audit: 4,000 random tables counted person by person', () => {
  // independent method: write down every single person as [group, truth, model], then count. No percentage formula is shared with the site.
  const share = (list, test) => { let n = 0; list.forEach(x => { if (test(x)) n++; }); return Math.round(1000 * n / list.length) / 10; };
  for (let s = 0; s < 4000; s++) {
    const level = 1 + s % 2, x = Core.auditItem(Core.rng(s * 3571 + 11), level), [A, B] = x.groups, parts = Core.auditParts(x), bad = m => fails.length < 40 && fails.push('audit seed ' + s + ': ' + m), people = [];
    [A, B].forEach(g => { const put = (n, truth, model) => { for (let i = 0; i < n; i++) people.push([g.name, truth, model]); }; if (level === 2) { put(g.tp, 1, 1); put(g.fn, 1, 0); put(g.fp, 0, 1); put(g.tn, 0, 0); } else { put(g.right, 1, 1); put(g.n - g.right, 1, 0); } });
    const of = g => people.filter(p => p[0] === g.name), right = p => p[1] === p[2]; let want;
    if (level === 2) want = [share(of(A).filter(p => p[1]), p => !p[2]), share(of(B).filter(p => p[1]), p => !p[2]), share(of(A).filter(p => !p[1]), p => p[2]), share(of(B).filter(p => !p[1]), p => p[2])];
    else { const a = share(of(A), right), b = share(of(B), right), all = share(people, right); want = [a, b, all, Math.round(10 * (all - Math.min(a, b))) / 10]; }
    if (A.name === B.name || [A, B].some(g => [g.n, g.right].concat(level === 2 ? [g.tp, g.fn, g.fp, g.tn] : []).some(v => !Number.isInteger(v) || v < 1))) bad('a count is not a whole number');
    if (parts.length !== 4 || parts.some((p, i) => p.ans !== want[i])) bad('answers ' + parts.map(p => p.ans) + ' but the count gives ' + want);
    if (parts.some(p => !Number.isInteger(p.ans) || !p.work || !p.label)) bad('an answer is not whole, or has no working');
    // the working that is shown must itself give the answer
    parts.forEach(p => { const e = p.work.split(' = ').pop().replace(/÷/g, '/').replace(/−/g, '-'); if (!/^[\d+\-/(). ]+$/.test(e) || Math.abs((p.unit === '%' ? 100 : 1) * Function('return ' + e)() - p.ans) > 0.05) bad('the working “' + p.work + '” does not give ' + p.ans); });
    const say = Core.auditMeaning(x); if (level === 1 ? !say.includes('for ' + (want[0] < want[1] ? A : B).name + ' the model is right in only ' + Math.min(want[0], want[1]) + '%') : !(say.includes('“' + (want[0] > want[1] ? A : B).name + '”, more people who are really') && say.includes('“' + (want[2] > want[3] ? A : B).name + '”, more people get a wrong “yes”'))) bad('the explanation names the wrong group: ' + say);
    pass++;
  }
  for (let s = 0; s < 2000; s++) { // the objective form, read back from its own words
    const q = Core.auditMcq(Core.rng(s * 17 + 4)), n = [...q.q.matchAll(/right in (\d+) of (\d+) cases/g)].map(m => [+m[1], +m[2]]), want = Math.round(100 * (n[0][0] + n[1][0]) / (n[0][1] + n[1][1])) + '%';
    ok(q.opts.length === 4 && new Set(q.opts.map(o => o.t)).size === 4 && q.opts.filter(o => o.ok).length === 1 && q.opts.find(o => o.ok).t === want && T(q.topic), 'audit question ' + s + ' is wrong: ' + q.q);
  }
  const ex = ctx.EX;   // the very example that the notes, the lesson and the walkthrough print
  ok(ex.groups[0].acc === 95 && ex.groups[1].acc === 78 && ex.overall === 92 && ex.hidden === 14 && ex.between === 17, 'the worked example no longer fits slide 18');
  [T('11B').sections.map(s => s.body).join(' '), JSON.stringify(Q('s11-a4')), JSON.stringify(UI.walk.audit)].forEach((x, i) => ['1330', '1400', '234', '300', '1564', '1700', '95', '78', '92'].forEach(v => ok(x.includes(v), 'place ' + (i + 1) + ' that shows the worked example does not contain ' + v)));
  ['92', '92%', ' 92.0 ', '92,0', '92.3'].forEach(v => ok(Core.numberOk(v, 92), 'should accept ' + v)); ['91', '93', '9', '920', '', 'abc', '91.4'].forEach(v => ok(!Core.numberOk(v, 92), 'should reject ' + v)); ok(Core.numberOk('−14 points', 14), 'should accept a minus sign on a gap');
});

group('typed citations', () => {
  const good = { cy94: ['Act 1038 s.94', 'section 94 of the Cybersecurity Act, 2020 (Act 1038)', 'ACT 1038 S 94', 'cybersecurity act 94'], dp17: ['Act 843 ss.17 to 26', 'Act 843 s.20'], dp454: ['Act 843 s.45(4)', 'act 843 s 45 (4)'], st107: ['Act 772 s.107', 'Act 29 s.124', 'Act 29 s.124 via Act 772 s.107'], con18: ['Article 18(2)', 'Constitution art 18(2)'], csa72: ['CSA directive s.5.3(d)'], dp32: ['Act 843 s.32', 'Act 843 ss.32 and 35'], cy39: ['Act 1038 s.39(1)', 'Act 1038 s.39'], cr1: ['Act 690 s.1(1)(h)', 'Copyright Act s.1(1)(h)', 'Act 690 section 1'], cr12: ['copyright act, 2005 (Act 690), section 12'], pa2: ['Act 657 s.2(b)', 'patents act s 2 (b)'], pa12: ['Act 657 s.12(1)', 'Act 657 s.12'], tm10: ['Trade Marks Act s.10', 'trademark act 664 s.10'], dp20: ['Act 843 s.20(2)'], dp75: ['data protection act s.75'] };
  const bad = { cy94: ['Act 1038 s.66', 'Act 843 s.94', 's.94', '', 'Act 1038', 'Act 1038 s.94 and s.66'], st107: ['Act 29 s.107', 'Act 772 s.124', 'Act 29 s.172'], dp454: ['Act 843 s.45(1)'], cd172: ['Act 29 s.124'], cr12: ['Act 657 s.12', 'Act 690 s.70'], pa12: ['Act 690 s.12', 'Act 657 s.20'], tm10: ['Act 657 s.10', 'Act 664 s.11'], dp20: ['Act 843 s.41'] };
  const L = id => DB.laws.find(l => l.id === id), full = (t, id) => { const r = Core.checkCite(t, L(id), DB.laws); return r.act && r.sec; };
  Object.keys(good).forEach(id => good[id].forEach(t => ok(full(t, id), 'should accept “' + t + '” for ' + id)));
  Object.keys(bad).forEach(id => bad[id].forEach(t => ok(!full(t, id), 'should reject “' + t + '” for ' + id)));
  DB.laws.forEach(a => DB.laws.forEach(b => { const r = full(Core.lawLabel(b), a.id); if (a === b) ok(r, 'rejects its own label: ' + a.id); else if (!(a.id === 'dp17' && /^dp(18|20)$/.test(b.id))) ok(!r, Core.lawLabel(b) + ' is accepted for ' + a.id); }));
});

group('mock exam: 1,000 random papers', () => {
  const SPEC = { short: { obj: 10, law: 2, idea: 1, theory: 1, total: 25 }, long: { obj: 20, law: 3, idea: 3, audit: 1, theory: 3, total: 65 } };
  for (let s = 0; s < 1000; s++) {
    const mode = s % 2 ? 'long' : 'short', e = SPEC[mode], k = Core.makeMock(DB, mode, s * 104729 + 3, {}), bad = m => fails.length < 40 && fails.push(mode + ' paper ' + s + ': ' + m);
    if (k.obj.length !== e.obj || k.theory.length !== e.theory || k.total !== e.total) bad('wrong size or total');
    if (new Set(k.obj.map(o => o.id)).size !== e.obj) bad('repeats an objective question');
    if (k.obj.filter(o => o.id.startsWith('law-')).length !== e.law || k.obj.filter(o => o.id.startsWith('idea-')).length !== e.idea || k.obj.filter(o => o.id.startsWith('audit-')).length !== (e.audit || 0)) bad('wrong number of law, idea or audit items');
    if (new Set(k.theory.map(t => Q(t.a).session)).size !== e.theory || k.theory.some(t => Q(t.a).session !== Q(t.b).session || Q(t.a).kind !== 'applied' || Q(t.b).kind !== 'critical')) bad('written questions are badly matched');
    if (JSON.stringify(k) !== JSON.stringify(Core.makeMock(DB, mode, s * 104729 + 3, {}))) bad('the same seed gives another paper');
    // score random answers twice: once with the site's code, once with separate code that looks the answers up in the content
    const r = Core.rng(s + 5), ans = { obj: k.obj.map(() => r() < 0.1 ? null : Math.floor(r() * 4)), theory: {} }; let sum = 0, n = 0;
    k.theory.forEach((t, i) => ['a', 'b'].forEach(p => { const x = Math.floor(r() * (p === 'a' ? 6 : 11)); ans.theory[i + p] = x; sum += x; }));
    k.obj.forEach((o, i) => { if (ans.obj[i] === null) return; const chosen = o.opts[ans.obj[i]].t, m = DB.mcqs.find(x => x.id === o.id), l = DB.laws.find(x => 'law-' + x.id === o.id), d = DB.ideas.find(x => 'idea-' + x.id === o.id), g = [...o.q.matchAll(/right in (\d+) of (\d+) cases/g)]; if (chosen === (m ? m.opts[0][0] : l ? l.act + ' ' + l.sec : d ? d.name : Math.round(100 * (+g[0][1] + +g[1][1]) / (+g[0][2] + +g[1][2])) + '%')) n++; });
    const sc = Core.scoreMock(k, ans); if (sc.obj !== n || sc.got !== n + sum || sc.pct !== Math.round((n + sum) / e.total * 100)) bad('score differs from the independent one');
    pass++;
  }
  // a second paper should prefer questions that were not in the first
  for (let s = 0; s < 100; s++) { const a = Core.makeMock(DB, 'long', s, {}), seen = {}; a.obj.forEach(o => { seen[o.id] = 1; }); a.theory.forEach(t => { seen[t.a] = seen[t.b] = 1; }); const b = Core.makeMock(DB, 'long', s + 9999, seen); ok(!b.obj.some(o => !/^(law|idea|audit)-/.test(o.id) && seen[o.id]) && !b.theory.some(t => seen[t.a] || seen[t.b]), 'paper ' + s + ' repeats questions while unseen ones remain'); }
  const spread = [0, 0, 0, 0]; for (let s = 0; s < 4000; s++) spread[Core.rightIndex(Core.dealMcq(DB.mcqs[s % DB.mcqs.length], Core.rng(s * 31)))]++; ok(spread.every(x => x > 850 && x < 1150), 'the right answer favours one letter: ' + spread);
});

group('study plan and dates', () => {
  for (let d = 1; d <= 200; d++) { const p = Core.studyPlan(DB.topics, d); ok(JSON.stringify(p.flatMap(x => x.topics.map(t => t.id))) === JSON.stringify(DB.topics.map(t => t.id)), 'plan of ' + d + ' days loses or reorders a topic'); ok(p.every((x, i) => x.day <= d && (!i || x.day > p[i - 1].day)), 'plan of ' + d + ' days has bad day numbers'); ok(p[0].day === 1 && p[p.length - 1].to === d && p.every((x, i) => !i || x.day === p[i - 1].to + 1), 'plan of ' + d + ' days leaves a day out'); ok(d === 1 || p[p.length - 1].mock, 'plan of ' + d + ' days has no revision'); }
  ok(Core.daysBetween(new Date(2027, 0, 1), new Date(2027, 0, 31)) === 30 && Core.daysBetween(new Date(2026, 11, 31, 23), new Date(2027, 0, 1, 1)) === 1, 'day count is wrong');
});

group('order of study', () => {
  ok(DB.sessions.every((s, i) => s.id === i + 1), 'sessions are out of order');
  const ids = DB.topics.map(t => t.id); ok(ids.join() === ids.slice().sort((a, b) => parseInt(a, 10) - parseInt(b, 10) || a.localeCompare(b)).join(), 'topics are out of order');
  DB.topics.forEach((t, i) => { const first = !i || Math.ceil(DB.topics[i - 1].session / 3) !== Math.ceil(t.session / 3); ok(UI.isOpen(t.id) === first, t.id + (first ? ' should be open at the start' : ' should be closed at the start')); });
  const last = (l, passed) => { const old = JSON.stringify(Store.get()); Store.set(s => { s.last = l; s.stage = Object.fromEntries(passed.map(p => [p, { pass: 1 }])); }); const n = UI.nextTopic(); Store.set(s => Object.assign(s, JSON.parse(old))); return n && n.id; };
  ok(last('', []) === '1A', 'a new student should start at the first topic'); ok(last('q/s7-a4', []) === UI.byId['s7-a4'].topic, 'should carry on in the topic last visited'); ok(last('topic/7A', ['7A']) === '7B', 'should move on after a pass'); ok(last('topic/9C', ['9C', '4A']) === '10A', 'should go on to the next part'); ok(last('topic/12C', ['12C', '1A']) === '1B', 'should go back to what was skipped'); ok(last('walk/dpia', ids) === undefined, 'nothing is left when all is passed');
  Store.set(s => { s.stage['4A'] = { pass: 1 }; }); ok(UI.isOpen('4B') && !UI.isOpen('4C'), 'passing 4A should open 4B only'); Store.set(s => { delete s.stage['4A']; });
});

group('every page builds and every link works', () => {
  const go = h => { ctx.location.hash = '#/' + h; ctx.APP.render(false); return main.innerHTML; }, done = {}, queue = ['', 'guide', 'path', 'bank', 'bank/objective/all', 'quiz/all', 'quiz/weak', 'drill', 'drill/law', 'drill/theory', 'drill/audit', 'theory', 'walks', 'mock', 'law', 'glossary', 'bookmarks', 'issues', 'search/consent', 'search/zzz'];
  const crawl = () => { while (queue.length) { const h = queue.shift(); if (done[h]) continue; const x = go(h); done[h] = 1; ok(!/Page not found/.test(x), 'broken link: #/' + h); ok(!/undefined|NaN|\[object|\[\[/.test(x), 'broken text on #/' + h + ': ' + (x.match(/.{30}(undefined|NaN|\[object|\[\[).{20}/) || [''])[0]); ok((x.match(/<h1/g) || []).length === 1, 'page #/' + h + ' needs one main heading'); [...x.matchAll(/href="#\/([^"]*)"/g)].forEach(m => { if (!done[m[1]]) queue.push(m[1]); }); } };
  crawl();                                                              // first visit: later topics are closed
  Store.set(s => { DB.topics.forEach(t => { s.stage[t.id] = { open: 1, read: 1, pass: 1, best: 6 }; }); s.exam = new Date(Date.now() + 20 * 864e5).toISOString().slice(0, 10); s.last = 'q/s8-a1'; s.marks['q/s8-a1'] = 1; const k = Core.makeMock(DB, 'long', 5, {}); s.mocks.push({ at: new Date().toISOString(), mock: k, ans: { obj: [0, null, 1], text: { '0a': '<b>x</b>' } }, ticks: { '0a': { 0: true } }, score: Core.scoreMock(k, { obj: [0, null, 1], theory: {} }), marked: true, used: 5 }); DB.mcqs.slice(0, 5).forEach(m => { s.mcq[m.id] = { n: 1, ok: 0, last: 0 }; }); });
  Object.keys(done).forEach(k => { delete done[k]; queue.push(k); }); DB.topics.forEach(t => queue.push('topic/' + t.id, 'test/' + t.id, 'quiz/' + t.id)); crawl();   // second visit: everything open, one paper saved
  DB.questions.forEach(q => ok(done['q/' + q.id], 'no page links to lesson ' + q.id)); DB.walks.forEach(w => ok(done['walk/' + w.id], 'no page links to walkthrough ' + w.id));
  ok(!/<b>x<\/b>/.test(go('review/0')) && /&lt;b&gt;x/.test(go('review/0')), 'typed text is not made safe on the review page');
  ['nope', 'q/none', 'topic/99', 'review/77', 'constructor', '_questionList', 'walk/none', 'quiz/none', 'drill/none', 'drill/constructor'].forEach(h => ok(/Page not found/.test(go(h)), '#/' + h + ' should say page not found'));
  ok(!/<img/.test(go('search/' + encodeURIComponent('<img src=x>'))), 'search text is not made safe');
  ['s.94', 'DPIA', 'deepfake', 'safe harbour', 'compatibility', 'Panopticon', 'escalation memo', 'MICE', 'denial of injury', 'copyleft', 'hallucination', 'Gender Shades', 'triage', 'moral rights', 'Euthyphro', 'Gyekye', 'paternalism', 'Maslow', 'phlegmatic', 'whistleblowing', 'IIPGH', 'Act 657', 'enforcement notice', 'NIST'].forEach(w => ok(/class="item"/.test(go('search/' + encodeURIComponent(w))), 'search finds nothing for ' + w));
  console.log('     ' + Object.keys(done).length + ' different pages visited');
});

group('colours are readable in both themes', () => {
  const css = read('css/styles.css'), vars = b => Object.fromEntries([...b.matchAll(/--([\w-]+):(#[0-9a-f]{3,6})/g)].map(m => [m[1], m[2]])), light = vars(css.match(/:root\{([^}]*)\}/)[1]), dark = Object.assign({}, light, vars(css.match(/\[data-theme=dark\]\{([^}]*)\}/)[1]));
  const lum = h => { h = h.slice(1); if (h.length === 3) h = h.replace(/./g, '$&$&'); const c = [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  [['light', light], ['dark', dark]].forEach(([n, v]) => [['ink', 'bg'], ['ink', 'panel'], ['ink', 'soft'], ['ink', 'ok-soft'], ['ink', 'bad-soft'], ['ink', 'warn-soft'], ['muted', 'bg'], ['muted', 'panel'], ['muted', 'soft'], ['muted', 'ok-soft'], ['muted', 'bad-soft'], ['accent', 'bg'], ['accent', 'panel'], ['accent', 'soft'], ['accent', 'warn-soft'], ['accent-ink', 'accent'], ['ok', 'ok-soft'], ['bad', 'panel'], ['warn', 'warn-soft'], ['mark-ink', 'mark']].forEach(([a, b]) => { const x = lum(v[a]), y = lum(v[b]), r = (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); ok(r >= 4.5, n + ': ' + a + ' on ' + b + ' has contrast ' + r.toFixed(2)); }));
});

console.log('\n' + (fails.length ? fails.length + ' PROBLEMS\n- ' + fails.slice(0, 40).join('\n- ') : 'ALL PASSED: ' + pass + ' checks, ' + DB.questions.length + ' lessons, ' + DB.mcqs.length + ' objective questions, ' + DB.laws.length + ' provisions, ' + DB.ideas.length + ' ideas, ' + DB.walks.length + ' walkthroughs, ' + DB.terms.length + ' terms'));
process.exit(fails.length ? 1 : 0);
