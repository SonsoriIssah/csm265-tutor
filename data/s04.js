TOPIC({ id: '4A', session: 4, title: 'Planned Behaviour and the Control Tower', mins: 25,
  goal: 'Explain how three predictors lead to an act, and draw the Control Tower with every arrow in the right place.',
  sections: [
    { h: 'Start here: why predict bad behaviour?', src: 'Session 4, slide 3', body: `
<p>A mechanic listens to an engine and says, “This will break down soon.” Theories of behaviour do the same for people and systems. They show the <b>conditions</b> in which misuse becomes likely, so that you can act <b>before</b> the harm.</p>
<ul><li>Ethics training alone rarely stops misuse when there is pressure and an easy chance.</li><li>Prediction lets us place controls early. A <b>control</b> is anything that prevents, discourages or detects misuse.</li><li>These theories support your judgement. They <b>cannot</b> tell you what one named person will do.</li></ul>` },
    { h: 'The Theory of Planned Behaviour', src: 'Session 4, slide 4', body: `
<p>Before you act, you usually plan to act. That plan is called an <b>[[intention]]</b>. The [[Theory of Planned Behaviour]] says that three things shape it.</p>
${T(['Predictor', 'The question in the person’s mind', 'Computing example'], [
  ['[[Attitude]]', 'Do I think this act is good or bad for me?', 'Copying data to a personal drive seems harmless'],
  ['[[Subjective norm]]', 'Do people I respect expect this of me?', 'Colleagues openly share “backup” copies'],
  ['[[Perceived behavioural control]]', 'Do I believe I can do it, and get away with it?', 'I have admin rights and no one checks the logs']])}
${FLOW(['Three predictors', 'Intention', 'Behaviour'])}
<p><b>Memory line:</b> “I <b>like</b> it, they <b>like</b> it, I <b>can</b> do it.” Like it = attitude. They like it = norm. Can do it = control.</p>
<p><b>Watch the word “perceived”.</b> It is about what the person <b>believes</b>. If the logs are checked but nobody knows, the person still feels safe.</p>` },
    { h: 'The Control Tower', src: 'Session 4, slides 5 and 6', body: `
<p>An airport control tower does not fly the planes. It watches, and it sends signals back. The <b>[[Control Tower]]</b> adds two parts to Planned Behaviour:</p>
<ul><li><b>[[Stakeholder demand]]:</b> pressure from users, clients, regulators and employers. It enters at the <b>subjective norm</b>, because it changes what people think is expected.</li>
<li><b>[[Sensor feedback loop]]:</b> signals from monitoring, such as logs, alerts and audits. They feed back into <b>perceived control</b>, because they change what people think they can get away with.</li></ul>
${FIGS.tower}
${FLAG('In the diagram on slide 5, the arrow from stakeholder demand goes to <b>Attitude</b>. The text on the same slide, and step 2 of Activity 1, say it goes to the <b>subjective norm</b>. This site follows the text. If you draw it in the exam, draw the arrow into subjective norm.')}
<p><b>How to remember the two arrows:</b> demand comes from <b>people</b>, and the norm is about <b>people</b>. Sensors <b>check</b> you, and control is about whether anyone <b>checks</b>.</p>` }
  ] });
TERMS('4A', [
  ['Theory of Planned Behaviour', 'A theory that predicts behaviour from attitude, norms and perceived control.'],
  ['Attitude', 'How good or bad a person judges an act to be.'],
  ['Subjective norm', 'The social pressure a person feels from people they respect.'],
  ['Perceived behavioural control', 'A belief about how easily one can act, and get away with it.'],
  ['Intention', 'The plan to act, which predicts behaviour.'],
  ['Control Tower', 'Planned Behaviour extended with stakeholder demand and a sensor feedback loop.'],
  ['Stakeholder demand', 'Pressure from users, clients, regulators and employers.'],
  ['Sensor feedback loop', 'Monitoring signals that feed back into perceived control.']
]);
TOPIC({ id: '4B', session: 4, title: 'Routine Activity and Rational Choice', mins: 25,
  goal: 'Find the three elements in a story, score effort, reward and risk, and choose the control that breaks the pattern.',
  sections: [
    { h: 'Routine Activity Theory: three things must meet', src: 'Session 4, slide 7', body: `
<p>Think of a mango tree by the road. Fruit disappears when (1) a hungry boy passes, (2) the mangoes are ripe and low, and (3) nobody is watching. Take away any <b>one</b> of these, and the mangoes stay.</p>
<p>[[Routine Activity Theory]] (RAT) says the same about misuse.</p>
${T(['Element', 'Question to ask', 'Computing example'], [
  ['[[Motivated offender]]', 'Who has a reason to misuse this?', 'A contractor who is about to lose a contract'],
  ['[[Suitable target]]', 'Is the data valuable and easy to take?', 'A full customer export on a shared drive'],
  ['Absence of a [[capable guardian]]', 'Is anyone or anything watching?', 'No access review or alert for six months']])}
<p>Misuse becomes likely when all three meet at the same time and place. This meeting is called <b>[[convergence]]</b>.</p>
${FIGS.rat}
${FLAG('The diagram on slide 8 labels the third circle “capable guardian”, as if misuse happens where a guardian is <b>present</b>. The text on slide 7 says the opposite: the danger is the guardian’s <b>absence</b>. The drawing above follows the text.')}` },
    { h: 'Breaking the pattern', src: 'Session 4, slide 8', body: `
<ul><li>Removing <b>any one</b> element makes misuse less likely. You do not need to fix all three.</li>
<li>A guardian can be a person, a procedure or a technology.</li>
<li>Lowering the value of the target can work as well as adding guards. For example, <b>masking</b> hides part of the data, such as showing only the last four digits.</li>
<li>Guardianship must be <b>real</b>. A policy that nobody checks is not a guardian.</li></ul>` },
    { h: 'Rational Choice: is it worth it?', src: 'Session 4, slide 10', body: `
<p>[[Rational Choice Theory]] (RCT) says that offenders weigh three things before they act.</p>
${T(['Factor', 'What the offender asks', 'What a control should do'], [
  ['[[Effort]]', 'How hard is it?', '<b>Raise</b> it'],
  ['[[Reward]]', 'What do I gain?', '<b>Reduce</b> it'],
  ['[[Risk]]', 'Will I be caught and punished?', '<b>Raise</b> it']])}
<p>The reasoning is not perfect. It is limited by time, information and emotion. This is called <b>[[bounded rationality]]</b>. “Bounded” means “with limits”.</p>
<p><b>The most useful sentence on this slide:</b> a visible, quick response can deter more than a severe penalty that is rarely applied. <b>To deter</b> means to discourage. A small fine every time beats a huge fine once in ten years.</p>` },
    { h: 'Scoring a scenario', src: 'Session 4, slide 11', body: `
<p>Give each factor a score from 1 to 5.</p>
${T(['Factor', '1 means', '5 means'], [['Reward', 'Little to gain', 'A lot to gain'], ['Effort', 'Very easy', 'Very hard'], ['Risk of detection', 'Almost never noticed', 'Very likely to be noticed']])}
<p><b>Highest priority:</b> high reward, low effort, low risk. A thief’s dream is your emergency.</p>
<p><b>Careful:</b> a high number is not always bad. High <b>reward</b> is bad for you. High <b>effort</b> and high <b>risk of detection</b> are good for you.</p>` }
  ] });
TERMS('4B', [
  ['Routine Activity Theory', 'Misuse is likely when a target and an offender meet and no guardian is there. Shortened to RAT.'],
  ['Motivated offender', 'Someone with a reason to misuse.'],
  ['Suitable target', 'Something valuable and easy to take or misuse.'],
  ['Capable guardian', 'A person, procedure or system that deters or detects misuse.'],
  ['Convergence', 'Coming together in time and space.'],
  ['Rational Choice Theory', 'Offenders weigh effort, reward and risk before acting. Shortened to RCT.'],
  ['Effort', 'How hard an act is to carry out.'],
  ['Reward', 'What the offender gains from the act.'],
  ['Risk', 'In Rational Choice Theory: the chance of being detected and punished.'],
  ['Bounded rationality', 'Decisions made with limited time, information and emotion.'],
  ['Deterrence', 'Discouraging an act by making its risk clear and likely.']
]);
TOPIC({ id: '4C', session: 4, title: 'Space Transition and the limits of prediction', mins: 20,
  goal: 'Explain why behaviour changes online, and say what these theories cannot do.',
  sections: [
    { h: 'Space Transition Theory: a different person online?', src: 'Session 4, slide 12', body: `
<p>Some people who are polite in class are cruel in a comment section. [[Space Transition Theory]] (STT) asks why behaviour changes when people move between <b>physical space</b> (the real world) and <b>cyberspace</b> (the online world).</p>
${T(['Proposition', 'What it says', 'Example'], [
  ['Suppressed tendencies', 'A person who holds back in the physical world, because of status or reputation, may offend more online', 'A respected cashier who never touched cash changes records from home'],
  ['Cyberspace features', '[[Identity flexibility]], [[dissociative anonymity]] and weak deterrence give reasons to act online', 'Someone uses a false name and feels that it is “not really me”'],
  ['Movement between spaces', 'Offending can carry over from cyberspace to the physical world, and the reverse', 'An online bully begins to follow the victim home']])}
<p>A <b>proposition</b> is a statement that a theory claims is true.</p>
${ADDED('The theory’s author, K. Jaishankar, says on his website that the full theory has <b>seven</b> postulates (basic claims). Your slides teach the three above, so learn those.')}` },
    { h: 'Insider threat', src: 'Session 4, slides 13 and 16', body: `
<p>An <b>[[insider threat]]</b> is misuse by someone who has <b>lawful access</b> to the system. Insiders are hard to catch because they do not need to break in. They already have the key.</p>
<p>Remote work matters here because it is a change of space. The same person, with the same access, now works where nobody can see. An <b>[[audit log]]</b>, which records who did what, travels with the person. A supervisor’s eyes do not.</p>` },
    { h: 'What these theories cannot do', src: 'Session 4, slide 14', body: `
<ul><li>They predict <b>tendencies across groups</b>, not what a named person will do. “People in this situation often…” is fair. “Kofi will steal” is not.</li>
<li>Much of the evidence rests on <b>self-report</b>, which means people describing their own behaviour. People forget, and people lie.</li>
<li>Heavy monitoring can harm people and damage trust.</li>
<li>So act with <b>[[proportionality]]</b>: use no more monitoring than a real risk justifies, and <b>tell people</b> what is monitored.</li></ul>
<p>This last point is useful in almost any discussion question on Sessions 4 and 5.</p>` }
  ] });
TERMS('4C', [
  ['Space Transition Theory', 'Behaviour changes when people move between physical and cyber space. Shortened to STT.'],
  ['Suppressed tendency', 'A criminal tendency held back by social constraints.'],
  ['Identity flexibility', 'Easily changing or hiding one’s identity online.'],
  ['Dissociative anonymity', 'Feeling detached from one’s actions when unidentified online.'],
  ['Insider threat', 'Misuse by someone with legitimate access to a system.'],
  ['Audit log', 'A record of who did what in a system.'],
  ['Proportionality', 'Using no more monitoring or control than a real risk justifies.']
]);

MCQ('4A', 'Session 4, slide 4', '“My whole team keeps copies at home, so it must be fine.” Which predictor is this?', [
  ['Subjective norm', 'Right. The person is following what respected people around them seem to expect.'],
  ['Attitude', 'Attitude is the person’s own judgement of the act. Here the reason is the team.'],
  ['Perceived behavioural control', 'That would be about being able to do it and not being caught.'],
  ['Intention', 'Intention is the plan that comes <b>after</b> the three predictors.']], 'They like it = norm.');
MCQ('4A', 'Session 4, slide 4', 'In the Theory of Planned Behaviour, what comes directly before behaviour?', [
  ['Intention', 'Right. The three predictors form an intention, and intention predicts behaviour.'],
  ['Attitude', 'Attitude is one step earlier. It helps to form the intention.'],
  ['Stakeholder demand', 'That belongs to the Control Tower, and it acts on the subjective norm.'],
  ['Deterrence', 'That word belongs with Rational Choice Theory.']]);
MCQ('4A', 'Session 4, slides 5 and 6', 'According to the slide’s text, where does stakeholder demand enter the Control Tower?', [
  ['At the subjective norm', 'Right. Pressure from people changes what a person feels is expected.'],
  ['At attitude', 'The diagram on slide 5 shows this, but the text and Activity 1 say subjective norm.'],
  ['At perceived control', 'That is where the sensor feedback loop enters.'],
  ['Directly at behaviour', 'Nothing goes straight to behaviour except intention.']], 'People push on the people part.');
MCQ('4A', 'Session 4, slide 5', 'Staff learn that large downloads now trigger an alert. Which part of the model changes first?', [
  ['Perceived behavioural control', 'Right. Sensors change what people believe they can get away with.'],
  ['Stakeholder demand', 'That is outside pressure from users, clients and regulators.'],
  ['The motivated offender', 'That is an element of Routine Activity Theory, not of this model.'],
  ['Attitude', 'An alert does not first change whether the act seems good or bad.']]);
MCQ('4A', 'Session 4, slide 3', 'What is the main reason for predicting misuse?', [
  ['To place controls before harm occurs', 'Right. Prediction lets us act early.'],
  ['To know which employee will steal next month', 'The theories cannot say what a named person will do.'],
  ['To replace ethics training completely', 'Training still helps. The slide says training <b>alone</b> is not enough.'],
  ['To decide the length of a prison sentence', 'That is a matter for courts, not for these theories.']]);
MCQ('4A', 'Session 4, slide 4', 'A company reads its logs every day but never tells staff. Why may staff still feel safe to misuse data?', [
  ['Control is about what people perceive', 'Right. If they do not know about the checks, their belief does not change.'],
  ['Logs have no effect on anyone', 'Logs can help a lot once people know about them.'],
  ['Subjective norm no longer matters', 'It still matters. The story is about being checked.'],
  ['The company has removed their intention', 'Nothing here removes the intention.']], 'The key word is “perceived”.');
MCQ('4A', 'Session 4, slide 4', 'A developer says, “Copying the data does no harm at all.” Which control aims at this predictor?', [
  ['Training with real cases of harm', 'Right. This is an attitude, so you change how the act is judged.'],
  ['Alerts on large downloads', 'This works on perceived control.'],
  ['A public statement by team leaders', 'This works mainly on the subjective norm.'],
  ['Removing admin rights', 'This also works on perceived control.']]);
MCQ('4A', 'Session 4, slide 15', 'Which of these is an example of the sensor feedback loop?', [
  ['Audit results that make staff more careful', 'Right. A monitoring signal feeds back into what staff believe they can do.'],
  ['A client who asks for more privacy', 'That is stakeholder demand.'],
  ['A colleague who shares a password with friends', 'That may shape the subjective norm.'],
  ['A thief who counts the money', 'That is closer to reward in Rational Choice Theory.']]);
MCQ('4B', 'Session 4, slide 7', 'Which set lists the three elements of Routine Activity Theory?', [
  ['Offender, target, no guardian', 'Right. A motivated offender, a suitable target, and the absence of a capable guardian.'],
  ['Effort, reward, risk', 'Those belong to Rational Choice Theory.'],
  ['Pressure, opportunity, rationalisation', 'Those belong to the Fraud Triangle.'],
  ['Attitude, norm, perceived control', 'Those belong to the Theory of Planned Behaviour.']]);
MCQ('4B', 'Session 4, slide 8', 'A company has a strict data policy, but nobody has ever checked it. In RAT terms, what is this policy?', [
  ['Not a capable guardian', 'Right. Guardianship must be real.'],
  ['A suitable target', 'The data is the target, not the policy.'],
  ['A strong guardian, because it is written', 'Writing it down is not enough. Someone or something must act on it.'],
  ['A motivated offender', 'An offender is a person with a reason to misuse.']], 'A sleeping dog is not a guard dog.');
MCQ('4B', 'Session 4, slide 8', 'Customer card numbers are masked so that only four digits show. Which element is weakened?', [
  ['The suitable target', 'Right. The data is now worth much less to a thief.'],
  ['The motivated offender', 'The offender may be just as motivated as before.'],
  ['The capable guardian', 'Masking does not watch anyone. And you would want a guardian stronger, not weaker.'],
  ['The convergence of three theories', 'Convergence is the meeting of three elements, not of theories.']]);
MCQ('4B', 'Session 4, slide 11', 'Which score pattern needs attention first?', [
  ['Reward 5, effort 1, risk 1', 'Right. A lot to gain, easy, and hardly ever noticed.'],
  ['Reward 5, effort 5, risk 5', 'The prize is big, but it is hard and likely to be noticed.'],
  ['Reward 1, effort 1, risk 1', 'Easy and unseen, but there is almost nothing to gain.'],
  ['Reward 1, effort 5, risk 5', 'This is the least attractive act of all.']]);
MCQ('4B', 'Session 4, slide 10', 'What does the slide say about penalties and deterrence?', [
  ['A quick, visible response can beat a rare, severe one', 'Right. People respond to what is likely, not only to what is terrible.'],
  ['The harshest penalty deters best, even if it is rarely used', 'Not if people believe it will never be applied.'],
  ['Penalties never have any effect', 'The slide does not say this. Risk is one of the three factors.'],
  ['Only secret penalties deter', 'A secret cannot discourage anybody.']]);
MCQ('4B', 'Session 4, slide 10', 'An angry worker deletes files in two minutes without thinking about the cameras. Which idea explains this?', [
  ['Bounded rationality', 'Right. Emotion and lack of time limit how well people weigh the risk.'],
  ['Identity flexibility', 'That is about changing or hiding who you are online.'],
  ['Stakeholder demand', 'That is outside pressure on norms.'],
  ['A suitable target', 'The files are a target, but the question is about the worker’s thinking.']]);
MCQ('4B', 'Session 4, slide 10', 'A system now asks for a manager’s approval before any bulk export. Which factor changes most directly?', [
  ['Effort goes up', 'Right. The act now needs an extra, difficult step.'],
  ['Reward goes up', 'The data is worth the same as before.'],
  ['Attitude improves', 'Attitude belongs to Planned Behaviour, and an approval step does not aim at it.'],
  ['Risk goes down', 'If anything, risk goes up, because a manager now sees the request.']]);
MCQ('4B', 'Session 4, slides 7 and 9', 'Twelve staff can edit a payroll file, and there is no audit log. Which element does the missing log show?', [
  ['Absence of a capable guardian', 'Right. Nothing is watching, and nothing could show who made a change.'],
  ['A motivated offender', 'That would be a person with a reason, such as one who lost a pay dispute.'],
  ['A suitable target', 'The payroll file is the target. The missing log is about watching.'],
  ['Suppressed tendencies', 'That belongs to Space Transition Theory.']]);
MCQ('4C', 'Session 4, slide 12', 'What does Space Transition Theory try to explain?', [
  ['Why behaviour changes between physical and cyber space', 'Right. “Transition” means moving from one to the other.'],
  ['How data moves between two computers', 'It is a theory about people, not networks.'],
  ['Why offices need more physical space for servers', '“Space” here means physical space or cyberspace.'],
  ['How laws on data protection move from one country to another', 'That is closer to treaties such as the Budapest Convention.']]);
MCQ('4C', 'Session 4, slide 12', 'A respected church elder would never insult anyone in person, but does it daily online. Which proposition fits best?', [
  ['Suppressed tendencies', 'Right. Status holds him back in person, but not online.'],
  ['Movement between spaces', 'That is about offending that carries over from one space into the other.'],
  ['Convergence', 'That belongs to Routine Activity Theory.'],
  ['Appeal to higher loyalties', 'That is a technique of neutralisation, from Session 5.']]);
MCQ('4C', 'Session 4, slide 12', 'Which three features of cyberspace does the slide name?', [
  ['Identity flexibility, dissociative anonymity, weak deterrence', 'Right. Together they give offenders reasons to act online.'],
  ['Speed, storage and bandwidth', 'Those are technical features, not the ones in the theory.'],
  ['Effort, reward and risk', 'Those are the factors of Rational Choice Theory.'],
  ['Encryption, authentication, auditing and secure software design', 'Those are security mechanisms, from Session 9.']]);
MCQ('4C', 'Session 4, slide 16', 'Who is an insider threat?', [
  ['A clerk who misuses the access given for the job', 'Right. An insider has legitimate access and misuses it.'],
  ['A stranger abroad who guesses an employee’s password', 'That is an outsider with no lawful access.'],
  ['A visitor who gets lost in the building', 'Being inside the building does not make someone an insider in this sense.'],
  ['A virus that arrives by email', 'That is malicious software, not a person with access.']]);
MCQ('4C', 'Session 4, slide 14', 'Which sentence uses the theories correctly?', [
  ['Misuse is more likely where nobody checks the logs', 'Right. It describes a condition, not a named person.'],
  ['Yaw lost a pay dispute, so he will steal', 'Theories predict tendencies across groups. They do not convict one person.'],
  ['The model proves that remote staff are dishonest people', 'A tendency is not proof about people.'],
  ['With a good theory, evidence is no longer needed', 'Evidence is still needed for every real case.']], 'Predict places, not people.');
MCQ('4C', 'Session 4, slide 14', 'What does proportionality ask of a monitoring plan?', [
  ['No more monitoring than the real risk justifies', 'Right. The size of the control should match the size of the risk.'],
  ['The same monitoring for every job', 'Risks differ between jobs, so equal monitoring can be too much for some.'],
  ['Monitoring that nobody knows about', 'The slide says to <b>tell</b> people what is monitored.'],
  ['As much monitoring as the yearly budget will allow', 'Money does not decide what is justified. Risk does.']]);
MCQ('4C', 'Session 4, slide 14', 'Why should we be careful with self-report evidence?', [
  ['People may forget or hide what they did', 'Right. The evidence is only as honest as the person who gives it.'],
  ['It is always false', 'It can be useful. It just needs care.'],
  ['It comes from computers, not from people', 'Self-report means people describing themselves.'],
  ['It can be collected only in secret', 'It is usually collected openly, by asking.']]);
MCQ('4C', 'Session 4, slide 13', 'A worker alters records from home, saying “nobody can see me”. Which control would detect this earliest?', [
  ['Alerts on unusual changes in remote sessions', 'Right. It watches the act itself, wherever the worker sits.'],
  ['A second security guard at the main office gate', 'The worker is at home.'],
  ['A longer annual report', 'It comes far too late.'],
  ['A new office chair policy', 'This has no link with the misuse.']]);
