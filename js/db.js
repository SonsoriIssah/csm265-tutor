/* Content registry. Data files only call these functions; they contain no page code. */
var DB = { sessions: [], topics: [], questions: [], mcqs: [], laws: [], walks: [], issues: [], terms: [] };
function SESSION(o) { DB.sessions.push(o); }
function TOPIC(o) { DB.topics.push(o); }                 // a stage in the checklist, with its notes
function QUESTION(o) { DB.questions.push(o); }           // a lecturer's question and its full lesson
function MCQ(topic, src, q, opts, tip) {                 // opts[0] is the right answer; the page shuffles them
  var n = DB.mcqs.filter(function (m) { return m.topic === topic; }).length + 1;
  DB.mcqs.push({ id: 'm' + topic + '-' + n, topic: topic, src: src, q: q, opts: opts, tip: tip });
}
function LAW(o) { DB.laws.push(o); }
function WALK(o) { DB.walks.push(o); }
function ISSUE(o) { DB.issues.push(o); }
function TERMS(topic, list) { list.forEach(function (t) { DB.terms.push({ t: t[0], d: t[1], topic: topic, added: t[2] || '' }); }); }
/* Small helpers so content files stay readable. */
function T(head, rows) { // table that turns into cards on a phone
  return '<div class="tw"><table><thead><tr>' + head.map(function (h) { return '<th scope="col">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
    rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td data-l="' + head[i].replace(/"/g, '&quot;') + '">' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
}
function FLOW(a) { return '<ol class="flow">' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>'; }
function FLAG(h) { return '<div class="flag"><b>Problem in the materials.</b> ' + h + '</div>'; }
function ADDED(h) { return '<div class="added"><b>Added, not from your slides.</b> ' + h + '</div>'; }
DB.fams = []; DB.ideas = [];
function FAM(o) { DB.fams.push(o); }                     // a family of ideas that students must tell apart, e.g. the five techniques of neutralisation
function IDEA(o) { DB.ideas.push(o); }                   // one member of a family, with stories for the theory drill
function FIG(label, h, body) { return '<figure class="fig"><svg viewBox="0 0 360 ' + h + '" role="img" aria-label="' + label + '"><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs>' + body + '</svg></figure>'; }
function BOX(x, y, w, h, lines, cls) { // a labelled box for the diagrams
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7" class="bx ' + (cls || '') + '"/>' + lines.map(function (t, i) { return '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 5 + (i - (lines.length - 1) / 2) * 16) + '" text-anchor="middle" class="' + (cls === 'main' ? 'inv' : '') + '">' + t + '</text>'; }).join('');
}
