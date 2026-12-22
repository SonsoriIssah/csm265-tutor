/* Ideas that students mix up, in families. The ideas drill, the ideas sheet and the mock exam all read from here.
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
FAM({ id: 'ip', topic: '10A', name: 'Which right protects this part?', ask: 'Which kind of protection fits this best?', ask2: 'What goes with that protection?', col2: 'Act and term, or what to check', decoys: [] });
IDEA({ id: 'ip1', fam: 'ip', name: 'Copyright', fix: 'Act 690: the author’s life plus 70 years', src: 'Session 10, slides 3 and 7', near: [], why: 'It is something <b>written</b> or drawn. Copyright protects the expression.',
  cases: ['{N} writes the source code of a school app.', '{N} wrote every word of the help pages for an app.'] });
IDEA({ id: 'ip2', fam: 'ip', name: 'Patent', fix: 'Act 657: 20 years from filing', src: 'Session 10, slides 3 and 7', near: [], why: 'It is a new <b>technical</b> product or process.',
  cases: ['{N} invents a process that makes phone batteries last twice as long.', 'A team builds a new kind of sensor that finds water under dry soil.'] });
IDEA({ id: 'ip3', fam: 'ip', name: 'Trade mark', fix: 'Act 664: 10 years, renewable', src: 'Session 10, slides 3 and 7', near: [], why: 'It is a <b>sign</b> that tells customers whose goods or services these are.',
  cases: ['A delivery service wants to stop others from using its brand name.', 'Customers know a taxi app by one special word, and a rival has begun to use that word.'] });
IDEA({ id: 'ip4', fam: 'ip', name: 'Contract and data protection law', fix: 'Check the terms, the consent and the purpose', src: 'Session 10, slide 7', near: [], why: 'It is a <b>dataset</b>. The slide points to the contract and to data protection law.',
  cases: ['A partner sends {O} a dataset of {D}.', 'A team wants to use a file with the phone numbers of 5,000 farmers.'] });

FAM({ id: 'lic', topic: '10B', name: 'Open-source licences: families, and no licence', ask: 'Which licence situation is this?', ask2: 'What must you do?', col2: 'What you must do', decoys: [] });
IDEA({ id: 'lic1', fam: 'lic', name: 'Permissive', fix: 'Keep the notices; your own code may stay closed', src: 'Session 10, slide 8', near: [], why: 'MIT, BSD and Apache 2.0 are permissive. They ask for the notices, and little more.',
  cases: ['{N} puts an MIT library into a closed product.', 'A library may be used in any product, as long as its notice is kept.'] });
IDEA({ id: 'lic2', fam: 'lic', name: 'Weak copyleft', fix: 'Keep your changes to the library itself open', src: 'Session 10, slide 8', near: [], why: 'With weak copyleft, such as the LGPL, only the library must stay open.',
  cases: ['{N} improves an LGPL library and uses it in a closed app.', 'A licence wants the improved library to be shared, but not the rest of the program.'] });
IDEA({ id: 'lic3', fam: 'lic', name: 'Strong copyleft', fix: 'Release the derivatives that you distribute on the same terms', src: 'Session 10, slide 8', near: [], why: 'With strong copyleft, such as the GPL, the whole derivative that you distribute follows the same terms.',
  cases: ['{N} builds a program out of GPLv3 code and gives copies to customers.', 'A licence says that every changed version that is given out must carry the same licence.'] });
IDEA({ id: 'lic4', fam: 'lic', name: 'No licence', fix: 'Ask for permission, or replace the code', src: 'Session 10, slide 9', near: [], why: 'Nothing was said, so nothing was allowed. No licence means no permission.',
  cases: ['{N} copies a function from a blog that says nothing about reuse.', 'A useful script has no licence file, no notice and no terms.'] });

FAM({ id: 'hack', topic: '10D', name: 'The hackathon IP stack: five layers', ask: 'Which layer of the hackathon IP stack is in trouble?', ask2: 'Which control fits?', col2: 'Control', decoys: [] });
IDEA({ id: 'hack1', fam: 'hack', name: 'Pre-existing code and libraries', fix: 'Licence audit before the event', src: 'Session 10, slide 16', near: [], why: 'The code came from <b>before</b> the event, so its licences must be checked.',
  cases: ['An entry contains three old libraries, and nobody has read their licences.', 'Half of an entry was taken from an older project with an unknown licence.'] });
IDEA({ id: 'hack2', fam: 'hack', name: 'Code written during the event', fix: 'A clear ownership clause', src: 'Session 10, slide 16', near: [], why: 'The quarrel is about who <b>owns</b> the new code: the team or the organiser.',
  cases: ['The organiser and the team both claim the code that was written on Saturday night.', 'A sponsor believes that paying for the event made it the owner of all the new code.'] });
IDEA({ id: 'hack3', fam: 'hack', name: 'Ideas and prototypes', fix: 'A confidentiality clause', src: 'Session 10, slide 16', near: [], why: 'An idea was <b>shown</b> before it was protected.',
  cases: ['A team explains its invention to a room of strangers before filing anything.', 'A judge posts a photo of a secret prototype.'] });
IDEA({ id: 'hack4', fam: 'hack', name: 'App or brand name', fix: 'Search the register first', src: 'Session 10, slide 16', near: [], why: 'The clash is about a <b>name</b> that somebody already has.',
  cases: ['An entry has the same name as a registered product.', 'Two days before the launch, a company writes to the team, “That brand is ours.”'] });
IDEA({ id: 'hack5', fam: 'hack', name: 'Data supplied or used', fix: 'Data-use terms', src: 'Session 10, slide 16', near: [], why: 'The <b>data</b> was used beyond the consent or the purpose.',
  cases: ['After the event, a team keeps the {D} and uses them for its own adverts.', 'Phone numbers that were given for the event are now used to train another app.'] });

FAM({ id: 'branch', topic: '11A', name: 'Seven branches of AI', ask: 'Which branch of AI fits this task best?', ask2: 'What does that branch do?', col2: 'What it does', decoys: [['Blockchain', 'Keeps a shared record of transactions', 'This is not one of the seven branches on the slide.']] });
IDEA({ id: 'br1', fam: 'branch', name: 'Machine learning', fix: 'Learns patterns from data', src: 'Session 11, slide 5', near: ['br2', 'br3', 'br4', 'br6'], why: 'The clue is learning a <b>pattern</b> from many past examples.',
  cases: ['{O} uses thousands of old loan records to predict who will repay.', 'A mail program learns from past messages which new ones are spam.'] });
IDEA({ id: 'br2', fam: 'branch', name: 'Deep learning', fix: 'Learns with many-layer neural networks', src: 'Session 11, slide 5', near: ['br1', 'br3', 'br4', 'br6'], why: 'The clue is the neural network with <b>many layers</b>.',
  cases: ['A phone learns the owner’s face with a neural network of many layers.', 'Engineers add more layers to a neural network that recognises speech.'] });
IDEA({ id: 'br3', fam: 'branch', name: 'Natural language processing', fix: 'Understands and generates language', src: 'Session 11, slide 5', near: ['br1', 'br2', 'br6'], why: 'The clue is <b>language</b>: reading, translating or answering.',
  cases: ['An app translates messages from English into Twi.', 'Software reads customers’ letters to {O} and sorts them by topic.'] });
IDEA({ id: 'br4', fam: 'branch', name: 'Computer vision', fix: 'Interprets images and video', src: 'Session 11, slide 5', near: ['br1', 'br2'], why: 'The clue is that the input is a <b>picture</b> or a video.',
  cases: ['A camera at a toll gate reads number plates.', 'Software looks for broken bones in medical scans.'] });
IDEA({ id: 'br5', fam: 'branch', name: 'Robotics', fix: 'Acts in the physical world', src: 'Session 11, slide 5', near: [], why: 'The clue is that something <b>moves</b> in the real world.',
  cases: ['A machine carries boxes from shelf to shelf in a warehouse in Tema.', 'A drone drops medicine at a clinic across the lake.'] });
IDEA({ id: 'br6', fam: 'branch', name: 'Generative AI', fix: 'Creates new text, images, audio or video', src: 'Session 11, slide 5', near: ['br1', 'br2', 'br3'], why: 'The clue is that something <b>new</b> is created.',
  cases: ['{N} types one sentence and gets a new picture of a beach.', 'An app composes a new song in the style of highlife.'] });
IDEA({ id: 'br7', fam: 'branch', name: 'Expert system', fix: 'Follows rules written by people', src: 'Session 11, slide 5', near: [], why: 'The clue is that <b>people wrote the rules</b>. Nothing was learned from data.',
  cases: ['Nurses wrote 80 “if this, then that” rules, and the program follows them.', 'A repair guide on a screen asks fixed questions that engineers wrote, and ends with advice.'] });

FAM({ id: 'learn', topic: '11A', name: 'Three ways machines learn', ask: 'Which way of learning is this?', ask2: 'How does it learn?', col2: 'How it learns', decoys: [['Expert system', 'It does not learn: people write its rules', 'An expert system follows rules written by people. It does not learn.']] });
IDEA({ id: 'le1', fam: 'learn', name: 'Supervised learning', fix: 'From examples that already carry the right answer', src: 'Session 11, slide 7', near: [], why: 'Every example has a <b>label</b>, like a teacher’s answer key.',
  cases: ['Each old loan record is marked “repaid” or “not repaid” before training.', 'A model studies leaf photos that a farmer has already marked “healthy” or “sick”.'] });
IDEA({ id: 'le2', fam: 'learn', name: 'Unsupervised learning', fix: 'Finds groups in data with no labels', src: 'Session 11, slide 7', near: [], why: 'There are <b>no labels</b>. The program must find the groups itself.',
  cases: ['A shop gives its sales data to a program, which forms groups of similar customers by itself.', 'Nobody has marked the songs, but a program puts similar ones together.'] });
IDEA({ id: 'le3', fam: 'learn', name: 'Reinforcement learning', fix: 'From rewards and penalties over many trials', src: 'Session 11, slide 7', near: [], why: 'It <b>tries</b> again and again, and gets rewards or penalties.',
  cases: ['A robot gets a point for each safe step and loses one for each fall.', 'A program plays a board game a million times and learns from winning and losing.'] });

FAM({ id: 'bias', topic: '11B', name: 'Four sources of bias', ask: 'Which source of bias is this?', ask2: 'What does that source mean?', col2: 'What it means', decoys: [] });
IDEA({ id: 'bi1', fam: 'bias', name: 'Historical bias', fix: 'Past unfairness that the data carries forward', src: 'Session 11, slides 15 and 24', near: [], why: 'The <b>past</b> decisions were unfair, and the model learned them.',
  cases: ['For years, managers refused most women, and the new model has learned to do the same.', 'A hiring model copies the unfair choices of past managers at {O}.'] });
IDEA({ id: 'bi2', fam: 'bias', name: 'Representation bias', fix: 'A group is under-present in the training data', src: 'Session 11, slides 15 and 24', near: [], why: 'Some people are <b>missing</b> from the examples.',
  cases: ['A speech system was trained with almost no Twi speakers.', 'Only 2 in 100 of the training photos show older people.'] });
IDEA({ id: 'bi3', fam: 'bias', name: 'Measurement bias', fix: 'A proxy misstates the real target', src: 'Session 11, slides 15 and 24', near: [], why: 'A <b>stand-in</b> is measured in place of the real thing.',
  cases: ['A lender takes the price of a person’s phone as a sign of honesty.', 'A model uses the postcode in place of the applicant’s real income.'] });
IDEA({ id: 'bi4', fam: 'bias', name: 'Deployment bias', fix: 'Used in a setting that its designers did not test', src: 'Session 11, slide 15', near: [], why: 'The model may be fine at home. It is now in a <b>new place</b> without a new test.',
  cases: ['A model built for large city hospitals is switched on in a village clinic without new tests.', 'A fraud model made for credit cards in Europe is now used on mobile money, and nobody tested it again.'] });

FAM({ id: 'theme', topic: '11B', name: 'Four ethics themes and their UNESCO principles', ask: 'Which of the four ethics themes is this about?', ask2: 'Which UNESCO principle matches it?', col2: 'UNESCO principle', decoys: [] });
IDEA({ id: 'et1', fam: 'theme', name: 'Bias', fix: 'Fairness and non-discrimination', src: 'Session 11, slide 14', near: [], why: 'The core question is: is the outcome <b>fair across groups</b>?',
  cases: ['A model works well for men and badly for women.', 'Good customers from one region are refused twice as often as good customers from another.'] });
IDEA({ id: 'et2', fam: 'theme', name: 'Accountability', fix: 'Responsibility and accountability', src: 'Session 11, slide 14', near: [], why: 'The core question is: <b>who answers</b> for harm?',
  cases: ['After a wrong decision, the bank blames the developer, and the developer blames the bank.', '“The computer did it,” says a manager, and nobody takes the blame.'] });
IDEA({ id: 'et3', fam: 'theme', name: 'Privacy', fix: 'Right to privacy and data protection', src: 'Session 11, slide 14', near: [], why: 'The core question is: are <b>personal data and surveillance</b> controlled?',
  cases: ['Cameras follow visitors by their faces through the market, without asking them.', 'A shop’s model looks at a shopping list and guesses that {N} is ill.'] });
IDEA({ id: 'et4', fam: 'theme', name: 'Transparency', fix: 'Transparency and explainability', src: 'Session 11, slide 14', near: [], why: 'The core question is: can the decision be <b>explained</b>?',
  cases: ['{N} is refused a loan and is told only, “The system said no.”', 'Applicants to {O} are never told that software ranks them.'] });

FAM({ id: 'actor', topic: '11C', name: 'Who answers? Three actors', ask: 'Which actor failed in a duty?', ask2: 'What is that actor’s duty?', col2: 'Duty', decoys: [['Affected person', 'Object, ask for access, and claim for a loss', 'The affected person has rights here. The failure is somebody else’s.']] });
IDEA({ id: 'ac1', fam: 'actor', name: 'Developer', fix: 'Test, document and fix the model', src: 'Session 11, slide 19', near: [], why: 'The failure happened while the model was <b>built</b> and documented.',
  cases: ['The team that built a model never tested it by group.', 'The builders of a model knew about a fault and wrote nothing about it.'] });
IDEA({ id: 'ac2', fam: 'actor', name: 'Deployer', fix: 'Check that it fits the setting; monitor; allow appeal', src: 'Session 11, slide 19', near: [], why: 'The failure belongs to the <b>organisation</b> that put the model to work.',
  cases: ['After buying a model, {O} switched it on without checking that it suits local customers.', 'Customers who are refused by the model at {O} have no way to appeal.'] });
IDEA({ id: 'ac3', fam: 'actor', name: 'User', fix: 'Use the output within its limits; escalate doubts', src: 'Session 11, slide 19', near: [], why: 'The failure belongs to the <b>person</b> who acts on the output.',
  cases: ['A loan officer accepts every rejection from the system without reading it.', 'A nurse doubts the result of a tool, but tells nobody.'] });

FAM({ id: 'nist', topic: '12A', name: 'NIST AI RMF: four functions', ask: 'Which NIST function is this?', ask2: 'What does that function ask for?', col2: 'What it asks for', decoys: [] });
IDEA({ id: 'ni1', fam: 'nist', name: 'Govern', fix: 'Set policies, roles and accountability for AI risk', src: 'Session 12, slide 5', near: [], why: 'It is about <b>who is in charge</b>, and which policy counts.',
  cases: ['The board of a company names one director who is responsible for AI risk.', 'A new policy says who may approve an AI tool at {O}.'] });
IDEA({ id: 'ni2', fam: 'nist', name: 'Map', fix: 'Understand the context, purpose and affected people', src: 'Session 12, slide 5', near: [], why: 'It is about <b>what it is for, and whom it touches</b>.',
  cases: ['Before building, a team writes down what the tool is for and whom it will affect.', 'A team visits villages to learn who will be touched by the new system.'] });
IDEA({ id: 'ni3', fam: 'nist', name: 'Measure', fix: 'Assess performance, bias and reliability', src: 'Session 12, slide 5', near: [], why: 'It is about <b>testing and numbers</b>.',
  cases: ['A tester compares the error rates of a model for young and old people.', 'The team calculates how often the model is right in each language.'] });
IDEA({ id: 'ni4', fam: 'nist', name: 'Manage', fix: 'Act on risks: mitigate, monitor, and record decisions', src: 'Session 12, slide 5', near: [], why: 'It is about <b>acting</b> on a risk that was found.',
  cases: ['The error rate was too high, so {O} adds a human check and records the decision.', 'The tool is switched off for one group until its fault is repaired.'] });

FAM({ id: 'instr', topic: '12A', name: 'Six documents and their force', ask: 'Which document fits best?', ask2: 'What is its force, and what do we use it for?', col2: 'Force and use', decoys: [] });
IDEA({ id: 'in1', fam: 'instr', name: 'UNESCO Recommendation', fix: 'Not binding (2021): shared global values', src: 'Session 12, slide 4', near: ['in2'], why: 'It is the global frame with ten ethical principles.',
  cases: ['A team wants the global list of ten ethical principles for AI.', 'A teacher explains sustainability and human oversight as two of ten shared principles.'] });
IDEA({ id: 'in2', fam: 'instr', name: 'OECD AI Principles', fix: 'Not binding (2019, updated 2024): policy design', src: 'Session 12, slide 4', near: ['in1'], why: 'They date from 2019, were updated in 2024, and help to design policy.',
  cases: ['A ministry looks for AI principles that were first agreed in 2019 and updated in 2024.', 'An economist wants the AI principles that countries use when they design policy.'] });
IDEA({ id: 'in3', fam: 'instr', name: 'NIST AI RMF', fix: 'Voluntary (2023): a risk process', src: 'Session 12, slide 4', near: [], why: 'It is the voluntary process with Govern, Map, Measure and Manage.',
  cases: ['The board of a company wants to govern, map, measure and manage its AI risk.', 'A team looks for a voluntary process with four functions for AI risk.'] });
IDEA({ id: 'in4', fam: 'instr', name: 'ISO/IEC 42001', fix: 'Management standard (2023): an organisation’s system', src: 'Session 12, slides 4 and 6', near: [], why: 'It sets requirements for a management system, and not for one product.',
  cases: ['A company wants to show customers that its whole AI management system is systematic.', 'An auditor looks at how {O} plans, runs, checks and improves all its AI work.'] });
IDEA({ id: 'in5', fam: 'instr', name: 'EU AI Act', fix: 'Binding in the EU (2024): risk tiers', src: 'Session 12, slides 4 and 7', near: [], why: 'It is the only one of the six that is binding law, and it works with risk tiers.',
  cases: ['A firm in Accra sells a hiring tool to Berlin and asks which binding law it must check.', 'A lawyer looks up the risk tier of a credit-scoring system.'] });
IDEA({ id: 'in6', fam: 'instr', name: 'AU Continental AI Strategy', fix: 'Policy framework (2024): African context', src: 'Session 12, slides 4 and 10', near: [], why: 'It is the framework for the continent.',
  cases: ['A minister asks what the continent expects of African states on AI.', 'A policy team wants an African framework for inclusive growth through AI.'] });

FAM({ id: 'tier', topic: '12B', name: 'EU AI Act: four risk tiers', ask: 'Which risk tier does this use fall into?', ask2: 'What is the main duty for that tier?', col2: 'Main duty', decoys: [] });
IDEA({ id: 'ti1', fam: 'tier', name: 'Unacceptable', fix: 'Prohibited', src: 'Session 12, slide 8', near: [], why: 'Certain manipulative or social-scoring uses are banned outright.',
  cases: ['A city gives people points for good behaviour and shuts out those with low scores.', 'A talking toy uses hidden tricks to push children into dangerous acts.'] });
IDEA({ id: 'ti2', fam: 'tier', name: 'High', fix: 'Strict controls and documentation', src: 'Session 12, slide 8', near: [], why: 'It decides about money, jobs or vital services.',
  cases: ['A model scores people who apply for loans at {O}.', 'Software ranks the people who apply for a teaching job.', 'A model controls part of the national electricity grid.'] });
IDEA({ id: 'ti3', fam: 'tier', name: 'Limited', fix: 'Tell people that it is AI, or synthetic', src: 'Session 12, slide 8', near: [], why: 'It talks to people or makes synthetic content, so people must be told.',
  cases: ['A chatbot answers questions about the opening hours of {O}.', 'An app turns an old photo into a speaking video.'] });
IDEA({ id: 'ti4', fam: 'tier', name: 'Minimal', fix: 'No new duties', src: 'Session 12, slide 8', near: [], why: 'A mistake costs little. Spam filters and game AI are the slide’s examples.',
  cases: ['A filter moves junk messages out of the inbox.', 'The computer plays the opposing team in a football game.'] });

FAM({ id: 'role', topic: '12C', name: 'Roles in a live AI system', ask: 'Which role is described?', ask2: 'What does that role do, or hold?', col2: 'What the role does', decoys: [['Regulator', 'Supervises and enforces the law', 'The regulator is the Data Protection Commission. It is not part of the live system.']] });
IDEA({ id: 'ro1', fam: 'role', name: 'Data controller', fix: 'Decides why and how personal data is processed', src: 'Session 12, slide 14', near: [], why: 'The clue is the <b>decision</b> about why and how.',
  cases: ['The management of {O} decides to run a credit model on its customers, and chooses the data for it.', 'A hospital chooses which patient data its triage tool will use, and why.'] });
IDEA({ id: 'ro2', fam: 'role', name: 'Data processor', fix: 'Processes data on the controller’s instructions', src: 'Session 12, slide 14', near: ['ro3'], why: 'The clue is that it follows <b>instructions</b>.',
  cases: ['A cloud host stores {D} for {O} and does only what it is told.', 'A printing company sends letters to a list of customers, exactly as {O} instructs.'] });
IDEA({ id: 'ro3', fam: 'role', name: 'AI developer', fix: 'Builds and tests the model', src: 'Session 12, slide 14', near: ['ro2'], why: 'The clue is <b>building</b> the model.',
  cases: ['A software firm builds and tests the model that {O} will use.', 'A team of engineers trains a triage model and sells it to hospitals.'] });
IDEA({ id: 'ro4', fam: 'role', name: 'Affected person', fix: 'Holds rights to object, to access and to compensation', src: 'Session 12, slide 14', near: [], why: 'The clue is that the decision is <b>about</b> this person.',
  cases: ['{N} applies for a loan, and a model refuses.', 'A triage tool puts {N} at the end of the queue.'] });
