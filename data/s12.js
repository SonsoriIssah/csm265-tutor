TOPIC({ id: '12A', session: 12, title: 'Law, standard or strategy?', mins: 30,
  goal: 'Say which AI documents bind you and which only guide you, and use the four NIST functions.',
  sections: [
    { h: 'Start here: from values to law', src: 'Session 12, slide 3', body: `
<p>Think of football. “Play fair” is a <b>value</b>. The team’s plan for training, captains and match reports is <b>governance</b>. The rule book with a referee and red cards is <b>law</b>. You need all three.</p>
${T(['Level', 'What it does', 'AI example'], [
  ['Ethics (Session 11)', 'Names the values', 'Bias, accountability, privacy, transparency'],
  ['<b>[[Governance]]</b>', 'Turns values into roles, checks and records', 'A named owner tests the model every quarter'],
  ['<b>Law</b>', 'Turns some values into duties, with penalties and remedies', 'Act 843 s.41 on automated decisions']])}
<p>A <b>remedy</b> is what the law gives to a person who was wronged, such as compensation. The slide’s warning: a system that was built ethically, but has no legal basis and no governance owner, is still a risk.</p>` },
    { h: 'Does it bind me? Six documents', src: 'Session 12, slide 4', body: `
<p>A <b>[[binding law]]</b> creates duties that can be enforced. A <b>[[voluntary standard]]</b> is a framework that you choose to follow. Learn the status first, because most exam mistakes are here.</p>
${T(['Document', 'Year', 'Status', 'We use it for'], [
  ['UNESCO Recommendation on AI ethics', '2021', 'Not binding', 'Shared global values'],
  ['OECD AI Principles', '2019, updated 2024', 'Not binding', 'Policy design'],
  ['NIST AI Risk Management Framework', '2023', 'Voluntary', 'Risk process'],
  ['ISO/IEC 42001', '2023', 'Management standard', 'Organisational system'],
  ['<b>EU AI Act</b> (Regulation 2024/1689)', '2024', '<b>Binding in the EU</b>', 'Risk tiers'],
  ['AU Continental AI Strategy', '2024', 'Policy framework', 'African context']])}
<p>Only <b>one</b> of the six is binding law, and it binds in the EU. In Ghana, the binding law for AI that uses personal data is <b>Act 843</b>.</p>
<p><b>The names:</b> OECD is the Organisation for Economic Co-operation and Development. NIST is the National Institute of Standards and Technology in the United States. ISO and IEC are international bodies that write standards. AU is the African Union.</p>` },
    { h: 'NIST: four functions', src: 'Session 12, slide 5', body: `
${T(['Function', 'What it asks of the organisation', 'In a clinic'], [
  ['<b>[[Govern|Govern (NIST)]]</b>', 'Set policies, roles and accountability for AI risk', 'The medical director owns the triage tool'],
  ['<b>[[Map|Map (NIST)]]</b>', 'Understand the context, the purpose and the affected people', 'Who are the patients, and what is the tool for?'],
  ['<b>[[Measure|Measure (NIST)]]</b>', 'Assess performance, bias and reliability', 'Accuracy for each age group'],
  ['<b>[[Manage|Manage (NIST)]]</b>', 'Act on risks: mitigate, monitor, and record decisions', 'Nurses recheck the group with poor results']])}
<p><b>Memory line:</b> <b>G</b> and three <b>M</b>s, in the order of a doctor: who is in charge (Govern), what is the case (Map), take the temperature (Measure), treat it (Manage). To <b>mitigate</b> is to make a harm smaller.</p>` },
    { h: 'ISO/IEC 42001: the system around the AI', src: 'Session 12, slide 6', body: `
<p>ISO/IEC 42001:2023 sets requirements for an AI <b>[[management system]]</b>: how an organisation <b>plans, runs, checks and improves</b> its AI work.</p>
<p>It is about the <b>organisation’s processes</b>, and not about a single product. Compare a restaurant. A tasty soup is one product. A clean kitchen with written rules and weekly checks is a system. ISO/IEC 42001 looks at the kitchen.</p>
<p>An organisation can use it to show customers and regulators that its AI governance is systematic.</p>` },
    { h: 'Two strategies close to home', src: 'Session 12, slides 10 and 11', body: `
${T(['', 'African Union', 'Ghana'], [
  ['Name', 'Continental AI Strategy', 'National AI Strategy (2025 to 2035)'],
  ['When', 'Adopted in 2024 by African ministers', 'Approved by Cabinet in February 2026, launched in April 2026, as national news reported'],
  ['Aim', 'Develop AI for development and inclusive growth', 'National direction for responsible AI and digital transformation'],
  ['Force', 'A framework. Countries apply it through their own laws', 'Policy, and not a statute']])}
<p>A <b>[[strategy|AI strategy]]</b> is a plan. A <b>statute</b> is a law passed by Parliament. You cannot sue somebody for breaking a strategy. It has effect through regulation, funding and enforcement.</p>
${ADDED('The African Union’s website says that ministers adopted the strategy in June 2024, and that the AU Executive Council then endorsed it at its meeting in Accra on 18 and 19 July 2024. Ghana’s Information Services Department also reports the launch of the National AI Strategy 2025 to 2035.')}` }
  ] });
TERMS('12A', [
  ['Governance', 'The rules, roles and checks that steer AI.'],
  ['Binding law', 'A rule that creates duties which can be enforced.'],
  ['Voluntary standard', 'A framework adopted by choice, such as the NIST AI RMF.'],
  ['Management system', 'An organisation’s processes for planning and checking its AI work.'],
  ['Govern (NIST)', 'Setting policies, roles and responsibility.'],
  ['Map (NIST)', 'Understanding a system’s context and the people it affects.'],
  ['Measure (NIST)', 'Assessing performance, bias and reliability.'],
  ['Manage (NIST)', 'Acting on risks and recording decisions.'],
  ['AI strategy', 'A national or continental policy framework.'],
  ['Conformity', 'Meeting the requirements of a law or standard.']
]);
TOPIC({ id: '12B', session: 12, title: 'The EU AI Act and its risk tiers', mins: 25,
  goal: 'Put any AI system into one of four tiers, and say when the Act can reach a company in Ghana.',
  sections: [
    { h: 'More risk, more duties', src: 'Session 12, slide 7', body: `
<p>A kitchen knife and a gas station both need care, but nobody asks for a licence to own a knife. The EU AI Act works like that. The duties depend on the <b>risk</b> that a system poses. This is called a <b>risk-based</b> approach.</p>
<ul><li><b>Name:</b> Regulation (EU) 2024/1689, adopted on 13 June 2024.</li><li><b>Whom it binds:</b> providers and deployers in the EU. A <b>provider</b> develops the system or puts it on the market.</li><li><b>Reach:</b> it can also reach systems that are used on people in the EU.</li><li><b>Ghana:</b> it is not binding here. But it matters to exporters, and to any service used by people in the EU.</li></ul>
${ADDED('The slide tells you to check the scope article. Article 2 covers a provider that places a system on the EU market, <b>even if the provider is in another country</b>. It also covers providers and deployers outside the EU if the output of the system is used in the EU.')}` },
    { h: 'The four tiers', src: 'Session 12, slide 8', body: `
<p>A <b>[[risk tier]]</b> is a category that sets the duties for a system.</p>
${FIGS.tiers}
${T(['Tier', 'Typical examples', 'Main duty'], [
  ['<b>Unacceptable</b>', 'Certain manipulative or social-scoring uses', '<b>Prohibited</b>'],
  ['<b>High</b>', 'Credit scoring, hiring tools, critical infrastructure', '<b>Strict controls and documentation</b>'],
  ['<b>Limited</b>', 'Chatbots and synthetic media', '<b>Tell people</b> that they are dealing with AI, or seeing synthetic content'],
  ['<b>Minimal</b>', 'Spam filters, game AI', '<b>No new duties</b>']])}
<p><b>Social scoring</b> means giving people a score for their behaviour, and treating them better or worse because of it. <b>Synthetic media</b> is content made by AI, such as a deepfake.</p>
<p>A <b>[[prohibited practice]]</b> is an AI use that is banned outright. A <b>[[high-risk system]]</b> is allowed, but under strict controls: its design, data and human oversight must be documented.</p>` },
    { h: 'How to classify', src: 'Session 12, slides 8 and 9', body: `
${FLOW(['Is it one of the banned uses? <b>Unacceptable</b>', 'Does it decide about money, jobs, or vital services? <b>High</b>', 'Does it talk to people, or make synthetic content? <b>Limited</b>', 'None of these? <b>Minimal</b>'])}
<p>Start at the top and stop at the first “yes”. The four questions are this site’s way of using slide 8.</p>
<p><b>The trap:</b> look at the <b>use</b>, and not at the technology. The same language model is <b>limited</b> risk when it answers questions about data bundles, and <b>high</b> risk when it ranks job applicants.</p>
${ADDED('The full list of high-risk uses is in Annex III of the Act. The European Commission’s website shows that it includes recruitment tools, credit scoring of people (but not systems that detect financial fraud), and <b>emergency healthcare patient triage</b>. The triage example is not on your slide.')}` },
    { h: 'What is in force, and when?', src: 'Added', body: `
${ADDED('Your slides give the date of adoption only. In July 2026 the EU changed the timetable with Regulation (EU) 2026/1744. According to the law firm Lewis Silkin, the duties for high-risk uses such as hiring and credit scoring now apply from <b>2 December 2027</b>, and no longer from 2 August 2026. The duty to tell people that they are talking to an AI has applied since 2 August 2026. The change also added a banned use: AI tools that make intimate images of people without their consent, which you met in Session 9. The four tiers themselves did not change.')}
<p>For the exam, the tiers and their duties are what your slides teach. Use the dates only as an extra.</p>` }
  ] });
TERMS('12B', [
  ['Risk tier', 'A category that sets the duties for an AI system.'],
  ['Prohibited practice', 'An AI use that is banned outright, such as certain manipulation.'],
  ['High-risk system', 'An AI system that is subject to strict controls.']
]);
TOPIC({ id: '12C', session: 12, title: 'Act 843 and a live AI system', mins: 35,
  goal: 'Take a real AI system, name the sections of Act 843 that apply, and say who is responsible for what.',
  sections: [
    { h: 'Ghana already has a rule', src: 'Session 12, slide 12', body: `
<p>Students often write, “Ghana has no AI law.” There is no AI Act, but there <b>is</b> law. If an AI system uses personal data, Act 843 applies today.</p>
${T(['Section', 'Heading', 'What it means for AI'], [
  ['<b>s.17</b>', 'Privacy of the individual', 'The starting duty to protect personal data'],
  ['<b>s.20(2)</b>', 'Consent, justification and objection', 'A person may <b>object</b> to processing'],
  ['<b>s.37</b>', 'Processing of special personal data prohibited', 'Health and similar data need strict limits'],
  ['<b>s.41</b>', 'Rights in relation to automated decision-taking', 'A significant decision should not rest <b>only</b> on a machine'],
  ['<b>s.43</b>', 'Compensation for failure to comply', 'Affected people can <b>claim</b> for loss']])}
<p><b>Memory line:</b> <b>17</b> protect, <b>20</b> object, <b>37</b> sensitive, <b>41</b> machine, <b>43</b> money.</p>
${FLAG('Slide 12 says that a significant decision “cannot rest solely on” automated processing, as if it were a complete ban. Slide 13 asks whether a person can <b>ask</b> for this. Published legal summaries support slide 13: the person has a right, and uses it by <b>written notice</b>. If the controller decides by machine anyway, it must tell the person, who may ask for the decision to be reviewed. So write “a person has the right to require…”, and not “it is forbidden”.')}` },
    { h: 'Five checks for a live system', src: 'Session 12, slide 13', body: `
${T(['Obligation', 'Check in your system'], [
  ['Lawful, purpose-limited processing (s.17 and the purpose rules)', 'Is each data field used only for the stated purpose?'],
  ['Human review of significant decisions (s.41)', 'Can a person ask that the decision does not rest only on the machine?'],
  ['[[Right to object]] (s.20(2))', 'Is there a channel that people can see, and does it work?'],
  ['Special data limits (s.37)', 'Does the model use health or similar data, and is that justified?'],
  ['Compensation exposure (s.43)', 'Which record of decisions could support a claim?']])}
<p><b>Exposure</b> here means the risk of having to pay. A <b>data field</b> is one box of information, such as “age”.</p>
<p>The best time for these checks is before you build. <b>[[Privacy by design]]</b> means building privacy controls into the system from the start.</p>` },
    { h: 'Who is who?', src: 'Session 12, slide 14', body: `
<p>Take a bank that uses a credit model:</p>
${T(['Role', 'What the role does', 'In the example'], [
  ['<b>[[Data controller]]</b>', 'Decides why and how personal data is processed', 'The bank that runs the model'],
  ['<b>[[Data processor]]</b>', 'Processes data on the controller’s instructions', 'A cloud host that stores the data'],
  ['<b>AI developer</b>', 'Builds and tests the model; may be a processor or a vendor', 'The software firm that supplies the model'],
  ['<b>Affected person</b>', 'Holds rights to object, to access and to compensation', 'The loan applicant']])}
<p>A <b>vendor</b> is a seller. <b>The trap:</b> the bank cannot say, “The software firm did it.” The bank decided to use the model on its customers. So the bank is the controller, and it answers to them.</p>` },
    { h: 'Enforcement and remedies', src: 'Session 12, slide 15', body: `
<ul><li><b>Commission:</b> the Data Protection Commission is established under s.1. It is the <b>[[regulator]]</b>.</li><li><b>[[Enforcement notice]]</b> (s.75): the Commission can require a controller to act, or to stop.</li><li><b>[[Compensation]]</b> (s.43): a person may claim for a failure to comply.</li><li><b>Penalties:</b> s.95 sets a general penalty. The slide says that the amounts must be checked, so this site gives none.</li></ul>
<p><b>Who starts what?</b> The Commission starts an enforcement notice. The <b>person</b> starts a compensation claim.</p>` }
  ] });
TERMS('12C', [
  ['Algorithmic impact assessment', 'A written check of who could be affected by an automated system, how badly, and what will be done about it.', 'Added: from week 12 of the outline, which has no slides.'],
  ['Datasheet', 'A document about a data set: why it was made, what is in it, how it was collected, and what it may be used for.', 'Added: from week 12 of the outline, which has no slides.'],
  ['Human in the loop', 'Nothing happens until a person approves the result of the system.', 'Added: from week 12 of the outline, which has no slides.'],
  ['Human on the loop', 'The system acts by itself, while a person watches and can stop it.', 'Added: from week 12 of the outline, which has no slides.'],
  ['Model drift', 'The results of a model get worse, because the world has changed since it was trained.', 'Added: from week 12 of the outline, which has no slides.'],
  ['Right to object', 'A person’s right to challenge the processing of their data (Act 843 s.20(2)).'],
  ['Privacy by design', 'Building privacy controls into the system from the start.'],
  ['Regulator', 'The body that supervises and enforces a law.'],
  ['Enforcement notice', 'An order by the Commission to act or to stop (Act 843 s.75).'],
  ['Compensation', 'A remedy for loss caused by a failure to comply (Act 843 s.43).'],
  ['Data protection officer', 'The person who oversees data protection compliance in an organisation.']
]);

MCQ('12A', 'Session 12, slide 4', 'Which of these creates binding legal duties, in the place where it applies?', [
  ['The EU AI Act', 'Right. It is a regulation, and it is binding in the EU.'],
  ['The UNESCO Recommendation on AI ethics', 'A recommendation is not binding.'],
  ['The NIST AI Risk Management Framework', 'It is voluntary.'],
  ['The AU Continental AI Strategy', 'It is a policy framework.']]);
MCQ('12A', 'Session 12, slide 5', 'A team tests a model’s accuracy for men and for women. Which NIST function is this?', [
  ['Measure', 'Right. Measure assesses performance, bias and reliability.'],
  ['Map', 'Map comes earlier: context, purpose and affected people.'],
  ['Govern', 'Govern sets policies, roles and accountability.'],
  ['Manage', 'Manage acts on the risks that were found.']]);
MCQ('12A', 'Session 12, slide 5', 'The test showed poor results for older patients, so the clinic adds a manual check for them. Which NIST function is this?', [
  ['Manage', 'Right. Manage acts on risks: mitigate, monitor and record.'],
  ['Measure', 'The measuring is already done. This is the action after it.'],
  ['Map', 'Map is about understanding the context and purpose.'],
  ['Govern', 'Govern is about policies and roles.']]);
MCQ('12A', 'Session 12, slide 6', 'What does ISO/IEC 42001 look at?', [
  ['How an organisation plans, runs, checks and improves its AI work', 'Right. It is a management system standard.'],
  ['Whether one product gives correct answers to its users', 'It is about processes, and not about a single product.'],
  ['Which AI uses are banned in Europe', 'That is in the EU AI Act.'],
  ['How much a data breach costs', 'The standard does not set costs.']]);
MCQ('12A', 'Session 12, slide 11', 'A company ignores Ghana’s National AI Strategy. Can a customer sue it for that alone?', [
  ['No, a strategy is policy and not a statute', 'Right. It has effect through regulation, funding and enforcement.'],
  ['Yes, because Cabinet approved it in February 2026', 'Approval by Cabinet does not turn a policy into an Act of Parliament.'],
  ['Yes, because the EU AI Act makes it binding', 'The EU Act has no such effect on a Ghanaian strategy.'],
  ['No, because the strategy is a secret', 'It was launched publicly.']]);
MCQ('12A', 'Session 12, slide 3', 'What does governance do with values such as fairness?', [
  ['Turns them into roles, checks and records', 'Right. Law then turns some of them into enforceable duties.'],
  ['Replaces them with profit targets', 'Governance serves the values. It does not replace them.'],
  ['Leaves them as ideas for a speech', 'That is what happens without governance.'],
  ['Turns every one of them into a crime', 'Only law can create offences, and it covers only some values.']]);
MCQ('12A', 'Session 12, slide 4', 'Which pair is right?', [
  ['OECD AI Principles: 2019, updated 2024', 'Right. They are not binding, and are used for policy design.'],
  ['UNESCO Recommendation: 1992', 'It is from 2021.'],
  ['NIST AI RMF: binding in Ghana', 'It is voluntary.'],
  ['ISO/IEC 42001: a list of banned AI uses', 'It is a management standard.']]);
MCQ('12A', 'Session 12, slide 10', 'What is the role of the AU Continental AI Strategy?', [
  ['A framework that states apply through their own laws', 'Right. It tells policy-makers what the continent expects.'],
  ['A court that punishes African companies for bad AI', 'It creates no court.'],
  ['A copy of the EU AI Act for Africa, with the same penalties', 'It is a policy framework without penalties.'],
  ['A standard that each product must pass', 'It speaks to countries, and not to single products.']]);
MCQ('12B', 'Session 12, slide 8', 'Which tier fits a tool that ranks job applicants?', [
  ['High', 'Right. Hiring tools are among the slide’s examples.'],
  ['Limited', 'Limited is for chatbots and synthetic media.'],
  ['Minimal', 'Minimal is for spam filters and game AI.'],
  ['Unacceptable', 'It is not banned. It needs strict controls.']]);
MCQ('12B', 'Session 12, slide 8', 'What is the main duty for a limited-risk system?', [
  ['Tell people that they are dealing with AI', 'Right. For synthetic media, tell them that the content is synthetic.'],
  ['Stop using the system in the EU at once', 'Only prohibited practices are banned.'],
  ['Document its design, data and human oversight in full', 'That is the duty for high-risk systems.'],
  ['Nothing at all', 'That is the minimal tier: no new duties.']]);
MCQ('12B', 'Session 12, slide 8', 'A government gives citizens points for good behaviour, and refuses services to those with low scores. Which tier is this?', [
  ['Unacceptable', 'Right. Certain social-scoring uses are prohibited.'],
  ['High', 'High-risk systems are allowed under controls. This use is banned.'],
  ['Limited', 'Telling people about it would not make it acceptable.'],
  ['Minimal', 'It can deny people basic services.']]);
MCQ('12B', 'Session 12, slides 7 and 8', 'What decides the tier of a system?', [
  ['The risk of its use', 'Right. The same technology can fall in different tiers.'],
  ['The size of the company that sells it', 'The slide speaks of the risk that a system poses.'],
  ['The programming language', 'The technology used does not set the tier.'],
  ['The country where the programmer was born', 'This plays no role.']], 'Look at the use, not at the technology.');
MCQ('12B', 'Session 12, slide 7', 'When can the EU AI Act matter to a company in Kumasi?', [
  ['When its system is used on people in the EU', 'Right. The slide mentions exporters and services used by people in the EU.'],
  ['Always, because it is binding in Ghana', 'It is not binding in Ghana.'],
  ['Never, because it is a European law', 'It can reach systems that are used on EU users.'],
  ['Only if the company has more than one hundred employees', 'The slide gives no such limit.']]);
MCQ('12B', 'Session 12, slide 9', 'A telecom’s chatbot answers questions about data bundles. Which tier, and why?', [
  ['Limited, because people must know that it is AI', 'Right. Chatbots are the slide’s example for this tier.'],
  ['High, because it uses a large language model', 'The technology does not decide. The use here is simple information.'],
  ['Unacceptable, because it replaces a human worker', 'Replacing work is not a prohibited practice on the slide.'],
  ['Minimal, because nobody can be harmed', 'Chatbots carry a duty to inform, so they are one tier higher.']]);
MCQ('12B', 'Session 12, slide 8', 'What must a bank document about a credit model that falls under the Act?', [
  ['Its design, data and human oversight', 'Right. This is what the slide says about a high-risk system.'],
  ['Only the price that it paid', 'The price says nothing about the risk.'],
  ['The names of the customers who were refused', 'This would create a new privacy problem.'],
  ['Nothing, because banks may keep everything secret', 'Strict controls and documentation are the main duty.']]);
MCQ('12B', 'Session 12, slides 7 and 8', 'Which statement about an email spam filter is right?', [
  ['It is minimal risk, with no new duties', 'Right. It is the slide’s own example.'],
  ['It is high risk, because it reads private messages of many people', 'Privacy law may apply, but the slide puts spam filters in the minimal tier.'],
  ['It is prohibited, because it hides messages', 'Hiding spam is not a prohibited practice.'],
  ['It is limited risk, because it talks to people', 'It does not talk to anybody.']]);
MCQ('12C', 'Session 12, slide 12', 'Which section of Act 843 is Ghana’s direct rule on automated decisions?', [
  ['s.41', 'Right. Rights in relation to automated decision-taking.'],
  ['s.37', 'This is about special personal data.'],
  ['s.43', 'This is about compensation.'],
  ['s.17', 'This is about the privacy of the individual.']], '41: the machine.');
MCQ('12C', 'Session 12, slide 12', 'A person tells a company, “I do not agree that you process my data.” Which provision supports this?', [
  ['s.20(2)', 'Right. Consent, justification and objection.'],
  ['s.75', 'This is the enforcement notice of the Commission.'],
  ['s.95', 'This is the general penalty.'],
  ['s.1', 'This establishes the Commission.']]);
MCQ('12C', 'Session 12, slide 14', 'A hospital uses a triage tool. A foreign company stores the data for the hospital and follows its instructions. What is the foreign company?', [
  ['A data processor', 'Right. It processes data on the controller’s instructions.'],
  ['The data controller', 'The hospital decides why and how, so the hospital is the controller.'],
  ['The affected person', 'The patients are the affected people.'],
  ['The regulator', 'That is the Data Protection Commission.']]);
MCQ('12C', 'Session 12, slide 14', 'A refused applicant complains. The bank says, “Talk to the software firm that built the model.” What is wrong with this answer?', [
  ['The bank is the controller, so it must answer', 'Right. The bank decided to use the model on its applicants.'],
  ['The software firm is always the controller', 'The firm builds the model. It does not decide about the bank’s customers.'],
  ['Nothing, because the developer carries all the blame', 'The deployer and controller has its own duties.'],
  ['The applicant has no rights, so no answer is needed', 'The applicant may object, ask for access and claim compensation.']]);
MCQ('12C', 'Session 12, slide 15', 'Who issues an enforcement notice under section 75?', [
  ['The Data Protection Commission', 'Right. It can require a controller to act or to stop.'],
  ['The person who lost money', 'That person may claim compensation under s.43.'],
  ['The company’s own lawyer', 'A lawyer advises. The notice comes from the regulator.'],
  ['UNESCO, through its Recommendation', 'UNESCO has no power to order a company in Ghana.']]);
MCQ('12C', 'Session 12, slides 12 and 13', 'A triage model uses patients’ HIV status. Which section should worry you first?', [
  ['s.37, special personal data', 'Right. Health data needs strict limits and a justification.'],
  ['s.45(4), transit data', 'The data is used here. It does not only pass through.'],
  ['s.46, the register', 'The register lists controllers. The first problem here is the health data.'],
  ['s.1, the Commission', 'This section creates the regulator.']]);
MCQ('12C', 'Session 12, slide 13', 'Which question tests whether the right to object is real?', [
  ['Is there a visible channel, and does it work?', 'Right. A right that nobody can use is only words.'],
  ['Is the model more accurate than last year?', 'Accuracy is important, but it is another check.'],
  ['Does the company have a modern website with good pictures?', 'A nice website may still hide the channel.'],
  ['Has anyone been fined yet?', 'This asks about penalties, and not about the right to object.']]);
MCQ('12C', 'Session 12, slide 18', 'A team decides, before writing any code, which data it will not collect and who may see the rest. What is this called?', [
  ['Privacy by design', 'Right. Controls are built in from the start.'],
  ['An enforcement notice', 'This is an order from the Commission, after a problem.'],
  ['Social scoring', 'This gives people points for their behaviour.'],
  ['Compensation', 'This is money for a loss.']]);
