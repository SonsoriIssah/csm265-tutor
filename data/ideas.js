/* Ideas that students mix up, in families. The theory drill, the theory sheet and the mock exam all read from here.
   FAM: ask = part 1 question, ask2 = part 2 question, col2 = heading for the "fix" column, decoys = [name, fix, why it is wrong] for families of three.
   IDEA: near = members of the same family that could also be argued for its stories; the drill never offers those as wrong answers. */
FAM({ id: 'tpb', topic: '4A', name: 'Theory of Planned Behaviour: three predictors', ask: 'Which predictor in the Theory of Planned Behaviour does this show most clearly?', ask2: 'Which control works on that predictor?', col2: 'Control that works on it',
  decoys: [['Intention', 'Wait until the plan is carried out, and then punish', 'Intention is what the three predictors lead to. It is not one of them.']] });
IDEA({ id: 'tpb1', fam: 'tpb', name: 'Attitude', fix: 'Show staff the real harm that the act causes', src: 'Session 4, slide 4', near: [], why: 'Attitude is the person’s own view of the act: is it good or bad?',
  cases: ['{A} says that reading other people’s {D} is harmless and quite clever.', '{N} calls the rule about {D} silly and sees nothing bad in breaking it.', '“Taking an old laptop home is not wrong. It is recycling,” says {N}.'] });
IDEA({ id: 'tpb2', fam: 'tpb', name: 'Subjective norm', fix: 'Have respected leaders say, and show, that it is not accepted', src: 'Session 4, slide 4', near: [], why: 'The subjective norm is what people around you seem to expect or accept.',
  cases: ['{N} shares a password because the whole team does it.', 'New staff at {O} copy {D} because their supervisors do the same.', '{N} does not want to be the only person in the office who follows the rule.'] });
IDEA({ id: 'tpb3', fam: 'tpb', name: 'Perceived behavioural control', fix: 'Remove easy access, and announce alerts on large copies', src: 'Session 4, slide 4', near: [], why: 'Perceived behavioural control is the belief that you are able to do the act.',
  cases: ['{N} says, “I have the admin password, and I know exactly how to copy it without a trace.”', '{A} at {O} is sure of being able to take the {D} without any difficulty.', '{N} has gone through the steps in private and believes that the export would be easy.'] });

FAM({ id: 'rat', topic: '4B', name: 'Routine Activity Theory: three elements', ask: 'Which element of Routine Activity Theory does this fact show?', ask2: 'Which control breaks that element?', col2: 'Control that breaks it',
  decoys: [['Convergence', 'Do nothing until all three elements are present', 'Convergence is all three elements coming together. It is not one of them.']] });
IDEA({ id: 'rat1', fam: 'rat', name: 'Motivated offender', fix: 'Settle the grievance fairly, and remove access that the person does not need', src: 'Session 4, slides 7 and 9', near: [], why: 'A motivated offender is a person with a reason to act.',
  cases: ['{N}, who works at {O}, has just lost a dispute about pay and is very angry.', '{A} has asked colleagues how much a stranger would pay for {D}.', 'After being refused promotion, {N} tells a friend, “They will regret this.”'] });
IDEA({ id: 'rat2', fam: 'rat', name: 'Suitable target', fix: 'Mask or encrypt the data, so that it is less useful to a thief', src: 'Session 4, slides 7 and 8', near: [], why: 'A suitable target is something valuable that is easy to reach.',
  cases: ['The {D} at {O} are valuable, unmasked and small enough to fit on one flash drive.', 'One file at {O} holds all the {D}, with full names and card numbers in plain text.'] });
IDEA({ id: 'rat3', fam: 'rat', name: 'Absence of a capable guardian', fix: 'Record every change, and have a named person review the log', src: 'Session 4, slides 7 and 8', near: [], why: 'A guardian is a person or a control that would notice or stop the act. Here there is none.',
  cases: ['Nobody at {O} has looked at the access logs for a year.', 'Changes to {D} are not recorded at {O}, and nobody is asked to check them.', 'The alert system at {O} has been switched off since March, and no one has noticed.'] });

FAM({ id: 'rct', topic: '4B', name: 'Rational Choice Theory: three factors', ask: 'In Rational Choice Theory, which factor makes this act attractive?', ask2: 'Which control changes that factor?', col2: 'Control that changes it',
  decoys: [['Bounded rationality', 'Ask staff to sign a longer policy', 'Bounded rationality means that thinking is limited by time, information and emotion. It is not one of the three factors.']] });
IDEA({ id: 'rct1', fam: 'rct', name: 'Low effort', fix: 'Require a second person’s approval before the export', src: 'Session 4, slides 10 and 11', near: [], why: 'Effort is how hard the act is. Here it is very easy.',
  cases: ['At {O}, one click exports all the {D}, and no approval is needed.', '{A} can copy the {D} in two minutes, because every account has full rights.'] });
IDEA({ id: 'rct2', fam: 'rct', name: 'High reward', fix: 'Mask the key fields, so that the data is worth less', src: 'Session 4, slides 10 and 11', near: [], why: 'Reward is what the offender gains. Here the gain is large.',
  cases: ['A buyer offers {N} a full year’s salary for the {D}.', 'On the black market, the {D} held by {O} would sell for a very high price.'] });
IDEA({ id: 'rct3', fam: 'rct', name: 'Low risk of detection', fix: 'Send a same-day alert, and respond quickly and visibly', src: 'Session 4, slides 10 and 11', near: [], why: 'Risk is the chance of being noticed. Here the offender expects not to be caught.',
  cases: ['Logs at {O} are read once a year, so {N} expects to be gone before anyone looks.', '{A} says, “In ten years here, nobody has ever been caught.”'] });

FAM({ id: 'stt', topic: '4C', name: 'Space Transition Theory: three propositions', ask: 'Which proposition of Space Transition Theory fits best?', ask2: 'What does that proposition say?', col2: 'What it says',
  decoys: [['Convergence', 'Offender, target and a missing guardian come together', 'Convergence belongs to Routine Activity Theory.'], ['Self-regulation', 'People control themselves because they may be watched', 'Self-regulation belongs to the Panopticon.']] });
IDEA({ id: 'stt1', fam: 'stt', name: 'Suppressed tendencies', fix: 'A person who holds back in physical space, because of status, may act online', src: 'Session 4, slide 12', near: ['stt2'], why: 'Position or reputation held the person back in the physical world. Online, it does so less.',
  cases: ['At work, {N} always held back because of a senior position. Online, {N} now does what that position used to prevent.', 'A respected church elder would never insult anyone in public, but does so every night in a chat group.'] });
IDEA({ id: 'stt2', fam: 'stt', name: 'Cyberspace features', fix: 'Anonymity, flexible identity and weak deterrence make offending easier', src: 'Session 4, slide 12', near: ['stt1'], why: 'The clue is the nature of the online space: false names, distance and little fear of being caught.',
  cases: ['Using a false name and a fake photo, {A} tricks customers of {O}, sure that nobody can trace it.', '{N} opens three accounts under invented names to leave false reviews about {O}.'] });
IDEA({ id: 'stt3', fam: 'stt', name: 'Movement between spaces', fix: 'Offending that begins in one space can carry over into the other', src: 'Session 4, slide 12', near: [], why: 'The offending itself has crossed from one space to the other.',
  cases: ['A gang that cheated people online now waits outside their homes to rob them.', 'Two street thieves now run the same tricks through a fake online shop.'] });

FAM({ id: 'neut', topic: '5B', name: 'Neutralisation: five techniques', ask: 'Which technique of neutralisation is this?', ask2: 'How should training answer this excuse?', col2: 'How training can answer it', decoys: [] });
IDEA({ id: 'neut1', fam: 'neut', name: 'Denial of responsibility', fix: '“You used the account and you made the choice”', src: 'Session 5, slide 9', near: [], why: 'The speaker says, “It was not my fault.” Someone or something else is blamed for the act.',
  cases: ['“The script ran by itself. I only pressed Enter,” says {N}.', '“I was only following instructions, so it is not my fault,” says {A}.', '“The system let me in, so blame the system,” says {N}.'] });
IDEA({ id: 'neut2', fam: 'neut', name: 'Denial of injury', fix: '“Here is the real person who was harmed, and how”', src: 'Session 5, slide 9', near: [], why: 'The speaker says that nobody is really harmed.',
  cases: ['“The bank is insured, so nobody loses anything,” says {N}.', '“I only looked at the {D}. No harm was done,” says {A}.', '“It is just a copy. They still have the original,” says {N}.'] });
IDEA({ id: 'neut3', fam: 'neut', name: 'Denial of the victim', fix: '“A careless person is still a victim. Nobody deserves this”', src: 'Session 5, slide 9', near: [], why: 'The speaker says that the person who was harmed deserved it.',
  cases: ['“They left their passwords on sticky notes. They asked for it,” says {N}.', '“That company treats its customers badly, so it deserved to lose the data,” says {A}.', '“Anyone that careless has it coming,” says {N}.'] });
IDEA({ id: 'neut4', fam: 'neut', name: 'Condemnation of the condemners', fix: '“Another person’s fault does not give you permission”', src: 'Session 5, slide 9', near: [], why: 'The speaker attacks the people who judge, instead of answering for the act.',
  cases: ['“The auditors take gifts themselves, so who are they to judge me?” says {A}.', '“The managers who are questioning me break this rule every day,” says {N}.', '“The inspectors skipped our system last year, and now they want to talk about rules?” says {N}.'] });
IDEA({ id: 'neut5', fam: 'neut', name: 'Appeal to higher loyalties', fix: '“Helping your group does not cancel your duty to others”', src: 'Session 5, slide 9', near: [], why: 'The speaker puts loyalty to a group or a friend above the rule.',
  cases: ['“I copied the {D} so that my team could meet the deadline,” says {N}.', '“My cousin needed the job, so I shared the interview questions,” says {A}.', '“I did it for the department, not for myself,” says {N}.'] });

FAM({ id: 'fraud', topic: '5B', name: 'Fraud Triangle: three sides', ask: 'Which side of the Fraud Triangle does this show?', ask2: 'Which control deals with that side?', col2: 'Control that deals with it',
  decoys: [['Embezzlement', 'Wait for the theft, and then call the police', 'Embezzlement is the name of the crime. It is not a side of the triangle.']] });
IDEA({ id: 'fraud1', fam: 'fraud', name: 'Pressure', fix: 'Offer confidential help, such as a staff welfare fund', src: 'Session 5, slides 11 to 13', near: [], why: 'Pressure is a need that the person feels unable to share.',
  cases: ['{N} has a secret gambling debt and is too ashamed to tell anyone.', 'A cashier at {O} cannot pay a hospital bill, and hides it from everybody.'] });
IDEA({ id: 'fraud2', fam: 'fraud', name: 'Perceived opportunity', fix: 'Split the duties between two people', src: 'Session 5, slides 11 to 13', near: [], why: 'Opportunity is the belief that it can be done without being caught.',
  cases: ['One clerk at {O} counts the cash and also writes the only report on it.', '{A} approves payments and checks the same accounts, so no one else would see a change.'] });
IDEA({ id: 'fraud3', fam: 'fraud', name: 'Rationalisation', fix: 'Teach plainly that “borrowing” without approval is theft', src: 'Session 5, slides 11 to 13', near: [], why: 'Rationalisation is the story that makes the act feel acceptable.',
  cases: ['“I am only borrowing it until payday,” says a cashier at {O}.', '“I work twice as hard as the others, so this money is really mine,” says {N}.'] });

FAM({ id: 'theory', topic: '5C', name: 'The seven theories', ask: 'Which theory explains this story most directly?', ask2: 'Which control does that theory imply?', col2: 'Control it implies', decoys: [] });
IDEA({ id: 'th1', fam: 'theory', name: 'Theory of Planned Behaviour', fix: 'Shape attitudes, norms and perceived control', src: 'Session 5, slide 13', near: ['th5', 'th6'], why: 'It asks why someone would <b>intend</b> misuse: their attitude, what others accept, and what they believe they can do.',
  cases: ['{N} plans to share a password, because the whole team does it and calls it normal.', 'New staff at {O} form the habit of copying {D}, because respected colleagues approve of it.'] });
IDEA({ id: 'th2', fam: 'theory', name: 'Routine Activity Theory', fix: 'Break one element, such as adding a guardian', src: 'Session 5, slide 13', near: ['th3', 'th4', 'th5'], why: 'It asks where target, offender and no guardian <b>meet</b>.',
  cases: ['At {O}, an angry employee, an open file of {D} and a broken alert system come together on one evening.', 'An unhappy contractor has access, the {D} are valuable, and nobody is checking.'] });
IDEA({ id: 'th3', fam: 'theory', name: 'Rational Choice Theory', fix: 'Raise effort and detection; reduce reward', src: 'Session 5, slide 13', near: ['th2', 'th5'], why: 'It asks whether misuse is <b>worth</b> the effort and the risk.',
  cases: ['Before acting, {A} weighs the money, the work involved and the chance of being caught.', '{N} calculates that the {D} would sell well, take ten minutes to copy, and probably never be traced.'] });
IDEA({ id: 'th4', fam: 'theory', name: 'Space Transition Theory', fix: 'Monitor transitions such as remote access', src: 'Session 5, slide 13', near: ['th2'], why: 'It asks whether behaviour changes when a person <b>moves</b> between physical space and cyberspace.',
  cases: ['An honest employee of {O} begins to alter {D} only after moving from the office to online work at home.', 'A polite student never insults anyone in class, but sends threats to classmates online.'] });
IDEA({ id: 'th5', fam: 'theory', name: 'Panopticon', fix: 'Disclosed and proportionate monitoring', src: 'Session 5, slide 13', near: ['th1', 'th2', 'th3'], why: 'It asks whether visible monitoring deters. People behave because they may be <b>watched</b>.',
  cases: ['Staff at {O} follow the rules, because they know that random checks happen, but not when.', 'Drivers at {O} never know whether the camera is on, so they behave all day.'] });
IDEA({ id: 'th6', fam: 'theory', name: 'Neutralisation Theory', fix: 'Challenge excuses in policy and training', src: 'Session 5, slide 13', near: ['th1', 'th7'], why: 'It asks which <b>excuses</b> justify misuse.',
  cases: ['After reading private messages, {N} says, “They deserved it.”', 'Asked about the copied {D}, {A} says, “Nobody was hurt, and the auditors are worse.”'] });
IDEA({ id: 'th7', fam: 'theory', name: 'Fraud Triangle', fix: 'Relieve pressure, cut opportunity, counter excuses', src: 'Session 5, slide 13', near: ['th6'], why: 'It asks which pressure, opportunity and rationalisation meet. The hidden <b>need</b> is the clue.',
  cases: ['A trusted cashier has a secret debt, holds the only key to the safe, and calls the theft “a loan”.', '{N} keeps the cash book at {O}, hides a family debt, and “borrows” from the account.'] });

FAM({ id: 'mice', topic: '6B', name: 'MICE: four insider motives', ask: 'Which insider motive is this?', ask2: 'Which question on the slide goes with that motive?', col2: 'Question that goes with it', decoys: [] });
IDEA({ id: 'mice1', fam: 'mice', name: 'Money', fix: 'Does the problem statement consider financial pressure?', src: 'Session 6, slide 10', near: [], why: 'The person acts because of a financial need.',
  cases: ['{N} sells {D} to pay a child’s school fees.', '{A} accepts cash from a stranger in return for {D}.'] });
IDEA({ id: 'mice2', fam: 'mice', name: 'Ideology', fix: 'Are all alternatives given a fair hearing?', src: 'Session 6, slide 10', near: [], why: 'The person believes that the act is justified.',
  cases: ['“The public has a right to see this,” says {N}, who leaks documents from {O}.', '“This project is wrong, and stopping it is right,” says {A}, who deletes its files.'] });
IDEA({ id: 'mice3', fam: 'mice', name: 'Compromise (coercion)', fix: 'Is anyone being pressured, and is a safe route open?', src: 'Session 6, slide 10', near: [], why: 'The person is forced by a threat or blackmail.',
  cases: ['A stranger threatens to publish private photos of {N} unless the {D} are sent.', 'Someone who knows a secret about {A} uses it to demand a password.'] });
IDEA({ id: 'mice4', fam: 'mice', name: 'Ego', fix: 'Is the decision driven by recognition rather than duty?', src: 'Session 6, slide 10', near: [], why: 'The person wants status or recognition.',
  cases: ['{N} breaks into the system at {O} to show friends who the best hacker is.', '{A} feels ignored at {O} and leaks {D} to look important.'] });

FAM({ id: 'tests', topic: '6A', name: 'Step 3: four evaluation tests', ask: 'Which evaluation test does this raise a warning sign for?', ask2: 'Which question belongs to that test?', col2: 'Question it asks', decoys: [] });
IDEA({ id: 'test1', fam: 'tests', name: 'Harm test', fix: 'Who is harmed, and how badly?', src: 'Session 6, slide 6', near: [], why: 'The warning sign is that harm is named but never weighed.',
  cases: ['The report admits that {D} could leak, but never says how serious that would be.', 'A plan at {O} says “some people may be hurt” and moves on, without asking how badly.'] });
IDEA({ id: 'test2', fam: 'tests', name: 'Publicity test', fix: 'Would I be comfortable if this were reported?', src: 'Session 6, slide 6', near: [], why: 'The warning sign is that the option works only if nobody knows.',
  cases: ['The plan at {O} will work, as long as nobody outside finds out.', '“Do not write this in an email. It must never reach the newspapers,” says {A}.'] });
IDEA({ id: 'test3', fam: 'tests', name: 'Code test', fix: 'Which ACM points apply, and does the option meet them?', src: 'Session 6, slide 6', near: [], why: 'The warning sign is that no ACM point is cited at all.',
  cases: ['A team at {O} compares its options, but nobody mentions a single professional duty.', 'The report from {O} is ten pages long and cites no point of the code of ethics.'] });
IDEA({ id: 'test4', fam: 'tests', name: 'Fairness test', fix: 'Who bears the cost, and who gains?', src: 'Session 6, slide 6', near: [], why: 'The warning sign is that the cost falls on those with least power.',
  cases: ['Under the plan, {O} saves money, and unpaid interns must do all the extra work.', 'Managers get a bonus from the new system, and only the cleaners are tracked by it.'] });

FAM({ id: 'grid', topic: '6B', name: 'Power and interest grid', ask: 'Where does this stakeholder sit on the power and interest grid?', ask2: 'How should you treat this stakeholder?', col2: 'How to treat them', decoys: [] });
IDEA({ id: 'grid1', fam: 'grid', name: 'High power, high interest', fix: 'Manage closely, and consult before deciding', src: 'Session 6, slide 8', near: [], why: 'They can change the outcome, and it matters to them.',
  cases: ['The director of {O} must sign the plan, and asks about it every day.', 'The donor who pays for the whole project follows each step closely and can stop it.'] });
IDEA({ id: 'grid2', fam: 'grid', name: 'High power, low interest', fix: 'Keep satisfied, with clear and brief updates', src: 'Session 6, slide 8', near: [], why: 'They can change the outcome, but it matters little to them.',
  cases: ['A regulator could stop the project at {O}, but has shown little interest in it.', 'The head of finance could cut the budget at any time, but never reads about the project.'] });
IDEA({ id: 'grid3', fam: 'grid', name: 'Low power, high interest', fix: 'Keep informed, and listen to their concerns', src: 'Session 6, slide 8', near: [], why: 'It matters to them, but they can hardly change it.',
  cases: ['Students worry a lot about the new system, but have no vote on it.', 'Customers of {O} care deeply about their data, but cannot change the plan.'] });
IDEA({ id: 'grid4', fam: 'grid', name: 'Low power, low interest', fix: 'Monitor, and reassess at each step', src: 'Session 6, slide 8', near: [], why: 'They can hardly change the outcome, and it matters little to them.',
  cases: ['The shop that sells printer paper to {O} cannot affect the plan and does not care about it.', 'A visitor who used the guest Wi-Fi once has no say in the project and no interest in it.'] });
