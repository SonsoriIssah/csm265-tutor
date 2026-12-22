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
