/* The worked numbers fit the percentages on slide 18. They are calculated by the same code as the drill and the mock. */
var EX = Core.audit([{ name: 'Group A', n: 1400, right: 1330 }, { name: 'Group B', n: 300, right: 234 }]);
TOPIC({ id: '11A', session: 11, title: 'What AI is, and how it learns', mins: 35,
  goal: 'Explain AI in plain words, tell its branches apart, and say why a chatbot can be confident and wrong.',
  sections: [
    { h: 'Start here: what is AI?', src: 'Session 11, slide 3', body: `
<p><b>[[Artificial intelligence]]</b> (AI) is software that does tasks which normally need human intelligence: seeing, understanding language, predicting, deciding and planning.</p>
<p>AI does <b>not</b> think as you do. It finds <b>patterns in data</b> and produces an output from them. Your phone unlocks with your face because it learned a pattern of your features. It does not “know” you, and it does not remember a photo of you.</p>
<p>So an AI system is only as good as three things: its <b>data</b>, its <b>design</b>, and the <b>people</b> who deploy it. To <b>deploy</b> is to put a system into real use. Every one of the three is a human choice, and somebody must answer for it.</p>` },
    { h: 'How we got here', src: 'Session 11, slide 4', body: `
${T(['Year', 'What happened', 'Why it matters'], [
  ['1950', 'Alan Turing asks whether machines can think', 'Starts the question'],
  ['1956', 'A workshop at Dartmouth gives the field its name', 'AI becomes a research field'],
  ['1980s', 'Expert systems use rules written by people', 'Useful, but brittle (they break easily)'],
  ['2012', 'Deep learning wins a major image contest', 'Large neural networks, data and fast chips'],
  ['2017', 'The transformer design is introduced', 'Basis of modern language models'],
  ['2022', 'Public chatbots based on large language models', 'AI enters daily life']])}
<p><b>The story in one line:</b> people first <b>wrote</b> the rules (1980s), and then machines <b>learned</b> the rules from data (2012 and later).</p>` },
    { h: 'Seven branches', src: 'Session 11, slide 5', body: `
${T(['Branch', 'What it does', 'Everyday example'], [
  ['[[Machine learning]]', 'Learns patterns from data', 'Credit scoring, spam filters'],
  ['[[Deep learning]]', 'Learns with many-layer neural networks', 'Face unlock, speech recognition'],
  ['[[Natural language processing]]', 'Understands and generates language', 'Translation, chatbots'],
  ['[[Computer vision]]', 'Interprets images and video', 'Reading number plates, medical scans'],
  ['Robotics', 'Acts in the physical world', 'Warehouse robots, drones'],
  ['[[Generative AI]]', 'Creates new text, images, audio or video', 'Writing assistants, image generators'],
  ['[[Expert systems|Expert system]]', 'Follow rules written by people', 'Diagnostic flowcharts']])}
<p>The branches overlap. A chatbot belongs to language processing, uses deep learning, and is generative. In an exam, name the branch that fits the <b>task</b> in the question.</p>
<p>You already meet AI in Ghana every day: mobile-money fraud alerts, credit scoring, face unlock, translation and voice assistants, social-media feeds, screening of job or school applications, and health triage tools (slide 11). <b>Triage</b> means deciding who needs help first.</p>` },
    { h: 'How a machine learns', src: 'Session 11, slides 6 and 7', body: `
<p>Follow one example: a model that predicts whether a loan will be repaid.</p>
${FLOW(['<b>Collect</b> old loan records', '<b>Label</b> each one “repaid” or “not repaid”', '<b>Train</b>: adjust the model to reduce its errors', '<b>Test</b> on data that it has not seen', '<b>Deploy</b> it in a real bank', '<b>Monitor</b> the results and correct them'])}
<p>Why test on <b>unseen</b> data? If you give students the same questions that they practised with, you learn only that they have a good memory.</p>
<p>There are three ways to learn:</p>
${T(['Type', 'How it learns', 'Example'], [
  ['[[Supervised|Supervised learning]]', 'From examples that already carry the right answer', 'Predicting whether a loan will be repaid'],
  ['[[Unsupervised|Unsupervised learning]]', 'Finds groups in data with no labels', 'Grouping customers by buying habits'],
  ['[[Reinforcement|Reinforcement learning]]', 'From rewards and penalties over many trials', 'A game-playing or robot-navigation agent']])}
<p><b>Hook:</b> supervised has a <b>teacher</b>, unsupervised has only a <b>pile</b>, and reinforcement has a <b>prize</b>.</p>` },
    { h: 'Chatbots and hallucination', src: 'Session 11, slides 8 to 10', body: `
<p>A <b>[[large language model]]</b> (LLM) is trained on very large text collections to predict the next word, or <b>token</b> (a word or a piece of a word). Type “Akwaaba means…”, and it predicts “welcome”, because those words often follow.</p>
<p>That is why it can be wrong with total confidence. A <b>[[hallucination]]</b> is a confident output that is false or unsupported. The model is <b>predicting</b>. It is not <b>checking facts</b>. A fluent answer is not a verified fact.</p>
${T(['Term', 'Meaning', 'Why it matters'], [
  ['[[Neural network]]', 'Layers of simple units that turn inputs into outputs', 'The core of deep learning'],
  ['[[Training data]]', 'The examples a model learns from', 'Its quality shapes fairness'],
  ['[[Prompt]]', 'The instruction given to a model', 'Small changes in wording change the output'],
  ['[[Inference]]', 'Using a trained model to produce an output', 'Most real-world risk sits here'],
  ['[[Agentic AI]]', 'AI that plans and takes several steps with tools, with little supervision', 'Who approves each action?']])}
<p><b>Training or inference?</b> Training is the years at school. Inference is the first day at work, when mistakes begin to hurt real people.</p>` }
  ] });
TERMS('11A', [
  ['Artificial intelligence', 'Software that does tasks which normally need human intelligence. Shortened to AI.'],
  ['Machine learning', 'Learning rules from data, instead of writing them by hand.'],
  ['Deep learning', 'Machine learning with many-layer neural networks.'],
  ['Neural network', 'Layers of simple units that turn inputs into outputs.'],
  ['Natural language processing', 'The branch of AI that understands and generates language.'],
  ['Computer vision', 'The branch of AI that interprets images and video.'],
  ['Expert system', 'A system that follows rules written by people.'],
  ['Generative AI', 'AI that creates new content, such as text, images, audio or video.'],
  ['Supervised learning', 'Learning from examples that already carry the right answer.'],
  ['Unsupervised learning', 'Finding groups in data that has no labels.'],
  ['Reinforcement learning', 'Learning from rewards and penalties over many trials.'],
  ['Large language model', 'A model trained on very large text collections to generate language. Shortened to LLM.'],
  ['Hallucination', 'A confident output that is false or unsupported.'],
  ['Training data', 'The examples that a model learns from.'],
  ['Prompt', 'The instruction given to a model.'],
  ['Inference', 'Using a trained model to produce an output.'],
  ['Agentic AI', 'AI that plans and takes several steps with tools, with little supervision.']
]);
TOPIC({ id: '11B', session: 11, title: 'Bias, and how to test for it', mins: 40,
  goal: 'Name the source of a bias, and calculate the gap that an average hides.',
  sections: [
    { h: 'Why ethics, and why now?', src: 'Session 11, slides 12 to 14', body: `
<p>One tired bank officer can treat ten people unfairly in a day. One flawed model can make the same mistake for thousands of people in minutes. AI decisions now affect money, jobs, health, justice and what people see. The professional who builds, buys or uses the system is accountable for its effects.</p>
<p>The shared global frame is <b>UNESCO’s Recommendation on the Ethics of AI (2021)</b>. UNESCO is the United Nations body for education, science and culture. The Recommendation has <b>ten principles</b>:</p>
<ol><li>Proportionality and do no harm</li><li>Safety and security</li><li>Right to privacy and data protection</li><li>Multi-stakeholder and adaptive governance</li><li>Responsibility and accountability</li><li>Transparency and explainability</li><li>Human oversight and determination</li><li>Sustainability</li><li>Awareness and literacy</li><li>Fairness and non-discrimination</li></ol>
<p><b>Memory line:</b> “<b>P</b>lease <b>S</b>top <b>P</b>eople <b>M</b>aking <b>R</b>obots <b>T</b>hat <b>H</b>urt <b>S</b>mall <b>A</b>frican <b>F</b>amilies.”</p>
<p>This session uses four of them:</p>
${T(['Theme', 'Core question', 'UNESCO principle'], [
  ['Bias', 'Is the outcome fair across groups?', 'Fairness and non-discrimination'],
  ['Accountability', 'Who answers for harm?', 'Responsibility and accountability'],
  ['Privacy', 'Is personal data and surveillance controlled?', 'Right to privacy and data protection'],
  ['Transparency', 'Can the decision be explained?', 'Transparency and explainability']])}` },
    { h: 'Four sources of bias', src: 'Session 11, slide 15', body: `
<p><b>[[Bias]]</b> is a systematic unfair error for a group. <b>Systematic</b> means that it happens again and again in the same direction. A coin that lands on heads once is chance. A coin that always lands on heads is biased.</p>
${T(['Source', 'What goes wrong', 'Ask yourself'], [
  ['<b>[[Historical|Historical bias]]</b>', 'Past decisions were unfair, and the model learns them', 'Was the past itself unfair?'],
  ['<b>[[Representation|Representation bias]]</b>', 'Few examples of some groups, accents or languages', 'Who is missing from the data?'],
  ['<b>[[Measurement|Measurement bias]]</b>', 'A stand-in, such as postcode for income, misstates the real target', 'Do we measure the right thing?'],
  ['<b>[[Deployment|Deployment bias]]</b>', 'The model is used in a setting that its designers did not test', 'Was it built for this place?']])}
<p>A <b>[[proxy]]</b> is a stand-in: something easy to measure that replaces something hard to measure. Postcode is easy. Income is hard. But rich and poor people can live in one postcode.</p>
${FIGS.pipeline}
<p class="small muted">This diagram was drawn for this site. It places the four sources of slide 15 on the learning steps of slide 6.</p>
<p><b>Memory line:</b> “<b>H</b>ot <b>R</b>ed <b>M</b>angoes <b>D</b>rop”: Historical, Representation, Measurement, Deployment.</p>` },
    { h: 'The African data gap, and Gender Shades', src: 'Session 11, slides 16 and 17', body: `
<p>Many widely used datasets come mainly from North America and Europe. So speech systems can struggle with African accents, and with languages that have little digital text. A health or loan model built elsewhere may fit local people poorly. The fix is <b>local data</b>, collected with consent and ethics approval, and evaluated by group.</p>
<p>The best-known proof is <b>Gender Shades</b>. In 2018, Buolamwini and Gebru audited commercial systems that guess a person’s gender from a photo. The error rates differed across skin type and gender. The slide calls these <b>intersectional</b> differences, which means that two features, such as darker skin <b>and</b> female, act together.</p>
<p><b>Lesson:</b> overall accuracy hides failures in groups. Always report results by group.</p>` },
    { h: 'How to audit a gap', src: 'Session 11, slide 18', body: `
<p>A <b>[[subgroup performance gap]]</b> is a difference in accuracy between groups. The audit has four steps:</p>
<ol><li><b>Split</b> the test data by group.</li><li><b>Compute</b> the accuracy, the false positive rate and the false negative rate for each group.</li><li><b>Compare</b> with the overall figure.</li><li><b>Trace</b> the cause to the data, the labels or the design.</li></ol>
<p><b>Accuracy</b> = correct answers ÷ all cases. Here is a full example. The slide gives only the percentages. The numbers of people were chosen for this site to fit them.</p>
${T(['Group', 'Cases', 'Correct', 'Accuracy'], EX.groups.map(function (g) { return [g.name, g.n, g.right, g.right + ' ÷ ' + g.n + ' = <b>' + g.acc + '%</b>']; }).concat([['Overall', EX.n, EX.right, EX.right + ' ÷ ' + EX.n + ' = <b>' + EX.overall + '%</b>']]))}
<p>Why does ${EX.overall}% look so good? Because Group A is much bigger, and it pulls the average up. Notice that the overall figure is <b>not</b> the middle of 95 and 78, which would be ${EX.average}.</p>
<p>The gap between the average and Group B is ${EX.overall} − ${EX.worst.acc} = <b>${EX.hidden} points</b>. The gap between the two groups is ${EX.best.acc} − ${EX.worst.acc} = <b>${EX.between} points</b>.</p>
${FLAG('Slide 18 speaks of a “14-point gap”, measured from the overall figure. The keyword list on slide 24 defines the gap as a difference <b>between groups</b>, which gives 17 points here. Both are useful. In the exam, say which one you are calculating.')}
${ADDED('The slide names two error rates but does not define them. Take a loan model that says “will repay” or “will not repay”. A <b>false positive</b> is a “will repay” that was wrong. A <b>false negative</b> is a “will not repay” that was wrong, so a good customer is refused. <b>False positive rate</b> = wrong “yes” ÷ all who really did not repay. <b>False negative rate</b> = wrong “no” ÷ all who really repaid.')}
<p><a href="#/drill/audit">Practise the calculation in the fairness audit drill</a></p>` }
  ] });
TERMS('11B', [
  ['Bias', 'A systematic unfair error for a group.'],
  ['Fairness', 'Equal treatment across groups.'],
  ['Historical bias', 'Past unfairness that the data carries forward.'],
  ['Representation bias', 'A group is under-present in the training data.'],
  ['Measurement bias', 'A proxy misstates the real target.'],
  ['Deployment bias', 'A model is used in a setting that its designers did not test.'],
  ['Proxy', 'A stand-in: something easy to measure that replaces something hard to measure.', 'Added. The slide uses the word without defining it.'],
  ['Subgroup performance gap', 'A difference in accuracy between groups.'],
  ['False positive', 'The model says yes, and the truth is no.', 'Added. The slide names the rate without defining it.'],
  ['False negative', 'The model says no, and the truth is yes.', 'Added. The slide names the rate without defining it.']
]);
TOPIC({ id: '11C', session: 11, title: 'Accountability, privacy and explanation', mins: 30,
  goal: 'Say who must answer for an AI decision, and explain a refusal to the person in under 80 words.',
  sections: [
    { h: 'Who answers? Three actors', src: 'Session 11, slide 19', body: `
<p>“The computer refused you.” This sentence hides somebody. A computer cannot be blamed, sued or ashamed. Behind every AI decision there are people with duties.</p>
${T(['Actor', 'Duty', 'Example'], [
  ['<b>[[Developer]]</b>', 'Test, document and fix the model', 'Writes a model card and runs bias tests'],
  ['<b>[[Deployer]]</b>', 'Check that it fits the setting; monitor; allow appeal', 'A bank that uses a credit model'],
  ['<b>User</b>', 'Use the output within its limits; escalate doubts', 'An officer who accepts a rejection without review has failed this duty']])}
<p>A <b>[[model card]]</b> is a short document that says what a model is for, how it was tested, and where it fails.</p>
<p><b>The exam question to ask:</b> which actor had the duty, and did not act? Often it is more than one.</p>` },
    { h: 'Privacy and surveillance', src: 'Session 11, slide 20', body: `
<ul><li><b>Inference of secrets.</b> A model can guess your health or beliefs from ordinary data, such as what you buy.</li><li><b>Tracking.</b> Face and voice recognition in public places can follow people without their consent.</li><li><b>Reuse.</b> Data collected for one purpose and used for another breaks <b>[[purpose limitation]]</b>.</li></ul>
<p>In Ghana, three parts of Act 843 matter most here: <b>s.17</b> (privacy of the individual), <b>s.37</b> (special personal data) and <b>s.41</b> (automated decisions). <b>[[Special personal data]]</b> is sensitive data, such as health or beliefs.</p>` },
    { h: 'The black box', src: 'Session 11, slide 21', body: `
<p>A <b>[[black box]]</b> is a system whose inner workings are hidden from users. Many strong models, especially deep neural networks, cannot give a simple reason for each output.</p>
${T(['Word', 'It means', 'Example sentence'], [
  ['[[Transparency]]', 'Telling people <b>that</b> AI is used, which data it uses, and how to appeal', '“We use software to score loans. You may appeal.”'],
  ['[[Explainability]]', 'Giving a <b>reason</b> that a person can understand and challenge', '“You were refused because of two missed repayments.”']])}
<p>The most accurate model is not always the most explainable one. If you choose accuracy over explanation, you must <b>justify</b> it. A decision that you cannot explain is a decision that you cannot defend before a regulator, a court or a customer.</p>` },
    { h: 'Explaining a decision in plain words', src: 'Session 11, slides 22 and 23', body: `
<p>A good explanation has <b>four parts</b>, and it fits on a phone screen:</p>
${T(['Part', 'Example (an invented loan decision)'], [
  ['1. What was decided', 'Your loan application was not approved.'],
  ['2. Main reasons, up to three', 'Recent missed repayments; high existing debt compared with income.'],
  ['3. What you can do', 'Send proof of recent income, or ask for a human review.'],
  ['4. Who to contact', 'The lender’s data protection contact, under your rights in Act 843.']])}
<p><b>Memory line:</b> <b>What, Why, Way forward, Who.</b> Four Ws.</p>
<p>Leave out words such as “algorithm”, “score threshold” and “model output”. The reader is worried about money, not about computer science.</p>` },
    { h: 'Two bigger ideas', src: 'Session 11, slides 10 and 25', body: `
<ul><li><b>[[Human-centred AI]]</b>: AI designed around human values, control and wellbeing.</li><li><b>[[Responsible AI]]</b>: practices that make AI lawful, fair, safe and accountable.</li></ul>
<p>Both need <b>[[human oversight]]</b>: people who are able to review the AI and overrule it. A person who only clicks “OK” on every result is not oversight.</p>` }
  ] });
TERMS('11C', [
  ['Developer', 'The builder of an AI system, who tests and documents it.'],
  ['Deployer', 'The organisation that puts AI into use.'],
  ['Model card', 'A short document that says what a model is for, how it was tested and where it fails.', 'Added. The slide uses the term without defining it.'],
  ['Privacy', 'Control over personal information.'],
  ['Purpose limitation', 'Using data only for the stated purpose.'],
  ['Special personal data', 'Sensitive data, such as health or beliefs (Act 843 s.37).'],
  ['Black box', 'A system whose workings are hidden from users.'],
  ['Explainability', 'Giving a reason, so that an outcome can be understood and challenged.'],
  ['Human oversight', 'People are able to review and overrule the AI.'],
  ['Human-centred AI', 'AI designed around human values, control and wellbeing. Shortened to HCAI.'],
  ['Responsible AI', 'Lawful, fair, safe and accountable AI practice.']
]);

MCQ('11A', 'Session 11, slide 3', 'How does an AI system produce its answer?', [
  ['It finds patterns in data and gives an output', 'Right. It does not think as people do.'],
  ['It thinks about the question as a person would', 'The slide says that AI does not think as people do.'],
  ['It asks a human expert each time', 'A person may review the output, but the system works from patterns.'],
  ['It looks up the one true answer in a list of facts', 'Most modern AI predicts. It does not check a list of facts.']]);
MCQ('11A', 'Session 11, slide 4', 'What was the main weakness of the expert systems of the 1980s?', [
  ['They were brittle', 'Right. Rules written by hand break when something new appears.'],
  ['They learned too much from the internet', 'They did not learn from data. People wrote their rules.'],
  ['They used transformers', 'The transformer design came in 2017.'],
  ['They could only create images', 'Creating images is generative AI, which came much later.']]);
MCQ('11A', 'Session 11, slides 4 and 8', 'What do most modern large language models use?', [
  ['The transformer design from 2017', 'Right. It is the basis of modern language models.'],
  ['The hand-written rules of the 1980s', 'Those belonged to expert systems.'],
  ['The original program of Alan Turing', 'In 1950 he asked a question. He did not build a language model.'],
  ['A robot that reads books', 'Robotics acts in the physical world.']]);
MCQ('11A', 'Session 11, slide 5', 'A camera at a toll gate reads number plates. Which branch fits this task best?', [
  ['Computer vision', 'Right. It interprets images and video.'],
  ['Robotics', 'Nothing moves in the physical world here. A camera reads an image.'],
  ['Expert systems', 'These follow rules written by people.'],
  ['Generative AI', 'Nothing new is created.']]);
MCQ('11A', 'Session 11, slide 7', 'A shop gives its sales data, without any labels, to a program that puts customers into groups. Which way of learning is this?', [
  ['Unsupervised', 'Right. It finds groups in data with no labels.'],
  ['Supervised', 'That needs examples that already carry the right answer.'],
  ['Reinforcement', 'That needs rewards and penalties over many trials.'],
  ['Generative', 'This is a kind of AI, not one of the three ways of learning.']], 'No labels, only a pile.');
MCQ('11A', 'Session 11, slide 6', 'Why must a model be tested on data that it has not seen?', [
  ['To check that it works on new cases, and has not only memorised', 'Right. It is like an exam with new questions.'],
  ['To make its training data larger and so improve its memory', 'Test data is for checking. It is not for training.'],
  ['To hide the errors from the bank', 'Testing should show the errors.'],
  ['To save the cost of labels', 'Test data needs correct answers too, so that you can compare.']]);
MCQ('11A', 'Session 11, slides 8 and 9', 'Which statement about hallucination is right?', [
  ['The output sounds confident but is false or unsupported', 'Right. The model predicts words. It does not check facts.'],
  ['The output is slow because the network is busy', 'Speed has nothing to do with it.'],
  ['The user typed the question with a spelling mistake', 'A prompt can matter, but this is not what the word means.'],
  ['The model refuses to answer a question that it does not like', 'A refusal is not a hallucination.']]);
MCQ('11A', 'Session 11, slide 10', 'A bank’s trained model scores a real applicant. What is this step called?', [
  ['Inference', 'Right. A trained model is used to produce an output.'],
  ['Training', 'Training happened earlier, with old examples.'],
  ['Labelling', 'Labelling marks what is correct in the examples.'],
  ['Prompting', 'A prompt is the instruction given to a model.']]);
MCQ('11B', 'Session 11, slide 13', 'Which of these is one of UNESCO’s ten principles?', [
  ['Human oversight and determination', 'Right. It is one of the ten.'],
  ['Fastest possible innovation', 'This is not on the list.'],
  ['Secrecy of training data', 'The list has transparency, which points the other way.'],
  ['National competition', 'The list has governance with many stakeholders instead.']]);
MCQ('11B', 'Session 11, slide 15', 'A company hired mostly men for thirty years. A model trained on those decisions now prefers men. Which source of bias is this?', [
  ['Historical bias', 'Right. The past was unfair, and the model learned it.'],
  ['Deployment bias', 'The model is used where it was meant to be used.'],
  ['Measurement bias', 'No stand-in measure is described.'],
  ['Random error', 'Bias is systematic. It goes in one direction.']]);
MCQ('11B', 'Session 11, slide 15', 'A speech system was trained with very few Ghanaian voices, and it often misunderstands them. Which source of bias is this?', [
  ['Representation bias', 'Right. A group is under-present in the training data.'],
  ['Historical bias', 'No old unfair decision is copied here.'],
  ['Measurement bias', 'Nothing is measured with a wrong stand-in.'],
  ['Purpose limitation', 'This is a data protection idea, not a source of bias.']]);
MCQ('11B', 'Session 11, slide 15', 'A lender uses a person’s postcode in place of income. Which source of bias is this?', [
  ['Measurement bias', 'Right. The proxy misstates the real target.'],
  ['Representation bias', 'This would be about groups that are missing from the data.'],
  ['Deployment bias', 'This would be about a new and untested setting.'],
  ['Historical bias', 'This would be about unfair past decisions.']], 'Postcode is a proxy.');
MCQ('11B', 'Session 11, slide 18', 'Group A has 95% accuracy, Group B has 78%, and the overall figure is 92%. How far is Group B below the overall figure?', [
  ['14 points', 'Right. 92 − 78 = 14. This is the gap in the slide’s note.'],
  ['17 points', 'This is the gap between the two groups: 95 − 78.'],
  ['3 points', 'This is how far Group A is above the overall figure: 95 − 92.'],
  ['86.5 points', 'This is the middle of 95 and 78, not a gap.']]);
MCQ('11B', 'Session 11, slides 17 and 18', 'A model has an accuracy of 95% overall. What does this tell you about small groups?', [
  ['Nothing certain; you must test each group', 'Right. A big group can hide the failure of a small one.'],
  ['They also have about 95%, because it is an average of all the people', 'An average can be far from the figure for one group.'],
  ['They have more than 95%', 'Nothing in the number says so.'],
  ['They were left out of the test', 'They may be in the test. Their results are only hidden.']]);
MCQ('11B', 'Session 11, slide 17', 'What did the Gender Shades audit show?', [
  ['Error rates differed across skin type and gender', 'Right. The overall accuracy hid these failures.'],
  ['All the commercial systems made no errors', 'It found clear differences in error.'],
  ['Photos can never be used in AI', 'The lesson is to report results by group.'],
  ['Only the age of the person changed the result', 'The slide speaks of skin type and gender.']]);
MCQ('11B', 'Session 11, slide 16', 'What does the slide suggest as the fix for Africa’s data gap?', [
  ['Local data with consent and ethics approval, tested by group', 'Right. All three parts matter.'],
  ['Buying the largest dataset from Europe', 'The gap exists because most data already comes from there.'],
  ['Collecting local data quickly and asking for consent afterwards', 'Consent must come first.'],
  ['Using no AI in Africa', 'The slide asks for better data, not for a ban.']]);
MCQ('11C', 'Session 11, slide 19', 'Which duty belongs to the deployer?', [
  ['Check fitness for the setting, monitor, and allow appeal', 'Right. The bank that uses the model is a deployer.'],
  ['Write the model card and fix faults in the model', 'Those are duties of the developer.'],
  ['Use the output within its limits and escalate doubts', 'That is the duty of the user.'],
  ['Predict the next word', 'That is what a language model does.']]);
MCQ('11C', 'Session 11, slide 19', 'A loan officer clicks “accept” on every rejection, without looking. Whose duty is broken most directly?', [
  ['The user’s', 'Right. Users must stay within the limits of the output and escalate doubts.'],
  ['The developer’s', 'The developer tests and documents. The story is about how the output is used.'],
  ['The applicant’s', 'The applicant is the person who is affected.'],
  ['The regulator’s', 'The slide’s three actors are developer, deployer and user.']]);
MCQ('11C', 'Session 11, slide 21', 'A website says, “We use software to rank applications, and you may appeal.” What is this?', [
  ['Transparency', 'Right. It tells people that AI is used, and how to appeal.'],
  ['Explainability', 'That would give the reason for one particular decision.'],
  ['Purpose limitation', 'That is about using data only for the stated purpose.'],
  ['Hallucination', 'That is a confident but false output.']], 'Transparency: that it is used. Explainability: why it said no.');
MCQ('11C', 'Session 11, slide 20', 'A clinic collected phone numbers for reminders, and then used them to train an advertising model. What is broken?', [
  ['Purpose limitation', 'Right. Data was reused for a purpose that people were not told about.'],
  ['Explainability', 'No decision needs a reason here.'],
  ['Representation', 'The problem is not a missing group.'],
  ['Human oversight', 'The first problem is how the data is used.']]);
MCQ('11C', 'Session 11, slide 20', 'Which sections of Act 843 does the slide link to AI and privacy?', [
  ['ss.17, 37 and 41', 'Right. Privacy, special personal data and automated decisions.'],
  ['ss.66, 67 and 68', 'Those are in Act 1038, on intimate images.'],
  ['ss.107, 124 and 172', 'Those are used for stealing and damage, in other Acts.'],
  ['ss.10, 11 and 12', 'On your slides, these numbers belong to the Acts on trade marks, patents and copyright.']]);
MCQ('11C', 'Session 11, slide 22', 'Which sentence fits part 3 of a good explanation, “what you can do”?', [
  ['“You may ask for a person to review this decision.”', 'Right. It shows a way forward.'],
  ['“Your score of 0.41 was below the model threshold.”', 'This is a reason in technical words, and the reader can do nothing with it.'],
  ['“Your loan was not approved.”', 'This is part 1, what was decided.'],
  ['“Contact our data protection officer.”', 'This is part 4, who to contact.']]);
MCQ('11C', 'Session 11, slide 21', 'A bank chooses a very accurate model that nobody can explain. What does the slide ask of the bank?', [
  ['To justify the trade-off', 'Right. The most accurate model is not always the most explainable.'],
  ['To say nothing about it, because accuracy is all that matters', 'A decision that you cannot explain is one that you cannot defend.'],
  ['To delete the model at once', 'The slide asks for a reason, not for a ban.'],
  ['To publish the data of all customers', 'This would break their privacy.']]);
MCQ('11C', 'Session 11, slide 25', 'Which arrangement is real human oversight?', [
  ['A trained officer who can overrule the result', 'Right. Oversight means that people can review and override.'],
  ['A clerk who must approve every result within two seconds', 'Nobody can review anything in two seconds.'],
  ['A sign that says “Decisions are made by AI”', 'This is transparency, not oversight.'],
  ['A second AI that agrees with the first', 'No human takes part.']]);
