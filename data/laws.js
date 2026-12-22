/* One table of provisions. The law page, the drill and the mock exam all read from here, so they cannot disagree.
   near = provisions that could also be argued for the same story; the drill never offers those as wrong answers. */
LAW({ id: 'con18', topic: '7A', act: 'Constitution', sec: 'Art. 18(2)', head: 'Privacy of home, property, correspondence and communication', src: 'Session 7, slide 3', near: ['cy94'],
  why: 'Letters and messages are “correspondence and communication”, which Article 18(2) protects unless the law allows the interference and it is necessary.',
  cases: ['A public officer with no legal authority opens and reads {N}’s private letters.', '{N}’s home is searched for documents, with no legal authority and no necessity.'] });
LAW({ id: 'dp3', topic: '7A', act: 'Act 843', sec: 's.3', head: 'Functions of the Data Protection Commission', src: 'Session 7, slide 10', near: ['dp46', 'dp1', 'dp75'],
  why: 'Section 3 gives the Commission its functions: monitor compliance, investigate and decide complaints, and keep the register.',
  cases: ['{N} complains about {O}, and asks which provision lets the Commission investigate and decide the complaint.'] });
LAW({ id: 'dp17', topic: '7A', act: 'Act 843', sec: 'ss.17 to 26', head: 'The eight data protection principles', src: 'Session 7, slide 4; Session 9, slide 6', near: ['dp20', 'dp37', 'dp28', 'dp30', 'dp39', 'dp18'],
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
LAW({ id: 'dp39', topic: '7B', act: 'Act 843', sec: 's.39', head: 'Right to prevent processing', src: 'Session 7, slide 7', near: ['dp20', 'dp17', 'dp41'],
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
LAW({ id: 'st107', topic: '8A', act: 'Act 772', sec: 's.107 with Act 29 s.124', head: 'Stealing, applied to electronic conduct', src: 'Session 8, slide 7', near: ['cr5'],
  why: 'Section 107 of Act 772 applies the stealing offence in Act 29 s.124 to electronic conduct.',
  cases: ['{A} moves GH¢9,000 from the mobile wallet of {O} into his own.', '{A} electronically takes money that belongs to {O}.'] });
LAW({ id: 'cd172', topic: '8A', act: 'Act 29', sec: 's.172', head: 'Causing unlawful damage', src: 'Session 8, slide 7', near: ['cy94'],
  why: 'Intentionally damaging or disrupting a system is causing unlawful damage.',
  cases: ['{A} wipes a server at {O} on purpose after a quarrel.', '{A} smashes the company’s laptops at {O}.', '{A} deletes the audit logs at {O} so that nobody can trace what happened.'] });
LAW({ id: 'dp1', topic: '12C', act: 'Act 843', sec: 's.1', head: 'Establishment of the Data Protection Commission', src: 'Session 12, slide 15', near: ['dp3'],
  why: 'Section 1 creates the Commission. Section 3 lists what it does.',
  cases: ['You must cite the section that creates the Data Protection Commission.'] });
LAW({ id: 'dp20', topic: '12C', act: 'Act 843', sec: 's.20(2)', head: 'Consent, justification and objection', src: 'Session 12, slides 12 and 13', near: ['dp17', 'dp39'],
  why: 'A person may object to the processing of their personal data.',
  cases: ['{N} tells {O}, “I object to the way you process my data.”', '{O} relied on consent, but {N} now objects to the processing.'] });
LAW({ id: 'dp37', topic: '12C', act: 'Act 843', sec: 's.37', head: 'Processing of special personal data prohibited', src: 'Session 11, slide 20; Session 12, slide 12', near: ['dp17'],
  why: 'Health, beliefs and similar data are special personal data. They need strict limits.',
  cases: ['{O} feeds the health records of its customers into an advertising model.', '{O} wants to record the religious beliefs of everyone who applies.', 'A model uses the HIV status of patients without any justification.'] });
LAW({ id: 'dp75', topic: '12C', act: 'Act 843', sec: 's.75', head: 'Enforcement notice', src: 'Session 12, slide 15', near: ['dp3'],
  why: 'With an enforcement notice, the Commission can require a controller to act or to stop.',
  cases: ['The Commission orders {O} to stop a form of processing that breaks Act 843.', 'After an investigation, the Commission formally requires {O} to change how it handles {D}.'] });
LAW({ id: 'dp95', topic: '12C', act: 'Act 843', sec: 's.95', head: 'General penalty', src: 'Session 12, slide 15', near: [],
  why: 'Section 95 sets the general penalty. The slide says that the amounts must be checked, so none is given here.',
  cases: ['A duty in Act 843 was broken, no special penalty is named for it, and you must cite the general one.'] });
LAW({ id: 'cr1', topic: '10A', act: 'Act 690', sec: 's.1(1)(h)', head: 'Computer software can have copyright', src: 'Session 10, slide 4', near: ['cr5'],
  why: 'Section 1(1)(h) puts computer software on the list of protected works. Section 76 counts it as a literary work.',
  cases: ['{N} wrote a program last week and asks whether copyright covers software at all.', 'A lawyer says that only books and songs can have copyright, and not computer programs.'] });
LAW({ id: 'cr5', topic: '10A', act: 'Act 690', sec: 's.5(a)', head: 'Exclusive right to reproduce the work', src: 'Session 10, slide 4', near: ['cr1', 'st107'],
  why: 'Only the owner may make copies of the work, or allow others to do so.',
  cases: ['A rival makes copies of the source code of {N} and sells them.', 'Someone at {O} copies a program by {N} line by line, without permission.'] });
LAW({ id: 'cr12', topic: '10A', act: 'Act 690', sec: 's.12', head: 'Copyright lasts for the author’s life plus 70 years', src: 'Session 10, slides 3 and 4', near: [],
  why: 'The right does not die with the author. It lasts 70 years more.',
  cases: ['{N} died five years ago, and a publisher says that the copyright in the program is dead too.', 'Thirty years after a programmer’s death, the family asks whether the program is still protected.'] });
LAW({ id: 'pa1', topic: '10A', act: 'Act 657', sec: 's.1', head: 'Meaning of invention', src: 'Session 10, slide 5', near: ['pa2'],
  why: 'An invention is an idea that gives a practical solution to a technical problem. It may be a product or a process.',
  cases: ['{N} has found a technical way to halve the power that a phone uses, and asks whether it counts as an invention.', 'You must show that a new water-cleaning process gives a practical solution to a technical problem.'] });
LAW({ id: 'pa2', topic: '10A', act: 'Act 657', sec: 's.2(b)', head: 'Business methods, mental acts and games are excluded', src: 'Session 10, slide 5', near: ['pa1'],
  why: 'Methods of doing business, purely mental acts and games can never be patented.',
  cases: ['{N} wants a patent for a new way to run a savings club.', '{O} asks for a patent on its loyalty-points scheme.', '{N} wants a patent on the rules of a new board game.'] });
LAW({ id: 'pa12', topic: '10A', act: 'Act 657', sec: 's.12(1)', head: 'A patent lasts 20 years from filing', src: 'Session 10, slides 3 and 5', near: [],
  why: 'Count 20 years from the filing date, and not from the day of the invention.',
  cases: ['A patent was filed 21 years ago, and {N} asks whether it can still stop others.', '{O} holds a patent and asks how many years after filing it will end.'] });
LAW({ id: 'tm1', topic: '10A', act: 'Act 664', sec: 's.1', head: 'Meaning of trade mark', src: 'Session 10, slide 6', near: [],
  why: 'A trade mark is any sign that distinguishes the goods or services of one undertaking from those of others.',
  cases: ['{N} asks what kind of sign can be protected as the brand of a delivery app.', 'You must decide whether a drawing of a lion can distinguish the services of {O} from those of others.'] });
LAW({ id: 'tm10', topic: '10A', act: 'Act 664', sec: 's.10', head: 'Registration of a mark runs for 10 years', src: 'Session 10, slides 3 and 6', near: ['tm11'],
  why: 'The registration of a trade mark lasts for 10 years.',
  cases: ['{N} has just registered a brand name and asks how long this registration lasts.'] });
LAW({ id: 'tm11', topic: '10A', act: 'Act 664', sec: 's.11', head: 'Renewal of a trade mark', src: 'Session 10, slides 3 and 6', near: ['tm10'],
  why: 'A mark must be renewed to stay in force.',
  cases: ['A brand name was registered almost ten years ago, and {O} wants to keep it in force.'] });
