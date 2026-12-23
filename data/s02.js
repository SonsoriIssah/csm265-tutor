/* Session 2: the four applied principles and the professional codes. Notes, key terms and objective questions. */
TOPIC({ id: '2A', session: 2, title: 'The four applied principles', mins: 20,
  goal: 'Name the four principles, the duty each one places on you, and the theory behind each.',
  sections: [
    { h: 'From theory to action', src: 'Session 2, slide 3', body: `
<p>A <b>theory</b> explains <b>why</b> an act is right. A <b>principle</b> tells you <b>what to do next</b>.</p>
<p>Think of cooking. The science of heat explains why rice burns. The rule on the packet says, “Turn down the fire after ten minutes.” When you are hungry, you want the rule. When the rule fails, you need the science.</p>
<ul><li>People at work rarely meet one theory at a time, so they need principles that they can use quickly.</li><li>Principles can clash. Then you must say which one you put first, and why.</li><li>Professional codes turn the principles into written standards for a whole profession.</li></ul>` },
    { h: 'The four principles', src: 'Session 2, slide 4', body: `
${T(['Principle', 'In plain words', 'Your obligation', 'Computing example'], [
  ['<b>[[Autonomy]]</b>', '“It is <b>my</b> life. Ask me.”', 'Respect a person’s informed choices', 'Ask for consent before you collect personal data'],
  ['<b>[[Beneficence]]</b>', '“<b>Do</b> good.”', 'Act to promote the well-being of others', 'Design features that improve users’ health or safety'],
  ['<b>[[Non-maleficence]]</b>', '“Do <b>no</b> harm.”', 'Do not cause harm', 'Do not release data that could expose users'],
  ['<b>[[Justice]]</b>', '“Share <b>fairly</b>.”', 'Share benefits and burdens fairly', 'Test a system for bias against any group']])}
<p>A <b>[[practitioner obligation]]</b> is a duty that you owe because of your role. A <b>burden</b> is the heavy side of something: a cost, a risk or a delay.</p>
<p><b>Read the two long words slowly.</b> <b>Bene</b> means good, as in “benefit”. <b>Male</b> means bad, as in “malware”. So bene-ficence is doing good, and non-male-ficence is not doing bad.</p>` },
    { h: 'Beneficence and non-maleficence are not the same', src: 'Session 2, slides 4 and 18', body: `
<p>Beneficence asks you to <b>act</b>. Non-maleficence asks you to <b>stop</b>, or not to start.</p>
<p>You see a stranger who is carrying heavy bags. Helping is beneficence. Not pushing the person over is non-maleficence. You can fail at one and still pass the other.</p>
${T(['Story', 'Principle'], [
  ['You add a feature that warns drivers about floods', 'Beneficence: you bring a new good'],
  ['You delete an old test file that holds real phone numbers', 'Non-maleficence: you prevent a harm that <b>you</b> could cause']])}` },
    { h: 'Which theory stands behind each principle?', src: 'Session 2, slide 5', body: `
${T(['Principle', 'Draws on', 'Why'], [
  ['<b>Autonomy</b>', '[[Kantianism]]; [[social contract]]', 'Persons are rational agents who must consent'],
  ['<b>Beneficence</b>', '[[Utilitarianism]]; [[virtue ethics]]', 'Good acts promote well-being and good character'],
  ['<b>Non-maleficence</b>', 'Kantianism; utilitarianism', 'Harm to people must be avoided or minimised'],
  ['<b>Justice</b>', 'Social contract; Kantianism', 'Rules must be fair to everyone affected']])}
<p><b>How to remember it.</b> Kantianism appears three times. It is missing only in <b>beneficence</b>. Social contract stands behind the two principles about <b>agreeing</b>: autonomy (I agree) and justice (we all agree). Utilitarianism stands behind the two “-ficence” words, because it counts good and harm. Virtue ethics appears once, with beneficence: good people do good.</p>` },
    { h: 'Why keep the theories, if principles are quicker?', src: 'Session 2, slides 3 and 21', body: `
<p>A principle tells you what to do. It cannot tell you <b>why</b> it should win when it clashes with another one. For that you go back to the theory.</p>
<p>Example: “Respect the user’s choice” clashes with “do no harm”. The principles are now two people who shout at each other. The theories give the reasons: how much harm, to how many people, and would we accept this rule for everyone?</p>` }
  ] });
TERMS('2A', [
  ['Autonomy', 'A person’s right to make informed decisions about their own life.'],
  ['Beneficence', 'A duty to act for the good of others.'],
  ['Non-maleficence', 'A duty not to cause harm.'],
  ['Justice', 'The fair sharing of benefits and burdens.'],
  ['Practitioner obligation', 'A duty that a professional owes because of their role.']
]);
MCQ('2A', 'Session 2, slide 4', 'Before launch, a team tests whether its loan app treats men and women alike. Which principle is it serving?', [
  ['Justice', 'Right. Testing for bias against any group is the slide’s own example.'],
  ['Autonomy', 'That would be about asking users and respecting their choices.'],
  ['Beneficence', 'That would be about adding something good, such as a health feature.'],
  ['Confidentiality', 'That is an item of the ACM Code, and not one of the four principles.']]);
MCQ('2A', 'Session 2, slide 4', 'Which obligation belongs to autonomy?', [
  ['Respect a person’s informed choices', 'Right. The person decides about their own life.'],
  ['Act to promote the well-being of others', 'That is beneficence.'],
  ['Share benefits and burdens fairly', 'That is justice.'],
  ['Do not cause harm', 'That is non-maleficence.']]);
MCQ('2A', 'Session 2, slide 4', 'A developer refuses to publish a data set because users could be identified in it. Which principle is this?', [
  ['Non-maleficence', 'Right. The developer avoids causing harm.'],
  ['Beneficence', 'Nothing new and good is added. A harm is avoided.'],
  ['Justice', 'No group is treated better or worse here.'],
  ['Paternalism', 'That is overriding someone’s choice for their own good.']], 'Bene = good. Male = bad.');
MCQ('2A', 'Session 2, slide 5', 'Which theories does the slide place behind beneficence?', [
  ['Utilitarianism and virtue ethics', 'Right. Good acts promote well-being and good character.'],
  ['Kantianism and the social contract', 'Those stand behind autonomy and justice.'],
  ['Kantianism and utilitarianism', 'Those stand behind non-maleficence.'],
  ['Relativism and divine command', 'The slide does not use these two in the map.']]);
MCQ('2A', 'Session 2, slide 5', 'Why does autonomy draw on Kantianism and the social contract?', [
  ['Because persons are rational agents who must consent', 'Right. This is the reason on the slide.'],
  ['Because harm must be made as small as possible', 'That is the reason for non-maleficence.'],
  ['Because good acts build good character', 'That is the reason for beneficence.'],
  ['Because a culture decides what is right', 'That is relativism, which is not in the map.']]);
MCQ('2A', 'Session 2, slide 3', 'What is the difference between a theory and a principle?', [
  ['A theory explains why an act is right; a principle tells you what to do next', 'Right. This is the first line of slide 3.'],
  ['A theory is written by a profession; a principle is written by the State', 'Professions write codes, and the State makes law.'],
  ['A theory is always correct; a principle is only an opinion', 'Both can be discussed and defended.'],
  ['A theory is for students; a principle is for judges', 'Practitioners need both.']]);
MCQ('2A', 'Session 2, slide 5', 'Which principle is the only one that does not draw on Kantianism in the slide’s map?', [
  ['Beneficence', 'Right. It draws on utilitarianism and virtue ethics.'],
  ['Autonomy', 'It draws on Kantianism and the social contract.'],
  ['Non-maleficence', 'It draws on Kantianism and utilitarianism.'],
  ['Justice', 'It draws on the social contract and Kantianism.']]);
MCQ('2A', 'Session 2, slides 4 and 18', 'A new ferry app is excellent, but it works only on expensive phones, so poor villages cannot use it. Which principle is most clearly at risk?', [
  ['Justice', 'Right. The benefit is not shared fairly.'],
  ['Autonomy', 'Nobody’s informed choice is overridden here.'],
  ['Non-maleficence', 'The app does not hurt the villages. It leaves them out.'],
  ['Beneficence', 'The app does promote well-being. The question is who receives it.']]);

TOPIC({ id: '2B', session: 2, title: 'When principles clash', mins: 25,
  goal: 'Resolve a conflict between two principles in five steps, and write it up as a short essay.',
  sections: [
    { h: 'Three common conflicts', src: 'Session 2, slide 6', body: `
<p>A <b>[[principle conflict]]</b> happens when two principles point in opposite directions. Both are good, and you cannot fully obey both.</p>
${T(['Conflict', 'Example on the slide'], [
  ['<b>Autonomy</b> against <b>beneficence</b>', 'A fitness app overrides a user’s choice to protect their health'],
  ['<b>Autonomy</b> against <b>non-maleficence</b>', 'A user insists on sharing data that could expose <b>others</b>'],
  ['<b>Beneficence</b> against <b>justice</b>', 'A service helps most users, but leaves a minority without access']])}
<p><b>[[Paternalism]]</b> is overriding someone’s choice for their own good. It treats an adult like a small child. The fitness app is a good example.</p>` },
    { h: 'Reasoned resolution in five steps', src: 'Session 2, slide 7', body: `
${FLOW(['Name the principles', 'Establish the facts', 'Assess severity and reversibility', 'Choose the least harmful option', 'Record your reasons'])}
${T(['Step', 'Question'], [
  ['<b>1. Name the principles</b>', 'Which two pull in opposite directions?'],
  ['<b>2. Establish the facts</b>', 'Who is affected, and how?'],
  ['<b>3. Assess [[severity|Severity of harm]] and [[reversibility]]</b>', 'How serious is the harm? Can it be undone?'],
  ['<b>4. Choose the [[least harmful option]]</b>', 'Which option respects both principles as far as possible?'],
  ['<b>5. Record your reasons</b>', 'Which principle did you prioritise, and why?']])}
<p><b>Memory line:</b> <b>N</b>ame, <b>F</b>acts, <b>H</b>ow bad, <b>L</b>east harm, <b>W</b>rite it down.</p>
<p>The result is called a <b>[[reasoned resolution]]</b>: a justified decision, after weighing the principles.</p>` },
    { h: 'The balance', src: 'Session 2, slide 6', body: `
<p>How do you know which principle is heavier? The picture on the slide gives a rule: <b>give more weight to preventing harm that is serious and hard to reverse</b>.</p>
${FIGS.scales}
<p>A wrong font can be changed tomorrow. A leaked HIV status can never be called back. So the second one weighs much more, even if fewer people are touched.</p>
<p>The picture shows <b>one</b> case, in which harm is heavier. If the harm is small and easy to undo, the balance can tip the other way, and the person’s own choice wins.</p>` },
    { h: 'Look for a third way', src: 'Session 2, slides 7 and 15', body: `
<p>Step 4 says “respects <b>both</b> principles as far as possible”. So do not only choose a winner. Look for a design that gives something to each side.</p>
${T(['Conflict', 'A poor answer', 'A third way'], [
  ['Fitness app against the user’s choice', 'Block the user', 'Warn once, clearly, and let the user continue'],
  ['Deactivated drivers against passenger safety', 'Never deactivate anyone', 'Suspend, explain, and allow an appeal'],
  ['Service without access for a minority', 'Close the service', 'Keep it, and add an SMS version']])}
${ADDED('The driver case is the sample essay on slide 15. The other two answers are from this site.')}` },
    { h: 'How to write a 200-word resolution', src: 'Session 2, slides 14 and 15', body: `
<p>The slide gives a structure with six parts. Learn it by heart, because it works for any conflict question.</p>
${FLOW(['State the conflict', 'Your position', 'Two reasons', 'Strongest objection', 'Your reply', 'Conclusion'])}
<p>The sample essay on slide 15 has the same parts under other names: <b>thesis</b> (your position), <b>arguments</b> (your reasons), and <b>objection</b> with a reply.</p>
<p><b>What makes an objection “strong”?</b> It is the point that worries you most. A weak objection is easy to beat, and it shows the marker nothing.</p>` }
  ] });
TERMS('2B', [
  ['Principle conflict', 'When two principles point in opposite directions.'],
  ['Paternalism', 'Overriding someone’s choice for their own good.'],
  ['Informed consent', 'Agreement given after understanding the facts.'],
  ['Severity of harm', 'How serious a harm is.'],
  ['Reversibility', 'Whether a harm can be undone.'],
  ['Least harmful option', 'The option that causes the smallest harm while it respects the principles.'],
  ['Reasoned resolution', 'A justified decision after weighing the principles.']
]);
MCQ('2B', 'Session 2, slide 6', 'A user wants to publish a group photo that shows friends at a private clinic. Which two principles clash?', [
  ['Autonomy and non-maleficence', 'Right. The user’s choice could expose other people.'],
  ['Beneficence and justice', 'No service is helping many and leaving out a few.'],
  ['Autonomy and beneficence', 'The danger is not to the user’s own good. It is to others.'],
  ['Justice and privacy', 'Privacy is an item of the ACM Code, and not one of the four principles.']]);
MCQ('2B', 'Session 2, slide 6', 'A fitness app locks itself for a day, because it thinks that the user has trained too much. What is this called?', [
  ['Paternalism', 'Right. A choice is overridden for the person’s own good.'],
  ['Non-maleficence', 'That is a duty not to cause harm. The name for overriding a choice is another word.'],
  ['Whistleblowing', 'That is reporting a serious risk or wrongdoing.'],
  ['Informed consent', 'It is almost the opposite: the user was not asked.']]);
MCQ('2B', 'Session 2, slide 7', 'What comes directly after “establish the facts” in the five steps?', [
  ['Assess severity and reversibility', 'Right. Name, facts, how bad, least harm, write it down.'],
  ['Record your reasons', 'That is the last step.'],
  ['Name the principles', 'That is the first step.'],
  ['Choose the least harmful option', 'You must first know how bad the harm is.']]);
MCQ('2B', 'Session 2, slide 6', 'According to the picture of the balance, which harm should weigh the most?', [
  ['Harm that is serious and hard to reverse', 'Right. “More weight to prevent serious, harder-to-reverse harm.”'],
  ['Harm that touches the largest number of people', 'Numbers matter, but the picture speaks of severity and reversibility.'],
  ['Harm that costs the company the most money', 'The picture does not mention money.'],
  ['Harm that happened most recently', 'The date does not decide the weight.']]);
MCQ('2B', 'Session 2, slide 7', 'Which of these harms is the hardest to reverse?', [
  ['A patient’s HIV status is leaked', 'Right. What people have learned cannot be taken back.'],
  ['A button has the wrong colour', 'It can be changed in minutes.'],
  ['A reminder is sent twice', 'It is annoying, but it does no lasting damage.'],
  ['A page is offline for one hour', 'It can be restored.']]);
MCQ('2B', 'Session 2, slide 7', 'What must the fifth step contain?', [
  ['Which principle you prioritised, and why', 'Right. Other people must be able to follow your reasons.'],
  ['The names of all the people who disagreed', 'The slide asks for reasons, and not for a list of opponents.'],
  ['A promise that no harm will ever happen', 'Nobody can promise this.'],
  ['Only the final decision, in one word', 'The reasons are the point of the step.']]);
MCQ('2B', 'Session 2, slide 14', 'What is the right order for a written resolution?', [
  ['Conflict, position, two reasons, strongest objection, reply, conclusion', 'Right. This is the structure on slide 14.'],
  ['Position, conflict, conclusion, objection, reply, two reasons', 'The reasons cannot come after the conclusion.'],
  ['Two reasons, objection, conflict, reply, position, conclusion', 'The reader must know the conflict first.'],
  ['Conflict, objection, reply, position, conclusion, two reasons', 'You cannot answer an objection before you have a position.']]);
MCQ('2B', 'Session 2, slide 15', 'In the ride-hailing essay, what does the thesis ask the company to do?', [
  ['Add an explanation and an appeal', 'Right. Drivers’ autonomy and fairness outweigh the efficiency gained.'],
  ['Stop all ratings by passengers', 'The essay keeps ratings. It adds a way to respond.'],
  ['Pay every driver the same wage', 'Wages are not in the question.'],
  ['Deactivate drivers more quickly', 'This would make the unfairness worse.']]);

TOPIC({ id: '2C', session: 2, title: 'The ACM Code', mins: 30,
  goal: 'Match a situation to the right ACM number, and give its wording.',
  sections: [
    { h: 'What a professional code is', src: 'Session 2, slides 3 and 18', body: `
<p>A <b>[[professional code]]</b> is the written standards that a profession sets for its members. It turns “be good” into numbered points, so that two people can say, “This breaks 1.6”, and mean the same thing. Work that follows agreed, written standards is called <b>[[standards-driven]]</b>.</p>
<p>The <b>[[ACM Code]]</b> comes from the Association for Computing Machinery. The version on the slides is from <b>2018</b>. It has four sections:</p>
${T(['Section', 'What it holds', 'Who it speaks to'], [
  ['<b>1.1 to 1.7</b>', '7 <b>[[general moral imperatives|General moral imperative]]</b>', 'Everyone'],
  ['<b>2.1 to 2.9</b>', '9 <b>[[professional responsibilities|Professional responsibility]]</b>', 'People who do the work'],
  ['<b>3.x</b>', 'Leadership', 'People who lead others'],
  ['<b>4.x</b>', 'Compliance, which means keeping to the Code', 'Members of the ACM']])}
${FLAG('Slides 8, 9 and 19 call points 1.1 to 1.7 “general moral imperatives” and date them to the 2018 code. That name belongs to the older code of 1992. The 2018 code calls them “general <b>ethical principles</b>”. The numbers and the wording on the slide are the 2018 ones. In the exam, use the lecturer’s name, and you may add the newer one.')}` },
    { h: 'Section 1: the seven general points', src: 'Session 2, slide 9', body: `
${T(['No.', 'Wording on the slide', 'Memory hook'], [
  ['<b>1.1</b>', 'Contribute to society and to human well-being, acknowledging that all people are stakeholders in computing', '<b>Do good</b>'],
  ['<b>1.2</b>', 'Avoid harm', '<b>Do no harm</b>'],
  ['<b>1.3</b>', 'Be honest and trustworthy', '<b>Tell the truth</b>'],
  ['<b>1.4</b>', 'Be fair and take action not to discriminate', '<b>Be fair</b>'],
  ['<b>1.5</b>', 'Respect the work required to produce new ideas, inventions, creative works, and computing artifacts', '<b>Respect work</b>'],
  ['<b>1.6</b>', 'Respect privacy', '<b>Keep out</b>'],
  ['<b>1.7</b>', 'Honor confidentiality', '<b>Keep quiet</b>']])}
<p>A <b>[[stakeholder]]</b> is anyone affected by a system or a decision. <b>Artifacts</b> are things that people make, such as programs.</p>
<p><b>A bridge to the four principles:</b> 1.1 is close to beneficence, 1.2 to non-maleficence, and 1.4 to justice.</p>` },
    { h: 'Privacy and confidentiality are not the same', src: 'Session 2, slide 19', body: `
${T(['', '1.6 Privacy', '1.7 Confidentiality'], [
  ['<b>Meaning</b>', '[[Privacy]] is control over information about <b>oneself</b>', '[[Confidentiality]] is keeping information private when you were <b>trusted</b> with it'],
  ['<b>Question</b>', 'Should I collect or look at this at all?', 'I have been given this. May I pass it on?'],
  ['<b>Breach</b>', 'An app records your location without asking', 'A technician tells friends about a client’s secret project']])}
<p><b>Memory line:</b> privacy is about the <b>door</b>. Confidentiality is about the <b>mouth</b>.</p>` },
    { h: 'Section 2: five professional responsibilities', src: 'Session 2, slide 10', body: `
<p>There are nine. The slide selects five.</p>
${T(['No.', 'Wording on the slide', 'When you use it'], [
  ['<b>2.1</b>', 'Strive to achieve high quality in both the processes and products of professional work', 'Sloppy or rushed work'],
  ['<b>2.5</b>', 'Give comprehensive and thorough evaluations of computer systems and their impacts, including analysis of possible risks', 'Nobody has studied the risks'],
  ['<b>2.7</b>', 'Foster public awareness and understanding of computing, related technologies, and their consequences', 'People do not understand what the system does'],
  ['<b>2.8</b>', 'Access computing and communication resources only when authorized or when compelled by the public good', 'Someone enters a system without permission'],
  ['<b>2.9</b>', 'Design and implement systems that are robustly and usably secure', 'Weak security']])}
<p><b>Fostering</b> means helping something to grow. <b>Compelled</b> means forced by a strong reason.</p>
<p>Session 6 adds more: <b>2.4</b> professional review, <b>2.6</b> work only in your areas of competence, <b>3.2</b> social responsibilities, and <b>3.6</b> care when changing or retiring systems. Slide 17 of this session uses <b>2.3</b> on rules.</p>` },
    { h: 'Sections 3 and 4: leaders and members', src: 'Session 2, slide 16', body: `
${T(['No.', 'Wording on the slide'], [
  ['<b>3.1</b>', 'Ensure that the public good is the central concern during all professional computing work'],
  ['<b>3.4</b>', 'Articulate, apply, and support policies and processes that reflect the principles of the Code'],
  ['<b>3.7</b>', 'Recognize and take special care of systems that become integrated into the infrastructure of society'],
  ['<b>4.1</b>', 'Uphold, promote, and respect the principles of the Code'],
  ['<b>4.2</b>', 'Treat violations of the Code as inconsistent with membership in the ACM']])}
<p><b>Articulate</b> means “say clearly”. <b>Infrastructure</b> means the basic systems that a society runs on, such as electricity, water and mobile money.</p>` },
    { h: 'How to use the Code in an answer', src: 'Session 2, slide 12', body: `
<p>A number alone earns little. Use this pattern: <b>number → wording → fact from the case → action</b>.</p>
<p>“ACM <b>1.6</b>, <b>respect privacy</b>, is at risk, because the app <b>records locations every minute</b>. The university should <b>record attendance only at the door</b>.”</p>
${ADDED('The four-part pattern is from this site. The activity on slide 12 asks for the same things: the point, the risk and the action.')}` }
  ] });
TERMS('2C', [
  ['Professional code', 'Written standards that a profession sets for its members.'],
  ['ACM Code', 'The code of ethics of the Association for Computing Machinery (2018).'],
  ['General moral imperative', 'A basic duty in the ACM Code, numbered 1.1 to 1.7.', 'Added: the 2018 code itself calls these “general ethical principles”.'],
  ['Professional responsibility', 'A duty in the ACM Code, numbered 2.1 to 2.9.'],
  ['Standards-driven', 'Guided by agreed, written standards.']
]);
MCQ('2C', 'Session 2, slide 9', 'Which ACM point says “respect privacy”?', [
  ['1.6', 'Right. 1.7 is its neighbour: honor confidentiality.'],
  ['1.2', 'That is “avoid harm”.'],
  ['1.7', 'That is “honor confidentiality”.'],
  ['2.8', 'That is about authorised access.']], 'Six: keep out. Seven: keep quiet.');
MCQ('2C', 'Session 2, slides 9 and 19', 'A technician repairs a lawyer’s laptop, and later tells friends what was in the case files. Which ACM point fits best?', [
  ['1.7, honor confidentiality', 'Right. The technician was trusted with the information.'],
  ['1.5, respect the work required to produce new ideas', 'That is about credit and intellectual property.'],
  ['2.7, foster public awareness of computing', 'Telling secrets is not public education.'],
  ['3.7, take special care of infrastructure systems', 'One laptop is not part of the infrastructure of society.']]);
MCQ('2C', 'Session 2, slide 10', 'An administrator opens a colleague’s mailbox out of curiosity. Which professional responsibility is broken?', [
  ['2.8, access resources only when authorized', 'Right. Curiosity is not authority, and no public good compels it.'],
  ['2.1, strive to achieve high quality in the work', 'Quality is not the problem here.'],
  ['2.5, give thorough evaluations of systems', 'No evaluation was asked for.'],
  ['2.7, foster public awareness of computing', 'This has nothing to do with public understanding.']]);
MCQ('2C', 'Session 2, slide 10', 'A team launches a system without studying what could go wrong. Which ACM point did it forget?', [
  ['2.5', 'Right. It asks for thorough evaluations, including possible risks.'],
  ['2.8', 'That is about authorised access.'],
  ['1.5', 'That is about respect for creative work.'],
  ['4.2', 'That is about violations and membership.']]);
MCQ('2C', 'Session 2, slide 16', 'Which ACM point fits a system on which a whole country has come to depend, such as mobile money?', [
  ['3.7', 'Right. It asks for special care of systems that become part of the infrastructure of society.'],
  ['1.3', 'That is “be honest and trustworthy”.'],
  ['2.7', 'That is about public awareness.'],
  ['4.1', 'That is about upholding the Code.']]);
MCQ('2C', 'Session 2, slide 8', 'How many general moral imperatives and professional responsibilities does the slide count in the ACM Code?', [
  ['7 and 9', 'Right. They run from 1.1 to 1.7, and from 2.1 to 2.9.'],
  ['9 and 7', 'It is the other way round.'],
  ['10 and 3', 'The IEEE Code has 10 points in 3 sections.'],
  ['4 and 4', 'The BCS Code has 4 headings.']]);
MCQ('2C', 'Session 2, slide 19', 'What is the difference between privacy and confidentiality?', [
  ['Privacy is control over information about oneself; confidentiality is keeping what you were trusted with', 'Right. The door, and the mouth.'],
  ['Privacy is only for companies; confidentiality is only for individual people', 'Privacy belongs to persons first of all.'],
  ['Privacy is a law; confidentiality is only good manners', 'Both are points of the ACM Code, and both can also be protected by law.'],
  ['There is no difference, and the Code uses the words as one', 'The Code gives them two numbers: 1.6 and 1.7.']]);
MCQ('2C', 'Session 2, slide 9', 'A student copies a classmate’s program and hands it in with a new name on it. Which general point is most clearly broken, besides honesty?', [
  ['1.5', 'Right. It asks us to respect the work required to produce new ideas and computing artifacts.'],
  ['1.4', 'That is about fairness and discrimination.'],
  ['1.6', 'That is about privacy.'],
  ['1.1', 'That is about contributing to society.']]);

TOPIC({ id: '2D', session: 2, title: 'IEEE, BCS, IIPGH, and speaking up', mins: 25,
  goal: 'Compare the four codes, and choose the right step on the escalation ladder.',
  sections: [
    { h: 'Four bodies, four codes', src: 'Session 2, slide 8', body: `
${T(['Code', 'Who issues it', 'What the slide says'], [
  ['<b>ACM</b>', 'Association for Computing Machinery', '2018 code: 7 general imperatives and 9 professional responsibilities'],
  ['<b>[[IEEE|IEEE Code]]</b>', 'Institute of Electrical and Electronics Engineers', '2020 version: <b>10</b> points in <b>three</b> sections. The first point: safety, health and welfare of the public'],
  ['<b>[[BCS|BCS Code]]</b>', 'British Computer Society (The Chartered Institute for IT)', 'Version 8, approved 8 June 2022: <b>four</b> headings'],
  ['<b>[[IIPGH]]</b>', 'Institute of ICT Professionals Ghana', 'Professional body established on 7 March 2017']])}
<p><b>Memory line:</b> ACM is <b>numbers</b> (1.1, 2.1). IEEE is <b>ten</b>. BCS is <b>four headings</b>. IIPGH is <b>ours</b>.</p>
${FLAG('The slides give no contents for a code of IIPGH, although a question on slide 21 speaks of “its own code”. The website of IIPGH says that its members work under a code of conduct, but this site did not find the text. So do not invent clauses. Say what a Ghanaian code <b>could</b> contain.')}` },
    { h: 'The IEEE Code: three points to know', src: 'Session 2, slide 11', body: `
${T(['Point', 'What it asks'], [
  ['<b>1</b>', 'Hold <b>paramount</b> the safety, health and welfare of the public. Work for ethical design and sustainable development. Protect the privacy of others. <b>Disclose promptly</b> anything that might endanger the public or the environment'],
  ['<b>3</b>', 'Avoid real or perceived <b>[[conflicts of interest|Conflict of interest]]</b> whenever possible, and tell the affected parties when they do exist'],
  ['<b>7</b>', 'Treat all persons <b>fairly</b> and with respect, and do not discriminate']])}
<p><b>Paramount</b> means “above everything else”. <b>Perceived</b> means “as other people may see it”.</p>
<p><b>Conflict of interest:</b> your brother owns one of the companies that wants the contract, and you are the person who chooses. You may be honest. But others cannot know that, so you must say it.</p>
${ADDED('The full code of 2020 was read on the website of an IEEE society. Its three sections are: <b>I</b>, integrity (points 1 to 6). <b>II</b>, how you treat people (points 7 to 9). <b>III</b>, helping others to follow the code (point 10). Point 9 says that members avoid injuring others, for example by false or malicious actions. Session 9 calls this “clause 2”, which fits section II.')}` },
    { h: 'The BCS Code: four headings', src: 'Session 2, slide 11', body: `
<ul><li><b>[[Public Interest]]</b>: the welfare of society as a whole.</li><li><b>Professional Competence and Integrity</b>: do only what you are able to do, and be honest about it.</li><li><b>Duty to Relevant Authority</b>: loyalty to the person or organisation that you work for.</li><li><b>Duty to the Profession</b>: protect the good name of computing.</li></ul>
<p><b>Memory line:</b> the <b>public</b>, my <b>skill</b>, my <b>employer</b>, my <b>profession</b>.</p>
${ADDED('The slide lists only the four headings. The short explanations are from this site, in line with published copies of the BCS Code.')}` },
    { h: 'The escalation ladder', src: 'Session 2, slide 17', body: `
<p>You see something wrong at work. What do you do first? Start at the bottom of the ladder, and climb only as far as you need.</p>
${FIGS.ladder}
<ul><li><b>Raise the concern with the person</b> who breaches the Code, where that is reasonable (ACM 4.1).</li><li><b>Challenge an unethical rule through existing channels</b> before you break it. If you do break it, accept responsibility for the consequences (ACM 2.3).</li><li><b>Report the risk to the appropriate parties.</b> You <b>must</b> report signs of system risks that might result in harm (ACM 1.2).</li><li><b>Blow the whistle</b> as a last resort, if the leaders do not act (ACM 1.2). See [[whistleblowing]].</li></ul>
<p><b>A warning from the slide:</b> reporting that is mistaken or careless can itself cause harm. Check your facts first.</p>
<p>When the danger is great and near, you may have to skip a step. If a bridge is about to fall, you do not first send a polite email to the bricklayer. Session 6 teaches how to write the [[escalation memo]].</p>` },
    { h: 'Are codes strong or weak?', src: 'Session 2, slides 16 and 21', body: `
<p>A law can send you to prison. What can a code do? It can take away your <b>membership</b> and your good name. ACM 4.2 treats violations as inconsistent with membership.</p>
${ADDED('The BCS says that any breach that comes to its attention is handled under its disciplinary procedures, and members are expected to report serious breaches by other members. The IEEE Code (point 10) asks members to help others to follow the code, and not to retaliate against people who report a violation. These come from published copies of the codes, and not from the slides.')}
<p>But a code binds only those who <b>joined</b>. Many programmers work without joining any body. So codes work best together with law, contracts and company policy.</p>` }
  ] });
TERMS('2D', [
  ['IEEE Code', 'The code of the Institute of Electrical and Electronics Engineers (10 points, 2020).'],
  ['BCS Code', 'The code of conduct of the British Computer Society, with four headings.'],
  ['IIPGH', 'The Institute of ICT Professionals Ghana, a professional body established in 2017.'],
  ['Public interest', 'The welfare of society as a whole.'],
  ['Conflict of interest', 'A personal interest that could bias professional judgement.']
]);
MCQ('2D', 'Session 2, slide 8', 'Which code has ten points in three sections?', [
  ['The IEEE Code', 'Right. Its first point puts the safety, health and welfare of the public first.'],
  ['The ACM Code', 'It has 7 general imperatives and 9 professional responsibilities, and two more sections.'],
  ['The BCS Code', 'It has four headings.'],
  ['The IIPGH code', 'The slides give no contents for it.']]);
MCQ('2D', 'Session 2, slide 11', 'Which of these is a heading of the BCS Code of Conduct?', [
  ['Duty to Relevant Authority', 'Right. It is one of the four headings.'],
  ['Honor Confidentiality', 'That is ACM 1.7.'],
  ['Avoid Harm', 'That is ACM 1.2.'],
  ['Fairness by Design', 'This is not a heading on the slide.']], 'The public, my skill, my employer, my profession.');
MCQ('2D', 'Session 2, slide 11', 'You must choose a supplier, and one of them belongs to your sister. What does IEEE point 3 ask you to do?', [
  ['Avoid the conflict if possible, and disclose it if it exists', 'Right. It covers real and perceived conflicts of interest.'],
  ['Choose your sister’s company, if its offer is the cheapest', 'The price does not remove the conflict. You must tell the others.'],
  ['Say nothing, because you know that you are honest', 'Point 3 also covers <b>perceived</b> conflicts.'],
  ['Report your sister to the police', 'She has done nothing wrong.']]);
MCQ('2D', 'Session 2, slide 17', 'What is the lowest step of the escalation ladder on the slide?', [
  ['Raise the concern with the person', 'Right. Do this where it is reasonable (ACM 4.1).'],
  ['Report the risk to appropriate parties', 'That is the third step.'],
  ['Whistleblow', 'That is the last resort, at the top.'],
  ['Challenge the rule through existing channels', 'That is the second step.']]);
MCQ('2D', 'Session 2, slide 17', 'What does the slide say about misguided reporting?', [
  ['It can also cause harm', 'Right. So check the facts before you report.'],
  ['It is always better than silence', 'The slide warns that it can do damage.'],
  ['It is a crime under every law', 'The slide does not say this.'],
  ['It is allowed only for managers', 'The duty to report belongs to every professional.']]);
MCQ('2D', 'Session 2, slide 17', 'You think that a rule at your workplace is unethical. What should you do before you break it?', [
  ['Challenge it through existing channels', 'Right. And if you still break it, accept the consequences (ACM 2.3).'],
  ['Tell a newspaper about it', 'That would jump to the top of the ladder.'],
  ['Break it quietly, so that nobody is disturbed', 'Then nobody can repair the rule, and you hide your act.'],
  ['Wait until somebody is harmed by it', 'The Code asks you to act on signs of risk.']]);
MCQ('2D', 'Session 2, slide 8', 'What do the slides say about IIPGH?', [
  ['It is a professional body established on 7 March 2017', 'Right. It is the Institute of ICT Professionals Ghana.'],
  ['It is a law that was passed by Parliament in March 2017', 'It is a professional body, and not an Act.'],
  ['It is the Ghanaian office of the ACM', 'It is a separate Ghanaian body.'],
  ['It is a department of the Cyber Security Authority', 'The slides do not say this.']]);
MCQ('2D', 'Session 2, slide 16', 'According to ACM 4.2, how should violations of the Code be treated?', [
  ['As inconsistent with membership in the ACM', 'Right. This is the main sanction inside the Code.'],
  ['As criminal offences in every country', 'A code is not a law.'],
  ['As private matters that nobody should mention', 'Point 4.1 asks members to uphold the Code.'],
  ['As acceptable, if the profit is large enough', 'No point of the Code allows this.']]);
