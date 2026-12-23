/* Session 3: temperament, personality and moral variation. Notes, key terms and objective questions. */
TOPIC({ id: '3A', session: 3, title: 'Temperaments and the Big Five', mins: 25,
  goal: 'Describe the four temperaments and five traits, and use them to plan for risks, never to judge a person.',
  sections: [
    { h: 'Same facts, opposite answers', src: 'Session 3, slide 3', body: `
<p>Two good programmers look at the same problem on Friday evening. One says, “Release it. We will fix it on Monday.” The other says, “Never. We have not tested it.” Both are able, and both have the same facts. So why do they disagree?</p>
<p>Part of the answer is <b>personality</b>. This session helps you in two ways:</p>
<ul><li>If you know typical tendencies, you can design controls that work <b>whatever</b> the temperament is.</li><li>People who misuse systems often have a reason ready. The reason comes from <b>them</b>, and not from the rules that they broke.</li></ul>
<p>A control can also fail because it forgets how people think <b>under pressure</b>.</p>` },
    { h: 'The four temperaments', src: 'Session 3, slide 4', body: `
<p>A <b>[[temperament]]</b> is a person’s stable pattern of feeling and behaving. The four names are very old.</p>
${T(['Temperament', 'Typical traits', 'Possible ethical tendency (to test)', 'Picture'], [
  ['<b>[[Sanguine]]</b>', 'Sociable, optimistic, enthusiastic', 'May <b>downplay risks</b> to keep the momentum', 'The one who says, “It will be fine!”'],
  ['<b>[[Choleric]]</b>', 'Decisive, driven, competitive', 'May favour <b>results over process</b> under pressure', 'The one who says, “Just do it.”'],
  ['<b>[[Melancholic]]</b>', 'Careful, analytical, perfectionist', 'May <b>over-apply rules</b>, or <b>freeze</b> when rules conflict', 'The one who says, “Wait, page 12 says…”'],
  ['<b>[[Phlegmatic]]</b>', 'Calm, steady, avoids conflict', 'May <b>stay silent</b> about wrongdoing to keep the peace', 'The one who says nothing']])}
<p>To <b>downplay</b> a risk is to make it sound smaller than it is. <b>Momentum</b> means that the work keeps moving.</p>
<p><b>Memory line:</b> <b>S</b>anguine <b>s</b>miles. <b>C</b>holeric <b>c</b>harges. <b>M</b>elancholic <b>m</b>easures. <b>P</b>hlegmatic keeps the <b>p</b>eace.</p>
<p>Look at the words “to test” in the table. These are ideas to check, and not facts about your colleagues.</p>` },
    { h: 'The Big Five traits', src: 'Session 3, slide 5', body: `
<p>Researchers today mostly use the <b>[[Big Five]]</b>. These are not five types of people. Everybody has <b>all five</b>, each at a higher or a lower level.</p>
${T(['Trait', 'What it describes', 'Link to ethical conduct (tendency in research)'], [
  ['<b>[[Openness|Openness (trait)]]</b>', 'Curiosity and imagination', 'Can support the questioning of unethical norms'],
  ['<b>[[Conscientiousness]]</b>', 'Self-discipline and dependability', 'Generally linked with <b>less</b> [[counterproductive work behaviour]]'],
  ['<b>[[Extraversion]]</b>', 'Sociability and assertiveness', 'Can help people to speak up, <b>or</b> to pressure others'],
  ['<b>[[Agreeableness]]</b>', 'Cooperation and trust', 'Generally linked with <b>less</b> counterproductive work behaviour, but may resist reporting colleagues'],
  ['<b>[[Neuroticism]]</b>', 'Anxiety and emotional reactivity', 'Linked with stress that can distort judgement']])}
<p>The first letters spell <b>OCEAN</b>. <b>Counterproductive work behaviour</b> means actions that harm an organisation or colleagues, such as stealing, or damaging work on purpose. <b>Assertive</b> means that you say clearly what you want. A <b>norm</b> is what a group finds normal.</p>
<p><b>Notice two double-edged traits.</b> Extraversion can help or hurt. Agreeableness makes people kind, and that same kindness can make them hide a colleague’s fault.</p>
${ADDED('Reviews of many studies agree with the direction of the table: conscientiousness and agreeableness go with less harmful behaviour at work, and neuroticism with somewhat more. The effects are averages over many people. They cannot tell you what one person will do.')}` },
    { h: 'Why you must be careful', src: 'Session 3, slide 6', body: `
<p>A <b>[[typology]]</b> is a way of sorting people into types. It is easy to use, and easy to misuse.</p>
<ul><li>Traits describe <b>tendencies, not destiny</b>. The <b>situation</b> often matters more than the profile.</li><li>Types can lead to <b>[[stereotyping]]</b>: judging a person by a group label.</li><li>Types can become an excuse: “I am choleric. That is just my personality.”</li><li>So use temperament to <b>anticipate risks and design controls</b>, and never to judge a person.</li><li>Always pair a profile with <b>evidence of actual behaviour</b>.</li></ul>
<p><b>Picture it:</b> a weather forecast says “rain is likely”, so you take an umbrella. You do not shout at the sky. Use temperament like a forecast: prepare, and do not accuse.</p>` }
  ] });
TERMS('3A', [
  ['Temperament', 'A person’s stable pattern of emotional and behavioural tendencies.'],
  ['Sanguine', 'A temperament: sociable and optimistic.'],
  ['Choleric', 'A temperament: decisive and driven.'],
  ['Melancholic', 'A temperament: careful and analytical.'],
  ['Phlegmatic', 'A temperament: calm and steady.'],
  ['Big Five', 'Five broad personality traits that are used in research.'],
  ['Openness (trait)', 'Curiosity and imagination. One of the Big Five.', 'Added: “(trait)” is added here, because “openness” is also a data protection principle in Session 7.'],
  ['Conscientiousness', 'Self-discipline and dependability.'],
  ['Extraversion', 'Sociability and assertiveness.'],
  ['Agreeableness', 'Cooperation and trust.'],
  ['Neuroticism', 'A tendency towards anxiety and emotional reactivity.'],
  ['Counterproductive work behaviour', 'Actions that harm an organisation or colleagues.'],
  ['Typology', 'A grouping of people into types.'],
  ['Stereotyping', 'Judging a person by a group label.']
]);
MCQ('3A', 'Session 3, slide 4', 'Which temperament may stay silent about wrongdoing to keep the peace?', [
  ['Phlegmatic', 'Right. Calm, steady, and avoids conflict.'],
  ['Choleric', 'This one may favour results over process.'],
  ['Sanguine', 'This one may downplay risks to keep the momentum.'],
  ['Melancholic', 'This one may over-apply rules, or freeze.']], 'Smiles, charges, measures, keeps the peace.');
MCQ('3A', 'Session 3, slide 4', 'A careful, analytical team member finds two rules that contradict each other, and cannot decide anything for a week. Which temperament does the slide connect with this risk?', [
  ['Melancholic', 'Right. May over-apply rules, or freeze when rules conflict.'],
  ['Phlegmatic', 'The risk there is silence, to avoid conflict between people.'],
  ['Choleric', 'The risk there is speed without process.'],
  ['Sanguine', 'The risk there is too much optimism.']]);
MCQ('3A', 'Session 3, slide 5', 'Which two Big Five traits are generally linked with less counterproductive work behaviour?', [
  ['Conscientiousness and agreeableness', 'Right. Agreeable people may still resist reporting a colleague.'],
  ['Openness and extraversion', 'The slide links these with questioning norms and with speaking up.'],
  ['Neuroticism and openness', 'Neuroticism is linked with stress that can distort judgement.'],
  ['Extraversion and neuroticism', 'Neither is described in this way on the slide.']]);
MCQ('3A', 'Session 3, slide 5', 'Which trait can help people to speak up, but also to pressure others?', [
  ['Extraversion', 'Right. Sociability and assertiveness can go both ways.'],
  ['Agreeableness', 'Its double edge is a different one: kindness that may protect a wrongdoer.'],
  ['Conscientiousness', 'It is about self-discipline and dependability.'],
  ['Openness', 'It is about curiosity and imagination.']]);
MCQ('3A', 'Session 3, slide 6', 'How should temperament be used at work, according to the slide?', [
  ['To anticipate risks and design controls', 'Right. It should never be used to judge a person.'],
  ['To decide who is guilty after an incident', 'You need evidence of actual behaviour.'],
  ['To choose which staff should be watched secretly', 'This would be stereotyping.'],
  ['To explain why a rule does not apply to someone', 'That is the excuse “just my personality”.']], 'Tendencies, not destiny.');
MCQ('3A', 'Session 3, slide 6', '“She is phlegmatic, so she must have known about the fraud and kept quiet.” What is wrong with this sentence?', [
  ['It judges a person by a label, with no evidence of behaviour', 'Right. That is stereotyping.'],
  ['It uses the wrong temperament for a person who stays quiet', 'Phlegmatic is the right word for this tendency. The mistake is the conclusion.'],
  ['It should use a Big Five trait, because those can prove guilt', 'No trait can prove what a person did.'],
  ['Nothing, because a temperament predicts what a person does', 'Traits are tendencies, and not destiny.']]);
MCQ('3A', 'Session 3, slide 4', 'Under pressure, a decisive and competitive leader skips the security test to meet the date. Which tendency on the slide is this?', [
  ['Favouring results over process', 'Right. This is the possible tendency of the choleric temperament.'],
  ['Over-applying rules', 'The leader skipped a rule.'],
  ['Staying silent to keep the peace', 'The leader acted, and did not stay silent.'],
  ['Freezing when rules conflict', 'There was no freeze.']]);
MCQ('3A', 'Session 3, slide 5', 'What does the trait of openness describe?', [
  ['Curiosity and imagination', 'Right. It can support the questioning of unethical norms.'],
  ['Telling people what data is held about them', 'That is openness in data protection law, from Session 7.'],
  ['Cooperation and trust', 'That is agreeableness.'],
  ['Self-discipline and dependability', 'That is conscientiousness.']]);

TOPIC({ id: '3B', session: 3, title: 'Pressure and excuses', mins: 30,
  goal: 'Explain with Maslow why pressure leads to shortcuts, and name the defence mechanism behind an excuse.',
  sections: [
    { h: 'Maslow: what do people need first?', src: 'Session 3, slide 7', body: `
<p>You studied hard and you love honesty. Now imagine that you have not eaten for two days, and the shop is open. Honesty has not disappeared, but it has become much harder. Abraham Maslow built a theory on this: people have <b>levels</b> of needs, called the <b>[[hierarchy of needs]]</b>.</p>
${FIGS.maslow}
${T(['Level, from the base', 'What it means', 'At work'], [
  ['<b>1. Physiological</b>', 'What the body needs: food, water, sleep', 'A wage that buys food; breaks'],
  ['<b>2. Safety</b>', 'Being safe, now and tomorrow', 'A secure job and income'],
  ['<b>3. Love and belonging</b>', 'Friends, family, a group', 'Being part of the team'],
  ['<b>4. Esteem</b>', 'Respect from others and from yourself', 'Recognition, a title'],
  ['<b>5. [[Self-actualisation]]</b>', 'Becoming all that you can be', 'Work that uses your full ability']])}
<p><b>Memory line, from the base:</b> <b>P</b>lease <b>S</b>top <b>L</b>eaving <b>E</b>arly, <b>S</b>am.</p>
${ADDED('The five levels are on the slide. The explanations and the examples from work are from this site.')}` },
    { h: 'What Maslow has to do with ethics', src: 'Session 3, slide 7', body: `
<ul><li>Lower needs must be met before higher ones take priority.</li><li>A threat to <b>income or job security</b> can push people towards unethical shortcuts.</li><li><b>Teaching point:</b> pressure at a lower level can <b>override</b> a higher ethical commitment.</li></ul>
<p><b>Example.</b> A tester hears, “If this is not finished on Friday, we will find someone else.” Now the need for <b>safety</b> is speaking. The tester ticks “passed” without testing.</p>
<p><b>What a manager should learn:</b> do not threaten the lower levels and then expect the higher ones.</p>
${ADDED('Maslow himself wrote in 1943 that the order is not completely fixed, and that most people have all their needs only partly met. So “must be met before” is a strong simplification. Many poor people are honest, and some rich people are not.')}` },
    { h: 'Defence mechanisms: how people live with what they did', src: 'Session 3, slides 8 and 14', body: `
<p>A <b>[[defence mechanism]]</b> is an <b>unconscious</b> way of protecting yourself from anxiety or guilt. “Unconscious” means that you do not notice it. The person is often not lying to <b>you</b>. They believe it themselves.</p>
${T(['Mechanism', 'How it works', 'Example on the slide', 'The hidden sentence'], [
  ['<b>[[Denial]]</b>', 'Refuses that harm happened', '“The leak was small, so it did no real harm.”', '<b>Nothing</b> happened'],
  ['<b>[[Rationalisation]]</b>', 'Invents a good reason', '“The client would have wanted the upgrade anyway.”', 'I had a <b>reason</b>'],
  ['<b>[[Projection]]</b>', 'Blames others for one’s own act', '“The system forced me to bypass the check.”', 'It was <b>them</b>'],
  ['<b>[[Intellectualisation]]</b>', 'Reduces people to abstractions', '“Accuracy is all that matters, not who is in the data.”', 'They are only <b>numbers</b>']])}
<p>An <b>abstraction</b> is an idea without a face, such as “record 4,512” in place of “Mrs Boateng”.</p>
${ADDED('Many psychology books give projection a narrower meaning: seeing your <b>own</b> hidden feelings in somebody else. In this course, use the meaning on the slide: blaming others for one’s own act.')}` },
    { h: 'Three questions to find the mechanism', src: 'Session 3, slide 8', body: `
<ol><li>Does the person say that there was <b>no harm</b>? It is <b>denial</b>.</li><li>Does the person say that <b>somebody or something else</b> made it happen? It is <b>projection</b>.</li><li>Do people <b>disappear</b> behind numbers, technology or theory? It is <b>intellectualisation</b>.</li></ol>
<p>If none fits, and the person offers a <b>good-sounding reason</b>, it is <b>rationalisation</b>.</p>
${ADDED('This order of questions is a study tool from this site.')}` },
    { h: 'How this connects to Session 5', src: 'Session 3, slide 8', body: `
<p>Session 5 has two relatives of this topic. It is easy to mix them up.</p>
${T(['', 'Defence mechanisms (Session 3)', 'Neutralisation (Session 5)'], [
  ['<b>Comes from</b>', 'Psychology: how the mind protects itself', 'Criminology: how offenders excuse a crime'],
  ['<b>When?</b>', 'Mostly after the act, against guilt', 'Before and after the act'],
  ['<b>Aware of it?</b>', 'Unconscious', 'Often a ready-made excuse'],
  ['<b>Similar pair</b>', '“It did no real harm” = denial', '“Nobody was hurt” = [[denial of injury]]']])}
<p>The word <b>rationalisation</b> also stands in the [[Fraud Triangle]]. There it is one of the three conditions for fraud.</p>
<p><b>In the exam,</b> use the words of the theory that the question names.</p>
${ADDED('The comparison was put together for this site from both sessions.')}` }
  ] });
TERMS('3B', [
  ['Hierarchy of needs', 'Maslow’s ordered levels of human needs.'],
  ['Self-actualisation', 'Fulfilling one’s full potential. The top level of Maslow’s hierarchy.'],
  ['Defence mechanism', 'An unconscious way of protecting oneself from anxiety or guilt.'],
  ['Denial', 'Refusing that a harm happened.'],
  ['Projection', 'Blaming others for one’s own act.'],
  ['Intellectualisation', 'Reducing people to abstract numbers or ideas.']
]);
MCQ('3B', 'Session 3, slide 7', 'What is the order of Maslow’s levels, from the base?', [
  ['Physiological, safety, love and belonging, esteem, self-actualisation', 'Right. Please Stop Leaving Early, Sam.'],
  ['Safety, physiological, esteem, love and belonging, self-actualisation', 'The body comes first, before safety.'],
  ['Physiological, love and belonging, safety, self-actualisation, esteem', 'Safety is the second level, and self-actualisation is the top.'],
  ['Self-actualisation, esteem, love and belonging, safety, physiological', 'This is the order from the top.']]);
MCQ('3B', 'Session 3, slide 7', 'Staff hear that half of them may lose their jobs, and some begin to falsify reports. Which level of need is under threat?', [
  ['Safety', 'Right. Job security and income belong to safety.'],
  ['Esteem', 'That is about respect and recognition.'],
  ['Self-actualisation', 'That is about fulfilling one’s full potential.'],
  ['Love and belonging', 'That is about friends and the group.']]);
MCQ('3B', 'Session 3, slide 7', 'What is the teaching point of the Maslow slide?', [
  ['Pressure at a lower level can override a higher ethical commitment', 'Right. So look at the pressure, and not only at the person.'],
  ['People with a low income are less honest than people with a high income', 'The slide does not say this, and it would be a stereotype.'],
  ['Ethical people never feel any pressure from their lower needs', 'Everyone has these needs.'],
  ['Once the lower needs are met, nobody ever breaks a rule', 'Some people with every comfort still cheat.']]);
MCQ('3B', 'Session 3, slide 8', '“The system forced me to bypass the check.” Which defence mechanism is this?', [
  ['Projection', 'Right. The blame for one’s own act moves to something else.'],
  ['Denial', 'The speaker does not say that no harm happened.'],
  ['Intellectualisation', 'No people are reduced to numbers here.'],
  ['Rationalisation', 'That would be a good-sounding reason, and not a person or thing to blame.']], 'Nothing happened, I had a reason, it was them, only numbers.');
MCQ('3B', 'Session 3, slide 8', '“Accuracy is all that matters, not who is in the data.” Which defence mechanism is this?', [
  ['Intellectualisation', 'Right. People are reduced to an abstraction.'],
  ['Projection', 'Nobody else is blamed.'],
  ['Denial', 'The speaker does not deny a harm. The people have simply disappeared from view.'],
  ['Rationalisation', 'It is close, but the mark here is that people become an abstract idea.']]);
MCQ('3B', 'Session 3, slide 8', 'An engineer says, “The client would have wanted the upgrade anyway,” after installing it without asking. Which defence mechanism is this?', [
  ['Rationalisation', 'Right. A good reason is invented after the act.'],
  ['Denial', 'The engineer does not refuse that something happened.'],
  ['Projection', 'The client is not blamed.'],
  ['Intellectualisation', 'Nobody is turned into a number.']]);
MCQ('3B', 'Session 3, slide 14', 'What makes a defence mechanism different from an ordinary lie?', [
  ['It is unconscious, so the person may believe it', 'Right. It protects the person from anxiety or guilt.'],
  ['It is always spoken in front of other people', 'It can stay inside the person’s own head.'],
  ['It is used only by people who have a mental illness', 'Everybody uses these mechanisms.'],
  ['It is planned carefully before the act', 'That would make it conscious.']]);
MCQ('3B', 'Session 3, slides 8 and 14', 'A manager says, “A few accounts were opened, but nothing really happened to anyone.” In fact customers lost money. Which mechanism is this?', [
  ['Denial', 'Right. It refuses that harm happened.'],
  ['Projection', 'The manager does not blame anybody else.'],
  ['Rationalisation', 'There is no invented good reason. The harm itself is refused.'],
  ['Intellectualisation', 'The customers are not turned into an abstract idea. The harm is denied.']]);

TOPIC({ id: '3C', session: 3, title: 'Mixed teams and reporting channels', mins: 20,
  goal: 'Run a team in which every temperament can do its work safely, and design a reporting channel with five elements.',
  sections: [
    { h: 'One standard, different people', src: 'Session 3, slide 11', body: `
<p>A football team with eleven strikers loses. You need the fast ones <b>and</b> the careful ones. But all of them play by the same rules. A <b>[[mixed-temperament team]]</b> works in the same way.</p>
${T(['What the leader does', 'Which risk it answers'], [
  ['Agree team <b>norms</b> on quality and reporting', 'Everyone meets the same standard, whatever the temperament'],
  ['Give cautious members a <b>formal role</b> in risk reviews', 'Careful people are heard, and are not called “slow”'],
  ['<b>Pair</b> fast decision-makers with a reviewer before anything is deployed', 'Results over process'],
  ['Create a <b>safe route</b> for quieter members to raise concerns', 'Silence to keep the peace'],
  ['Review big decisions <b>as a group</b>', 'One dominant voice decides alone']])}
<p><b>To deploy</b> means to put software into real use. A <b>dominant</b> voice is one that pushes the others aside.</p>
${ADDED('The left column is from the slide. The right column links each action with the tendencies on slide 4, and was added by this site.')}` },
    { h: 'The five elements of a reporting channel', src: 'Session 3, slide 12', body: `
<p>A <b>[[reporting channel]]</b> is a route for raising concerns about wrongdoing. Before you promise people that they can speak, answer five questions.</p>
${T(['Element', 'Question', 'Weak', 'Strong'], [
  ['<b>Receiver</b>', 'Who gets the report?', 'The line manager only', 'Two trained people from different departments'],
  ['<b>Anonymous option</b>', 'Can I report without my name?', '“Send us an email”', 'A web form that asks for no name'],
  ['<b>Response time</b>', 'When will I hear something?', '“Soon”', 'Receipt in 2 working days, result in 20'],
  ['<b>Protection from [[retaliation]]</b>', 'What if someone punishes me?', '“Don’t worry”', 'A written rule, and a check after 3 months'],
  ['<b>[[Escalation path]]</b>', 'Where does it go if nobody acts?', 'Nothing is said', 'After 10 days without an answer, it goes to the board']])}
<p><b>Memory line:</b> <b>Who</b> gets it, <b>no name</b>, by <b>when</b>, <b>safe</b>, and <b>then where</b>?</p>
${ADDED('The five elements are from the slide. The weak and strong examples, and all numbers of days, are from this site.')}` },
    { h: 'What happens to a report', src: 'Session 3, slide 12', body: `
<p>The picture on the slide shows the life of a report, in five steps.</p>
${FIGS.channel}
<p>The last step is the one that people forget: <b>tell the reporter what happened</b>. If you hear nothing, you think that nothing was done. Next time you stay silent, and so do your friends. The <b>feedback loop</b> means that each case also teaches the channel to work better.</p>
<p><b>Do not mix up the two lists.</b> The five <b>elements</b> are what you design before. The five <b>steps</b> are what happens to each report.</p>` },
    { h: 'Anonymous, confidential, protected', src: 'Session 3, slides 12 and 14', body: `
<ul><li><b>Anonymous:</b> nobody knows who I am, not even the receiver. See [[anonymous reporting]].</li><li><b>Confidential:</b> the receiver knows who I am, and does not tell others.</li><li><b>Protected from [[retaliation]]:</b> even if people find out, nobody may punish me for the report.</li></ul>
<p>You need more than one of these. An anonymous report is safe, but it is hard to ask the reporter a question. And in a small team, people may guess who wrote it.</p>
${ADDED('The slide names the anonymous option and the protection. The comparison of the three words is from this site.')}` }
  ] });
TERMS('3C', [
  ['Mixed-temperament team', 'A team with members of different temperaments.'],
  ['Reporting channel', 'A route for raising concerns about wrongdoing.'],
  ['Anonymous reporting', 'Raising a concern without revealing one’s identity.'],
  ['Retaliation', 'Punishing someone for raising a concern.'],
  ['Escalation path', 'The order of routes that a report follows if it is ignored.']
]);
MCQ('3C', 'Session 3, slide 11', 'A leader works very fast and deploys alone at night. Which action from the slide fits best?', [
  ['Pair the leader with a reviewer before anything is deployed', 'Right. Speed is kept, and a second person looks at the work.'],
  ['Give the leader a formal role in risk reviews', 'The slide gives this role to <b>cautious</b> members.'],
  ['Replace the leader with a phlegmatic person', 'Temperament is not a reason to remove someone.'],
  ['Ask the leader to take a personality test each month', 'A test changes nothing about the deployment.']]);
MCQ('3C', 'Session 3, slide 11', 'Why should a team agree on norms for quality and reporting?', [
  ['So that every temperament meets the same standard', 'Right. The rule does not depend on personality.'],
  ['So that everyone develops the same temperament', 'People stay different. Only the standard is the same.'],
  ['So that the leader does not need to review anything', 'Reviews are still needed.'],
  ['So that nobody has to report a problem any more', 'The norms cover how to report.']]);
MCQ('3C', 'Session 3, slide 12', 'A person reports a problem, and three months later has still heard nothing. Which element of the design is missing?', [
  ['Response time', 'Right. The channel should say by when the reporter gets an answer.'],
  ['Anonymous option', 'That is about hiding the reporter’s name.'],
  ['Receiver', 'Somebody received it. Nobody answered in time.'],
  ['Protection from retaliation', 'Nobody has punished the reporter.']], 'Who gets it, no name, by when, safe, and then where?');
MCQ('3C', 'Session 3, slides 12 and 14', 'After a report, the reporter is suddenly moved to night shifts. What is this called?', [
  ['Retaliation', 'Right. It is a punishment for raising a concern.'],
  ['Escalation', 'That is passing a concern to a higher level.'],
  ['Projection', 'That is blaming others for one’s own act.'],
  ['Stereotyping', 'That is judging a person by a group label.']]);
MCQ('3C', 'Session 3, slide 14', 'What is an escalation path?', [
  ['The order of routes that a report follows if it is ignored', 'Right. It answers the question, “And then where?”'],
  ['The list of all the people who have ever made a report', 'This list would be dangerous for the reporters.'],
  ['The way in which a small conflict grows into a big one', 'That is the everyday meaning, and not the one in this course.'],
  ['The time that the receiver has to answer the first message', 'That is the response time.']]);
MCQ('3C', 'Session 3, slide 12', 'What is the last step for a report in the picture on slide 12?', [
  ['Feedback to the reporter', 'Right. Without it, people stop reporting.'],
  ['Action or escalation', 'That is the fourth step.'],
  ['Acknowledged within a set period', 'That is the second step.'],
  ['Assessed by an independent receiver', 'That is the third step.']]);
MCQ('3C', 'Session 3, slide 11', 'Which action helps a quiet member who has seen something wrong?', [
  ['A safe route for raising concerns', 'Right. The slide names it for quieter members.'],
  ['A public question in front of the whole team', 'This is exactly what a quiet person fears.'],
  ['A rule that only the leader may speak about risks', 'That would silence the person completely.'],
  ['A note in the file that the person is “phlegmatic”', 'That is a label, and it helps nobody.']]);
MCQ('3C', 'Session 3, slide 12', 'Reports about managers go only to those same managers. Which element is badly designed?', [
  ['The receiver', 'Right. The receiver must be independent of the person who is reported.'],
  ['The response time', 'Nothing is said about delay.'],
  ['The anonymous option', 'Even with no name, the report would reach the wrong person.'],
  ['The feedback loop', 'That comes later, after the case is assessed.']]);
