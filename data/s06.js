TOPIC({ id: '6A', session: 6, title: 'The five-step decision model', mins: 30,
  goal: 'Take any ethical problem through five steps, with one written result for each step.',
  sections: [
    { h: 'Start here: why we need steps', src: 'Session 6, slides 3 and 4', body: `
<p>When we are under pressure, we jump to the first idea: “Just delete it”, “Just ignore it”. A doctor does not do that. A doctor asks, examines, compares treatments, acts, and then sees you again next week. The <b>[[five-step model]]</b> brings the same order to ethical decisions.</p>
${T(['Step', 'Question to answer', 'What you must write'], [
  ['1. Problem statement', 'What exactly is the ethical problem?', 'One sentence with the actor, the duty and the harm'],
  ['2. Alternatives', 'What actions are open to us?', 'At least three options, one of them stopping the activity'],
  ['3. Evaluation', 'Which option best meets the Code and the stakeholders’ interests?', 'Each option tested against the same criteria'],
  ['4. Implementation', 'Who acts, by when, and with which control?', 'One owner, one date, one control'],
  ['5. Results', 'Did it work, and is the duty now met?', 'A dated review. Reopen step 1 if harm remains']])}
${FIGS.loop}
<p>Each step has <b>one written output</b> before the next step begins. New facts at step 5 send you back to step 1. The case is not simply closed.</p>
<p><b>Memory line:</b> <b>P</b>lease <b>A</b>lways <b>E</b>at <b>I</b>n <b>R</b>estaurants: Problem, Alternatives, Evaluation, Implementation, Results.</p>` },
    { h: 'Step 1: a strong problem statement', src: 'Session 6, slide 5', body: `
<p>A <b>[[problem statement]]</b> is one sentence that names one <b>actor</b> (who must act), one <b>duty</b> (what they must do) and one <b>harm</b> (what goes wrong if they do not).</p>
${T(['Weak', 'Strong'], [['“The lab is handling data badly.”', '“The lab team must protect student data, and collecting it without consent risks harm.”']])}
<p>Why is the first one weak? “Badly” could mean anything. Nobody knows who must do what. Use this frame until it is easy:</p>
<p class="good"><b>[Actor]</b> must <b>[duty]</b>, because <b>[act]</b> risks <b>[harm]</b>.</p>` },
    { h: 'Step 2: real alternatives', src: 'Session 6, slides 4 and 5', body: `
<p>An <b>[[alternative]]</b> is a <b>different</b> way to act, not the same idea in new words.</p>
${T(['Not really three options', 'Three real options'], [['Encrypt today. Encrypt tomorrow. Encrypt soon.', 'Encrypt the folder. Move the records to the student system. Stop storing them.']])}
<p>One option must be to <b>stop</b> the activity. You may not choose it, but it makes you ask whether the activity is needed at all. Skipping this step is the usual reason why people end up with “only one choice”.</p>` },
    { h: 'Step 3: four tests', src: 'Session 6, slide 6', body: `
<p>An <b>[[evaluation test]]</b> is a question that you ask of <b>every</b> option in the same way.</p>
${T(['Test', 'Question', 'Warning sign'], [
  ['Harm', 'Who is harmed, and how badly?', 'Harm is named but never weighed'],
  ['Publicity', 'Would I be comfortable if this were reported?', 'The option works only if nobody knows'],
  ['Code', 'Which ACM points apply, and does the option meet them?', 'No ACM point is cited at all'],
  ['Fairness', 'Who bears the cost, and who gains?', 'The cost falls on those with least power']])}
<p>The <b>publicity test</b> is the quickest one: imagine your decision on the evening news, with your name.</p>` },
    { h: 'Steps 4 and 5: do it, then check it', src: 'Session 6, slide 9', body: `
<p><b>[[Implementation]]</b> names <b>one</b> owner, <b>one</b> date and <b>one</b> control. “The team will improve security soon” has none of the three. “The database administrator will remove open access by Friday 14:00” has all of them.</p>
<p>The <b>[[results review]]</b> asks three things: what changed, who was affected, and is the duty now met? If harm remains, go back to step 1. Write down each decision, so that a later reviewer can check your reasoning.</p>` }
  ] });
TERMS('6A', [
  ['Five-step model', 'Problem, alternatives, evaluation, implementation and results.'],
  ['Problem statement', 'One sentence naming the actor, the duty and the harm.'],
  ['Alternative', 'A distinct option open to the decision-maker.'],
  ['Evaluation test', 'A criterion applied to every option in the same way.'],
  ['Implementation', 'Putting a chosen option into practice with an owner and a date.'],
  ['Results review', 'Checking whether the option worked and the duty is met.']
]);
TOPIC({ id: '6B', session: 6, title: 'Stakeholders, motives and professional duties', mins: 20,
  goal: 'Place any stakeholder on the grid, recognise the four insider motives, and match a situation to an ACM duty.',
  sections: [
    { h: 'Who is affected?', src: 'Session 6, slide 7', body: `
<p>A <b>[[stakeholder]]</b> is a person or group affected by the outcome, or able to affect it. Forgetting one is the easiest way to make an unfair decision.</p>
${T(['Stakeholder', 'What they care about', 'Question to ask'], [
  ['Students', 'Privacy and safety of their records', 'Are my records protected?'],
  ['Technician', 'Doing the job and staying protected', 'Am I safe if I report?'],
  ['Manager', 'Budget, timelines and reputation', 'What does reporting cost the department?'],
  ['Regulator or data owner', 'Compliance with legal duties', 'Are the duties being met?'],
  ['Wider public', 'Trust in university systems', 'Will trust be damaged if nothing changes?']])}` },
    { h: 'The power and interest grid', src: 'Session 6, slide 8', body: `
<p><b>Power</b> is how much a stakeholder can change the outcome. <b>Interest</b> is how much the outcome matters to them. The <b>[[power and interest grid]]</b> tells you how to deal with each one.</p>
${FIGS.grid}
<ul><li><b>High power, high interest:</b> manage closely, and consult them before you decide.</li><li><b>High power, low interest:</b> keep satisfied, with clear and brief updates.</li><li><b>Low power, high interest:</b> keep informed, and listen to their concerns.</li><li><b>Low power, low interest:</b> monitor, and reassess at each step.</li></ul>
${FLAG('In the diagram on slide 8, the labels on the interest axis are swapped: “High” is on the left and “Low” is on the right. The text beside it is correct. The drawing above follows the text, with interest rising to the right.')}
<p><b>A warning about fairness:</b> the grid tells you how to <b>communicate</b>. It does not say whose interests count more. Students often have little power and much to lose.</p>` },
    { h: 'Why insiders betray trust: MICE', src: 'Session 6, slide 10', body: `
<p>An <b>[[insider motive]]</b> is a reason why someone with access may betray trust. The four motives spell <b>[[MICE]]</b>.</p>
${T(['Motive', 'Meaning', 'Question for step 1'], [
  ['<b>M</b>oney', 'Pressure from financial need', 'Does the problem statement consider financial pressure?'],
  ['<b>I</b>deology', 'Belief that the act is justified', 'Are all alternatives given a fair hearing?'],
  ['<b>C</b>ompromise (coercion)', 'Forced by threat or blackmail', 'Is anyone being pressured, and is a safe route open?'],
  ['<b>E</b>go', 'Desire for status or recognition', 'Is the decision driven by recognition rather than duty?']])}
<p><b>Careful:</b> here “compromise” does not mean “meeting in the middle”. It means that someone has power over the person, such as a secret, and uses it to force them. <b>Coercion</b> is force by threats.</p>` },
    { h: 'Four professional duties', src: 'Session 6, slide 11', body: `
<p>The numbers come from the code of ethics of the ACM, the Association for Computing Machinery.</p>
${T(['ACM', 'The duty', 'When you use it'], [
  ['2.4', 'Accept and provide appropriate professional review', 'Ask a colleague to check your evaluation before you act'],
  ['2.6', 'Perform work only in areas of competence', 'Send a legal question to someone who knows privacy law'],
  ['3.2', 'Encourage, and evaluate, how members of the group meet their social responsibilities', 'Check whether the plan meets the group’s duty to students'],
  ['3.6', 'Use care when modifying or retiring systems', 'Plan a way back before you change the system']])}
<p>The 3.2 wording above is shortened. The third number that you need for security cases is <b>2.9</b>: design and implement systems that are robustly and usably secure.</p>
<p><b>Hooks:</b> 2.<b>4</b> = <b>four</b> eyes (review). 2.<b>6</b> = stay in your <b>six</b>-yard box (competence). 3.<b>2</b> = <b>we two</b> and society. 3.<b>6</b> = turn round 360 degrees before you change it.</p>` }
  ] });
TERMS('6B', [
  ['Stakeholder', 'A person or group affected by, or able to affect, the outcome.'],
  ['Power and interest grid', 'A two-by-two map of stakeholders by power and interest.'],
  ['Insider motive', 'A reason someone with access may betray trust.'],
  ['MICE', 'Four insider motives: money, ideology, compromise and ego.'],
  ['Duty of competence', 'ACM 2.6: perform work only in areas of competence.'],
  ['Social responsibility', 'ACM 3.2: responsibilities to society of the members of an organisation.'],
  ['Robustly secure', 'Designed so that it resists misuse and failure (ACM 2.9).']
]);
TOPIC({ id: '6C', session: 6, title: 'Escalation, whistleblowing and acceptable-use policies', mins: 30,
  goal: 'Write a memo that a director can act on, judge when to report outside, and draft policy clauses that work.',
  sections: [
    { h: 'When your manager says “leave it”', src: 'Session 6, slides 12, 14 and 20', body: `
<p>A technician finds student records in an open folder. Her manager says, “Leave it; we fix it next year.” She has not finished her duty, but she should not post it on social media either. She should <b>escalate</b>. <b>[[Escalation]]</b> means passing a concern up when the first attempt fails.</p>
${FLOW(['Tell the manager', 'Write to the director', 'Use the internal channel, such as the data protection officer', 'Outside body, only if the inside routes fail'])}
<p>The slides use the phrase “escalation ladder” but do not draw it. The order above is this site’s reading of slides 14 to 16.</p>` },
    { h: 'The escalation memo: six elements', src: 'Session 6, slide 14', body: `
<p>An <b>[[escalation memo]]</b> is a dated request for action, with evidence, sent to a higher authority.</p>
${T(['Element', 'What it contains', 'Example'], [
  ['Problem', 'One-sentence problem statement', '“Student records are readable by all staff in a shared folder”'],
  ['Evidence', 'Dated facts, not opinions', '“Folder access list exported on 12 May”'],
  ['Duty', 'The ACM point at stake', '“ACM 2.9: design systems that are robustly and usably secure”'],
  ['Options tried', 'What was already attempted', '“Raised verbally with the manager on 12 May”'],
  ['Request', 'The specific action wanted', '“Restrict folder access this week”'],
  ['Deadline', 'When a reply is needed', '“Reply by Friday, 14:00”']])}
<p><b>Memory line:</b> “<b>P</b>oor <b>E</b>vidence <b>D</b>oes <b>O</b>nly <b>R</b>aise <b>D</b>oubt”: Problem, Evidence, Duty, Options tried, Request, Deadline.</p>
<p><b>Fact or opinion?</b> “The folder was open to 214 staff on 12 May” is a fact. “The manager is careless” is an opinion, and it will ruin the memo.</p>` },
    { h: 'Whistleblowing: four conditions', src: 'Session 6, slide 16', body: `
<p><b>[[Whistleblowing]]</b> means reporting wrongdoing by others, first inside the organisation where that is safe.</p>
<ol><li><b>Inside first</b>, when a safe internal channel exists.</li><li><b>Outside only</b> when the internal routes have failed or are unsafe, or the harm is serious and urgent.</li><li><b>Only what is needed.</b> Limit it to what the public or a regulator needs, with factual, dated evidence.</li><li><b>Keep a record</b> of every report, the date and any reply.</li></ol>
<p><b>[[Good-faith disclosure]]</b> means reporting honestly and with evidence, not for gain.</p>
${ADDED('Ghana has a <b>Whistleblower Act, 2006 (Act 720)</b>. Published summaries say that it lets a person with reasonable cause report an impropriety to people such as an employer, a police officer or the Attorney-General, and that it forbids punishing the person for it. It is not on your slides, and the full text was not checked for this site.')}` },
    { h: 'The acceptable-use policy', src: 'Session 6, slides 17 and 18', body: `
<p>An <b>[[acceptable-use policy]]</b> (AUP) is a set of rules on what users may and may not do with systems.</p>
${T(['Element', 'What it does', 'Example clause'], [
  ['Scope', 'Says who and what is covered', '“All staff, students and contractors using university devices”'],
  ['[[Permitted use]]', 'States what is allowed', '“Official work and limited personal use that does not interfere with duties”'],
  ['[[Prohibited use]]', 'Names specific forbidden acts', '“Copying student records to personal storage without written approval”'],
  ['Consequences', 'States a proportionate response', '“Breaches are handled under the staff disciplinary procedure”'],
  ['Review date', 'Says when it is looked at again', '“Reviewed every 12 months”']])}
<p>A good clause passes <b>four checks</b>:</p>
<ul><li><b>Clear:</b> a reader can say what is allowed and what is not.</li><li><b>Enforceable:</b> someone can check whether it was broken.</li><li><b>Proportionate:</b> the consequence matches the risk.</li><li><b>Reviewable:</b> it carries a review date.</li></ul>
<p>“Use computers responsibly” fails the first two. Nobody can say what “responsibly” means, so nobody can check it.</p>` }
  ] });
TERMS('6C', [
  ['Escalation', 'Passing a concern up when the first attempt fails.'],
  ['Escalation memo', 'A dated, evidenced request for action to a higher authority.'],
  ['Whistleblowing', 'Reporting wrongdoing by others, first internally where safe.'],
  ['Good-faith disclosure', 'Reporting a concern honestly and with evidence, not for gain.'],
  ['Acceptable-use policy', 'Rules on what users may and may not do with systems. Shortened to AUP.'],
  ['Permitted use', 'Activities the policy allows.'],
  ['Prohibited use', 'Activities the policy forbids by name.'],
  ['Consequence clause', 'The response to a breach of the policy.'],
  ['Review date', 'The date by which the policy must be reviewed.'],
  ['Enforceable clause', 'A rule that someone can check and apply.'],
  ['Proportionate clause', 'A rule whose response matches the risk.']
]);

MCQ('6A', 'Session 6, slide 3', 'What must a good problem statement name?', [
  ['One actor, one duty and one harm', 'Right. Who must act, what they must do, and what goes wrong.'],
  ['One owner, one date and one control', 'That belongs to step 4, implementation.'],
  ['At least three options', 'That belongs to step 2, alternatives.'],
  ['The name of the guilty person', 'It states a problem. It is not a verdict on a person.']]);
MCQ('6A', 'Session 6, slide 5', 'Which is the strongest problem statement?', [
  ['The clinic must protect patient data; open files risk exposing it', 'Right. It has an actor, a duty and a harm.'],
  ['The clinic is careless and everybody knows it very well', 'This is an opinion. It has no duty and no harm.'],
  ['Something should be done about patient files in the very near future', 'There is no actor. Who should do it?'],
  ['Patient files are important to doctors, nurses and managers', 'True, but it states no problem.']]);
MCQ('6A', 'Session 6, slide 4', 'What is the usual cause of decisions with “only one option”?', [
  ['Skipping the alternatives step', 'Right. Nobody looked for other options.'],
  ['Having too many stakeholders', 'More people usually bring more options.'],
  ['Reviewing the results too often', 'Reviews come after the decision.'],
  ['Citing an ACM point', 'Citing the Code helps you to compare options.']]);
MCQ('6A', 'Session 6, slide 5', 'Which option must always be among the alternatives?', [
  ['Stopping the activity', 'Right. It makes you ask whether the activity is needed at all.'],
  ['Buying new software', 'This may be an option, but it is not required.'],
  ['Waiting until next year', 'Delay is not the required option.'],
  ['Asking the police to decide', 'The model does not require this.']]);
MCQ('6A', 'Session 6, slide 6', 'A plan works only if nobody hears about it. Which test does it fail?', [
  ['Publicity', 'Right. You should be comfortable if it were reported.'],
  ['Fairness', 'Fairness asks who bears the cost and who gains.'],
  ['Code', 'The Code test asks which ACM points apply.'],
  ['Competence', 'That is an ACM duty, not one of the four tests.']], 'Imagine the evening news.');
MCQ('6A', 'Session 6, slide 9', 'Which sentence is a proper implementation step?', [
  ['“Efua will close open access by Friday 14:00”', 'Right. It has one owner, one date and one control.'],
  ['“The whole team will improve our security very soon”', 'No single owner, no date and no clear control.'],
  ['“Security matters to all of us”', 'This is a value, not an action.'],
  ['“Somebody should look at the folder”', '“Somebody” usually means nobody.']]);
MCQ('6A', 'Session 6, slides 4 and 9', 'The review at step 5 finds that some harm remains. What happens next?', [
  ['Return to step 1', 'Right. New facts reopen the problem.'],
  ['Close the case, because all steps are done', 'The model is a loop. Harm means that the duty is not met.'],
  ['Go straight to step 4 with the same plan', 'The same plan has just failed to remove the harm.'],
  ['Delete the record of the decision', 'Records let a later reviewer check the reasoning.']]);
MCQ('6A', 'Session 6, slide 6', 'A cost-saving plan puts all the extra work on unpaid interns. Which warning sign is this?', [
  ['The cost falls on those with least power', 'Right. This is the warning sign for the fairness test.'],
  ['The option works only if nobody knows about it', 'That is the sign for the publicity test.'],
  ['No ACM point is cited', 'That is the sign for the code test.'],
  ['Harm is named but never weighed', 'That is the sign for the harm test.']]);
MCQ('6B', 'Session 6, slide 8', 'A regulator could shut a project down, but pays it little attention. How should you treat this stakeholder?', [
  ['Keep satisfied, with brief updates', 'Right. High power, low interest.'],
  ['Manage closely and consult first', 'That is for high power <b>and</b> high interest.'],
  ['Keep informed and listen to concerns', 'That is for low power and high interest.'],
  ['Monitor and reassess', 'That is for low power and low interest.']]);
MCQ('6B', 'Session 6, slide 8', 'Students care deeply about a new system but cannot change it. Where do they sit on the grid?', [
  ['Low power, high interest', 'Right. Keep them informed and listen to them.'],
  ['High power, high interest', 'They have interest, but little power.'],
  ['Low power, low interest', 'They care deeply, so their interest is high.'],
  ['High power, low interest', 'It is the other way round.']]);
MCQ('6B', 'Session 6, slide 10', 'A technician leaks files because a stranger threatens to reveal his secret. Which motive is this?', [
  ['Compromise', 'Right. He is forced by threat or blackmail.'],
  ['Money', 'He is not described as needing money.'],
  ['Ideology', 'He does not believe that the act is right.'],
  ['Ego', 'He is not looking for status.']], 'C = coercion.');
MCQ('6B', 'Session 6, slide 10', 'An engineer leaks plans because she believes the public has a right to see them. Which motive is this?', [
  ['Ideology', 'Right. She believes that the act is justified.'],
  ['Ego', 'Ego would be a wish for status or recognition.'],
  ['Compromise', 'Nobody is threatening her.'],
  ['Money', 'She gains no money.']]);
MCQ('6B', 'Session 6, slide 11', 'A programmer is asked to decide whether a contract breaks privacy law. Which ACM point guides the programmer?', [
  ['2.6, work only in areas of competence', 'Right. Refer the legal question to someone competent in privacy law.'],
  ['3.6, care when modifying or retiring systems', 'No system is being changed.'],
  ['2.4, accept and provide professional review', 'Review is useful, but the main point here is the limit of one’s competence.'],
  ['2.9, robustly and usably secure systems', 'The question is about legal advice, not design.']]);
MCQ('6B', 'Session 6, slide 11', 'Before replacing the attendance system, the team prepares a way to go back to the old one. Which ACM point is this?', [
  ['3.6', 'Right. Use care when modifying or retiring systems.'],
  ['2.4', 'That is about professional review.'],
  ['2.6', 'That is about competence.'],
  ['3.2', 'That is about the social responsibilities of the group.']]);
MCQ('6B', 'Session 6, slide 7', 'In the shared-folder case, which question would the technician most likely ask for herself?', [
  ['Am I safe if I report?', 'Right. She cares about doing her job and staying protected.'],
  ['What does reporting cost the department?', 'That is the manager’s question.'],
  ['Are my records protected?', 'That is the students’ question.'],
  ['Will trust in the university be damaged?', 'That is the wider public’s question.']]);
MCQ('6B', 'Session 6, slide 19', 'Who counts as a stakeholder?', [
  ['Anyone affected by the outcome or able to affect it', 'Right. Both directions count.'],
  ['Only people who own shares in the company or its partners', 'That is a <b>share</b>holder, a different word.'],
  ['Only people with the power to decide', 'People with no power can be deeply affected.'],
  ['Only staff who are named in the policy', 'Students and the public count too.']]);
MCQ('6C', 'Session 6, slide 14', 'Which line belongs under “Evidence” in an escalation memo?', [
  ['“Access list exported on 12 May shows 214 users”', 'Right. It is a dated fact.'],
  ['“The manager does not care about students or their data”', 'That is an opinion about a person.'],
  ['“Please restrict access this week”', 'That is the request.'],
  ['“Reply by Friday, 14:00”', 'That is the deadline.']]);
MCQ('6C', 'Session 6, slide 14', 'Which element is missing from this memo: problem, evidence, duty, request, deadline?', [
  ['Options tried', 'Right. Say what was already attempted.'],
  ['Consequences', 'That is an element of an acceptable-use policy.'],
  ['Scope', 'That is an element of a policy or a notice.'],
  ['Punishment', 'A memo asks for action. It does not punish.']]);
MCQ('6C', 'Session 6, slide 16', 'When may someone report outside the organisation?', [
  ['When internal routes have failed or are unsafe', 'Right. The slide also accepts harm that is serious and urgent.'],
  ['Whenever they are angry with the manager or the company', 'Anger is not a condition.'],
  ['Always before telling anyone inside', 'Inside first, when a safe channel exists.'],
  ['Never, whatever the harm', 'Serious and urgent harm can justify it.']]);
MCQ('6C', 'Session 6, slide 16', 'A whistleblower sends a regulator the whole student database as proof. What went wrong?', [
  ['More was disclosed than the regulator needed', 'Right. A short, dated sample or an access list would have been enough.'],
  ['A regulator may never receive reports', 'A regulator is one of the bodies that may need the information.'],
  ['The report should have had no evidence attached', 'Evidence is needed. It must be factual, dated and limited.'],
  ['Nothing went wrong', 'It exposed every student a second time.']]);
MCQ('6C', 'Session 6, slide 18', '“Users should behave sensibly online.” Which check does this clause fail first?', [
  ['Clear', 'Right. Nobody can say what “sensibly” allows or forbids.'],
  ['Reviewable', 'It has no review date, but the first problem is that nobody knows what it means.'],
  ['Proportionate', 'No consequence is stated, so this cannot be judged yet.'],
  ['Profitable', 'This is not one of the four checks.']]);
MCQ('6C', 'Session 6, slide 17', '“Copying student records to personal storage without written approval.” Which AUP element is this?', [
  ['Prohibited use', 'Right. It names one specific forbidden act.'],
  ['Permitted use', 'It describes what is <b>not</b> allowed.'],
  ['Scope', 'Scope says who and what the policy covers.'],
  ['Consequences', 'It does not say what happens after a breach.']]);
MCQ('6C', 'Session 6, slide 18', 'A policy says that any personal email at work means dismissal. Which check does it fail?', [
  ['Proportionate', 'Right. The consequence is far too heavy for the risk.'],
  ['Clear', 'It is very clear. It is just unfair.'],
  ['Enforceable', 'Someone could check it. The trouble is the size of the penalty.'],
  ['Evidence', 'That is an element of a memo.']]);
MCQ('6C', 'Session 6, slides 16 and 19', 'What makes a disclosure a good-faith disclosure?', [
  ['It is honest, has evidence, and is not for gain', 'Right. Those are the points in the slide’s definition.'],
  ['It is always made in secret', 'Secrecy is not part of the definition.'],
  ['It is made only by a manager or a senior officer', 'Anyone may report a concern.'],
  ['It turns out to please everyone', 'Honest reports are often unwelcome.']]);
