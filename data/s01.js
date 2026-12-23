/* Session 1: morals, ethics, policies and laws. Notes, key terms and objective questions. */
TOPIC({ id: '1A', session: 1, title: 'Morals, ethics, professional conduct and law', mins: 25,
  goal: 'Tell the four sources of obligation apart, and classify any statement in seconds.',
  sections: [
    { h: 'Start here: why do computing students study this?', src: 'Session 1, slide 3', body: `
<p>One line of code can touch millions of people, often in many countries. Sometimes the law has not yet caught up with what the code can do. Then somebody has to <b>judge</b>. That somebody may be you.</p>
<p>To judge well you need three things: the right <b>words</b>, a <b>theory</b>, and <b>reasons</b> that other people can follow. This session gives you all three.</p>` },
    { h: 'Four sources of obligation', src: 'Session 1, slide 4', body: `
<p>An <b>obligation</b> is something that you ought to do. Your friend’s voice in your head, your group, your profession and the State can all place one on you. Ask: <b>“Who is telling me to do this?”</b></p>
${T(['Source', 'Who is speaking?', 'Meaning on the slide', 'Example'], [
  ['<b>[[Morals]]</b>', 'My own conscience', 'Personal conscience about right and wrong', '“I would feel bad if I read her messages.”'],
  ['<b>[[Ethics]]</b>', 'My group', 'Standards a group expects of its members', '“In this class we do not copy.”'],
  ['<b>[[Professional conduct]]</b>', 'My profession', 'The code that a profession sets for its practitioners (ACM, IEEE, BCS)', '“Members shall avoid harm.”'],
  ['<b>[[Law]]</b>', 'The State', 'Rules enforced by a governing authority', '“Unlawful access is an offence.”']])}
${FIGS.sources}
<p>The circles overlap. Some acts break all four at once: murder, theft, assault and arson. (<b>Arson</b> means setting fire to property on purpose.)</p>
<p><b>Memory line:</b> <b>Me</b>, my <b>group</b>, my <b>profession</b>, the <b>State</b>.</p>` },
    { h: 'Morals: judging an act or a character', src: 'Session 1, slide 5', body: `
<p>A <b>[[moral claim]]</b> is a statement that judges something as right or wrong. It can judge one of two things.</p>
${T(['It judges…', 'Example', 'What is judged?'], [
  ['an <b>act</b>', '“Lying is wrong.”', 'Something that people do: lying'],
  ['a <b>character trait</b>', '“One shouldn’t be lazy.”', 'What a person is like: laziness']])}
<p>A moral act fits what the <b>individual</b> believes is right. So two honest people can disagree.</p>
<p>The lecturer also asks whether the debate about LGBT rights is a debate about right and wrong. The slide gives no answer, and this site does not choose a side. If such a topic comes up, show the skill that is being tested. Describe each side fairly. Say whether each argument is moral, ethical or legal. Keep “what I believe” apart from “what the law says”.</p>` },
    { h: 'Ethics: thinking about morals with reasons', src: 'Session 1, slide 6', body: `
<p>The writer M. J. Quinn says that <b>ethics</b> is the <b>philosophical study of morality</b>. That means looking at people’s moral beliefs and behaviour, and asking for <b>reasons</b>.</p>
<p>Ethics gives principles to <b>[[free moral agents|Free moral agent]]</b>. A free moral agent is a person who can choose, and who can be held responsible for the choice. A robot arm is not one. You are.</p>
<p><b>Example from the slide: lawyers.</b> A defence lawyer must defend an accused client as well as possible, even if the lawyer knows that the client is guilty of a terrible crime. The lawyer’s own <b>morals</b> may say, “This person should be punished.” The <b>ethics</b> of the legal group say, “Every accused person deserves a defence.” Morals and ethics can pull in different directions.</p>
${FLAG('The slides use “ethics” in two ways. Slide 4 says that it is the <b>standards a group expects of its members</b>. Slide 6 says that it is the <b>philosophical study of morality</b>. Both are normal uses of the word. To classify a statement, use the first. If the exam says “define ethics”, give both.')}` },
    { h: 'Law: from shared values to the courtroom', src: 'Session 1, slide 7', body: `
<p>Jean-Jacques Rousseau explained law with a <b>social contract</b>. People want to be free to decide for themselves. Society also has needs, such as safety. Law is the set of rules that society creates to <b>balance</b> the two.</p>
<ul><li>Laws <b>mandate</b> behaviour (you must) or <b>prohibit</b> it (you must not).</li><li>Laws are drawn from ethics. Most people felt that theft was wrong long before a law said so.</li><li>Institutions stand behind the law. This is the big difference from ethics.</li></ul>
${FIGS.lawpath}
<p>The slide warns that this is a simple picture. Not every policy becomes a law, and laws can also begin in other ways.</p>
${FLAG('The text on slide 7 says that laws are enforced by “police, courts and parliament”. The diagram on the same slide separates the jobs: Parliament <b>makes</b> the law, the police and agencies <b>enforce</b> it, and the courts <b>interpret and apply</b> it. This site follows the diagram.')}` },
    { h: 'Ethics and law side by side', src: 'Session 1, slide 8', body: `
${T(['Question', 'Ethics', 'Law'], [
  ['What happens if I break it?', 'Disapproval, and loss of standing in the group', 'Penalties, such as fines, imprisonment or liability'],
  ['Is it the same everywhere?', 'Partly. Murder, theft, assault and arson are condemned in every culture', 'No. Specific rules differ between [[jurisdictions|Jurisdiction]]'],
  ['Can the two conflict?', 'Yes. An act can be ethical and yet illegal', 'Yes. An act can be legal and yet unethical']])}
<p><b>Liability</b> means that you must answer for a loss, usually by paying. A <b>jurisdiction</b> is the area, or the cases, over which a court or State has power.</p>
${ADDED('Here is one example for each box. <b>Legal and ethical:</b> asking patients before you use their data. <b>Legal but unethical:</b> hiding a sale of user data on page 40 of the terms, in a country with no data law. <b>Illegal but arguably ethical:</b> breaking a lock to save a child from a fire. <b>Illegal and unethical:</b> stealing a customer list.')}` },
    { h: 'How to classify a statement', src: 'Session 1, slides 4 and 16', body: `
<p>Read the statement and look for the <b>signal words</b>. Check from the strictest source to the most personal one.</p>
${T(['Ask in this order', 'Signal words', 'Then it is…'], [
  ['1. Does the State punish it?', '“offence”, “punishable”, an Act or section', '<b>Legal</b>'],
  ['2. Does it speak to the members of a profession?', '“members must”, “engineers shall”, ACM, IEEE', '<b>Professional</b>'],
  ['3. Does it say what a group expects of its people?', '“lawyers must”, “we in this team”', '<b>Ethical</b>'],
  ['4. Is it only a judgement of right and wrong?', '“is wrong”, “one shouldn’t”', '<b>Moral</b>']])}
${ADDED('The order of these questions is a study tool from this site. The categories are from the slides.')}` }
  ] });
TERMS('1A', [
  ['Morals', 'Personal beliefs about right and wrong.'],
  ['Ethics', 'Standards a group expects of its members. Also: the philosophical study of morality.'],
  ['Professional conduct', 'The code that a profession sets for its practitioners.'],
  ['Law', 'Enforceable rules backed by a governing authority.'],
  ['Moral claim', 'A statement that judges an act or a character trait as right or wrong.'],
  ['Free moral agent', 'A person who is able to choose and can be held responsible.'],
  ['Jurisdiction', 'The authority of a court or State over a case or an area.']
]);
MCQ('1A', 'Session 1, slide 5', 'What does the statement “Lying is wrong” judge?', [
  ['An act', 'Right. Lying is something that people do.'],
  ['A character trait', 'A trait would be something like laziness or honesty in a person.'],
  ['A law', 'No Act or punishment is mentioned.'],
  ['A policy', 'No organisation is saying what it will do.']], 'Doing = act. Being = character.');
MCQ('1A', 'Session 1, slide 5', 'Which of these moral claims judges a character trait?', [
  ['One shouldn’t be lazy', 'Right. Laziness is what a person is like, so it is a trait.'],
  ['Lying is wrong', 'Lying is an act.'],
  ['Stealing a phone is wrong', 'Stealing is an act.'],
  ['Reading her messages was wrong', 'That is one act on one day.']]);
MCQ('1A', 'Session 1, slide 4', 'Which source of obligation is a code that a profession sets for its practitioners?', [
  ['Professional conduct', 'Right. The ACM, IEEE and BCS codes are examples.'],
  ['Morals', 'Morals come from your own conscience.'],
  ['Law', 'Law comes from a governing authority, such as the State.'],
  ['Policy', 'A policy says what a government or company will do. It is not one of the four sources on slide 4.']], 'Me, my group, my profession, the State.');
MCQ('1A', 'Session 1, slide 8', 'A member breaks an ethical standard of the group, but no law. What is the usual consequence?', [
  ['Disapproval and loss of standing in the group', 'Right. The group reacts, and not the State.'],
  ['A fine that is ordered by a court of law', 'A fine is a legal penalty.'],
  ['Imprisonment for a short time', 'Only the law can send someone to prison.'],
  ['Nothing at all, since no law was broken', 'The group can still react strongly.']]);
MCQ('1A', 'Session 1, slide 6', 'According to Quinn, what is ethics?', [
  ['The philosophical study of morality', 'Right. It is a rational look at moral beliefs and behaviour.'],
  ['The set of rules enforced by the courts', 'That is law.'],
  ['The personal feelings of one individual', 'That is closer to morals.'],
  ['The plan of what a company will do', 'That is policy.']]);
MCQ('1A', 'Session 1, slide 8', 'A country has no data protection law. An app there secretly sells its users’ location data. How is this best described?', [
  ['Legal, yet unethical', 'Right. No rule is broken in that country, but people are deceived and exposed.'],
  ['Ethical, yet illegal', 'It is the other way round.'],
  ['Both legal and ethical', 'Secretly selling people’s movements is hard to defend with any theory.'],
  ['Neither legal nor illegal', 'If no law forbids it, it is legal there.']], 'Legal only means “not forbidden here”.');
MCQ('1A', 'Session 1, slides 4 and 8', 'Which list is condemned in every culture, according to the slides?', [
  ['Murder, theft, assault and arson', 'Right. They sit in the middle, where all four circles overlap.'],
  ['Lying, laziness, gossip and pride', 'Cultures and people differ on these.'],
  ['Hacking, spam, piracy and gambling', 'These differ from one jurisdiction to another.'],
  ['Divorce, debt, protest and strikes', 'Many cultures accept some or all of these.']]);
MCQ('1A', 'Session 1, slide 7', 'In the diagram on slide 7, who interprets and applies the law?', [
  ['The courts', 'Right. This step is called adjudication.'],
  ['The police', 'The police and other agencies enforce the law.'],
  ['Parliament', 'Parliament makes the law.'],
  ['Professional bodies', 'They write codes of conduct, and not laws.']], 'Parliament makes. Police enforce. Courts judge.');

TOPIC({ id: '1B', session: 1, title: 'A policy that can be enforced', mins: 15,
  goal: 'Name the five criteria for an enforceable policy, and find the one that is missing in a story.',
  sections: [
    { h: 'What is a policy?', src: 'Session 1, slides 7 and 18', body: `
<p>A <b>[[policy]]</b> says what a government or company <b>will do</b>, and what it <b>does not intend to do</b>. For example: “This company checks all outgoing email. It does not read private phones.”</p>
<p>A policy is <b>not</b> a law. A law is made by the State for everyone. A policy is made by one organisation for its own people.</p>` },
    { h: 'Not knowing the policy is a real excuse', src: 'Session 1, slide 9', body: `
<p>Kofi starts a new job. In week two he plugs in his own flash drive. His manager says, “You are dismissed. It is in our policy.” Kofi asks, “What policy? Nobody showed me one.”</p>
<p>Kofi has a good point. The slide says: <b>ignorance of a policy is an acceptable defence</b>. (<b>Ignorance</b> only means “not knowing”.) So the organisation has to make sure that people <b>do</b> know. It can enforce the policy only when it meets <b>five criteria</b>.</p>` },
    { h: 'The five criteria', src: 'Session 1, slide 9', body: `
${T(['Criterion', 'In one word', 'What it asks', 'How to show it'], [
  ['<b>1. [[Dissemination]]</b>', 'distribution', 'Is the policy readily available?', 'Printed copy, email, intranet'],
  ['<b>2. [[Review]]</b>', 'reading', 'Is it in a form that people can read?', 'Recordings, other languages, large print'],
  ['<b>3. [[Comprehension]]</b>', 'understanding', 'Do employees understand it?', 'Quizzes and assessments'],
  ['<b>4. [[Compliance]]</b>', 'agreement', 'Did employees agree to it?', 'A logon banner or a signed document'],
  ['<b>5. [[Uniform enforcement]]</b>', 'equal application', 'Is it applied to everyone?', 'The same action, whatever the person’s status']])}
<p><b>Memory line:</b> I <b>got</b> it, I can <b>read</b> it, I <b>understand</b> it, I <b>agreed</b> to it, and it applies to <b>all</b> of us.</p>
<p>All five are needed. If one is missing, the employee has a defence.</p>
<p>A <b>logon banner</b> is the message that appears before you log in, such as “By pressing OK you accept the rules for this system”.</p>` },
    { h: 'Three pairs that students mix up', src: 'Session 1, slides 9 and 19', body: `
<ul><li><b>Dissemination and review.</b> Dissemination: the paper is on the wall. Review: I am able to read what is on the paper. An English policy on the wall does not help a cleaner who reads only Twi.</li>
<li><b>Review and comprehension.</b> I can read every word of a legal text and still not know what it wants from me. That is why quizzes exist.</li>
<li><b>Comprehension and compliance.</b> I can understand a rule and never have agreed to it. A signature shows agreement. It does not show understanding.</li></ul>
<p>Be careful with the word <b>review</b>. In everyday English it means “check again”. Here it means that the policy is intelligible, which is another word for “able to be understood when read”.</p>` },
    { h: 'Why is the law different?', src: 'Session 1, slides 7 and 20', body: `
<p>The slides ask why ignorance of a <b>policy</b> is a defence, while ignorance of the <b>law</b> is not. Here is the short answer.</p>
<ul><li><b>Law is public.</b> It is made openly, for everybody. Citizens are expected to know it.</li><li><b>A policy is private.</b> Only the organisation knows what it wrote, so it must tell its people.</li><li><b>If “I did not know” worked for the law,</b> everyone would say it, and not knowing would be rewarded.</li></ul>
${ADDED('Ghana’s Criminal Offences Act, 1960 (Act 29), section 29(2), says that a person is not excused from punishment because they did not know that the law forbids the act. The wording was read in published extracts, and not in the full Act. Section 29(1) treats an honest mistake about <b>facts</b> differently.')}` }
  ] });
TERMS('1B', [
  ['Policy', 'What an organisation intends to do, or not to do.'],
  ['Enforceability', 'A policy can be enforced only when five criteria are met.'],
  ['Dissemination', 'Making a policy readily available.'],
  ['Review', 'Making a policy intelligible to its readers, for example in other languages.'],
  ['Comprehension', 'Employees understand what the policy requires.'],
  ['Compliance', 'Employees agree to follow the policy.'],
  ['Uniform enforcement', 'Applying the policy equally to all.']
]);
MCQ('1B', 'Session 1, slide 9', 'A policy is available only in English. Several cleaners read only Twi. Which criterion fails first?', [
  ['Review', 'Right. The policy is available, but not in a form that they can read.'],
  ['Dissemination', 'They have the paper. They cannot read it.'],
  ['Uniform enforcement', 'Nobody has been treated differently yet.'],
  ['Compliance', 'Agreement comes later. First they must be able to read it.']], 'Got it, read it, understand it, agree to it, all of us.');
MCQ('1B', 'Session 1, slide 9', 'What does a logon banner with an “I accept” button help to show?', [
  ['Compliance', 'Right. It records that the person agreed.'],
  ['Comprehension', 'Pressing a button does not show understanding. A quiz does.'],
  ['Uniform enforcement', 'That is about treating every case alike.'],
  ['Review', 'That is about a readable form.']]);
MCQ('1B', 'Session 1, slide 9', 'After the training, every employee takes a short quiz about the policy. Which criterion does the quiz support?', [
  ['Comprehension', 'Right. A quiz tests understanding.'],
  ['Dissemination', 'That is only handing out the policy.'],
  ['Compliance', 'A quiz does not show that a person agreed.'],
  ['Uniform enforcement', 'That is about how breaches are treated.']]);
MCQ('1B', 'Session 1, slide 9', 'A junior clerk is dismissed for sharing a password. A director did the same, and nothing happened. Which criterion fails?', [
  ['Uniform enforcement', 'Right. A policy must be applied whatever the person’s status.'],
  ['Dissemination', 'Both people had the policy.'],
  ['Comprehension', 'Nothing says that they did not understand.'],
  ['Review', 'Nothing says that the text could not be read.']]);
MCQ('1B', 'Session 1, slide 9', 'Which list gives the five criteria in the order of the slide?', [
  ['Dissemination, review, comprehension, compliance, uniform enforcement', 'Right. Got it, read it, understand it, agree to it, all of us.'],
  ['Review, dissemination, compliance, comprehension, uniform enforcement', 'You cannot read a policy before you receive it.'],
  ['Comprehension, compliance, review, dissemination, uniform enforcement', 'Understanding cannot come before reading.'],
  ['Dissemination, comprehension, uniform enforcement, review, compliance', 'Review must come before comprehension.']]);
MCQ('1B', 'Session 1, slide 9', 'An employer proves that a policy was handed out, readable, understood and signed. It has punished only one of ten people who broke it. Can the policy be enforced?', [
  ['No, because all five criteria are needed', 'Right. Uniform enforcement is missing.'],
  ['Yes, because four of the five are enough', 'The slide asks for all five.'],
  ['Yes, because the signature settles everything', 'A signature shows only agreement.'],
  ['No, because a policy can never be enforced', 'It can be, when all five criteria are met.']]);
MCQ('1B', 'Session 1, slide 7', 'Which sentence describes a policy?', [
  ['What an organisation will do, and what it does not intend to do', 'Right. This is the meaning on slide 7.'],
  ['What a person’s own conscience says about right and wrong', 'Those are morals.'],
  ['A rule that the police and the courts enforce for everyone', 'That is law.'],
  ['The code that a profession sets for all its practitioners', 'That is professional conduct.']]);
MCQ('1B', 'Session 1, slide 9', 'A new employee honestly says, “I never saw this policy.” What does the slide say about this?', [
  ['It is an acceptable defence', 'Right. The organisation must show that the policy reached its people.'],
  ['It is never accepted, just as with the law', 'The slide treats policy and law differently.'],
  ['It is accepted only for managers', 'Status must not matter.'],
  ['It proves that the policy is illegal', 'The policy may be lawful. It just cannot be enforced against this person.']]);

TOPIC({ id: '1C', session: 1, title: 'Six theories, and Gyekye', mins: 35,
  goal: 'Say for each theory what makes an act right, its test question, its strength and its limit.',
  sections: [
    { h: 'What a theory does', src: 'Session 1, slide 10', body: `
<p>Everyone can say, “That is wrong.” A theory answers the next question: <b>“What makes it wrong?”</b> Each theory looks for the answer in a different place.</p>
${T(['Theory', 'An act is right when…', 'Look at the…'], [
  ['<b>[[Relativism]]</b>', 'a society’s culture accepts it', '<b>culture</b>'],
  ['<b>[[Divine command]]</b>', 'God commands it, as shown in sacred texts', '<b>command of God</b>'],
  ['<b>[[Virtue ethics]]</b> (Aristotle)', 'a person of good character would do it', '<b>person</b>'],
  ['<b>[[Kantianism]]</b> (Kant)', 'it follows a rule that we could will as a [[universal law]]', '<b>rule</b>'],
  ['<b>[[Utilitarianism]]</b> (Bentham, Mill)', 'it produces the greatest good for the greatest number', '<b>result</b>'],
  ['<b>[[Social contract]]</b> (Hobbes, Locke, Rousseau)', 'rational people would agree to it for mutual benefit', '<b>agreement</b>']])}
<p><b>Memory line:</b> <b>C</b>ulture, <b>C</b>ommand, <b>C</b>haracter, <b>R</b>ule, <b>R</b>esult, <b>A</b>greement.</p>
<p>“To will” a rule means to truly want it to exist. <b>Rational</b> means “able to think with reasons”. <b>Mutual</b> means “for both sides”.</p>` },
    { h: 'Relativism, divine command and virtue ethics', src: 'Session 1, slide 11', body: `
${T(['', 'Relativism', 'Divine command', 'Virtue ethics'], [
  ['<b>Test question</b>', 'What do this community’s customs say?', 'Is this commanded or forbidden by God?', 'What would a person of good character do?'],
  ['<b>Strength</b>', 'It respects cultural diversity', 'It gives a fixed source of morality, higher than people', 'It looks at who we become, and not only at single acts'],
  ['<b>Limit</b>', 'It is hard to criticise a harmful practice that a whole culture holds', 'The [[Euthyphro dilemma]]', 'It gives little concrete guidance in new situations']])}
<p><b>The Euthyphro dilemma</b> (say: YOU-thi-fro). A <b>dilemma</b> is a choice between two hard answers. The question is: is an act right <b>because</b> God commands it? Or does God command it <b>because</b> it is right?</p>
<ul><li>If the first is true, then any command would be right, even a cruel one.</li><li>If the second is true, then right and wrong stand on their own, and the command only tells us about them.</li></ul>
<p>The question does not attack anyone’s faith. It asks where rightness comes from.</p>` },
    { h: 'Kantianism, utilitarianism and the social contract', src: 'Session 1, slide 12', body: `
${T(['', 'Kantianism', 'Utilitarianism', 'Social contract'], [
  ['<b>Test question</b>', 'Could I accept this rule for everyone?', 'Which option gives the most well-being and the least harm?', 'Would rational people agree to this rule?'],
  ['<b>Strength</b>', 'It treats every person as an <b>end in themselves</b>', 'It counts everyone’s well-being equally', 'It explains why rules bind us: consent and mutual protection'],
  ['<b>Limit</b>', 'It is rigid when duties conflict', 'It can seem to justify harm to a minority', 'Who counts as a party to the contract?']])}
<p><b>“An end in themselves”</b> means that a person has worth, and is never only a tool. If you sell a user’s photos without asking, you use that user as a tool.</p>
<p><b>“Rigid”</b> means that it does not bend. What if “tell the truth” and “protect life” clash? Kant’s test does not easily say which one gives way.</p>
<p><b>“Who counts as a party?”</b> Children, people in other countries and future generations did not sign anything. Are they protected?</p>` },
    { h: 'One lie, six answers', src: 'Session 1, slides 10 to 12', body: `
<p>A programmer tells the client, “Everything is on time.” It is not. The programmer only wants to keep the client calm. Watch how each theory looks in its own place.</p>
${T(['Theory', 'What it asks here'], [
  ['Relativism', 'Is a small “calming” lie accepted in this community?'],
  ['Divine command', 'Do the sacred texts forbid lying?'],
  ['Virtue ethics', 'Would an honest person say this?'],
  ['Kantianism', 'Could I want <b>everyone</b> to lie about deadlines? Then nobody would believe any report.'],
  ['Utilitarianism', 'Does the calm outweigh the damage when the client finds out?'],
  ['Social contract', 'Would clients and programmers agree to a rule that allows such lies?']])}
${ADDED('The case is from this site. The questions are the six tests from slides 11 and 12.')}` },
    { h: 'Gyekye: the community and the person', src: 'Session 1, slide 13', body: `
<p>Kwame Gyekye was a Ghanaian philosopher. His view is called <b>[[moderate communitarianism]]</b>. That long name has two halves.</p>
<ul><li><b>Communitarianism:</b> the community and its common good matter. Nobody becomes a full person alone.</li><li><b>Moderate:</b> but not without limits. Every individual keeps rights and dignity.</li></ul>
<p>The slide makes four points:</p>
<ul><li>He values the <b>common good</b>, and also recognises each person’s inherent rights and dignity.</li><li>People <b>depend</b> on the community, yet remain <b>complete persons</b> inside it.</li><li>We are morally equal because we are all <b>human</b>, and not because of what we have achieved.</li><li>So he helps us to test relativism: does shared custom settle what is right, or must custom answer to human dignity?</li></ul>
<p><b>[[Inherent dignity]]</b> is the worth that every person has simply by being human. Nobody gives it to you, so nobody may take it away.</p>
<p><b>Picture it:</b> relativism says, “The village has spoken.” Gyekye says, “The village matters, <b>and</b> it must still respect each person in it.”</p>` }
  ] });
TERMS('1C', [
  ['Relativism', 'Right is what a culture accepts.'],
  ['Divine command', 'Right is what God commands.'],
  ['Euthyphro dilemma', 'Is something right because God commands it, or does God command it because it is right?'],
  ['Virtue ethics', 'Right action comes from good character (Aristotle).'],
  ['Kantianism', 'Act only on a rule that you could will as a universal law (Kant). Also called duty ethics.'],
  ['Universal law', 'A rule that could apply to everyone.'],
  ['Utilitarianism', 'The greatest good for the greatest number (Bentham, Mill).'],
  ['Social contract', 'Rules that free people agree to for mutual protection.'],
  ['Moderate communitarianism', 'Gyekye’s view, which balances the common good with individual rights.'],
  ['Inherent dignity', 'The worth that every person has by being human.']
]);
MCQ('1C', 'Session 1, slides 10 and 11', '“In our town everybody shares passwords, so it is not wrong here.” Which theory is behind this argument?', [
  ['Relativism', 'Right. It looks only at what the community accepts.'],
  ['Utilitarianism', 'This would count the good and the harm.'],
  ['Kantianism', 'This would ask whether the rule could hold for everyone, everywhere.'],
  ['Virtue ethics', 'This would ask what a person of good character does.']], 'Culture, Command, Character, Rule, Result, Agreement.');
MCQ('1C', 'Session 1, slide 12', 'Which limit belongs to utilitarianism?', [
  ['It can seem to justify harm to a minority', 'Right. A large gain for many may outweigh a deep harm to a few.'],
  ['It is rigid when two duties conflict', 'That is the limit of Kantianism.'],
  ['It gives little concrete guidance in new situations', 'That is the limit of virtue ethics.'],
  ['It is unclear who counts as a party to the contract', 'That is the limit of the social contract.']]);
MCQ('1C', 'Session 1, slide 12', 'What is the strength of Kantianism on the slide?', [
  ['It treats every person as an end in themselves', 'Right. A person is never only a tool.'],
  ['It counts everyone’s well-being equally in the total', 'That is the strength of utilitarianism.'],
  ['It respects cultural diversity', 'That is the strength of relativism.'],
  ['It looks at who we become over a whole life', 'That is the strength of virtue ethics.']]);
MCQ('1C', 'Session 1, slides 11 and 18', 'What does the Euthyphro dilemma ask?', [
  ['Is an act right because God commands it, or does God command it because it is right?', 'Right. It is the limit shown for divine command.'],
  ['Does the good of the many outweigh the harm that is done to a few people?', 'That question belongs to utilitarianism.'],
  ['Must a whole community agree before one of its customs can be called harmful?', 'That question belongs to relativism.'],
  ['Which of two promises should a person keep, when it is impossible to keep both?', 'That is the clash of duties, a limit of Kantianism.']]);
MCQ('1C', 'Session 1, slide 13', 'Which sentence fits Gyekye’s moderate communitarianism?', [
  ['The common good matters, and individuals keep inherent rights and dignity', 'Right. It holds both sides together.'],
  ['The community always comes first, whatever happens to the individual person', 'That would be communitarianism without limits. Gyekye is “moderate”.'],
  ['Individuals owe nothing to the community in which they were raised', 'He says that individuals depend on the community.'],
  ['A person earns moral equality through achievement and hard work', 'For him it rests on common humanity.']]);
MCQ('1C', 'Session 1, slide 11', 'Which theory is criticised because it gives little concrete guidance in new situations?', [
  ['Virtue ethics', 'Right. “Be a good person” does not tell you which button to press.'],
  ['Kantianism', 'Its limit is being rigid when duties conflict.'],
  ['Divine command', 'Its limit is the Euthyphro dilemma.'],
  ['Utilitarianism', 'Its limit is possible harm to a minority.']]);
MCQ('1C', 'Session 1, slide 10', 'Which thinkers does the slide name for the social contract?', [
  ['Hobbes, Locke and Rousseau', 'Right. They ask what rational people would agree to.'],
  ['Bentham and Mill', 'They stand for utilitarianism.'],
  ['Aristotle and Gyekye', 'Aristotle stands for virtue ethics, and Gyekye for moderate communitarianism.'],
  ['Kant and Quinn', 'Kant has his own theory. Quinn wrote the textbook.']]);
MCQ('1C', 'Session 1, slide 12', 'Which question is Kant’s test?', [
  ['Could I accept this rule for everyone?', 'Right. That is the universal-law test.'],
  ['Which option gives the most well-being?', 'That is the utilitarian test.'],
  ['What would a person of good character do?', 'That is the test of virtue ethics.'],
  ['What do this community’s customs say?', 'That is the test of relativism.']]);

TOPIC({ id: '1D', session: 1, title: 'Applying theories to a case', mins: 20,
  goal: 'Use the four-step method on any case, and show where three theories part ways.',
  sections: [
    { h: 'The four-step method', src: 'Session 1, slide 14', body: `
${FLOW(['Identify the facts', 'Apply each test', 'Note divergence', 'Choose and justify'])}
${T(['Step', 'What you do'], [
  ['<b>1. Identify the facts</b>', 'Who is affected, and what is at stake?'],
  ['<b>2. Apply each test</b>', 'Ask each theory’s own test question.'],
  ['<b>3. Note [[divergence]]</b>', 'Where do the theories disagree, and why?'],
  ['<b>4. Choose and justify</b>', 'Pick a position and defend it.']])}
<p><b>Divergence</b> means “going different ways”. It is the place where theories give different answers to the same case.</p>
<p><b>Memory line:</b> <b>F</b>acts, <b>T</b>ests, <b>D</b>ifferences, <b>D</b>ecision.</p>
${FLAG('In the picture on slide 14, the box “Apply theory tests” holds the questions “Is it a fixable flaw?” and “Is it publicly disclosed?” Those are questions about <b>facts</b>, so they belong in step 1. The text beside the picture says: “Ask each theory’s test question.” Follow the text. The test questions are in topic 1C.')}` },
    { h: 'The security-flaw case', src: 'Session 1, slide 15', body: `
<p><b>The case.</b> A software engineer finds a security flaw in a banking app that thousands of customers use. If she reports it privately, the fix may be delayed. If she goes public, users are warned, but attackers may also hear about it. What should she do?</p>
${T(['Theory', 'What it recommends', 'Where it diverges'], [
  ['<b>Utilitarianism</b>', 'Report privately. Go public only if that gives the least total harm', 'Telling the public is justified by <b>consequences</b>'],
  ['<b>Kantianism</b>', 'Report honestly and in full. Never conceal the flaw', '<b>Honesty</b> is required even when the outcome is uncertain'],
  ['<b>Virtue ethics</b>', 'Do what an honest, courageous professional would do', 'It judges the agent’s <b>character</b>, and not a rule']])}
<p><b>Notice:</b> all three say “do not hide it”. They differ on <b>why</b>, and on <b>when to go public</b>. Good answers show both the agreement and the difference.</p>` },
    { h: 'Step 4: how to defend a choice', src: 'Session 1, slides 14 and 15', body: `
<p>Many students stop after step 3. They describe three theories and choose nothing. The slide says: <b>pick a position and defend it</b>.</p>
<p>Use these sentence starters:</p>
<ul><li><b>My position:</b> “She should report privately, set a date for the fix, and warn users if the bank does nothing.”</li><li><b>Main reason:</b> “This gives the least total harm, because attackers learn nothing while the flaw is open.”</li><li><b>Second reason, from another theory:</b> “It also satisfies Kant, because nothing is concealed from those who can fix it.”</li><li><b>The best point against me:</b> “Customers have a right to know at once.”</li><li><b>My reply:</b> “The date protects that right. If it passes, she tells them.”</li></ul>
${ADDED('The sentence starters and the idea of a fixed date are from this site. Session 8 teaches the same idea under the name [[coordinated disclosure]].')}` },
    { h: 'A theory is a tool for seeing', src: 'Session 1, slides 3 and 20', body: `
<p>A <b>formula</b> gives one answer. Put in the numbers, and everybody gets the same result. A <b>lens</b> helps you to see. A magnifying glass shows small things, and a telescope shows far things. You still have to look, and to decide what matters.</p>
<p>In the security-flaw case, utilitarianism shows the <b>harm</b>, Kantianism shows the <b>duty to be honest</b>, and virtue ethics shows the <b>courage</b> that is needed. One lens alone would miss two of them. The lesson on “formula or lens” builds a full answer.</p>` }
  ] });
TERMS('1D', [
  ['Divergence', 'Where theories give different answers to the same case.'],
  ['Thesis', 'One sentence that states the position you will defend.', 'Added: the slides use the word in the sample essays, but do not define it.'],
  ['Objection', 'The best argument against your position. A strong essay names it and answers it.', 'Added: the slides use the word in the sample essays, but do not define it.']
]);
MCQ('1D', 'Session 1, slide 14', 'What is the first step of the four-step method?', [
  ['Identify the facts', 'Right. Ask who is affected and what is at stake.'],
  ['Choose a position', 'That is the last step.'],
  ['Apply each theory’s test', 'That is step 2. You need the facts first.'],
  ['Note where theories disagree', 'That is step 3.']], 'Facts, Tests, Differences, Decision.');
MCQ('1D', 'Session 1, slides 14 and 19', 'What does “note divergence” ask you to do?', [
  ['Show where the theories disagree, and why', 'Right. Divergence means different answers to the same case.'],
  ['Collect more facts from the people involved', 'Facts belong to step 1.'],
  ['Remove the theories that you do not like', 'All of them stay on the table until step 4.'],
  ['List the laws that differ between countries', 'That is about jurisdictions, and not about theories.']]);
MCQ('1D', 'Session 1, slide 15', 'In the banking-app case, what does utilitarianism recommend?', [
  ['Report privately, and go public only if that minimises total harm', 'Right. It decides by consequences.'],
  ['Tell the public at once, because every person has a right to the truth', 'That argues from a duty, and not from the results.'],
  ['Stay silent, because the bank will probably find the flaw itself', 'Silence leaves thousands of customers exposed.'],
  ['Do whatever other engineers in the town usually do in such cases', 'That is relativism.']]);
MCQ('1D', 'Session 1, slide 15', 'Which theory says that honesty is required even when the outcome is uncertain?', [
  ['Kantianism', 'Right. The duty does not wait for the result.'],
  ['Utilitarianism', 'It looks at the result.'],
  ['Relativism', 'It looks at custom. It is not one of the three on slide 15.'],
  ['Virtue ethics', 'It judges the agent’s character. The duty of honesty as a rule is Kant’s point.']]);
MCQ('1D', 'Session 1, slide 15', 'How does virtue ethics differ from the other two theories in the banking-app case?', [
  ['It judges the agent’s character, not a rule', 'Right. It asks what an honest, courageous professional would do.'],
  ['It counts how many customers would be harmed', 'That is the utilitarian way.'],
  ['It asks whether the rule could hold for all', 'That is Kant’s way.'],
  ['It says that the flaw may be kept secret', 'An honest person would not conceal it.']]);
MCQ('1D', 'Session 1, slide 14', 'A student lists the facts, applies three theories, explains where they disagree, and stops. What is missing?', [
  ['A position, with a defence', 'Right. Step 4 is “choose and justify”.'],
  ['A longer list of theories', 'Three are enough. The decision is missing.'],
  ['The name of the bank', 'The name adds nothing to the argument.'],
  ['A section of an Act', 'That would help a legal question. This method needs a choice.']]);
MCQ('1D', 'Session 1, slides 12 and 14', 'Which of these questions belongs to step 2, “apply each test”?', [
  ['Could I accept this rule for everyone?', 'Right. It is the test question of a theory, here Kant’s.'],
  ['How many customers use the app?', 'That is a fact, for step 1.'],
  ['Has the flaw already been made public?', 'That is a fact, for step 1.'],
  ['Which position will I defend?', 'That is step 4.']]);
MCQ('1D', 'Session 1, slide 15', 'On which point do all three theories agree in the banking-app case?', [
  ['The flaw must not be hidden', 'Right. They differ on the reason, and on when to go public.'],
  ['The public must be told on the same day', 'None of the three rows says this.'],
  ['Only the consequences matter', 'Only utilitarianism says this.'],
  ['The engineer should resign', 'No theory in the table says this.']]);
