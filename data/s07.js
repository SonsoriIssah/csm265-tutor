TOPIC({ id: '7A', session: 7, title: 'Privacy law and the eight principles', mins: 25,
  goal: 'Say what Article 18(2) protects, find your way around Act 843, and test any system against the eight principles.',
  sections: [
    { h: 'Start here: why there are two layers of law', src: 'Session 7, slide 3', body: `
<p>Think of privacy law in Ghana as a house. The <b>Constitution</b> is the foundation: a short, powerful promise. An <b>Act</b> is the building on top: the detailed rules people follow every day.</p>
<p>The promise is in <b>Article 18(2)</b> of the 1992 Constitution. It protects the privacy of four things: your <b>home</b>, your <b>property</b>, your <b>[[correspondence|Correspondence]]</b> (letters and messages) and your <b>communication</b>.</p>
<p>Two limits matter in an exam:</p>
<ul><li>It is <b>not a general right to data privacy</b>. It never mentions databases, consent or data breaches. Those rules come from a statute (a law passed by Parliament), mainly Act 843.</li>
<li>It is <b>not absolute</b>. Interference is lawful if it is (1) authorised by law <b>and</b> (2) necessary for a listed purpose. Both parts are needed.</li></ul>
${ADDED('The Article’s own examples of a listed purpose include public safety, the economic well-being of the country, and protecting the rights and freedoms of others. Read on the Judicial Service of Ghana website.')}` },
    { h: 'The people in every data protection story', src: 'Session 7, slides 17 and 18', body: `
<p>Almost every question is about the same three people. Name them first and the rest gets easier.</p>
${T(['Who', 'What it means', 'In a clinic'], [
  ['[[Data subject]]', 'The person the data is about', 'The patient'],
  ['[[Data controller]]', 'The person or body that decides <b>why and how</b> data is processed', 'The clinic'],
  ['[[Data processor]]', 'Someone who handles the data <b>on the controller’s behalf</b>', 'The company that sends the clinic’s SMS reminders']])}
<p><b>[[Personal data]]</b> is information that identifies a person, or can identify them. A phone number counts, because it leads to one person. <b>Processing</b> means doing anything with data: collecting, storing, using, sharing or deleting it.</p>` },
    { h: 'A map of Act 843', src: 'Session 7, slide 4', body: `
<p>The <b>Data Protection Act, 2012</b> is called <b>Act 843</b>. You do not need every section. Learn the five blocks and you can place almost any question.</p>
${T(['Sections', 'What the block covers', 'Think of it as'], [
  ['1 to 4', 'Sets up the Data Protection Commission, its objects and functions', 'The referee'],
  ['17 to 26', 'The eight data protection principles', 'The rules of play'],
  ['28 to 31', 'Security measures, processors, and notice of security compromises', 'Locks and alarms'],
  ['32 to 44', 'Rights of data subjects: access, correction, compensation and more', 'The player’s rights'],
  ['45 and 46', 'Where the Act applies, and the Data Protection Register', 'The pitch and the team list']])}
<p>The <b>[[Data Protection Commission]]</b> (the regulator) is created by <b>section 1</b>. Under <b>section 3</b> it monitors compliance, investigates and decides complaints, and keeps the register of data controllers (section 46).</p>` },
    { h: 'The eight principles', src: 'Session 7, slide 5', body: `
<p>A principle here is a rule every controller must follow. Each one is easy to remember as a question you ask about the system.</p>
${T(['Principle', 'The question to ask', 'A clinic that fails it'], [
  ['1. Accountability', 'Who answers for the processing, and can they show they comply?', 'Nobody knows who owns the patient list'],
  ['2. Lawfulness of processing', 'What [[lawful ground]] supports this use?', 'Data is used because “we have it”'],
  ['3. Specification of purpose', 'Was the purpose stated clearly before collection?', 'Numbers are collected “just in case”'],
  ['4. Compatibility of further processing', 'Does a new use fit the original purpose?', 'Reminder numbers are reused for adverts'],
  ['5. Quality of information', 'Is it accurate, complete and up to date?', 'Old addresses are never fixed'],
  ['6. Openness', 'Do people know what is held and why?', 'Patients are never told'],
  ['7. Data security safeguards', 'Is it protected from loss and misuse?', 'Everyone shares one password'],
  ['8. Data subject participation', 'Can people see, correct and challenge it?', 'Requests to see records are ignored']])}
<p><b>Memory line:</b> “<b>A</b>ma <b>L</b>eft <b>S</b>chool, <b>C</b>ame <b>Q</b>uickly, <b>O</b>pened <b>D</b>ad’s <b>D</b>oor” gives Accountability, Lawfulness, Specification, Compatibility, Quality, Openness, Data security, Data subject participation.</p>` },
    { h: 'The two principles students mix up', src: 'Session 7, slides 5 and 6', body: `
<p><b>Specification of purpose (3)</b> looks at the moment of <b>collection</b>. Did you say why you wanted the data?</p>
<p><b>Compatibility (4)</b> looks at a <b>later, new use</b>. Does the new use fit what you first said?</p>
<ul><li>Clinic asks for phone numbers and gives no reason: fails <b>specification</b>.</li>
<li>Clinic asks for numbers “for appointment reminders”, then sends pharmacy adverts: fails <b>compatibility</b>.</li></ul>
<p>Keeping records for years after the purpose has ended is a different failure. The slides place it under <b>quality and retention</b> (retention means how long you keep data).</p>` }
  ] });
TERMS('7A', [
  ['Data subject', 'The person whose personal data is processed.'],
  ['Personal data', 'Information that identifies a person, or can identify them.'],
  ['Data controller', 'The person or body that decides why and how data is processed.'],
  ['Data processor', 'Someone who processes data on a controller’s behalf.'],
  ['Accountability', 'The duty to show that the data principles are being followed.'],
  ['Lawful ground', 'A recognised reason that allows personal data to be processed, such as consent.'],
  ['Consent', 'A freely given, specific and informed agreement to processing.'],
  ['Specification of purpose', 'Stating the purpose before data is collected.'],
  ['Compatibility', 'A new use that is consistent with the original purpose.'],
  ['Data quality', 'Data that is accurate, complete and up to date.'],
  ['Openness', 'Being open about what data is held and why.'],
  ['Security safeguards', 'Measures that protect data from loss and misuse.'],
  ['Data subject participation', 'The right to see, correct and challenge one’s own data.'],
  ['Data Protection Commission', 'The body set up by Act 843 to enforce it. Often shortened to DPC.'],
  ['Data Protection Register', 'The register of data controllers kept under section 46 of Act 843.'],
  ['Correspondence', 'Letters, messages and other private communications.']
]);
TOPIC({ id: '7B', session: 7, title: 'Rights, breaches, reach and the DPIA', mins: 25,
  goal: 'Match each right to its section, handle a breach, decide whether Act 843 applies, and complete a DPIA.',
  sections: [
    { h: 'What a data subject can demand', src: 'Session 7, slide 7', body: `
${T(['Right', 'Section of Act 843', 'What it lets the person do'], [
  ['Access', '32 and 35', 'Ask what is held about them'],
  ['Correction', '33 and 44', 'Have wrong data corrected, blocked or erased'],
  ['Prevent processing', '39', 'Object to processing that causes them harm'],
  ['Automated decisions', '41', 'Challenge a decision made only by a machine'],
  ['Compensation', '43', 'Seek redress when the controller fails to comply']])}
<p><b>Memory line:</b> the order of the numbers follows a story. First you <b>look</b> (32, 35), then you <b>fix</b> (33, 44), then you <b>stop</b> it (39), then you <b>question the machine</b> (41), then you <b>get paid</b> (43).</p>` },
    { h: 'Security and breach notice', src: 'Session 7, slide 8', body: `
<ul><li><b>Section 28:</b> the controller must put security measures in place.</li>
<li><b>Section 30:</b> a processor working for the controller must follow those measures too.</li>
<li><b>Section 31:</b> a [[security compromise]] (a breach) must be <b>notified</b>, which means officially reported.</li></ul>
<p>The point examiners like: <b>staying silent is a second failure</b>. The breach is one problem. Not reporting it is another, separate one.</p>
${FLAG('Slide 8 says to read section 31 “for who must be told and when”, but no slide gives the answer.')}
${ADDED('Published legal summaries say the controller must tell <b>the Commission and the affected data subjects</b>, <b>as soon as reasonably practicable</b> after discovering the breach. Notice to the people affected may be delayed if it would harm a criminal investigation. The text of the Act could not be opened to confirm the exact words, so check section 31. Act 843 does not appear to set a fixed number of hours; the 72-hour limit belongs to the GDPR.')}` },
    { h: 'Where the Act applies', src: 'Session 7, slide 9', body: `
<p><b>[[Territorial scope]]</b> means the situations a law reaches. Act 843 covers a controller who does any <b>one</b> of these (section 45(1)):</p>
<ul><li>is <b>established in Ghana</b>;</li><li>uses <b>equipment in Ghana</b>; or</li><li>processes data that <b>originates from Ghana</b>.</li></ul>
<p>Two special rules:</p>
<ul><li><b>Foreign data sent to Ghana, section 18(2):</b> it must <b>also</b> meet the law of the person’s home country. So two laws apply, not one.</li>
<li><b>[[Transit data]], section 45(4):</b> data that only <b>passes through</b> Ghana is outside the Act.</li></ul>
<p>Picture a parcel. If it is opened and handled in Accra, the Act applies. If the lorry only drives through Accra, it does not.</p>` },
    { h: 'Act 843 beside its neighbours', src: 'Session 7, slides 11 and 12', body: `
${T(['Point', 'Act 843 (Ghana)', 'GDPR (European Union)', 'ECOWAS Act 2010', 'AU Malabo 2014'], [
  ['Principles', 'Sections 17 to 26; eight', 'Article 5; seven', 'Articles 23 to 30', 'Listed; article not checked'],
  ['Rights', 'Sections 32 to 44', 'Articles 12 to 22', 'Articles 38 to 41', 'Listed; article not checked'],
  ['Breach notice', 'Section 31', 'Article 33: 72 hours', 'Not checked', 'Not checked'],
  ['Sending data abroad', 'Sections 18(2) and 45; no separate transfer section found', 'Chapter V, Articles 44 to 49', 'Not checked', 'Not checked'],
  ['Regulator', 'Data Protection Commission', 'National supervisory authorities, Article 51', 'Not checked', 'Not checked'],
  ['Date', 'Enacted 2012', 'Adopted 2016; applies from 25 May 2018', '16 February 2010', '27 June 2014; in force 2023']])}
<p>“Not checked” is what the lecturer’s own slide says, so do not invent an answer there.</p>
<p><b>GDPR</b> is the European Union’s General Data Protection Regulation. The <b>[[Malabo Convention]]</b> is the African Union’s treaty on cyber security and personal data. The <b>[[Supplementary Act]]</b> is the ECOWAS (West African) instrument.</p>` },
    { h: 'The DPIA: thinking before you build', src: 'Session 7, slides 15 and 16', body: `
<p>A <b>[[DPIA]]</b> is a data protection impact assessment. It is a written check, done <b>before</b> a system goes live, that asks what could go wrong for the people in the data.</p>
${FLOW(['Describe the processing', 'Test necessity and proportionality', 'Identify risks', 'Set measures', 'Sign off and review'])}
${T(['Step', 'What to record', 'Clinic reminders example'], [
  ['1. Describe', 'Data, purpose, people', 'Phone number, name, appointment time'],
  ['2. Necessity and proportionality', 'Could less data do the job?', 'Drop the visit reason from the message'],
  ['3. Risks', 'Harm if data is exposed or misused', 'A clinic visit is revealed to others'],
  ['4. Measures', 'Controls that reduce each risk', 'Access list, encryption, deletion after the visit'],
  ['5. Sign-off and review', 'Owner, [[residual risk]], review date', 'Clinic owner signs; review in 12 months']])}
<p>The review step loops back to the risks. New facts mean new risks, so a DPIA is never finished for good.</p>` }
  ] });
TERMS('7B', [
  ['Access right', 'The right to ask what personal data is held about you.'],
  ['Right to prevent processing', 'The right to object to processing that causes harm.'],
  ['Automated decision-taking', 'A decision made only by automated means, with no person involved.'],
  ['Security compromise', 'A breach that affects the security of personal data.'],
  ['Foreign data subject', 'A person from another country whose data is sent to Ghana.'],
  ['Territorial scope', 'The situations in which a law applies.'],
  ['Transit data', 'Data that only passes through Ghana and is outside Act 843.'],
  ['DPIA', 'Data protection impact assessment: a written check of processing that records risks and controls.'],
  ['Supplementary Act', 'The binding ECOWAS instrument on personal data protection (2010).'],
  ['Malabo Convention', 'The African Union convention on cyber security and personal data protection (2014).'],
  ['Residual risk', 'The risk that is left after the controls are in place. Someone must accept it by name.', 'Definition added; the slide uses the term without defining it.']
]);

/* ---- objective questions (written for this site; the lecturer's own questions have no options) ---- */
MCQ('7A', 'Session 7, slide 3', 'What does Article 18(2) of the 1992 Constitution protect?', [
  ['Privacy of home, property, correspondence and communication', 'Right. Those four words are the whole list on the slide.'],
  ['A general right to control all data held about you', 'The slide says it is not a general right to data privacy. Those detailed rules come from Act 843.'],
  ['The right to be told about a data breach within 72 hours', '72 hours comes from Article 33 of the GDPR, not from Ghana’s Constitution.'],
  ['Freedom of speech on computer networks', 'Free speech is a different right. Article 18(2) is about privacy.']], 'Home, property, letters, talk.');
MCQ('7A', 'Session 7, slide 3', 'When may the State lawfully interfere with the privacy protected by Article 18(2)?', [
  ['When the law allows it and it is necessary for a listed purpose', 'Right. Both conditions must be met together.'],
  ['Whenever a police officer thinks it is useful', 'Usefulness is not enough. The interference must be authorised by law and necessary.'],
  ['Never, because constitutional rights are absolute', 'The Article itself allows limited interference, so the right is not absolute.'],
  ['Only when the person has agreed in writing', 'Consent may help, but the Article’s own test is law plus necessity.']], 'Law AND need.');
MCQ('7A', 'Session 7, slide 4', 'Which sections of Act 843 contain the eight data protection principles?', [
  ['Sections 17 to 26', 'Right. This is the “rules of play” block.'],
  ['Sections 1 to 4', 'That block sets up the Data Protection Commission.'],
  ['Sections 28 to 31', 'That block covers security measures, processors and breach notice.'],
  ['Sections 32 to 44', 'That block lists the rights of data subjects.']]);
MCQ('7A', 'Session 7, slides 5 and 6', 'A school collects parents’ phone numbers “just in case we need them”. Which principle is breached first?', [
  ['Specification of purpose', 'Right. No purpose was stated before collection. The slide uses this very example.'],
  ['Compatibility of further processing', 'Compatibility is about a later, new use. Here there is no original purpose to compare with.'],
  ['Quality of information', 'Nothing suggests the numbers are wrong or out of date.'],
  ['Data security safeguards', 'Nothing says the numbers were lost or badly protected.']], 'Purpose is checked at collection; compatibility is checked at reuse.');
MCQ('7A', 'Session 7, slide 6', 'A hospital uses numbers given for appointment reminders to advertise its new pharmacy. Which principle does this breach?', [
  ['Compatibility of further processing', 'Right. Marketing is a new use that does not fit the first purpose.'],
  ['Specification of purpose', 'A purpose was stated: reminders. The problem is the new use after that.'],
  ['Openness', 'Patients may indeed be unaware, but the slides name compatibility for exactly this case.'],
  ['Data subject participation', 'That is about people seeing and correcting their data.']]);
MCQ('7A', 'Session 7, slide 6', 'Every nurse logs in to the records system with the same password. Which principle fails?', [
  ['Data security safeguards', 'Right. The slide adds: “whoever is at fault”. A shared password means misuse cannot be traced.'],
  ['Lawfulness of processing', 'The clinic may well have a lawful ground. The weakness is in protection.'],
  ['Quality of information', 'A shared password does not by itself make the data wrong.'],
  ['Specification of purpose', 'The purpose of the records is not in doubt here.']]);
MCQ('7A', 'Session 7, slide 17', 'A clinic hires a company to send its SMS reminders. The clinic decides what is sent and to whom. What is the company?', [
  ['A data processor', 'Right. It handles data on the clinic’s behalf.'],
  ['A data controller', 'The controller decides why and how. That is the clinic.'],
  ['A data subject', 'The data subject is the patient the data is about.'],
  ['The Data Protection Commission', 'The Commission is the national regulator, not a supplier.']], 'Who decides? Controller. Who does the work? Processor.');
MCQ('7A', 'Session 7, slide 10', 'Which body keeps the Data Protection Register?', [
  ['The Data Protection Commission', 'Right. Section 3 gives it this job, and section 46 is about the register.'],
  ['The Cyber Security Authority', 'That body deals with cybersecurity and CERT-GH reports, not this register.'],
  ['The Registrar of the High Court', 'Courts do not keep the register of data controllers.'],
  ['Each data controller for itself', 'Controllers are listed in the register. They do not keep it.']]);
MCQ('7B', 'Session 7, slide 7', 'Efua finds that a lender’s file says she missed payments she actually made. Which sections help her fix the file?', [
  ['Sections 33 and 44', 'Right. These cover correction: having wrong data corrected, blocked or erased.'],
  ['Sections 32 and 35', 'Those let her see the data. She has already seen it and now needs it changed.'],
  ['Section 41', 'That is about decisions made only by a machine.'],
  ['Section 45', 'That is about where the Act applies.']], 'Look 32/35, fix 33/44.');
MCQ('7B', 'Session 7, slide 7', 'An app rejects a loan with no person involved. Which section of Act 843 lets the applicant challenge this?', [
  ['Section 41', 'Right. It gives rights over automated decision-taking.'],
  ['Section 39', 'That lets a person object to processing that causes harm. It is close, but 41 is the direct rule on machine decisions.'],
  ['Section 31', 'That is the breach-notice duty.'],
  ['Section 28', 'That is the controller’s duty to secure data.']], 'Four-one: “for one” human to look at it.');
MCQ('7B', 'Session 7, slide 8', 'A controller discovers a breach, fixes it quietly and tells nobody. What is the best description?', [
  ['Two failures: the breach, and the failure to report it', 'Right. The slide says an unreported breach is a separate compliance failure.'],
  ['No failure, because the problem was fixed', 'Fixing the hole does not remove the duty in section 31 to notify.'],
  ['One failure only: the breach itself', 'The silence counts separately.'],
  ['A failure by the data subjects, who should have asked', 'The duty is on the controller, not on the people affected.']]);
MCQ('7B', 'Session 7, slide 9', 'Data travels from Lagos to Abidjan through a cable in Accra. Nobody in Ghana opens or uses it. Does Act 843 apply?', [
  ['No, because it is only in transit', 'Right. Section 45(4) puts transit data outside the Act.'],
  ['Yes, because the cable is equipment in Ghana', 'Tempting, but section 45(4) is a special rule for data that only passes through.'],
  ['Yes, because ECOWAS rules always apply in Ghana', 'The question is about Act 843, and its own section 45(4) answers it.'],
  ['Only if a data subject complains', 'A complaint does not change whether the Act applies.']], 'The lorry only drives through.');
MCQ('7B', 'Session 7, slide 9', 'A South African firm sends its customers’ data to Tema for processing. Which rule adds the customers’ home law?', [
  ['Section 18(2)', 'Right. Foreign data subjects’ data sent to Ghana must also meet their home law.'],
  ['Section 45(4)', 'That is the transit rule. Here the data is actually processed in Ghana.'],
  ['Section 3', 'That lists the Commission’s functions.'],
  ['Section 43', 'That is about compensation.']]);
MCQ('7B', 'Session 7, slide 11', 'Which law sets a 72-hour limit for reporting a personal data breach?', [
  ['The GDPR, Article 33', 'Right. The slide gives 72 hours for the GDPR only.'],
  ['Act 843, section 31', 'Section 31 requires notice, but the slides give no number of hours for it.'],
  ['The ECOWAS Supplementary Act', 'The slide says this was “not checked”, so you cannot claim it.'],
  ['Article 18(2) of the Constitution', 'The Constitution has no breach-notice rule.']]);
MCQ('7B', 'Session 7, slide 16', 'In a DPIA for SMS reminders, the team removes the reason for the visit from the message. Which step is this?', [
  ['Necessity and proportionality', 'Right. The step asks whether less data can meet the same purpose.'],
  ['Describe the processing', 'That step only lists the data, purpose and people.'],
  ['Risks to individuals', 'That step names the harm. Removing data is a response to it.'],
  ['Sign-off and review', 'That step names an owner and a review date.']]);
MCQ('7B', 'Session 7, slides 15 and 16', 'Who should sign the DPIA for a private clinic’s reminder system?', [
  ['The clinic owner, who accepts the risk that is left', 'Right. A DPIA names an owner who accepts any residual risk.'],
  ['The patients, because it is their data', 'Patients are protected by the DPIA. They do not run the system.'],
  ['The SMS company, because it sends the messages', 'It is a processor. The controller owns the decision.'],
  ['Nobody, because it is only an internal note', 'Without an owner there is no accountability, which is principle 1.']]);
