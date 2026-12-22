TOPIC({ id: '8A', session: 8, title: 'Civil or criminal, and the sections to cite', mins: 25,
  goal: 'Tell civil law from criminal law, and cite the correct section for each kind of computer misuse.',
  sections: [
    { h: 'Start here: one act, two kinds of trouble', src: 'Session 8, slide 3', body: `
<p>Suppose Kojo smashes Ama’s laptop on purpose. Two things can happen. The <b>State</b> can prosecute him for damaging property. And <b>Ama</b> can sue him for the cost of the laptop. The first is [[criminal law]]. The second is [[civil law]]. <b>One act can lead to both.</b></p>
${T(['Feature', 'Civil law', 'Criminal law'], [
  ['Who starts it', 'The person who was wronged', 'The State'],
  ['Purpose', 'Compensation and deterrence', 'Punishment, deterrence, rehabilitation, peace'],
  ['[[Standard of proof]]', 'Balance of probabilities', 'Beyond reasonable doubt'],
  ['Result', 'Liable or not liable', 'Guilty or not guilty'],
  ['Main sanction', 'Damages and equitable remedies', 'Prison and fines']])}
<p><b>Standard of proof</b> is how sure the court must be. <b>Balance of probabilities</b> means “more likely than not”. <b>Beyond reasonable doubt</b> is much harder to reach, because a person’s freedom is at stake. <b>Damages</b> means money paid to make up for a loss.</p>
<p><b>Word check:</b> never write “guilty” in a civil case. Write “liable”.</p>` },
    { h: 'The key sections of Act 1038', src: 'Session 8, slide 5', body: `
<p>The <b>Cybersecurity Act, 2020</b> is <b>Act 1038</b>. These seven sections are the ones the lecturer lists.</p>
${T(['Section', 'Heading', 'When you use it'], [
  ['35', 'Designation of critical information infrastructure', 'To decide which systems carry CII duties'],
  ['39(1)', 'Incident reporting', 'Report incidents to CERT-GH within 24 hours'],
  ['66', 'Sexual extortion', '<b>Not</b> a hacking offence'],
  ['67', 'Non-consensual sharing of intimate image', 'The core rule for intimate deepfakes'],
  ['68', 'Threat to distribute prohibited intimate image', 'Threats that use such images'],
  ['94', '[[Unlawful access]]', 'The core computer misuse offence'],
  ['95', 'General penalty', 'The slide says: check before quoting any penalty']])}
<p><b>[[Critical information infrastructure]] (CII)</b> means computer systems so important that the country would suffer if they failed, such as systems for power or banking. <b>CERT-GH</b> is Ghana’s national computer emergency response team.</p>
<p><b>Memory line:</b> 66, 67, 68 are a family about <b>intimate images</b>: extort, share, threaten. <b>94</b> is the <b>door</b>: someone went in without permission.</p>` },
    { h: 'Old citations the lecturer corrected', src: 'Session 8, slide 6', body: `
<p>This slide is a gift for an exam, because it shows exactly which mistakes students make.</p>
${T(['Wrong', 'Why it is wrong', 'Write this instead'], [
  ['“Act 1038 s.66 criminalises hacking”', 's.66 is headed “Sexual extortion”', 's.94, unlawful access'],
  ['“Act 1038 s.35 sets security measures”', 's.35 is headed “Designation of CII”', 'Use s.35 for CII status only'],
  ['“Act 772 s.107 punishes surveillance or fraud”', 's.107 is headed “Stealing”', 'Stealing applied to electronic conduct'],
  ['“Act 843 s.31 criminalises unauthorised access”', 's.31 is “Notification of security compromises”', 's.31 is a breach-notice duty']])}
${FLAG('The course outline still lists “Cybersecurity Act §35, 66” and “Electronic Transactions Act §107” under computer misuse. Session 8 is the later, checked version, so this site follows Session 8. If an exam question uses the old citation, write the correct section and say why.')}` },
    { h: 'Stealing and damage: Act 772 and Act 29', src: 'Session 8, slide 7', body: `
<p>Not every computer crime is in the Cybersecurity Act. Two older ideas, <b>stealing</b> and <b>damage</b>, are reused.</p>
<ul><li><b>Act 29</b> is the Criminal Offences Act, 1960. Its <b>section 124</b> is stealing, and its <b>section 172</b> is causing unlawful damage.</li>
<li><b>Act 772</b> is the Electronic Transactions Act, 2008. Its <b>section 107</b> takes section 124 and applies it to electronic conduct.</li></ul>
<p>So for taking money or data electronically, you cite <b>both</b>: “Act 29 s.124, applied by Act 772 s.107”. Section 107 is a bridge. Section 124 is the offence on the other side.</p>
${ADDED('Sections 124, 172 and 173 of Act 29 were read in the consolidated copy on WIPO Lex. Section 172 needs damage that is <b>intentional and unlawful</b>, so an honest accident is not this offence. Section 173 says damage includes interfering with something so that it becomes useless, even for a time. That is why disrupting a server can count.')}` },
    { h: 'Crime without borders: the Budapest Convention', src: 'Session 8, slides 8 and 9', body: `
<p>A thief in one country can rob a bank in another without leaving his chair. This is a <b>[[cross-border offence]]</b>. The <b>[[Budapest Convention]]</b> is a Council of Europe treaty on cybercrime, opened for signature in 2001. It does two jobs:</p>
<ul><li>asks countries to make the same acts crimes: illegal access, interception, and interference with data and systems;</li><li>helps countries co-operate on evidence and suspects.</li></ul>
<p>The slide says Ghana acceded to it and ratified it in 2019, and has signed the Second Additional Protocol.</p>
${ADDED('The treaty record on WIPO Lex gives the exact dates: Ghana <b>acceded on 3 December 2018</b> and the Convention came <b>into force for Ghana on 1 April 2019</b>. In an exam, “2019” matches the slide.')}` }
  ] });
TERMS('8A', [
  ['Civil law', 'Rules for disputes between people or organisations. The usual result is compensation.'],
  ['Criminal law', 'Rules about conduct harmful to society, prosecuted by the State.'],
  ['Standard of proof', 'How sure a court must be: balance of probabilities (civil) or beyond reasonable doubt (criminal).'],
  ['Unlawful access', 'Entering a system or account without authority (Act 1038 s.94).'],
  ['Unauthorised modification', 'Changing data or programs without permission.'],
  ['Causing unlawful damage', 'Damaging property or systems (Act 29 s.172).'],
  ['Stealing', 'Taking property, including electronic value (Act 29 s.124, applied by Act 772 s.107).'],
  ['Critical information infrastructure', 'Systems designated under section 35 of Act 1038 because the country depends on them. Shortened to CII.'],
  ['Budapest Convention', 'The Council of Europe treaty on cybercrime, 2001.'],
  ['Cross-border offence', 'A crime committed from outside the country it affects.'],
  ['Sexual extortion', 'Threatening to share images to demand money or favours (Act 1038 s.66).'],
  ['Intimate image', 'A private image whose sharing without consent is an offence.']
]);
TOPIC({ id: '8B', session: 8, title: 'The consequence matrix, reporting and disclosure', mins: 25,
  goal: 'Fill in a consequence matrix, meet the reporting deadlines, and draft a disclosure policy.',
  sections: [
    { h: 'The consequence matrix', src: 'Session 8, slide 12', body: `
<p>A <b>[[consequence matrix]]</b> is a grid. Down the side you list the <b>acts</b>. Across the top you list three kinds of consequence:</p>
<ul><li><b>Criminal:</b> which offence could the State prosecute?</li><li><b>Civil:</b> what could the victim claim?</li><li><b>Regulatory:</b> what must be reported to an official body?</li></ul>
${T(['Act', 'Criminal', 'Civil', 'Regulatory'], [
  ['Unlawful access to a system or account', 'Act 1038 s.94', 'Claim for loss by the affected person', 'CII owners report incidents in 24 hours'],
  ['Damage to or disruption of systems', 'Act 29 s.172', 'Claim for compensation', 'CII designation under s.35 if critical'],
  ['Taking data, money or electronic value', 'Act 29 s.124 via Act 772 s.107', 'Claim for return or compensation', 'Breach notice (Act 843 s.31) if personal data'],
  ['Sharing intimate images or deepfakes without consent', 'Act 1038 s.67 and s.68', 'Claim for damages', 'DPC complaint if personal data is processed']])}
<p><b>How to fill it:</b> split the story into separate acts first. One sentence such as “she copied the files and wiped the logs” holds at least two acts, so it needs at least two rows.</p>` },
    { h: 'Access and modification', src: 'Session 8, slide 9', body: `
<ul><li><b>Unauthorised access</b> is going <b>in</b> without permission. Even only looking counts.</li><li><b>[[Unauthorised modification]]</b> is <b>changing or deleting</b> without permission.</li></ul>
<p>Being an employee is not enough. The question is whether you had authority for <b>this</b> system and <b>this</b> purpose.</p>` },
    { h: 'Two clocks: 24 hours and 72 hours', src: 'Session 8, slides 5, 10 and 11', body: `
${T(['What happened', 'Deadline', 'Source'], [
  ['A cybersecurity <b>incident</b> at a CII owner', '<b>24 hours</b>', 'Act 1038 s.39(1), as cited by the CSA directive'],
  ['An <b>audit finds a vulnerability</b> in a CII system', '<b>72 hours</b>', 'CSA directive, section 5.3(d)']])}
<p>A <b>vulnerability</b> is a weakness. An <b>incident</b> is something bad that has happened. Fire is an incident; a faulty socket is a vulnerability. The fire is more urgent, so it gets the shorter clock.</p>
${FLOW(['Incident discovered', 'Point of contact informed', 'Report to sectoral CERT or CERT-GH within 24 hours', 'Record kept'])}
<p>The clock starts when the owner <b>becomes aware</b>. Report to the CERT for your sector, or to CERT-GH if there is none. Keep a dated record of every step.</p>
<p><b>CSA</b> is the Cyber Security Authority.</p>` },
    { h: 'Vulnerability disclosure', src: 'Session 8, slide 10', body: `
<p><b>[[Vulnerability disclosure]]</b> means telling the owner about a flaw so it can be fixed.</p>
<ul><li><b>[[Finder]]:</b> the person who discovers the flaw.</li><li><b>Vendor or owner:</b> the organisation responsible for the system.</li>
<li><b>[[Coordinated disclosure]]:</b> report <b>privately</b> first, then publish once a fix exists.</li></ul>
<p>Imagine noticing that a neighbour’s door does not lock. Telling the neighbour helps. Shouting it in the street first helps thieves.</p>
<p><b>[[Safe harbour]]</b> means legal protection for people who report in good faith. The slides say it is <b>not confirmed</b> in Ghana. So good intentions do not make testing without permission lawful.</p>` },
    { h: 'What a disclosure policy must say', src: 'Session 8, slide 15', body: `
${T(['Element', 'What it must state', 'Example'], [
  ['Scope', 'Which systems and people it covers', 'Public web applications and internal tools'],
  ['Contact', 'A named contact and a secure channel', 'Report to the security contact by encrypted form'],
  ['Timelines', 'When you reply and when you fix', 'Acknowledge within three working days'],
  ['Limits', 'What testers must not do', 'Do not access more personal data than proves the flaw'],
  ['Safe harbour', 'Whether good-faith reports are pursued', 'Good-faith reports will not be referred for prosecution (to be checked)'],
  ['Recognition', 'How the finder is credited', 'Credit given with the finder’s consent'],
  ['Review', 'When the policy is looked at again', 'Reviewed every 12 months']])}
<p>A company can promise not to complain about a finder. It cannot promise what the State will do. That is why the lecturer marks the safe-harbour wording “to be checked”.</p>` }
  ] });
TERMS('8B', [
  ['Consequence matrix', 'A grid of acts against criminal, civil and regulatory outcomes.'],
  ['Incident reporting', 'Telling CERT-GH within 24 hours of an incident.'],
  ['Vulnerability disclosure', 'Telling the owner about a flaw so that it can be fixed.'],
  ['Coordinated disclosure', 'Reporting a flaw privately, then publishing once a fix exists.'],
  ['Finder', 'The person who discovers a flaw.'],
  ['Safe harbour', 'Legal protection for good-faith reporters. The slides mark it “not confirmed” for Ghana.'],
  ['Cyber evidence', 'Logs and data that a court will accept.'],
  ['Authorised work', 'Work the owner or employer has approved in writing.'],
  ['Disclosure policy', 'A published statement of how flaws are reported.'],
  ['Scope', 'The systems and people a policy covers.'],
  ['Remediation', 'Fixing the flaw that was reported.'],
  ['Acknowledgement', 'Confirming that a report was received.']
]);

MCQ('8A', 'Session 8, slide 3', 'Who starts a criminal case?', [
  ['The State', 'Right. Criminal conduct is treated as a wrong against society.'],
  ['The person who lost money', 'That person can start a <b>civil</b> claim.'],
  ['The Data Protection Commission', 'It is a regulator. Prosecution belongs to the State.'],
  ['The employer of the suspect', 'An employer may report the matter, but the State brings the case.']]);
MCQ('8A', 'Session 8, slide 3', 'A bank sues a former employee for the money he took. What must the bank show?', [
  ['That its case is more likely true than not', 'Right. That is the balance of probabilities, the civil standard.'],
  ['That its case is true beyond reasonable doubt', 'That is the criminal standard. Suing is civil.'],
  ['That the employee has already been found guilty', 'A civil claim does not need a criminal conviction first.'],
  ['That the employee has a criminal record', 'Past convictions are not the test for a civil claim.']], '“Sues” means civil.');
MCQ('8A', 'Session 8, slide 6', 'A student writes: “Hacking is punished by section 66 of Act 1038.” What is the correction?', [
  ['Cite section 94, unlawful access', 'Right. Section 66 is headed “Sexual extortion”.'],
  ['Cite section 35, which sets security measures', 'Section 35 is about designating CII. The slide corrects this error too.'],
  ['Cite section 31 of Act 843', 'That is a breach-notice duty, not an offence of access.'],
  ['No correction is needed', 'Section 66 is about sexual extortion, so the sentence is wrong.']], '94 is the door.');
MCQ('8A', 'Session 8, slide 7', 'An accountant moves GH¢9,000 from the company’s mobile wallet to his own. Which citation is best?', [
  ['Act 29 s.124, applied by Act 772 s.107', 'Right. It is stealing, and section 107 carries it into electronic conduct.'],
  ['Act 29 s.172', 'That is causing unlawful damage. Nothing was damaged here.'],
  ['Act 1038 s.35', 'That is about CII status.'],
  ['Act 843 s.31', 'That is about notifying a breach of personal data.']], '107 is the bridge; 124 is the offence.');
MCQ('8A', 'Session 8, slide 7', 'Which provision fits an angry contractor who wipes a company’s server on purpose?', [
  ['Act 29 s.172, causing unlawful damage', 'Right. He intentionally damaged or disrupted property.'],
  ['Act 1038 s.67', 'That covers sharing intimate images without consent.'],
  ['Act 1038 s.95', 'That is headed “General penalty”. It is not itself the damage offence.'],
  ['Act 843 s.45', 'That is about where the Data Protection Act applies.']]);
MCQ('8A', 'Session 8, slide 5', 'What is section 35 of Act 1038 used for?', [
  ['Deciding which systems count as critical information infrastructure', 'Right. It is about designation, which means official naming.'],
  ['Punishing people who enter systems without permission', 'That is section 94.'],
  ['Listing the security measures every company must install', 'The lecturer corrects this very mistake on slide 6.'],
  ['Reporting incidents to CERT-GH', 'That is section 39(1).']]);
MCQ('8A', 'Session 8, slide 8', 'What are the two main jobs of the Budapest Convention?', [
  ['Common cybercrime offences and cooperation between states', 'Right. It aligns the laws and helps countries work together.'],
  ['Protecting patents and trade marks across borders', 'Those are intellectual property matters, covered by other treaties and Acts.'],
  ['Setting a 72-hour limit for all data breaches', 'That is the GDPR’s rule.'],
  ['Creating a world court for hackers', 'There is no such court. States prosecute in their own courts and help one another.']]);
MCQ('8A', 'Session 8, slides 5 and 12', 'An ex-partner posts a woman’s private intimate photo online without her consent. Which section is most direct?', [
  ['Act 1038 s.67', 'Right. It covers non-consensual sharing of an intimate image.'],
  ['Act 1038 s.68', 'That covers a <b>threat</b> to distribute. Here the photo was actually shared.'],
  ['Act 1038 s.94', 'That is unlawful access. Nothing says he broke into a system.'],
  ['Act 29 s.124', 'That is stealing.']], '67 shares, 68 threatens.');
MCQ('8B', 'Session 8, slide 12', 'What are the three columns of the consequence matrix?', [
  ['Criminal, civil and regulatory', 'Right. Prosecution, claims by the victim, and duties to official bodies.'],
  ['Moral, ethical and legal', 'Those come from Session 1, on sources of obligation.'],
  ['Effort, reward and risk', 'Those come from Rational Choice Theory in Session 4.'],
  ['People, process and technology', 'A common security phrase, but not the lecturer’s matrix.']]);
MCQ('8B', 'Session 8, slides 5 and 11', 'A power company that is a CII owner discovers an attack at 10:00 on Tuesday. By when must it report?', [
  ['10:00 on Wednesday', 'Right. An incident must be reported within 24 hours of becoming aware.'],
  ['10:00 on Friday', 'That is 72 hours. The 72-hour limit is for audit findings of vulnerabilities.'],
  ['Once the attack is fully investigated', 'The clock starts at awareness, not at the end of the investigation.'],
  ['At the end of the month', 'Far too late. The limit is 24 hours.']], 'Fire: 24. Faulty socket: 72.');
MCQ('8B', 'Session 8, slide 10', 'Which statement describes coordinated disclosure?', [
  ['Report privately, then publish once a fix exists', 'Right. The owner gets time to protect users first.'],
  ['Publish at once so that users can protect themselves', 'This warns attackers too, before any fix exists.'],
  ['Tell nobody, to avoid trouble', 'Then the flaw stays open.'],
  ['Sell the details to the highest bidder', 'That is not disclosure to the owner and may cause great harm.']]);
MCQ('8B', 'Session 8, slide 16', 'What do the slides say about a legal safe harbour for good-faith security researchers in Ghana?', [
  ['It is not confirmed', 'Right. So a researcher should not rely on good intentions.'],
  ['Section 94 of Act 1038 grants it', 'Section 94 is the offence of unlawful access. It gives no protection.'],
  ['It applies to anyone who reports within 24 hours', 'The 24-hour rule is a duty on CII owners, not a shield for finders.'],
  ['It applies only to university students', 'No slide says this.']]);
MCQ('8B', 'Session 8, slides 12 and 13', 'An employee copies client files and then deletes the audit logs. How many separate acts should go into the matrix at least?', [
  ['Two: the copying and the deleting', 'Right. Each act gets its own row, because each has its own provisions.'],
  ['One, because it is a single story', 'One story can hold several acts. Joining them hides one of the offences.'],
  ['None, because employees have authority', 'Being employed does not authorise copying for yourself or wiping logs.'],
  ['One, because deleting logs is not an act', 'Deleting is a clear act. It falls under damage or disruption.']]);
MCQ('8B', 'Session 8, slide 12', 'Client files taken by an employee contain names and phone numbers. What goes in the regulatory column?', [
  ['Breach notice under Act 843 s.31', 'Right. Personal data was taken, so the notice duty is triggered.'],
  ['A claim for return of the files', 'That belongs in the civil column.'],
  ['Act 29 s.124 via Act 772 s.107', 'That belongs in the criminal column.'],
  ['Nothing, because the thief was an insider', 'It does not matter whether the person was inside or outside.']]);
MCQ('8B', 'Session 8, slide 15', 'A disclosure policy says, “Do not access more personal data than proves the flaw.” Which element is this?', [
  ['Limits', 'Right. Limits say what testers must not do.'],
  ['Scope', 'Scope says which systems and people are covered.'],
  ['Recognition', 'Recognition is about crediting the finder.'],
  ['Timelines', 'Timelines are about when you reply and fix.']]);
MCQ('8B', 'Session 8, slide 14', 'Which of these acts is lawful?', [
  ['Patching a server you are authorised to run', 'Right. The key word is “authorised”.'],
  ['Opening a colleague’s mailbox to check if he is well', 'A kind motive does not give authority. This is unlawful access.'],
  ['Testing another company’s site to be helpful', 'Without permission it is still unlawful access, even if you report the flaw.'],
  ['Installing one licensed copy on ten machines', 'That goes beyond the licence, so it breaks the contract and IP rights.']], 'Ask: who gave permission?');
