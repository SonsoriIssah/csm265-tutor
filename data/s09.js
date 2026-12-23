TOPIC({ id: '9A', session: 9, title: 'Ownership, hardware and other people’s data', mins: 25,
  goal: 'Decide who owns software, name the law on tampering, and say when data may be shared or read.',
  sections: [
    { h: 'Four actors, four duties', src: 'Session 9, slide 3', body: `
<p>An <b>ICT officer</b> is someone who works with information and communication technology for an organisation. In any workplace story there are four kinds of actor. Start by asking which one you are dealing with.</p>
${T(['Actor', 'Core duty', 'A failure'], [
  ['Organisations', 'Secure hardware, licensed software, lawful data handling', 'Running unlicensed inventory software'],
  ['System administrators', 'Keep systems running and never misuse privileges', 'Installing spyware on staff devices'],
  ['End users', 'Handle devices responsibly and give accurate information', 'Fake accounts to claim referral bonuses'],
  ['Third parties', 'Secure transactions, prevent fraud, protect logs', 'Leaving payment logs unsecured']])}
<p><b>Privileges</b> are the extra powers an administrator has inside a system. More power means more duty.</p>` },
    { h: 'Who owns the software?', src: 'Session 9, slide 4', body: `
${T(['Situation', 'Who generally owns it', 'What can change this'], [
  ['Written “in the [[course of employment]]”', 'The <b>employer</b>', 'A contract that says otherwise'],
  ['[[Bespoke software]] (made to order)', 'The person who <b>paid</b> for it', 'A contract saying the developer only licenses it'],
  ['Built by a contractor', 'See the warning below', 'The contract']])}
${FLAG('Slide 4 gives two rules that clash. It says a contractor “generally owns the result, unless the contract says otherwise”. The next line says bespoke software “belongs to whoever paid for it”. A freelancer who writes custom software fits both rules, and they give opposite answers.')}
${ADDED('The <b>Copyright Act, 2005 (Act 690), section 7</b>, was read on WIPO Lex. Where no contract says otherwise, the economic right in a work goes to the employer <b>or the person who commissions the work</b>. To <b>commission</b> means to order a work and arrange for it to be made. So the “whoever paid” rule fits the Act, and the “contractor owns it” rule does not seem to. The safest exam answer is: state the slide’s rule, cite section 7, and say the contract must settle it.')}` },
    { h: 'Licences', src: 'Session 9, slide 4', body: `
<p>A <b>[[software licence]]</b> is permission with conditions. Buying software usually means buying the <b>right to use</b> it, not owning it. Using it beyond the licence, or using a <b>cracked</b> copy (one with the protection removed), exposes the organisation to civil claims and intellectual property (IP) claims.</p>
<p>Example: a licence for 5 computers installed on 40 is over-use. It does not matter that the first copy was paid for.</p>` },
    { h: 'Hardware: tampering and damage', src: 'Session 9, slide 5', body: `
${T(['Situation', 'Law', 'Lesson for the ICT officer'], [
  ['[[Tampering]] with a company’s servers', 'Act 1038 s.94', 'Get written authority before changing a system'],
  ['Damaging company devices', 'Act 29 s.172', 'It is an offence even for an insider'],
  ['Running a critical system', 'Act 1038 s.35', 'Designated systems carry reporting duties'],
  ['Using fake or substandard parts', 'Standards law (the slide says “to check”)', 'Buy from approved suppliers']])}` },
    { h: 'Sharing data, and reading other people’s', src: 'Session 9, slides 6 and 7', body: `
${T(['Situation', 'Rule', 'Provision'], [
  ['Sharing a customer list with a partner', 'A lawful ground is needed <b>before</b> sharing', 'Act 843 ss.17 to 26'],
  ['A partner’s system is breached', 'The compromise must be notified', 'Act 843 s.31'],
  ['Foreign customers’ data sent to Ghana', 'Their home law must also be met', 'Act 843 s.18(2)'],
  ['Data only passing through Ghana', 'Outside the Act', 'Act 843 s.45(4)'],
  ['Reading a colleague’s messages without authority', 'Unlawful access', 'Act 1038 s.94; also Article 18(2)'],
  ['Processing that harms a person', 'They may object and claim compensation', 'Act 843 ss.39 and 43']])}
<p>When you test a flaw, look only at what proves it. Do not copy other people’s data “as evidence”.</p>` }
  ] });
TERMS('9A', [
  ['Software licence', 'Terms that set what a user may do with software.'],
  ['Bespoke software', 'Software built to a client’s own specification. Another word for custom-made.'],
  ['Course of employment', 'Work done as part of one’s job, usually owned by the employer.'],
  ['Contractor ownership', 'Who owns work done under a contract. The contract’s terms should settle it.'],
  ['Standards compliance', 'Meeting approved quality rules for equipment.'],
  ['Tampering', 'Changing a system or device without authority.'],
  ['Shared data', 'Information passed from one organisation to another.'],
  ['Information about others', 'Personal data or messages that belong to someone else.']
]);
TOPIC({ id: '9B', session: 9, title: 'Deepfakes and synthetic media', mins: 30,
  goal: 'Name the kinds of harmful AI media, find the law and code clause for each, and apply three theories.',
  sections: [
    { h: 'What is a deepfake?', src: 'Session 9, slides 8 and 29', body: `
<p>A <b>[[deepfake]]</b> is a realistic but fake image, video or voice of a real person, made by a computer. <b>Synthetic</b> means artificially made.</p>
<p>The key sentence for an exam: <b>the lecturer found no deepfake-specific offence in the headings checked</b>. So you do not write “deepfakes are banned by section X”. You ask <b>what was done with it</b>, and use the law for that act.</p>
${T(['What was done', 'Law to use'], [
  ['An intimate image was shared without consent', 'Act 1038 s.67'],
  ['Someone threatened to share it', 'Act 1038 s.68'],
  ['The threat came with a demand for money or favours', 'Act 1038 s.66'],
  ['The victim wants it removed', 'Act 1038 s.87 (blocking and taking down illegal content)'],
  ['It shows an identifiable person', 'It <b>may</b> be personal data under Act 843; check the definition'],
  ['The victim wants money for the harm', 'A civil claim for damages']])}` },
    { h: 'Twelve terms, in four groups', src: 'Session 9, slides 11 to 16', body: `
<p>The slides give twelve terms. They are easier to hold in four groups.</p>
${T(['Group', 'Terms', 'What makes it wrong'], [
  ['<b>Sexual harm</b>', 'Non-consensual intimate deepfake; sextortion with fake media; AI-generated child sexual abuse material', 'No consent, or coercion. The last is <b>always</b> prohibited: Act 1038 ss.62, 63 and 65'],
  ['<b>Pretending to be someone</b>', 'Face-swap impersonation; [[voice cloning]]; impersonation fraud; synthetic identity', 'Deceiving people about who is speaking, often to get money'],
  ['<b>Misleading the public</b>', 'Political or disinformation deepfake; [[cheapfake]]; undisclosed synthetic content', 'Presented as real evidence when it is not'],
  ['<b>Using or attacking a person’s likeness</b>', 'Biometric misuse; harassment with synthetic media', 'Faces or voices used without consent, or to humiliate']])}
<p>A <b>cheapfake</b> uses <b>real</b> footage that is cut or shown out of context. No AI is needed. <b>[[Biometric]]</b> data is a body feature that identifies you, such as your face or voice.</p>
<p>For many of these, the slides mark the Ghana law “to check” or “not verified”, for example fraud provisions for voice cloning. In an exam, say that no specific provision has been confirmed, and use the general law and the codes.</p>` },
    { h: 'What the codes say: protect and stop', src: 'Session 9, slide 18', body: `
<p>A <b>professional code</b> is a profession’s written standards. For each case the lecturer asks two things: <b>what do you protect</b>, and <b>what do you stop</b>?</p>
${T(['Clause', 'In short', 'Protect', 'Stop'], [
  ['IEEE clause 1', 'Public safety, health and welfare come first', 'Public welfare', 'Hiding dangers; dishonest claims'],
  ['IEEE clause 2', 'Do not injure others by false or malicious acts', 'Reputation, property, jobs', 'False or malicious media'],
  ['BCS Public Interest 1', 'Regard for health, privacy, security and wellbeing', 'Privacy and wellbeing', 'Careless use of likeness or data'],
  ['BCS Public Interest 2', 'Regard for the rights of third parties', 'Third parties’ rights', 'Using a likeness without right'],
  ['ACM 1.2, 1.3, 1.6', 'Avoid harm; be honest; respect privacy', 'Users and the public', 'Harmful or deceptive media']])}
${FLAG('Slide 18 writes “IEEE cl. 2” for not injuring others. This is not <b>point</b> 2 of the IEEE Code. The code has ten points in three sections. Not injuring others is <b>point 9</b>, and it stands in <b>section II</b>. So the slide probably means section II. In the exam, write “IEEE clause 2 (section II, point 9)”.')}` },
    { h: 'Three theories, one test each', src: 'Session 9, slide 17', body: `
${T(['Theory', 'Question to ask', 'On deepfakes'], [
  ['Virtue ethics (Aristotle)', 'What would an honest, just person do?', 'Stop deceit, cruelty and coercion'],
  ['Duty ethics (Kant)', 'Am I using this person merely as a means?', 'Stop using a face or voice without permission'],
  ['Consequentialism (Mill)', 'Who is harmed, and how badly?', 'Stop acts whose harms are larger than their benefits']])}
<p><b>“Merely as a means”</b> is using a person like a tool, with no respect for their own wishes. <b>Consequentialism</b> judges an act by its results.</p>` },
    { h: 'If a deepfake complaint reaches you', src: 'Session 9, slide 9', body: `
${FLOW(['Complaint received', 'Original preserved', 'Handling recorded', 'Specialist analysis', 'Report made'])}
<p>The <b>original file</b> is the anchor. Keep it unchanged, write down everyone who handles it and when, and report under your policy and the law. Work on a copy, never on the original.</p>
<p><b>If you are asked to make one:</b> the lecturer’s advice is to refuse in writing and keep a record of the request.</p>` }
  ] });
TERMS('9B', [
  ['Deepfake', 'A realistic synthetic image, video or voice of a real person.'],
  ['Voice cloning', 'Making a synthetic copy of a person’s voice.'],
  ['Cheapfake', 'Real footage that is edited or shown out of context to mislead.'],
  ['Biometric', 'A body feature that can identify a person, such as a face or voice.', 'Definition added; the slides use the word without defining it.'],
  ['Evidence chain', 'The recorded path of evidence from collection to court.'],
  ['Original file', 'The first copy, kept unchanged as evidence.']
]);
TOPIC({ id: '9C', session: 9, title: 'Evidence, security mechanisms and incentives', mins: 20,
  goal: 'Handle evidence safely, tell four security mechanisms apart, and design a mix of punishment and reward.',
  sections: [
    { h: 'Why good people ruin evidence', src: 'Session 9, slides 22 and 28', body: `
<p>After a break-in at a house, you should not tidy up before the police arrive. After an intrusion into a computer, the same is true. Opening a log in an editor can change the file or its date, and a lawyer can then say, “You altered it.”</p>
${T(['Step', 'What to do', 'Why'], [
  ['1', 'Preserve the original file or log', 'The original is the evidence'],
  ['2', 'Record who handled it, and when', 'Shows an unbroken chain'],
  ['3', 'Do not open logs in an editor', 'A later edit can be blamed for changes'],
  ['4', 'Pass analysis to a specialist', '[[Audit trails|Audit trail]] need trained handling'],
  ['5', 'Report within the policy deadline', 'Meets the reporting duty']])}
<p>Well-meaning staff can also <b>alert the attacker</b>, for example by sending an angry message to all staff.</p>` },
    { h: 'Four security mechanisms', src: 'Session 9, slide 23', body: `
${T(['Mechanism', 'What it does', 'Everyday picture', 'Legal use'], [
  ['[[Encryption]]', 'Hides data from those who should not read it', 'A letter in secret code', 'A security measure under Act 843 s.28'],
  ['[[Authentication]]', 'Checks <b>who you are</b>', 'Showing your ID at the gate', 'Evidence of who acted'],
  ['[[Authorisation]]', 'Limits <b>what you may do</b>', 'Which rooms your key opens', 'Going beyond it is unlawful access, s.94'],
  ['[[Auditing]]', 'Records who did what', 'The visitors’ book', 'Audit trail for evidence']])}
<p><b>Order:</b> authentication comes first, then authorisation. The system must know who you are before it can decide what you may do.</p>` },
    { h: 'Punish or reward?', src: 'Session 9, slides 24 and 25', body: `
<p>To <b>[[punish]]</b> is to answer misuse with penalties. An <b>[[incentive]]</b> is a reward that encourages good behaviour. Each has a side effect.</p>
<ul><li><b>Penalties</b> stop misuse, but can push honest reports underground.</li><li><b>Incentives</b> bring reports in, but can reward <b>cosmetic compliance</b>, which means looking good on paper only.</li></ul>
${T(['Option', 'Type', 'Risk to watch'], [
  ['Criminal penalties, such as s.94', 'Punish', 'Reports and disclosure may stop'],
  ['Trustworthy digital business seal', 'Incentive', 'Given for paperwork, not practice'],
  ['Tax rebates for strong data protection', 'Incentive', 'Cost to the revenue service'],
  ['Priority for ethical providers in licensing', 'Incentive', 'Favours larger providers'],
  ['Professional certification and recognition', 'Incentive', 'Certificates may become a tick-box']])}
<p>A good mix has three parts: <b>clear offences</b>, a <b>route for reporting</b>, and <b>recognition</b> for honest reports. Choose by asking: which behaviour do I want more of, and which do I want to stop?</p>` }
  ] });
TERMS('9C', [
  ['Audit trail', 'A record of who did what, and when.'],
  ['Encryption', 'Scrambling data so that only authorised readers can use it.'],
  ['Authentication', 'Checking that a user is who they claim to be.'],
  ['Authorisation', 'Deciding what an authenticated user may do.'],
  ['Auditing', 'Recording access to systems and files.'],
  ['Confidentiality', 'Keeping data from unauthorised disclosure.'],
  ['Integrity', 'Keeping data free from unauthorised change.'],
  ['Availability', 'Data and services being ready for authorised use.'],
  ['Reliability', 'Continuing to deliver a service over time.'],
  ['Safety', 'A very low chance of catastrophic failure.'],
  ['Punish', 'Respond to misuse with penalties.'],
  ['Incentive', 'A reward that encourages a wanted behaviour.'],
  ['Certification', 'Formal recognition of skill or practice.']
]);

MCQ('9A', 'Session 9, slide 4', 'Abena writes a stock system as part of her normal job at a supermarket. Who generally owns it?', [
  ['The supermarket', 'Right. Work done in the course of employment generally belongs to the employer.'],
  ['Abena, because she typed the code', 'Typing it does not decide ownership when it is part of her job.'],
  ['The public', 'Nothing suggests it was released to everyone.'],
  ['The company that made her laptop', 'Tools do not own what is made with them.']]);
MCQ('9A', 'Session 9, slide 4', 'A firm buys a licence for 5 computers and installs the software on 40. What is the best description?', [
  ['Use beyond the licence, with civil and IP risk', 'Right. A licence is permission with limits, and the limit was 5.'],
  ['Lawful, because the software was paid for', 'Payment covered five computers only.'],
  ['Unlawful access under s.94', 'Nobody entered someone else’s system. The issue is the licence.'],
  ['A breach that must be notified under s.31', 'No personal data was compromised.']]);
MCQ('9A', 'Session 9, slide 5', 'A technician changes settings on the company’s server without being authorised. Which provision do the slides link to this tampering?', [
  ['Act 1038 s.94', 'Right. Tampering without authority is treated as unlawful access.'],
  ['Act 1038 s.67', 'That is about intimate images.'],
  ['Act 843 s.41', 'That is about automated decisions.'],
  ['Constitution, Article 18(2)', 'That protects privacy. The issue here is authority to change a system.']]);
MCQ('9A', 'Session 9, slide 6', 'When is a lawful ground needed for sharing a customer list with a partner?', [
  ['Before the list is shared', 'Right. You need the ground first, then you share.'],
  ['Only if a customer complains', 'The duty exists even if nobody complains.'],
  ['Within 72 hours after sharing', 'There is no such grace period. That number belongs to other rules.'],
  ['Never, if the partner is trusted', 'Trust is not a lawful ground.']]);
MCQ('9A', 'Session 9, slide 7', 'Two protections apply when an IT officer reads a colleague’s private messages without authority. Which pair?', [
  ['Act 1038 s.94 and Article 18(2)', 'Right. Unlawful access, and privacy of correspondence.'],
  ['Act 29 s.172 and Act 1038 s.35', 'Damage and CII status. Neither fits.'],
  ['Act 843 s.45(4) and Act 1038 s.66', 'Transit data and sexual extortion. Neither fits.'],
  ['Act 690 and Act 657', 'Those are copyright and patents.']]);
MCQ('9A', 'Session 9, slide 7', 'You find a flaw that exposes customer records. What should you look at while proving it?', [
  ['Only what is needed to prove the flaw', 'Right. Take the least you can, and do not copy other people’s data.'],
  ['Every record, to measure the damage', 'That would be a much larger intrusion.'],
  ['The records of people you know', 'That is worse. You have no authority to read them.'],
  ['A full copy, kept at home as evidence', 'Copying the data creates a new breach.']]);
MCQ('9A', 'Session 9, slide 3', 'Which actor fails in its core duty when it installs spyware on staff devices?', [
  ['A system administrator', 'Right. The duty is not to misuse privileges. The slide uses this example.'],
  ['An end user', 'End users handle devices responsibly. They do not usually control other people’s devices.'],
  ['A third party', 'Third parties secure transactions and logs.'],
  ['The Data Protection Commission', 'It is a regulator, not one of the four actors.']]);
MCQ('9A', 'Session 9, slide 4', 'What single step best prevents a quarrel over who owns custom software?', [
  ['A written contract that states who owns it', 'Right. The contract can settle ownership before any quarrel begins.'],
  ['Paying the developer in cash', 'The way you pay does not decide ownership.'],
  ['Keeping the only copy of the code', 'Having a copy is not the same as owning the rights.'],
  ['Asking the developer to work faster', 'Speed has nothing to do with ownership.']]);
MCQ('9B', 'Session 9, slide 8', 'What do the slides say about a deepfake-specific offence in Act 1038?', [
  ['None was found among the headings checked', 'Right. So you use the law for what was done with the deepfake.'],
  ['Section 94 bans all deepfakes', 'Section 94 is unlawful access.'],
  ['Section 35 bans deepfakes of public figures', 'Section 35 is about CII.'],
  ['Deepfakes are lawful in every case', 'Sharing an intimate one without consent falls under section 67.']]);
MCQ('9B', 'Session 9, slide 13', 'A real video of a minister is cut so that he seems to insult farmers. No AI was used. What is this called?', [
  ['A cheapfake', 'Right. Real footage, edited or taken out of context.'],
  ['A deepfake', 'A deepfake is synthetic. This footage is real.'],
  ['Voice cloning', 'No copy of his voice was generated.'],
  ['A synthetic identity', 'That is an invented person with an AI face or profile.']], 'Cheap = only scissors needed.');
MCQ('9B', 'Session 9, slide 17', 'Which question does duty ethics (Kant) ask about a face-swap?', [
  ['Am I using this person merely as a means?', 'Right. It protects dignity and consent.'],
  ['Does it create more happiness than harm?', 'That is consequentialism (Mill).'],
  ['What would a person of good character do?', 'That is virtue ethics (Aristotle).'],
  ['Does my community accept it?', 'That is relativism, from Session 1.']]);
MCQ('9B', 'Session 9, slide 14', 'A caller with the exact voice of the managing director orders an urgent transfer. The director never called. Which term fits best?', [
  ['Impersonation fraud', 'Right. A fake voice of an executive is used to get a payment.'],
  ['Undisclosed synthetic content', 'It is synthetic and unlabelled, but the best term names the fraud.'],
  ['Cheapfake', 'That is real footage out of context.'],
  ['Biometric authentication', 'That is a way of checking identity, not a kind of attack.']]);
MCQ('9B', 'Session 9, slide 18', 'Which clause speaks most directly about not injuring a person’s reputation by false or malicious actions?', [
  ['IEEE clause 2', 'Right. It names property, reputation and employment. In the full code this is point 9, in section II.'],
  ['ACM 2.6', 'That is about working only in your area of competence.'],
  ['IEEE clause 1', 'Clause 1 is about the safety, health and welfare of the public.'],
  ['Act 843 s.28', 'That is a law on security measures, not a professional code.']]);
MCQ('9B', 'Session 9, slide 20', 'A client asks you to produce a fake clip of a rival. What does the lecturer advise?', [
  ['Refuse in writing and record the request', 'Right. A record protects you if you are asked about it later.'],
  ['Do it, but add a small disclaimer', 'You would still take part in the harm.'],
  ['Refuse by phone and delete the messages', 'Without a record you cannot show that you refused.'],
  ['Pass the work to a friend', 'You would be helping it to happen.']]);
MCQ('9B', 'Session 9, slide 9', 'A deepfake complaint arrives. What is the anchor of the evidence chain?', [
  ['The original file, kept unchanged', 'Right. Every later step is checked against it.'],
  ['The specialist’s report', 'The report is important, but it rests on the original file.'],
  ['A clearer copy with better lighting', 'Editing would destroy its value as evidence.'],
  ['The victim’s written statement', 'Useful, but the chain in the slide is anchored on the file.']]);
MCQ('9B', 'Session 9, slides 19 and 20', 'A victim mainly wants a harmful fake removed from the internet. Which section of Act 1038 is about that?', [
  ['Section 87', 'Right. Blocking, filtering and taking down of illegal content.'],
  ['Section 95', 'That is the general penalty.'],
  ['Section 39(1)', 'That is incident reporting for CII owners.'],
  ['Section 94', 'That is unlawful access.']], '87: take it off the heavens.');
MCQ('9C', 'Session 9, slide 22', 'Why should you not open a log file in an editor after an intrusion?', [
  ['It may later be claimed that you altered it', 'Right. Even a harmless save can change the file, so its value as evidence falls.'],
  ['Log files are always secret from staff', 'Secrecy is not the reason given.'],
  ['Editors cannot display log files', 'Most of them can. The danger is change, not display.'],
  ['Logs are not accepted by any court', 'Logs can be evidence, if they are handled properly.']]);
MCQ('9C', 'Session 9, slide 23', 'Kwabena logs in with his password and fingerprint. Which mechanism is this?', [
  ['Authentication', 'Right. The system is checking who he is.'],
  ['Authorisation', 'That comes next: deciding what he may do.'],
  ['Encryption', 'That hides data from people who should not read it.'],
  ['Auditing', 'That records what he does.']], 'Authentication: who. Authorisation: what.');
MCQ('9C', 'Session 9, slide 23', 'A nurse is logged in correctly but opens payroll files she has no right to see. Which mechanism should have stopped her?', [
  ['Authorisation', 'Right. It limits what a logged-in user may do.'],
  ['Authentication', 'It worked: the system knew who she was.'],
  ['Encryption', 'She was using the system from inside, where data is readable to users with access.'],
  ['Certification', 'That is recognition of skill, not a technical control.']]);
MCQ('9C', 'Session 9, slide 24', 'What is the main danger of using only penalties for security mistakes?', [
  ['Honest reports go underground', 'Right. People hide mistakes when reporting brings punishment.'],
  ['The company pays too much tax', 'Tax appears in the slides as an incentive, not as a result of penalties.'],
  ['Staff become too skilled', 'That is not a danger, and penalties do not cause it.'],
  ['Encryption stops working', 'Penalties do not affect technology.']]);
MCQ('9C', 'Session 9, slides 24 and 25', 'A shop gets a security seal by filling in a form, but its systems are still weak. What is this problem called?', [
  ['Cosmetic compliance', 'Right. It looks good on paper, but the practice has not changed.'],
  ['Unlawful access', 'Nobody entered a system without authority.'],
  ['Coordinated disclosure', 'That is about reporting flaws privately.'],
  ['Residual risk', 'That is the risk left after real controls are in place.']]);
MCQ('9C', 'Session 9, slide 25', 'Which risk do the slides give for “priority for ethical providers in licensing”?', [
  ['It favours larger providers', 'Right. Big firms can afford to prove that they comply.'],
  ['It costs the revenue service money', 'That is the risk of tax rebates.'],
  ['It stops people from reporting flaws', 'That is the risk of criminal penalties.'],
  ['It becomes a tick-box certificate', 'That is the risk of professional certification.']]);
MCQ('9C', 'Session 9, slide 28', 'What is the first step in handling digital evidence?', [
  ['Preserve the original file or log', 'Right. Everything else depends on it.'],
  ['Pass analysis to a specialist', 'That is step 4. There must be something intact to analyse.'],
  ['Ask staff who did it', 'That could alert the attacker.'],
  ['Clean the system so that work can continue', 'Cleaning first can destroy the evidence.']]);
MCQ('9C', 'Session 9, slide 24', 'Which design is the balanced mix the lecturer recommends?', [
  ['Clear offences, a reporting route, and recognition', 'Right. It stops misuse and still keeps honest reports coming.'],
  ['Heavy fines for every mistake', 'That pushes reports underground.'],
  ['Rewards only, with no offences', 'Then nothing stops deliberate misuse.'],
  ['Secret monitoring of all staff', 'That is not part of the design, and it harms trust.']]);
