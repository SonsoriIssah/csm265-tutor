TOPIC({ id: '10A', session: 10, title: 'Copyright, patents and trade marks', mins: 30,
  goal: 'Say which right protects an app’s code, its method, its name and its data, and name the Act for each.',
  sections: [
    { h: 'Start here: what can you own in an app?', src: 'Session 10, slides 3 and 7', body: `
<p>You build a delivery app. The phone in your hand is a thing that you can touch, and you own it because you bought it. But the code, the clever route-finding method and the name “ZoomKenkey” are not things. They came from your mind. <b>[[Intellectual property]]</b> (IP) is the set of rights that let you own such creations.</p>
<p>There is no single right for a whole app. Each part has its own right, its own Act and its own time limit:</p>
${T(['Right', 'Protects', 'Act', 'How long'], [
  ['<b>[[Copyright]]</b>', 'Original works. Software counts as a literary work', 'Act 690', 'Life of the author + 70 years (s.12)'],
  ['<b>[[Patent]]</b>', 'Technical inventions: products or processes', 'Act 657', '20 years from filing (s.12(1))'],
  ['<b>[[Trade mark]]</b>', 'Signs that distinguish goods or services', 'Act 664', '10 years, renewable (ss.10 and 11)']])}
<p><b>Memory line:</b> copyright protects how you <b>wrote</b> it. A patent protects how it <b>works</b>. A trade mark protects what you <b>call</b> it.</p>` },
    { h: 'Copyright: the code you write', src: 'Session 10, slides 4 and 18', body: `
<p>Copyright begins <b>as soon as you create the work</b>. You do not need a form or a fee.</p>
<ul><li>A computer program is a <b>[[literary work]]</b>, like a novel (s.1(1)(h), and the definition in s.76).</li><li>The owner has the <b>exclusive</b> right to reproduce it in any form (s.5(a)). “Exclusive” means that nobody else may do it without permission.</li><li>It lasts for the author’s life plus 70 years (s.12).</li></ul>
<p>Copyright protects the <b>expression</b>, not the <b>idea</b>. Think of jollof. If you write a recipe in your own words, nobody may photocopy your page. But anyone may cook jollof, and write a recipe for it in new words. In the same way, a rival may build another delivery app. The rival may not copy your code.</p>
<p><b>[[Moral rights]]</b> are personal rights of the author: <b>paternity</b> (being named as the author) and <b>integrity</b> (no harmful tampering with the work).</p>
${ADDED('These points were read in the text of Act 690 on WIPO Lex, the law library of the World Intellectual Property Organization. <b>Section 2</b> says that ideas, concepts, procedures and methods are not covered. <b>Section 7</b>: if no contract says otherwise, the economic right goes to the employer, or to the person who ordered the work. <b>Section 13</b>: if a company owns the copyright, it lasts 70 years from the date when the work was made or first published, whichever is later. “Life plus 70” is for a human author. <b>Section 9(1)</b>: a transfer of copyright does not include the moral rights.')}` },
    { h: 'Patents: the invention', src: 'Session 10, slide 5', body: `
<p>An <b>[[invention]]</b> is an idea that gives a practical solution to a technical problem (s.1(2)). It may be a product or a process (s.1(3)). A process is a way of doing something.</p>
<p>Some things can never be patented. The slide names three (s.2(b)): methods of doing <b>business</b>, purely <b>mental</b> acts, and <b>games</b>. So a new savings-club scheme cannot be patented, however clever it is.</p>
<p>Is software excluded? The slide says that it is not <b>expressly</b> excluded, which means that the Act does not name it in the list. So everything depends on the <b>technical effect</b>. Code that makes a phone’s battery last longer solves a technical problem. Code that only sorts invoices by a business rule does not.</p>
${ADDED('The text of Act 657 on WIPO Lex has one more exclusion that matters to you. <b>Section 2(a)</b> excludes discoveries, scientific theories and <b>mathematical methods</b>. So a pure formula is out. An algorithm needs a technical use before a patent is possible. Section 12(2) adds that the owner must pay a fee every year to keep the patent alive.')}` },
    { h: 'Trade marks: the name and the logo', src: 'Session 10, slides 6 and 18', body: `
<p>A trade mark is any sign that distinguishes one business’s goods or services from another’s (s.1). When you see a certain red-and-white logo, you know which drink is in the bottle before you read a word. That is a trade mark at work.</p>
<ul><li>Registration runs for <b>10 years</b> (s.10).</li><li>You must <b>renew</b> it to keep it in force (s.11).</li><li>It protects the <b>name and logo</b> of an app. It does not protect the code.</li></ul>
<p>The slide’s advice is to register a mark <b>before</b> you launch the name. If you launch first, you may find that somebody else already owns it.</p>
${ADDED('Section 9 of Act 664, read on WIPO Lex, says that nobody else may use a registered mark for the goods or services it was registered for, unless the owner agrees. The owner can take an infringer to court. An <b>infringer</b> is a person who breaks someone’s right. Section 11 allows renewal for ten years at a time.')}` },
    { h: 'Which right protects which part?', src: 'Session 10, slide 7', body: `
${T(['Part of the app', 'Likely right', 'Careful'], [
  ['Source code', 'Copyright (Act 690)', 'Protects the expression, not the idea behind it'],
  ['An algorithm', 'Patent (Act 657), if technical and new', 'Not possible if it is only a business method (s.2(b))'],
  ['App or product name', 'Trade mark (Act 664)', 'It must distinguish your goods or services'],
  ['Logo', 'Trade mark, and copyright in the artwork', 'Register the mark to enforce it'],
  ['Dataset', 'Contract and data protection law', 'Check whether the selection of data has its own copyright']])}
<p>An <b>algorithm</b> is a step-by-step method for solving a problem. A <b>dataset</b> is a collection of data. Notice that the logo has <b>two</b> rights at once. That is normal: one thing can be a drawing and a sign.</p>
${ADDED('The note about datasets has a basis in the Act. In the text of section 76 of Act 690, “literary work” includes a database, if the <b>selection or arrangement</b> of its contents is an intellectual creation. A plain list of phone numbers would hardly qualify.')}` }
  ] });
TERMS('10A', [
  ['Intellectual property', 'Rights that let people own creations of the mind. Shortened to IP.', 'Added. The slides use the term without defining it.'],
  ['Copyright', 'The exclusive right to copy and use an original work (Act 690).'],
  ['Moral rights', 'The author’s rights of recognition (paternity) and integrity in the work.'],
  ['Literary work', 'A written work, including computer programs (Act 690 s.76).'],
  ['Exclusive reproduction', 'The owner’s right to make copies of the work (Act 690 s.5(a)).'],
  ['Patent', 'A right to exclude others from a technical invention (Act 657).'],
  ['Invention', 'A practical solution to a technical problem (Act 657 s.1(2)).'],
  ['Trade mark', 'A sign that distinguishes goods or services (Act 664).'],
  ['Registration', 'The formal recording of a right or an agreement with an authority.']
]);
TOPIC({ id: '10B', session: 10, title: 'Open-source licences and the licence audit', mins: 30,
  goal: 'Place any licence in its family, spot a combination that breaks, and audit a project in five steps.',
  sections: [
    { h: 'Free to use does not mean free of rules', src: 'Session 10, slides 8 and 18', body: `
<p>Your neighbour lends you his car. “Use it, but fill the tank, and do not smoke in it.” The car costs you nothing, but there are conditions. Open-source code is the same. <b>Open source</b> means that the owner lets everybody read, use and change the code, under a licence. Each licence has conditions.</p>
<p>A <b>[[dependency]]</b> is a library or component that your code relies on. Every dependency brings a licence that you must obey, and some licences cannot be combined.</p>` },
    { h: 'Three families', src: 'Session 10, slide 8', body: `
${T(['Family', 'Examples', 'What it requires', 'Compatibility (FSF)'], [
  ['<b>[[Permissive|Permissive licence]]</b>', 'MIT, BSD, Apache 2.0', 'Keep the notices. No duty to open your own code', 'Apache 2.0 fits with GPLv3'],
  ['<b>Weak [[copyleft]]</b>', 'LGPL', 'Changes to the library itself stay open', 'Check the licence text'],
  ['<b>Strong [[copyleft]]</b>', 'GPLv2, GPLv3', 'Derivatives that you distribute are released on the same terms', 'Apache 2.0 does not fit with GPLv2']])}
<p>The <b>FSF</b> is the Free Software Foundation, which wrote the GPL and publishes a list of compatible licences. A <b>[[derivative work]]</b> is new work based on existing code. To <b>distribute</b> is to give copies to others.</p>
<p><b>Picture it.</b> Permissive: “Take my recipe, and mention my name.” Weak copyleft: “If you improve <b>my sauce</b>, share the sauce. The rest of your menu is yours.” Strong copyleft: “If you sell a meal cooked with my recipe, share the recipe for the <b>whole meal</b>.”</p>` },
    { h: 'Traps: which code can go where?', src: 'Session 10, slide 9', body: `
<p>A <b>[[compatibility trap]]</b> is a pair of licences that cannot legally be distributed together.</p>
${T(['Trap', 'Why it breaks', 'Fix'], [
  ['Apache 2.0 code in a GPLv2 project', 'FSF lists Apache 2.0 as incompatible with GPLv2', 'Move to GPLv3, or replace the component'],
  ['Original BSD code in a GPLv2 project', 'FSF lists original BSD as incompatible with GPLv2', 'Check the version; replace it if needed'],
  ['GPL code in a closed product', 'Distributing it triggers the duty to share source', 'Separate the code, or change the licence'],
  ['A licence that changes between versions', 'A newer release may have new terms', 'Pin the version; record the licence of each'],
  ['Code with no licence', 'You have no permission to reuse it', 'Ask for permission, or replace it']])}
<p>To <b>pin</b> a version is to fix the exact version that you use, so that an update cannot change it quietly. The last trap surprises most students: <b>no licence does not mean “free for all”</b>. Copyright begins at creation, so silence means “no”.</p>
${FIGS.licences}
<p class="small muted">This diagram was drawn for this site from slides 8 and 9.</p>
${ADDED('The FSF list, on the GNU website, also says that the MIT (Expat) licence and the <b>modified</b> BSD licence are compatible with the GPL. The original BSD licence is the problem, because of its advertising clause. Also, moving a project to GPLv3 is easy only if its files say “GPLv2 <b>or later</b>”. If they say “GPLv2 only”, all the copyright holders must agree.')}` },
    { h: 'The licence audit in five steps', src: 'Session 10, slide 10', body: `
<p>An <b>audit</b> is a careful check with a written record. A <b>repository</b> is the place where a project’s code is stored.</p>
${T(['Step', 'What you do', 'What you have at the end'], [
  ['1', 'List all dependencies and copied code, including transitive ones', 'An inventory (a full list)'],
  ['2', 'Identify the licence of each item, from its licence file and notices', 'A licence per item'],
  ['3', 'List the obligations: notices, attribution, source offers', 'An obligations list'],
  ['4', 'Check each licence against the project’s own licence', 'A compatibility report'],
  ['5', 'Decide to keep, replace or re-license, and record it', 'A [[decision log]]']])}
<p>A <b>transitive</b> dependency is a library that your library needs. You never chose it, but it is in your product. <b>[[Attribution]]</b> means crediting the original author as the licence requires.</p>
<p><b>Memory line:</b> <b>L</b>ist, <b>I</b>dentify, <b>O</b>bligations, <b>C</b>heck, <b>D</b>ecide: “<b>L</b>ions <b>I</b>n <b>O</b>ur <b>C</b>ity <b>D</b>ance”.</p>` }
  ] });
TERMS('10B', [
  ['Permissive licence', 'A licence that allows reuse with few conditions, such as MIT.'],
  ['Copyleft', 'A licence rule that derivatives must be shared on the same terms.'],
  ['Compatibility trap', 'Licences that cannot legally be distributed together.'],
  ['Dependency', 'A library or component that your code relies on.'],
  ['Licence obligation', 'A duty that the licence places on the user, such as keeping a notice.'],
  ['Attribution', 'Crediting the original author as the licence requires.'],
  ['Derivative work', 'New work based on, or modifying, existing code.'],
  ['Decision log', 'A record of how licence issues were settled.']
]);
TOPIC({ id: '10C', session: 10, title: 'Contracts and redlining', mins: 25,
  goal: 'Name what makes a contract enforceable, and repair a bad clause in a development contract.',
  sections: [
    { h: 'Why you need a contract as well', src: 'Session 10, slide 12', body: `
<p>IP law gives you a starting point. It says that code is protected. It does not say who fixes bugs in June, who may resell the app, or who pays if it loses a client’s data. A <b>contract</b> decides three things: who <b>owns</b>, who may <b>use</b>, and who <b>pays</b> when things go wrong.</p>
<p>A contract can be enforced in court only if it has these elements:</p>
${T(['Element', 'In simple words'], [
  ['Offer and acceptance', '“I will build it for GH¢5,000.” “Agreed.”'],
  ['[[Consideration]]', 'Each side gives something of value, such as money for work'],
  ['Capacity', 'Both sides are able in law to make a contract. A child usually is not'],
  ['Genuine consent', 'Nobody was forced or tricked'],
  ['A legal purpose', 'The work itself is lawful'],
  ['Writing, where required', 'Some contracts must be on paper']])}
<p>A term may be <b>express</b> (said or written) or <b>implied</b> (not said, but understood). A contract may be <b>valid</b> (good), <b>voidable</b> (one side may cancel it, for example because it was tricked) or <b>void</b> (it never counted at all).</p>
<p>Some liabilities, such as fraud, usually cannot be excluded or limited by a contract. Check the <b>[[governing law]]</b>, which is the law that decides what the contract means.</p>
${ADDED('The short explanations of the elements, and of express, implied, voidable and void, are this site’s. The slide only lists the words. In Act 690, <b>section 9(4)</b> gives one example of “writing where required”: an assignment (transfer) of copyright must be in writing and signed by the owner.')}` },
    { h: 'What to look for: seven clauses', src: 'Session 10, slide 13', body: `
<p>To <b>[[redline]]</b> is to mark your changes on a draft contract, so that the other side sees exactly what you want to change. The name comes from the red pen.</p>
${T(['Clause', 'What to look for', 'Which way to push'], [
  ['Ownership', 'Who owns the bespoke code', 'Client owns the deliverables, or the developer licenses them'],
  ['Pre-existing tools', 'The developer’s own libraries', 'Developer keeps ownership and grants a licence'],
  ['Licence scope', 'Who may use, copy or modify', 'Name the permitted uses and any sublicensing'],
  ['Warranties', 'What the developer promises', 'Limit to stated functions and a stated period'],
  ['Liability cap', 'The most that can be payable', 'A cap, with carve-outs for liabilities that cannot be excluded'],
  ['Confidentiality', 'Protection of data and code', 'Survives termination, for a defined period'],
  ['Termination', 'Return of code and data', 'Return or deletion within a stated time']])}
<p><b>Words to know:</b> <b>deliverables</b> are what the developer hands over. A <b>[[warranty]]</b> is a promise about how something will perform. A <b>liability cap</b> is a limit on what a party must pay if things go wrong. A <b>carve-out</b> is an exception. A <b>sublicence</b> is permission passed on by someone who has a licence.</p>` },
    { h: 'Background and foreground', src: 'Session 10, slides 13 and 20', body: `
<p>A carpenter comes with his own hammer and builds you a table. You keep the table. He takes his hammer home. In a software project, the hammer is <b>[[background IP]]</b>: what each side brings to the project. The table is <b>[[foreground IP]]</b>: what is created during the project.</p>
<p>Most ownership quarrels come from mixing these two. A fair clause says: the client gets the foreground, the developer keeps the background, and the client gets a licence to use the background inside the product.</p>` }
  ] });
TERMS('10C', [
  ['Consideration', 'Something of value that each side gives under a contract.', 'Added. The slides list the word without defining it.'],
  ['Redline', 'Marked-up changes to a draft contract.'],
  ['Warranty', 'A promise about how something will perform.'],
  ['Limitation of liability', 'A cap on what a party must pay if things go wrong.'],
  ['Governing law', 'The law that decides a contract’s meaning and disputes.'],
  ['Background IP', 'Ownership of what each party brings to a project.'],
  ['Foreground IP', 'Ownership of what is created during a project.']
]);
TOPIC({ id: '10D', session: 10, title: 'Technology transfer and hackathon agreements', mins: 25,
  goal: 'Explain why a technology transfer agreement must be registered, and settle who owns hackathon work before the prize.',
  sections: [
    { h: 'Bringing technology into Ghana', src: 'Session 10, slides 14 and 18', body: `
<p>A Ghanaian bank signs with a foreign company for a payment system, support and training. This is a <b>[[technology transfer agreement]]</b> (TTA): a contract for supplying technology. In Ghana it is not enough for the two sides to sign. The agreement must be reviewed and registered by the <b>Ghana Investment Promotion Authority</b> (GIPA).</p>
<p>The slide names two instruments: the Technology Transfer Regulations, 1992 (<b>L.I. 1547</b>) and the GIPA Act, 2026 (<b>Act 1173</b>). It tells you to confirm which one is current, and to check the registration period and the renewal rules. If an agreement is not registered, it may not be enforceable. <b>Enforceable</b> means that a court will make people keep it.</p>
${ADDED('The slides give no length of registration, although a practice question asks for it. A guide to the new Act by the law firm ENS Africa (2026) says: a registered agreement is valid for <b>5 years</b> and must be renewed every 5 years. Before, L.I. 1547 allowed up to 10 years. It also says that an agreement counts as a TTA if it lasts at least 12 months, and that an unregistered TTA is <b>not</b> legally enforceable. The text of Act 1173 itself was not read for this site. Ask your lecturer which figure to use.')}` },
    { h: 'The hackathon IP stack', src: 'Session 10, slide 16', body: `
<p>A <b>hackathon</b> is a short event where teams build something quickly and compete for a prize. The project looks like one thing. In fact, it is five layers, and each layer has its own owner and its own risk.</p>
${T(['Layer', 'Typical IP', 'Risk', 'Control'], [
  ['Pre-existing code and libraries', 'Third-party licences', 'Incompatible or unlicensed code', 'Licence audit before the event'],
  ['Code written during the event', 'Copyright; ownership set by the terms', 'Unclear owner: team or organiser?', 'A clear ownership clause'],
  ['Ideas and prototypes', 'Usually unprotected, unless patentable', 'Told to others before filing', 'A confidentiality clause'],
  ['App or brand name', 'Trade mark', 'Name clash', 'Search the register first'],
  ['Data supplied or used', 'Data protection law; contract', 'Use beyond consent or purpose', 'Data-use terms']])}
<p><b>Filing</b> means sending in a patent application. If you show an invention to the public first, a patent may no longer be possible, because the invention must be new.</p>` },
    { h: 'The hackathon agreement: seven clauses', src: 'Session 10, slides 16 and 17', body: `
<p>A <b>[[hackathon agreement]]</b> is a contract that settles the IP for an event’s entries. Settle it <b>before</b> the prize is awarded. After the prize there is money on the table, and friends start to disagree.</p>
${T(['Clause', 'What it must say', 'Suggested content'], [
  ['Ownership of team code', 'Who owns it', 'Stays with the team, unless transferred in writing'],
  ['Licence to organiser', 'Scope and duration', 'To judge, display and promote the entry'],
  ['Pre-existing materials', 'Who owns them', 'Owner keeps them; a licence is needed to use them'],
  ['Open-source declaration', 'Licences used', 'List each licence and its family'],
  ['Data use', 'Which data, and under what consent', 'Only data supplied for the event'],
  ['Prize and IP', 'Whether the prize moves any rights', 'State it expressly'],
  ['Confidentiality', 'Ideas and prototypes', 'Until launch or public release']])}
<p>“State it expressly” means: write one plain sentence, so that nobody has to guess. For example: “Winning a prize does not transfer any rights to the organiser.”</p>` }
  ] });
TERMS('10D', [
  ['Technology transfer agreement', 'A contract for supplying technology, registered with GIPA. Shortened to TTA.'],
  ['Hackathon agreement', 'A contract settling the IP for an event’s entries.']
]);

MCQ('10A', 'Session 10, slide 4', 'When does copyright in your code begin?', [
  ['As soon as you create the work', 'Right. No form and no fee are needed.'],
  ['When you register it with an authority', 'Registration belongs to trade marks. Copyright is automatic.'],
  ['When you publish it on the internet', 'Publishing is not needed. An unpublished program is protected too.'],
  ['When a customer buys it', 'A sale does not create the right.']]);
MCQ('10A', 'Session 10, slide 4', 'A rival studies your app and writes its own code with the same features. What does copyright say?', [
  ['Your code was not copied, so copyright is not broken', 'Right. Copyright protects the expression, not the idea or method.'],
  ['The rival has copied your literary work and must stop at once', 'The rival wrote new code. Only copying the code itself would break s.5(a).'],
  ['The rival must pay you for 20 years', 'Twenty years is the term of a patent, not a copyright rule.'],
  ['The rival must give you its source code', 'That sounds like copyleft, which is a licence condition.']], 'Expression, not idea.');
MCQ('10A', 'Session 10, slide 5', 'Which of these can never be patented, because of section 2(b) of Act 657?', [
  ['A new way of running a savings club', 'Right. It is a method of doing business.'],
  ['A battery that charges in one minute', 'It solves a technical problem, so it may be an invention.'],
  ['A process that cleans water with sunlight', 'A process can be an invention (s.1(3)).'],
  ['A chip that uses half as much power', 'It is a technical product, so it is not excluded.']]);
MCQ('10A', 'Session 10, slide 5', 'What does the slide say about patents for software in Ghana?', [
  ['Not expressly excluded; it depends on the technical effect', 'Right. The slide adds that you should check current decisions.'],
  ['Always possible, because software is a literary work', '“Literary work” is a copyright idea.'],
  ['Never possible, because the Act names software in its list', 'The slide says that software is not expressly excluded.'],
  ['Possible only after the author has died', 'The author’s life matters for copyright, not for patents.']]);
MCQ('10A', 'Session 10, slides 3 and 6', 'How long does a trade mark registration run before renewal?', [
  ['10 years', 'Right. Sections 10 and 11 of Act 664.'],
  ['20 years', 'That is the term of a patent.'],
  ['70 years', 'Seventy years belongs to copyright.'],
  ['The life of the owner', 'A company has no life span like a person’s. The term is fixed.']]);
MCQ('10A', 'Session 10, slide 7', 'Which asset is protected by two rights at the same time, according to the slide?', [
  ['A logo', 'Right. It is a trade mark, and there is copyright in the artwork.'],
  ['Source code', 'The slide lists copyright only.'],
  ['An app name', 'The slide lists the trade mark only.'],
  ['A dataset', 'The slide points to contract and data protection law instead.']]);
MCQ('10A', 'Session 10, slide 4', 'A company deletes the programmer’s name from her code and says that somebody else wrote it. Which right is attacked?', [
  ['Paternity, one of the moral rights', 'Right. Paternity is the right to be recognised as the author.'],
  ['Integrity, one of the moral rights', 'Integrity is about tampering with the work itself.'],
  ['The patent on the program', 'Nothing in the story concerns an invention.'],
  ['The trade mark in her name', 'Her name here shows who wrote the code. It is not a brand.']]);
MCQ('10A', 'Session 10, slide 3', 'Which pair matches an Act with what it protects?', [
  ['Act 657 and technical inventions', 'Right. Act 657 is the Patents Act, 2003.'],
  ['Act 690 and app names', 'Act 690 is the Copyright Act. Names come under Act 664.'],
  ['Act 664 and source code', 'Act 664 is the Trade Marks Act. Code comes under Act 690.'],
  ['Act 843 and new machines', 'Act 843 is the Data Protection Act.']], '690 write, 657 work, 664 name.');
MCQ('10B', 'Session 10, slide 8', 'What does a permissive licence such as MIT ask of you?', [
  ['Keep the notices', 'Right. You have no duty to open your own code.'],
  ['Release your whole product as open source', 'That is the strong copyleft condition.'],
  ['Pay the author every year', 'The slide lists no payment.'],
  ['Never use the code in a product that you sell', 'Permissive licences allow this.']]);
MCQ('10B', 'Session 10, slide 8', 'You change a library that has the LGPL, and use it in your own closed app. What must stay open?', [
  ['Your changes to the library itself', 'Right. That is weak copyleft.'],
  ['The whole app and all its files', 'That would be strong copyleft, such as the GPL.'],
  ['Nothing, if you mention the author', 'That is closer to a permissive licence.'],
  ['Only the logo of the library', 'A logo is a trade mark matter.']]);
MCQ('10B', 'Session 10, slide 9', 'You find useful code on a blog, with no licence. What may you do?', [
  ['Ask for permission, or replace it', 'Right. No licence means no permission.'],
  ['Use it freely, because it is public', 'Public does not mean free. Copyright began when it was written.'],
  ['Use it if you change the variable names', 'It would still be a derivative of somebody’s work.'],
  ['Use it, because no licence means public domain', 'The slide says the opposite: no licence, no permission.']], 'Silence means no.');
MCQ('10B', 'Session 10, slide 9', 'Why does Apache 2.0 code cause a problem in a GPLv2 project?', [
  ['The FSF lists the two licences as incompatible', 'Right. The fixes are GPLv3 or another component.'],
  ['Apache 2.0 forbids any use in open-source projects', 'It is a permissive open-source licence.'],
  ['GPLv2 has no conditions, so it cannot be mixed', 'GPLv2 has strong conditions.'],
  ['Apache 2.0 code is never free of charge', 'Price is not the problem.']]);
MCQ('10B', 'Session 10, slide 10', 'What is the output of the first step of a licence audit?', [
  ['An inventory', 'Right. You list every dependency and every piece of copied code.'],
  ['A compatibility report', 'That is the output of step 4.'],
  ['A decision log', 'That is the output of step 5.'],
  ['An obligations list', 'That is the output of step 3.']]);
MCQ('10B', 'Session 10, slide 10', 'Your app uses library A. Library A uses library B. You never chose B. Must B be in the audit?', [
  ['Yes, it is a transitive dependency', 'Right. You ship it, so its licence binds you.'],
  ['No, only the libraries that you chose yourself', 'B is still inside your product.'],
  ['No, the authors of A are responsible for B', 'You distribute B too, so its conditions apply to you.'],
  ['Only if B is bigger than A', 'Size does not matter.']]);
MCQ('10B', 'Session 10, slide 9', 'A library had a permissive licence last year. The new release has different terms. Which habit protects you?', [
  ['Pinning versions and recording each licence', 'Right. You stay on the version whose terms you checked.'],
  ['Always updating to the newest release at once', 'The newest release may have terms that you cannot accept.'],
  ['Deleting the licence file from your copy', 'This would break the licence.'],
  ['Asking users not to look at the code', 'This hides the problem and solves nothing.']]);
MCQ('10B', 'Session 10, slides 8 and 9', 'A company puts GPL code in a closed product and sells copies. What happens?', [
  ['Distribution triggers the duty to offer source code', 'Right. The fix is to separate the code or change the licence.'],
  ['Nothing, because the code was free of charge', 'Free of charge does not mean free of conditions.'],
  ['The company automatically owns the GPL code', 'Using a work never makes you its owner.'],
  ['The GPL ends after the first sale', 'A licence does not end because of a sale.']]);
MCQ('10C', 'Session 10, slide 12', 'Which list has only elements of an enforceable contract?', [
  ['Offer, acceptance, consideration, capacity', 'Right. Add genuine consent, a legal purpose, and writing where required.'],
  ['Offer, acceptance, warranty, patent', 'A warranty is one possible term, and a patent is a right.'],
  ['Consideration, logo, capacity, copyright', 'A logo and copyright are not elements of a contract.'],
  ['Redline, consent, deadline, governing law', 'Only consent is on the list of elements.']]);
MCQ('10C', 'Session 10, slide 13', 'The developer uses her own tool library in a client’s project. What should the contract say about it?', [
  ['She keeps ownership and grants a licence', 'Right. It is a pre-existing tool, so it is background IP.'],
  ['The client owns it, because the client paid for the project', 'The client paid for the new work, not for her old tools.'],
  ['Nothing, because tools are never protected', 'Her library is code, so copyright protects it.'],
  ['It must be deleted after the project', 'Then the client’s product would stop working.']]);
MCQ('10C', 'Session 10, slide 13', 'Which clause is a better redline for “The developer guarantees that the software will always work”?', [
  ['It performs the listed functions for 90 days', 'Right. The slide says: stated functions and a stated period.'],
  ['The developer guarantees perfect software for the whole life of the client', 'This is even wider than the draft.'],
  ['The developer guarantees nothing, whatever happens', 'The client would have no protection and would refuse.'],
  ['The software will work if possible', '“If possible” cannot be checked.']]);
MCQ('10C', 'Session 10, slides 12 and 13', 'Why does a liability cap need carve-outs?', [
  ['Some liabilities, such as fraud, usually cannot be capped', 'Right. The slide adds that you should check the governing law.'],
  ['Because every cap is illegal in a software contract', 'Caps are normal. The exceptions make them safer.'],
  ['Because the client must always pay the developer', 'A cap concerns what is payable when things go wrong.'],
  ['Because a cap must equal the last month’s fees', 'The slides give no such rule.']]);
MCQ('10C', 'Session 10, slide 13', 'The contract ends today. What should happen to the duty of confidentiality?', [
  ['It continues for a defined period', 'Right. It survives termination.'],
  ['It ends at the same moment', 'Then the developer could publish the client’s data tomorrow.'],
  ['It becomes the client’s property', 'A duty is not property.'],
  ['It lasts until somebody complains about it', 'The clause must name the period.']]);
MCQ('10C', 'Session 10, slide 20', 'Two companies build an app together. Which of these is foreground IP?', [
  ['A payment screen written during the project', 'Right. Foreground is what the project creates.'],
  ['A library that one company wrote in 2019', 'It existed before, so it is background IP.'],
  ['A trade mark that one company already owned', 'It came into the project from outside, so it is background.'],
  ['The laptops that the companies use', 'These are objects, not intellectual property.']], 'The table, not the hammer.');
MCQ('10C', 'Session 10, slide 12', 'What does IP law give you, and what does a contract add?', [
  ['A baseline; and who owns, uses and pays', 'Right. The contract settles the details that the law leaves open.'],
  ['Everything; a contract adds nothing for software', 'The slide calls contracts the primary protection.'],
  ['Nothing; only a contract protects code', 'Copyright protects code from the moment it is created.'],
  ['A price list; the contract adds a discount', 'Neither is about prices in this sense.']]);
MCQ('10C', 'Session 10, slide 12', 'A client was tricked into signing. The law lets her cancel the contract, or keep it. What is this contract called?', [
  ['Voidable', 'Right. One side may choose to end it. Genuine consent was missing.'],
  ['Void', 'A void contract never counted at all, so there would be nothing to choose.'],
  ['Implied', '“Implied” describes a term that nobody said aloud.'],
  ['Permissive', 'This word describes a family of software licences.']]);
MCQ('10D', 'Session 10, slide 14', 'Which body reviews and registers technology transfer agreements in Ghana?', [
  ['The Ghana Investment Promotion Authority', 'Right. It is called GIPA.'],
  ['The Data Protection Commission', 'It supervises Act 843.'],
  ['The Free Software Foundation', 'It publishes the GPL and a list of compatible licences.'],
  ['The Cyber Security Authority of Ghana', 'It deals with cybersecurity.']]);
MCQ('10D', 'Session 10, slides 14 and 18', 'A foreign supplier and a Ghanaian firm sign a technology transfer agreement, but do not register it. What is the risk?', [
  ['It may not be enforceable', 'Right. Check registration before you sign or rely on it.'],
  ['The software becomes open source', 'Registration has nothing to do with open-source licences.'],
  ['The Ghanaian firm loses its trade marks', 'Trade marks are a separate register.'],
  ['Copyright in the software ends at once', 'Copyright does not depend on this registration.']]);
MCQ('10D', 'Session 10, slide 16', 'Which control belongs to the layer “pre-existing code and libraries”?', [
  ['A licence audit before the event', 'Right. The risk is incompatible or unlicensed code.'],
  ['A search of the trade mark register', 'That is for the app or brand name.'],
  ['A confidentiality clause', 'That is for ideas and prototypes.'],
  ['Data-use terms', 'Those are for the data that is supplied or used.']]);
MCQ('10D', 'Session 10, slide 16', 'Why should a team be careful about showing a possible invention on stage?', [
  ['It would be disclosed before a patent is filed', 'Right. A confidentiality clause controls this risk.'],
  ['Copyright ends when an audience sees the code', 'Copyright does not end like that.'],
  ['The audience becomes the owner', 'Watching does not give ownership.'],
  ['Trade marks may not be shown on a stage', 'There is no such rule.']]);
MCQ('10D', 'Session 10, slide 17', 'What does the slide suggest about ownership of a team’s hackathon code?', [
  ['It stays with the team unless transferred in writing', 'Right. A transfer needs a written document.'],
  ['It passes to the organiser as soon as the prize is paid', 'The agreement must say expressly whether the prize moves any rights.'],
  ['It belongs to the university where the event is held', 'A room does not own code.'],
  ['It belongs to nobody, because it was written fast', 'Copyright protects it from the moment of creation.']]);
MCQ('10D', 'Session 10, slide 17', 'For which purposes does the organiser usually receive a licence?', [
  ['To judge, display and promote the entry', 'Right. The licence is limited in scope and in time.'],
  ['To sell the entry to any company', 'This goes far beyond running the event.'],
  ['To delete the team’s names and use the code freely', 'This would also attack the authors’ recognition.'],
  ['To train a model on the team’s personal data', 'Only data supplied for the event may be used, for that event.']]);
MCQ('10D', 'Session 10, slide 16', 'When should the ownership of hackathon work be settled?', [
  ['Before the prize is awarded', 'Right. Afterwards, money makes agreement harder.'],
  ['After the first customer has paid for the app', 'By then the quarrel has probably begun.'],
  ['Only if the team wins the first prize', 'Every entry needs clear ownership.'],
  ['Only when a court asks for it', 'The aim is to stay out of court.']]);
MCQ('10D', 'Session 10, slide 17', 'What belongs in the open-source declaration of a hackathon entry?', [
  ['Each licence used, and its family', 'Right. This lets the organiser and later users check the obligations.'],
  ['A promise never to use open source again', 'Open source is allowed. It must be declared.'],
  ['The price of each library', 'The clause is about licences, not prices.'],
  ['The names of all the judges', 'This has nothing to do with licences.']]);
