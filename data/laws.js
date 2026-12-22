/* One table of provisions. The law page, the drill and the mock exam all read from here, so they cannot disagree.
   near = provisions that could also be argued for the same story; the drill never offers those as wrong answers. */
LAW({ id: 'con18', topic: '7A', act: 'Constitution', sec: 'Art. 18(2)', head: 'Privacy of home, property, correspondence and communication', src: 'Session 7, slide 3', near: ['cy94'],
  why: 'Letters and messages are “correspondence and communication”, which Article 18(2) protects unless the law allows the interference and it is necessary.',
  cases: ['A public officer with no legal authority opens and reads {N}’s private letters.', '{N}’s home is searched for documents, with no legal authority and no necessity.'] });
LAW({ id: 'dp3', topic: '7A', act: 'Act 843', sec: 's.3', head: 'Functions of the Data Protection Commission', src: 'Session 7, slide 10', near: ['dp46'],
  why: 'Section 3 gives the Commission its functions: monitor compliance, investigate and decide complaints, and keep the register.',
  cases: ['{N} complains about {O}, and asks which provision lets the Commission investigate and decide the complaint.'] });
LAW({ id: 'dp17', topic: '7A', act: 'Act 843', sec: 'ss.17 to 26', head: 'The eight data protection principles', src: 'Session 7, slide 4; Session 9, slide 6', near: ['dp28', 'dp30', 'dp39', 'dp18'],
  why: 'Sharing or reusing personal data needs a lawful ground and a compatible purpose. Those are principles, found in sections 17 to 26.',
  cases: ['{O} wants to give a list of {D} to a business partner but has no lawful ground.', '{O} collected phone numbers for reminders and now uses them for adverts.', '{O} collects ID numbers “just in case”, without stating a purpose.'] });
LAW({ id: 'dp18', topic: '7B', act: 'Act 843', sec: 's.18(2)', head: 'Foreign data subjects’ data sent to Ghana', src: 'Session 7, slide 9', near: ['dp45', 'dp17'],
  why: 'Foreign data sent to Ghana for processing must also meet the law of the person’s home country.',
  cases: ['A company in Kenya sends its customers’ data to Accra for processing and asks whether Kenyan law still counts.', 'A firm in Togo has its client data processed in Kumasi. The clients want their home law respected.'] });
LAW({ id: 'dp28', topic: '7B', act: 'Act 843', sec: 's.28', head: 'Security measures by the controller', src: 'Session 7, slide 8', near: ['dp17', 'dp30', 'dp31'],
  why: 'Section 28 makes the controller put security measures in place for personal data.',
  cases: ['{O} keeps {D} on a shared computer with no password, and you must name the controller’s duty.'] });
LAW({ id: 'dp30', topic: '7B', act: 'Act 843', sec: 's.30', head: 'Processors must comply with security measures', src: 'Session 7, slide 8', near: ['dp17', 'dp28', 'dp31'],
  why: 'A processor acting for the controller must also comply with the security measures.',
  cases: ['A cloud company stores {D} on behalf of {O} and ignores the agreed security measures.'] });
LAW({ id: 'dp31', topic: '7B', act: 'Act 843', sec: 's.31', head: 'Notification of security compromises', src: 'Session 7, slide 8', near: ['cy39', 'csa72', 'dp28', 'dp30'],
  why: 'When personal data has been compromised, section 31 requires notice. It is a duty to report, not a hacking offence.',
  cases: ['A laptop holding {D} is stolen from {O}, and the manager asks which provision makes them give notice.', '{O} learns that outsiders have copied its {D}. It must now officially inform people.'] });
LAW({ id: 'dp32', topic: '7B', act: 'Act 843', sec: 'ss.32 and 35', head: 'Access to personal data', src: 'Session 7, slide 7', near: ['dp33'],
  why: 'Access is the right to ask what is held about you.',
  cases: ['{N} asks {O} what information it holds about her.', '{N} wants a copy of the personal data {O} keeps on him.'] });
LAW({ id: 'dp33', topic: '7B', act: 'Act 843', sec: 'ss.33 and 44', head: 'Correction of personal data', src: 'Session 7, slide 7', near: ['dp32'],
  why: 'Correction lets a person have wrong data corrected, blocked or erased.',
  cases: ['{O} has recorded the wrong date of birth for {N}, who wants it put right.', '{N} finds a false debt in a file at {O} and wants it erased.'] });
LAW({ id: 'dp39', topic: '7B', act: 'Act 843', sec: 's.39', head: 'Right to prevent processing', src: 'Session 7, slide 7', near: ['dp17', 'dp41'],
  why: 'Section 39 lets a person object to processing that causes them harm.',
  cases: ['The way {O} uses {N}’s data is causing real distress, and {N} wants that use to stop.'] });
LAW({ id: 'dp41', topic: '7B', act: 'Act 843', sec: 's.41', head: 'Rights over automated decision-taking', src: 'Session 7, slide 7', near: ['dp39'],
  why: 'Section 41 is the direct rule on decisions made only by a machine.',
  cases: ['A computer at {O} rejects {N}’s loan with no person involved, and {N} wants to challenge it.', 'Software alone decides that {N} is not admitted to {O}.'] });
LAW({ id: 'dp43', topic: '7B', act: 'Act 843', sec: 's.43', head: 'Compensation for failure to comply', src: 'Session 7, slide 7', near: [],
  why: 'Section 43 lets a person seek compensation when a controller fails to comply.',
  cases: ['{O} broke the data protection rules and {N} lost money. {N} wants to be paid for the loss.'] });
LAW({ id: 'dp45', topic: '7B', act: 'Act 843', sec: 's.45(1)', head: 'Who the Act applies to', src: 'Session 7, slide 9', near: ['dp18', 'dp454'],
  why: 'Section 45(1) covers controllers established in Ghana, using equipment in Ghana, or processing data that originates from Ghana.',
  cases: ['A foreign app company with servers in Tema says Act 843 does not reach it.', 'You must show that {O}, which is established in Ghana, is covered by the Data Protection Act.'] });
LAW({ id: 'dp454', topic: '7B', act: 'Act 843', sec: 's.45(4)', head: 'Transit data is outside the Act', src: 'Session 7, slide 9', near: ['dp45'],
  why: 'Data that only passes through Ghana is outside the Act.',
  cases: ['Data moves from Lagos to Abidjan through a cable in Accra, and nobody in Ghana uses it.'] });
LAW({ id: 'dp46', topic: '7A', act: 'Act 843', sec: 's.46', head: 'The Data Protection Register', src: 'Session 7, slides 4 and 10', near: ['dp3'],
  why: 'Section 46 is about the register of data controllers.',
  cases: ['{N} wants to check whether {O} is on the official list of data controllers.'] });
LAW({ id: 'cy35', topic: '8A', act: 'Act 1038', sec: 's.35', head: 'Designation of critical information infrastructure', src: 'Session 8, slide 5', near: ['cy39', 'csa72'],
  why: 'Section 35 decides which systems are CII. It does not list security measures.',
  cases: ['The authorities want to name the national power grid’s control system as one the country depends on.'] });
LAW({ id: 'cy39', topic: '8B', act: 'Act 1038', sec: 's.39(1)', head: 'Incident reporting within 24 hours', src: 'Session 8, slide 5', near: ['cy35', 'dp31', 'csa72', 'cy94'],
  why: 'A CII owner must report an incident within 24 hours. An actual attack is an incident.',
  cases: ['A CII owner has just discovered an attack on its live system and must report it quickly.'] });
LAW({ id: 'csa72', topic: '8B', act: 'CSA directive', sec: 's.5.3(d)', head: 'CII audit findings reported within 72 hours', src: 'Session 8, slide 10', near: ['cy35', 'cy39', 'dp31'],
  why: 'An audit that finds a weakness in CII has a 72-hour limit. The 24-hour limit is for incidents.',
  cases: ['An audit of a CII system finds an unpatched flaw. There is no sign of any attack.'] });
LAW({ id: 'cy66', topic: '8A', act: 'Act 1038', sec: 's.66', head: 'Sexual extortion', src: 'Session 8, slides 5 and 17', near: ['cy67', 'cy68'],
  why: 'Threatening to share images in order to demand money or favours is sexual extortion.',
  cases: ['A man demands GH¢2,000 from {N}, using her private images as pressure.'] });
LAW({ id: 'cy67', topic: '9B', act: 'Act 1038', sec: 's.67', head: 'Non-consensual sharing of intimate image', src: 'Session 8, slide 5; Session 9, slide 8', near: ['cy66', 'cy68', 'cy87'],
  why: 'The image was actually shared without consent. That is section 67.',
  cases: ['{N}’s private intimate photo is posted in a group chat without consent.', 'A sexual deepfake of {N} is shared online without consent.'] });
LAW({ id: 'cy68', topic: '9B', act: 'Act 1038', sec: 's.68', head: 'Threat to distribute prohibited intimate image', src: 'Session 8, slide 5; Session 9, slide 8', near: ['cy66', 'cy67'],
  why: 'Nothing has been shared yet. The wrong is the threat, which is section 68.',
  cases: ['After a quarrel, a man tells {N} he will publish her intimate photos. He has not done it yet.'] });
LAW({ id: 'cy87', topic: '9B', act: 'Act 1038', sec: 's.87', head: 'Blocking, filtering and taking down of illegal content', src: 'Session 9, slide 19', near: ['cy67'],
  why: 'Section 87 is the remedy for getting illegal content removed.',
  cases: ['Illegal content about {N} is spreading online, and she asks which provision deals with having it taken down.'] });
LAW({ id: 'cy94', topic: '8A', act: 'Act 1038', sec: 's.94', head: 'Unlawful access', src: 'Session 8, slides 5 and 6', near: ['con18', 'cy39', 'cd172'],
  why: 'Going into a system or account without authority is unlawful access, whatever the motive.',
  cases: ['{A} at {O} opens a colleague’s mailbox without authority.', '{A} tests the login page of {O} without permission and finds a flaw.', '{A} uses a stolen password to look at {D}.'] });
LAW({ id: 'st107', topic: '8A', act: 'Act 772', sec: 's.107 with Act 29 s.124', head: 'Stealing, applied to electronic conduct', src: 'Session 8, slide 7', near: [],
  why: 'Section 107 of Act 772 applies the stealing offence in Act 29 s.124 to electronic conduct.',
  cases: ['{A} moves GH¢9,000 from the mobile wallet of {O} into his own.', '{A} electronically takes money that belongs to {O}.'] });
LAW({ id: 'cd172', topic: '8A', act: 'Act 29', sec: 's.172', head: 'Causing unlawful damage', src: 'Session 8, slide 7', near: ['cy94'],
  why: 'Intentionally damaging or disrupting a system is causing unlawful damage.',
  cases: ['{A} wipes a server at {O} on purpose after a quarrel.', '{A} smashes the company’s laptops at {O}.', '{A} deletes the audit logs at {O} so that nobody can trace what happened.'] });
