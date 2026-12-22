TOPIC({ id: '5A', session: 5, title: 'The Panopticon and staff monitoring', mins: 25,
  goal: 'Explain why visible monitoring changes behaviour, compare open and secret monitoring, and write a fair monitoring notice.',
  sections: [
    { h: 'Start here: the prison with one guard', src: 'Session 5, slides 4 and 5', body: `
<p>Jeremy Bentham designed a round prison that he called the <b>[[inspection-house]]</b>. The cells form a ring. In the middle stands a tower. One guard in the tower can see every cell, but the prisoners <b>cannot see whether the guard is there</b>. This design is the <b>[[Panopticon]]</b>.</p>
${FIGS.panopticon}
<p>So the prisoners behave as if they are always watched, even when the tower is empty. The effect comes from <b>uncertainty</b>, not from constant watching.</p>
<p>You know this already. When a teacher leaves the room and says, “I may come back at any moment”, the class stays quiet for a while.</p>
<p><b>[[Self-regulation]]</b> means changing your own behaviour because you may be watched. No punishment is needed.</p>` },
    { h: 'Three kinds of monitoring', src: 'Session 5, slide 6', body: `
<p><b>[[Surveillance]]</b> is the systematic watching or recording of people. It can be done in a fair way or an unfair way.</p>
${T(['Kind', 'What it does to staff', 'Ethical note'], [
  ['<b>[[Disclosed|Disclosed monitoring]] and proportionate</b>', 'They know the rules and can plan around them', 'A notice says what is watched, why, and who sees the data'],
  ['<b>[[Covert|Covert monitoring]]</b> (secret)', 'It deters for a short time. Then it is discovered, and trust is lost', 'Staff are not told, so there is no consent'],
  ['<b>Excessive and continuous</b>', 'They feel watched all the time, and may stop reporting problems', 'It breaks the proportionality test']])}
<p><b>The sentence to remember:</b> the question is not <b>whether</b> to monitor, but <b>how openly</b> and <b>how far</b>.</p>
<p>A disclosed policy keeps the useful part of the Panopticon. Staff know that checks happen, but not the exact moment. The uncertainty is there, and it is honest.</p>` },
    { h: 'Limits of visible monitoring', src: 'Session 5, slide 7', body: `
<ul><li><b>[[Compliance without commitment]]:</b> people follow the rule only while someone looks. Think of the student who stops talking only when the teacher turns round.</li>
<li><b>Gaming the measure:</b> meeting the number while missing the point. If staff are judged by calls per hour, they may cut calls short.</li>
<li><b>Hidden channels:</b> monitoring that feels unfair can push misuse to places the system cannot see, such as a private phone.</li>
<li><b>Old habits:</b> review monitoring, and stop it when it no longer reduces risk.</li></ul>` },
    { h: 'How to write a monitoring notice', src: 'Session 5, slide 15', body: `
<p>A <b>[[monitoring notice]]</b> is a written statement of what is watched, why and how. It has five elements.</p>
${T(['Element', 'What it must state', 'Example'], [
  ['Scope', 'Which systems and data are monitored', '“Work email and the file server are logged”'],
  ['Purpose', 'Why monitoring happens', '“To protect client records from unauthorised copying”'],
  ['Access', 'Who can see the data, and when', '“Only the security team, on a documented request”'],
  ['Retention', 'How long the data is kept', '“Logs are kept for 90 days”'],
  ['Questions', 'How staff can ask or appeal', '“Questions go to the data protection officer”']])}
<p><b>Memory line:</b> <b>S</b>taff <b>P</b>refer <b>A</b> <b>R</b>ule <b>Q</b>uickly: Scope, Purpose, Access, Retention, Questions.</p>
<p><b>Vague:</b> “We may monitor activity as needed.” <b>Clear:</b> “We log downloads from the client file server.” A reader of the second one knows exactly what is watched.</p>` }
  ] });
TERMS('5A', [
  ['Panopticon', 'Bentham’s prison design: one observer can see every cell, and nobody inside knows when they are watched.'],
  ['Inspection-house', 'Bentham’s name for the Panopticon building.'],
  ['Surveillance', 'Systematic watching or recording of people’s activity.'],
  ['Disclosed monitoring', 'Monitoring that people are told about in advance.'],
  ['Covert monitoring', 'Monitoring that people are not told about.'],
  ['Self-regulation', 'Changing one’s own behaviour because one may be watched.'],
  ['Compliance without commitment', 'Following rules only while being watched.'],
  ['Monitoring notice', 'A written statement of what is watched, why and how.'],
  ['Transparency', 'Being open about what is monitored and why.'],
  ['Retention period', 'How long monitoring data is kept.'],
  ['Trust', 'Confidence that others will act fairly and as promised.']
]);
TOPIC({ id: '5B', session: 5, title: 'Neutralisation and the Fraud Triangle', mins: 30,
  goal: 'Hear an excuse and name its technique at once, and find pressure, opportunity and rationalisation in a story.',
  sections: [
    { h: 'Why good people do wrong and sleep well', src: 'Session 5, slide 8', body: `
<p>Most people who break rules do <b>not</b> think that rules are bad. They believe stealing is wrong, and then they explain why <b>this time</b> is different. <b>[[Neutralisation]]</b> means justifying a wrong act to yourself so that you feel less guilt.</p>
<p>It is like switching off a smoke alarm so that you can fry fish. The alarm, your conscience, still works. You have just silenced it for now.</p>
<p>The excuse can come <b>before</b> the act (“they won’t mind”) or <b>after</b> it (“they deserved it”). If you can name the excuse, you know what your training or policy must answer.</p>` },
    { h: 'The five techniques', src: 'Session 5, slide 9', body: `
<p>Sykes and Matza named five patterns.</p>
${T(['Technique', 'Typical excuse', 'Computing example', 'The question it answers'], [
  ['[[Denial of responsibility]]', '“It was not my fault”', '“The script ran by itself”', 'Who did it? Not me.'],
  ['[[Denial of injury]]', '“Nobody is really harmed”', '“The client has plenty of money”', 'Who is hurt? No one.'],
  ['[[Denial of the victim]]', '“They deserved it”', '“The users left passwords on sticky notes”', 'Is there a victim? No, they asked for it.'],
  ['[[Condemnation of the condemners]]', '“Those judging me are worse”', '“Auditors skipped our system last year”', 'Who are you to judge?'],
  ['[[Appeal to higher loyalties]]', '“I did it for my group”', '“I copied files so my team could meet the deadline”', 'Whom did I do it for? My people.']])}
<p><b>To condemn</b> means to say that something is very bad. The <b>condemners</b> are the people who judge you: managers, auditors, police.</p>
<p><b>Memory line, with your fingers:</b> not <b>me</b>, not <b>hurt</b>, not <b>innocent</b>, not <b>better</b> than me, not for <b>myself</b>.</p>` },
    { h: 'The two that students confuse', src: 'Session 5, slide 9', body: `
<p><b>Denial of injury</b> or <b>denial of the victim</b>? Look at what the person says about the one who was harmed.</p>
<ul><li>“They will not <b>feel</b> it” → no harm → denial of <b>injury</b>.</li><li>“They <b>earned</b> it” → harm, but deserved → denial of the <b>victim</b>.</li></ul>
<p>And <b>denial of the victim</b> or <b>condemnation of the condemners</b>? Ask who is being attacked. If it is the person who was <b>harmed</b>, it is the victim. If it is the person who <b>judges</b>, it is the condemners.</p>` },
    { h: 'The Fraud Triangle', src: 'Session 5, slides 11 and 12', body: `
<p>Cressey studied people convicted of <b>[[embezzlement]]</b>, which is theft of money or property by someone trusted with it. He found three things that came together.</p>
${FIGS.triangle}
${T(['Element', 'Meaning', 'Example', 'Control'], [
  ['[[Pressure]]', 'A financial or personal need that the person feels unable to share', 'A secret gambling debt', 'Relieve it: confidential help'],
  ['[[Opportunity|Perceived opportunity]]', 'A belief that it can be done without being caught', 'One clerk counts the cash and also writes the report', 'Cut it: split the duties'],
  ['[[Rationalisation]]', 'A story that makes the act acceptable', '“I am only borrowing it”', 'Counter it: training and clear policy']])}
<p>A need that a person cannot talk about is called a <b>[[non-shareable problem]]</b>. In Cressey’s study, opportunity came from the person’s <b>trusted position</b>, not from their character alone. Removing <b>any one</b> side lowers the risk of fraud.</p>
<p><b>How the two theories meet:</b> Neutralisation is a close look at the third side of the triangle. It names five ways to rationalise.</p>` }
  ] });
TERMS('5B', [
  ['Neutralisation', 'Justifying a wrong act to oneself so that guilt is reduced.'],
  ['Techniques of neutralisation', 'The five excuse patterns identified by Sykes and Matza.'],
  ['Denial of responsibility', '“It was not my fault.”'],
  ['Denial of injury', '“Nobody was really harmed.”'],
  ['Denial of the victim', '“They deserved it.”'],
  ['Condemnation of the condemners', '“Those judging me are worse.”'],
  ['Appeal to higher loyalties', '“I did it for my group.”'],
  ['Fraud Triangle', 'Cressey’s model: pressure, opportunity and rationalisation together.'],
  ['Pressure', 'In the Fraud Triangle: a need the person feels unable to share.'],
  ['Non-shareable problem', 'A financial pressure that the person feels unable to disclose.'],
  ['Perceived opportunity', 'The belief that misuse can be done without being caught.'],
  ['Rationalisation', 'Telling oneself that the act is acceptable or only temporary.'],
  ['Embezzlement', 'Theft of money or property by someone trusted with it.']
]);
TOPIC({ id: '5C', session: 5, title: 'The seven theories together', mins: 20,
  goal: 'Match each of the seven theories to its question and its control, and choose the right one for a case.',
  sections: [
    { h: 'Why one theory is not enough', src: 'Session 5, slide 3', body: `
<p>Seven doctors look at one patient. The eye doctor sees eyes. The heart doctor hears the heart. None of them is wrong, but none of them sees the whole person. Each theory asks <b>one</b> question: why, where, when, or with which excuse.</p>
<p><b>[[Synthesis]]</b> means combining several theories to see the whole picture. It shows which question is still <b>unanswered</b> before you write a policy.</p>` },
    { h: 'The seven-theory table', src: 'Session 5, slide 13', body: `
<p>Learn this table well. It is the heart of Sessions 4 and 5.</p>
${T(['Theory', 'Question it answers', 'Control it implies', 'One-word hook'], [
  ['Theory of Planned Behaviour', 'Why would someone intend misuse?', 'Shape attitudes, norms and perceived control', 'Intend'],
  ['Routine Activity Theory', 'Where do target, offender and no guardian meet?', 'Break one element, such as adding a guardian', 'Meet'],
  ['Rational Choice Theory', 'Is misuse worth the effort and risk?', 'Raise effort and detection; reduce reward', 'Worth'],
  ['Space Transition Theory', 'Does behaviour change between spaces?', 'Monitor transitions such as remote access', 'Move'],
  ['Panopticon', 'Does visible monitoring deter?', 'Disclosed and proportionate monitoring', 'Watch'],
  ['Neutralisation Theory', 'Which excuses justify misuse?', 'Challenge excuses in policy and training', 'Excuse'],
  ['Fraud Triangle', 'Which pressure, opportunity and rationalisation meet?', 'Relieve pressure, cut opportunity, counter excuses', 'Need']])}
<p>The last column is a memory help added by this site.</p>
${FLAG('The course outline says “seven behavioural theories” but lists eight names, because it counts Planned Behaviour and its Control Tower extension separately. Session 5 uses the seven above. Write seven.')}` },
    { h: 'How to choose a theory for a case', src: 'Session 5, slides 3 and 13', body: `
<p>Look for the clue in the story.</p>
${T(['The story says…', 'Start with'], [
  ['“Nobody was checking”', 'Routine Activity Theory'],
  ['“It was easy and worth a lot”', 'Rational Choice Theory'],
  ['“Everyone does it” or “I thought it was fine”', 'Theory of Planned Behaviour'],
  ['“Since moving home…” or “online, he…”', 'Space Transition Theory'],
  ['“When the camera is on…”', 'Panopticon'],
  ['“They deserved it”, “no harm done”', 'Neutralisation Theory'],
  ['“She had a secret debt”', 'Fraud Triangle']])}
<p>A <b>[[control implication]]</b> is the control that a theory suggests. Two theories may point to different controls for the same case. The final test is always the same: is the chosen control <b>proportionate</b> and <b>disclosed</b>?</p>` }
  ] });
TERMS('5C', [
  ['Synthesis', 'Combining several theories to see the whole picture.'],
  ['Control implication', 'The control a theory suggests, given the question it answers.']
]);

MCQ('5A', 'Session 5, slide 4', 'Why does the Panopticon change behaviour?', [
  ['People cannot tell when they are being watched', 'Right. Uncertainty makes them act as if they are always watched.'],
  ['A guard watches every person at every single moment', 'The slide says the effect does <b>not</b> come from constant observation.'],
  ['Prisoners are punished every day', 'No punishment is needed for the effect.'],
  ['The walls are too high to climb', 'The idea is about being seen, not about escape.']], 'The empty tower still works.');
MCQ('5A', 'Session 5, slide 6', 'A company secretly records keystrokes. Staff find out three months later. What does the slide predict?', [
  ['Short-term deterrence, then loss of trust', 'Right. That is the pattern given for covert monitoring.'],
  ['Stronger trust, because staff were protected', 'Discovery of a secret usually damages trust.'],
  ['No reaction, because staff had agreed', 'They were not told, so consent is absent.'],
  ['Better reporting of problems', 'Staff who feel spied on tend to report less.']]);
MCQ('5A', 'Session 5, slide 6', 'Which question does the lecturer say we should ask about monitoring?', [
  ['How openly and how far?', 'Right. Not <b>whether</b>, but how openly and how far.'],
  ['Which brand of camera is best?', 'That is a technical detail.'],
  ['How can we hide it from staff?', 'That would be covert monitoring, which lacks consent.'],
  ['How can we record everything?', 'Excessive monitoring breaks the proportionality test.']]);
MCQ('5A', 'Session 5, slide 7', 'Support staff are rated by calls per hour, so they hang up early. What is this?', [
  ['Gaming the measure', 'Right. They meet the number while missing its purpose.'],
  ['Self-regulation', 'That is changing your behaviour because you may be watched. Here staff cheat the metric.'],
  ['Denial of injury', 'That is an excuse. No excuse is given here.'],
  ['Proportionate monitoring', 'The measure is producing the wrong behaviour.']]);
MCQ('5A', 'Session 5, slide 7', 'Drivers slow down only where they see a speed camera. Which limit of monitoring does this show?', [
  ['Compliance without commitment', 'Right. They follow the rule only while observed.'],
  ['Non-shareable problem', 'That belongs to the Fraud Triangle.'],
  ['Identity flexibility', 'That belongs to Space Transition Theory.'],
  ['Appeal to higher loyalties', 'That is a neutralisation technique.']]);
MCQ('5A', 'Session 5, slide 15', '“Logs are kept for 90 days.” Which element of a monitoring notice is this?', [
  ['Retention', 'Right. Retention says how long data is kept.'],
  ['Scope', 'Scope says which systems and data are monitored.'],
  ['Access', 'Access says who can see the data, and when.'],
  ['Purpose', 'Purpose says why monitoring happens.']]);
MCQ('5A', 'Session 5, slide 15', 'Which sentence belongs in a good monitoring notice?', [
  ['“We log downloads from the client file server”', 'Right. It says exactly what is watched.'],
  ['“We may monitor activity as needed and where appropriate”', 'Too vague. Which activity? Needed for what?'],
  ['“Staff should behave well at all times”', 'This is a wish. It says nothing about monitoring.'],
  ['“Monitoring details are secret”', 'A notice exists to make monitoring open.']]);
MCQ('5A', 'Session 5, slide 5', 'How can a company use the Panopticon idea honestly?', [
  ['Announce that random checks happen', 'Right. Staff know about the checks but not the moment, so the uncertainty is open.'],
  ['Put up false cameras and say nothing', 'This rests on deceiving staff.'],
  ['Watch only the staff it dislikes', 'That is unfair, and it is not what the design does.'],
  ['Record everything and deny it', 'That is covert monitoring plus a lie.']]);
MCQ('5B', 'Session 5, slide 9', '“The insurance will pay, so nobody loses.” Which technique is this?', [
  ['Denial of injury', 'Right. The speaker claims that there is no real harm.'],
  ['Denial of responsibility', 'That would be “it was not my fault”.'],
  ['Denial of the victim', 'That would be “they deserved it”.'],
  ['Appeal to higher loyalties', 'That would be “I did it for my group”.']], 'Not hurt = injury.');
MCQ('5B', 'Session 5, slide 9', '“My boss cheats on his expenses, so who is he to question me?” Which technique is this?', [
  ['Condemnation of the condemners', 'Right. The speaker attacks the person who judges.'],
  ['Denial of the victim', 'The boss is the judge here, not the person who was harmed.'],
  ['Denial of injury', 'The speaker does not claim that no harm was done.'],
  ['Appeal to higher loyalties', 'No group or friend is being helped.']], 'Who are <b>you</b> to judge?');
MCQ('5B', 'Session 5, slide 9', '“They never pay us overtime. They had it coming.” Which technique is this?', [
  ['Denial of the victim', 'Right. The speaker says that the company deserved it.'],
  ['Condemnation of the condemners', 'Close, but the company is attacked as the one who was harmed, not as a judge.'],
  ['Denial of responsibility', 'The speaker does not deny doing it.'],
  ['Denial of injury', 'The speaker accepts the harm and says that it is deserved.']]);
MCQ('5B', 'Session 5, slide 8', 'What does Neutralisation Theory say about most offenders?', [
  ['They share normal values but excuse themselves', 'Right. That is why they need an excuse at all.'],
  ['They reject all rules and live by different values', 'The slide says that neutralisation makes misuse possible <b>without</b> rejecting rules.'],
  ['They never feel guilt', 'The techniques exist because they would feel guilt.'],
  ['They act only for money', 'Money is not part of this theory.']]);
MCQ('5B', 'Session 5, slide 11', 'A cashier has a secret gambling debt. Which element of the Fraud Triangle is this?', [
  ['Pressure', 'Right. It is a need that the person feels unable to share.'],
  ['Opportunity', 'That would be a chance to act without being caught.'],
  ['Rationalisation', 'That would be the story that makes it feel acceptable.'],
  ['Guardianship', 'That belongs to Routine Activity Theory.']]);
MCQ('5B', 'Session 5, slides 11 and 13', 'One clerk both approves payments and checks the accounts. Which control cuts the opportunity?', [
  ['Give the two tasks to different people', 'Right. Now one person cannot act and hide it alone.'],
  ['Offer free counselling on debt', 'That relieves <b>pressure</b>, not opportunity.'],
  ['Teach staff that “borrowing” without approval is theft', 'That counters <b>rationalisation</b>.'],
  ['Praise the clerk for working hard', 'This changes none of the three elements.']]);
MCQ('5B', 'Session 5, slide 12', 'In Cressey’s study, where did opportunity mainly come from?', [
  ['The trusted position the person held', 'Right. They could do it because they had been trusted with money.'],
  ['A bad character that they had always had', 'The slide says it was <b>not</b> from character alone.'],
  ['Weak passwords', 'His study was about people trusted with money, not about computers.'],
  ['Pressure from the police', 'This is not in the study.']]);
MCQ('5B', 'Session 5, slide 12', '“I only borrowed the money. I will put it back.” Which element is this?', [
  ['Rationalisation', 'Right. The act is seen as a loan, not a theft.'],
  ['Pressure', 'Pressure would be the reason why the money was needed.'],
  ['Opportunity', 'Opportunity would be the chance to take it unseen.'],
  ['Deterrence', 'That is discouraging an act by making its risk clear.']]);
MCQ('5C', 'Session 5, slide 13', 'Which theory asks, “Is misuse worth the effort and risk?”', [
  ['Rational Choice Theory', 'Right. It weighs effort, reward and risk.'],
  ['Routine Activity Theory', 'It asks where target, offender and no guardian meet.'],
  ['Panopticon', 'It asks whether visible monitoring deters.'],
  ['Fraud Triangle', 'It asks which pressure, opportunity and rationalisation meet.']], 'Hook: “worth”.');
MCQ('5C', 'Session 5, slide 13', 'Which control does Neutralisation Theory imply?', [
  ['Challenge excuses in policy and training', 'Right. If the excuse is the problem, answer the excuse.'],
  ['Monitor remote access', 'That is the control from Space Transition Theory.'],
  ['Raise effort and detection, and reduce reward', 'That is the control from Rational Choice Theory.'],
  ['Add a guardian', 'That is the control from Routine Activity Theory.']]);
MCQ('5C', 'Session 5, slide 13', '“Relieve pressure, cut opportunity, counter excuses.” Which theory gives this advice?', [
  ['Fraud Triangle', 'Right. One control for each side of the triangle.'],
  ['Neutralisation Theory', 'It covers excuses only.'],
  ['Theory of Planned Behaviour', 'Its advice is to shape attitudes, norms and perceived control.'],
  ['Space Transition Theory', 'Its advice is to monitor transitions such as remote access.']]);
MCQ('5C', 'Session 5, slide 3', 'What is the main purpose of a synthesis?', [
  ['To see which question is still unanswered', 'Right. It shows the gap before a policy is written.'],
  ['To prove that one theory beats the others', 'Each theory answers its own question.'],
  ['To make the policy document longer', 'Length is not the aim.'],
  ['To avoid choosing any control', 'The table exists to help you choose controls.']]);
MCQ('5C', 'Session 5, slide 13', 'Since staff began working from home, records are altered more often. Which theory fits first?', [
  ['Space Transition Theory', 'Right. The clue is the change of space.'],
  ['Fraud Triangle', 'Nothing in the story shows a secret need or a rationalisation.'],
  ['Panopticon', 'It may help with the control, but the clue here is the move home.'],
  ['Neutralisation Theory', 'No excuse is quoted.']]);
MCQ('5C', 'Session 5, slide 3', 'What is the final test for any control that you choose?', [
  ['Is it proportionate and disclosed?', 'Right. The slide names this as the final test.'],
  ['Is it the most expensive one?', 'Cost does not show that a control is right.'],
  ['Does it catch every single offender?', 'No control does, and trying to can lead to excessive monitoring.'],
  ['Is it hidden from staff?', 'The opposite: it should be disclosed.']]);
MCQ('5C', 'Session 5, slide 13', 'How many theories are in the lecturer’s synthesis table?', [
  ['Seven', 'Right. The Control Tower is an extension of Planned Behaviour, so it is not counted again.'],
  ['Five', 'Five is the number of neutralisation techniques.'],
  ['Eight', 'The outline names eight, but the table in Session 5 has seven.'],
  ['Three', 'Three is the number of sides of the Fraud Triangle.']]);
MCQ('5C', 'Session 5, slide 13', 'Which pair of theories both deal with the story a person tells to feel innocent?', [
  ['Neutralisation and the Fraud Triangle', 'Right. Neutralisation names the excuses, and the triangle calls them rationalisation.'],
  ['Routine Activity and Space Transition', 'These look at conditions and places.'],
  ['Rational Choice and the Panopticon', 'These look at risk and at being seen.'],
  ['Planned Behaviour and Routine Activity', 'The first has attitude, but the second has no part about excuses.']]);
