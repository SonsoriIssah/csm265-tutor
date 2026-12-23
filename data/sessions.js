/* The 12 sessions in the course slides. All of them have lessons. A session without "ready: true" would be shown as still to come. */
SESSION({ id: 1, batch: 4, ready: true, title: 'Morals, ethics, policies and laws', about: 'Four sources of obligation, six theories, enforceable policy', count: 7 });
SESSION({ id: 2, batch: 4, ready: true, title: 'Four principles and professional codes', about: 'Autonomy, beneficence, non-maleficence, justice; ACM, IEEE, BCS, IIPGH', count: 15 });
SESSION({ id: 3, batch: 4, ready: true, title: 'Temperament and moral variation', about: 'Temperaments, Big Five, Maslow, defence mechanisms', count: 14 });
SESSION({ id: 4, batch: 2, ready: true, title: 'Predicting unethical behaviour I', about: 'Planned Behaviour, Control Tower, Routine Activity, Rational Choice, Space Transition', count: 15 });
SESSION({ id: 5, batch: 2, ready: true, title: 'Predicting unethical behaviour II', about: 'Panopticon, Neutralisation, Fraud Triangle, the seven-theory table', count: 14 });
SESSION({ id: 6, batch: 2, ready: true, title: 'Ethical decision-making and duties', about: 'Five-step model, stakeholders, escalation, MICE, acceptable-use policy', count: 15 });
SESSION({ id: 7, batch: 1, ready: true, title: 'Privacy and data protection law', about: 'Article 18(2), Act 843, the eight principles, rights, breach notice, DPIA', count: 14 });
SESSION({ id: 8, batch: 1, ready: true, title: 'Computer misuse and cybersecurity law', about: 'Civil and criminal law, Act 1038, Act 772, Act 29, the consequence matrix, disclosure', count: 13 });
SESSION({ id: 9, batch: 1, ready: true, title: 'Applying the law as an ICT officer', about: 'Ownership, data sharing, deepfakes, evidence, penalties and incentives', count: 14 });
SESSION({ id: 10, batch: 3, ready: true, title: 'IP, contracts and technology transfer', about: 'Copyright, patents, trade marks, open-source licences, hackathon agreements', count: 13 });
SESSION({ id: 11, batch: 3, ready: true, title: 'AI and AI ethics', about: 'AI terms, bias, accountability, privacy, transparency', count: 9 });
SESSION({ id: 12, batch: 3, ready: true, title: 'AI law and governance', about: 'UNESCO, OECD, NIST, ISO 42001, EU AI Act, AU and Ghana strategies', count: 10 });

/* Week 12 of the course outline has no slides. The guide page lists its subjects: [subject in the outline, plain words, nearest practice on this site]. */
DB.outlineOnly = { week: 12, title: 'Responsible AI in Practice &amp; Course Synthesis', items: [
  ['Algorithmic impact assessment', 'A written check of a system that decides about people. It asks who could be affected, how badly, and what will be done about it. It starts before the system is used, and it is repeated later.', '<a href="#/walk/dpia">Build a DPIA</a>: the same idea, for personal data'],
  ['Model card', 'A short document about a <b>model</b>: what it is for, how it was tested, how well it works for each group, and where it fails.', '<a href="#/topic/11C">Topic 11C</a> and <a href="#/walk/audit">Audit a model by group</a>'],
  ['Datasheet', 'The same idea for a <b>data set</b>: why it was made, what is in it, how it was collected, what it may be used for, how it is shared, and who looks after it.', '<a href="#/topic/11B">Topic 11B</a>, on where bias comes from'],
  ['Human in the loop, human on the loop', '<b>In</b> the loop: nothing happens until a person approves. <b>On</b> the loop: the system acts, while a person watches and can stop it.', '<a href="#/q/s11-c1">Should machines decide alone?</a>'],
  ['AI procurement questions', 'Questions to ask <b>before</b> you buy an AI system. What data was it trained on? Was it tested on people like ours? Who is responsible when it is wrong? Can we stop using it?', '<a href="#/q/s11-a2">Face unlock fails for some users</a>'],
  ['Drift monitoring', 'Checking <b>after</b> the launch whether the results get worse, because the world has changed since the model was trained.', '<a href="#/drill/audit">Fairness audit drill</a>: repeat such a check every few months'],
  ['Generative AI in academic work', 'Follow the rule of your university. Say openly where you used it. Check every fact and every source. You stay responsible for the text.', '<a href="#/q/s11-a3">A confident but false answer</a>'],
  ['Synthesis: the course as one method', 'The outline names four movements. Can the decision be <b>judged</b> (Sessions 1 to 3)? <b>Why</b> do people misuse systems (4 and 5)? How does a professional <b>prevent</b> it (6)? Which <b>law</b> applies when that fails (7 to 12)?', '<a href="#/mock">Mock exam</a>, which mixes all sessions']
] };
