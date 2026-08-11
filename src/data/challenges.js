/* =========================================================================
   Pause Together — Daily Challenge library
   -------------------------------------------------------------------------
   Every message below is FICTIONAL. They are written in the style of forwards
   that circulate widely in Nigeria so families can practice on something that
   feels real, without repeating any specific real person's claim.

   Nothing here delivers a verdict. Each signal describes what we NOTICE,
   explains WHY it matters, and shows HOW a family can check it themselves.
   ========================================================================= */

export const SIGNAL_KINDS = {
  source: { label: 'Source credibility', icon: 'shield' },
  origin: { label: 'Original source', icon: 'compass' },
  evidence: { label: 'Evidence available', icon: 'scale' },
  context: { label: 'Missing context', icon: 'puzzle' },
  date: { label: 'Publication date', icon: 'calendar' },
  emotion: { label: 'Emotional language', icon: 'heart' },
  urgency: { label: 'Urgency tactics', icon: 'clock' },
  manipulation: { label: 'Manipulation techniques', icon: 'wrench' },
  authority: { label: 'Appeal to authority', icon: 'stamp' },
  visual: { label: 'Visual inconsistencies', icon: 'image' },
  ai: { label: 'AI-generated indicators', icon: 'sparkle' },
  corroboration: { label: 'Are others reporting it?', icon: 'network' },
  money: { label: 'Money requested', icon: 'wallet' },
  link: { label: 'Where the link goes', icon: 'link' },
}

export const CHALLENGES = [
  /* ------------------------------------------------------------------ 1 */
  {
    id: 'scholarship-grant',
    category: 'Fake scholarship announcement',
    tone: 'check',
    title: 'A ₦500,000 student grant closing tonight',
    teaser:
      'A forward says the Federal Government is paying a one-off student grant — but registration "closes at midnight".',
    post: {
      platform: 'whatsapp',
      group: 'Family Group ❤️',
      sender: 'Aunty Bisi',
      senderSub: '+234 803 •• •• 41 · Family Group ❤️',
      initials: 'AB',
      forwarded: 'Forwarded many times',
      time: '06:42',
      text: `*🇳🇬 FEDERAL GOVERNMENT STUDENT GRANT 2026 🇳🇬*

The FG has approved *₦500,000* for EVERY Nigerian student in tertiary institution. Payment is direct to your account 💰

✅ ND / HND / BSc / NCE
✅ All 36 states + FCT
✅ No connection needed

Registration *CLOSES TODAY BY 12 MIDNIGHT*. Only 2,000 slots remain!!!

Register here 👉 fg-studentgrant-portal.com.ng-verify.net

Forward to 15 students so they will not miss it. God bless you 🙏`,
    },
    reflect: [
      {
        id: 'r1',
        q: 'What made this feel believable to you?',
        hint: 'There is no wrong answer. Naming it out loud is the whole exercise.',
        placeholder: 'It came from someone I trust… the amount felt possible… it looked official…',
      },
      {
        id: 'r2',
        q: 'What is the first thing you would want to check?',
        hint: 'Think about one single fact you could confirm in under five minutes.',
        placeholder: 'Whether the ministry actually announced this…',
      },
      {
        id: 'r3',
        q: 'Who benefits if a lot of people believe this quickly?',
        hint: 'Follow the incentive, not the emotion.',
        placeholder: 'Whoever owns that link…',
      },
    ],
    signals: [
      {
        kind: 'source',
        tone: 'check',
        note: 'Sent by a trusted relative — but that is not where it started.',
        what: 'The message reached you from Aunty Bisi, who almost certainly meant well. But the "Forwarded many times" label tells us she is not the author. Nobody in the chain is named as the original source, and no ministry, department or spokesperson is quoted.',
        why: 'We naturally lend a message the credibility of the person who handed it to us. That transfer of trust is exactly what makes family groups such an effective delivery route for scams. The sender is a relationship, not a source.',
        how: 'Ask gently: "Where did you get this from?" and follow the chain back one person at a time. If nobody can name an origin, you have found something important.',
      },
      {
        kind: 'link',
        tone: 'caution',
        note: 'The web address is not a government domain.',
        what: 'The link reads fg-studentgrant-portal.com.ng-verify.net. The part that actually decides where you land is the ending — ng-verify.net — not the official-looking words at the front.',
        why: 'Genuine Nigerian federal bodies publish on .gov.ng addresses. Scam pages stack trustworthy words in front of an unrelated domain because most people read left to right and stop early.',
        how: 'Read any web address backwards, from the last dot. Ask: what are the final two parts? On a phone, press and hold a link to preview the full address without opening it.',
      },
      {
        kind: 'urgency',
        tone: 'caution',
        note: 'A midnight deadline and a shrinking slot count.',
        what: '"CLOSES TODAY BY 12 MIDNIGHT" and "only 2,000 slots remain" both push toward acting now. Neither figure is attributed to anyone.',
        why: 'Urgency is designed to skip the step you are practicing right now. When a deadline is short enough, people share first and verify later — and by then the link has already been opened.',
        how: 'Treat a deadline as a claim that itself needs checking. Real public programmes publish an application window on an official site, usually weeks in advance.',
      },
      {
        kind: 'authority',
        tone: 'check',
        note: 'It borrows government authority without naming anyone.',
        what: 'Flags, "Federal Government", and "FG has approved" carry official weight — but there is no ministry named, no policy reference, no signature, no press release.',
        why: 'Symbols of authority are cheap to copy. Accountable details — a named office, a document number, a spokesperson — are much harder to fake, which is why fabrications tend to leave them out.',
        how: 'Look for one accountable detail you could ring or search. If a message invokes an institution but names nobody inside it, that gap is the finding.',
      },
      {
        kind: 'corroboration',
        tone: 'missing',
        note: 'A ₦500,000 universal payment would be major national news.',
        what: 'A grant to every tertiary student in Nigeria would be one of the largest social programmes ever announced. We would expect it across national newspapers, broadcast bulletins and the ministry\'s own channels.',
        why: 'Scale is a useful test. The bigger the claim, the more independent coverage it should have. A story that is enormous but only exists in WhatsApp is telling you something by its silence.',
        how: 'Search two or three words from the claim — "student grant 500,000" — plus the ministry name. Then check whether any established newsroom carries it.',
      },
      {
        kind: 'manipulation',
        tone: 'check',
        note: 'It asks you to forward before you have verified anything.',
        what: '"Forward to 15 students so they will not miss it" builds distribution into the message itself, framed as kindness.',
        why: 'A message that instructs you to spread it is optimising for reach, not accuracy. Genuine announcements do not need you to be the distribution network — they have one.',
        how: 'Notice the ask. When a message tells you what to do with it, separate that instruction from the information and judge each on its own.',
      },
      {
        kind: 'evidence',
        tone: 'missing',
        note: 'No document, reference number or official page is offered.',
        what: 'The only supporting material is the link itself. There is no circular, no gazette reference, no named portal you could have found independently.',
        why: 'Evidence should be checkable without trusting the messenger. A link controlled by the claimant is not independent evidence — it is part of the claim.',
        how: 'Ask: could I confirm this without using anything the message gave me? If not, you have not yet seen evidence.',
      },
    ],
    lesson: {
      title: 'Read web addresses backwards',
      hook: 'The most official-looking part of a link is usually the part that does not matter.',
      body: 'A web address is read by your browser from the right, not the left. Everything before the final two segments can be invented freely by whoever owns the domain — which is why scam pages front-load words like "fg", "portal" and "verify". The real destination is the last two pieces before the first single slash.',
      takeaways: [
        'Find the last dot in the address. The two parts around it are the real owner.',
        'Nigerian federal bodies use .gov.ng — a lookalike sitting on .net or .xyz is worth pausing on.',
        'Press and hold a link on your phone to preview where it goes without opening it.',
      ],
      practice:
        'Try it now on this one: which two parts of "fg-studentgrant-portal.com.ng-verify.net" actually decide the destination?',
    },
    skills: ['source', 'evidence', 'context'],
    resources: ['unesco-mil', 'dubawa', 'africacheck', 'fmoe'],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    id: 'recruitment-fee',
    category: 'Fake recruitment message',
    tone: 'caution',
    title: 'A national recruitment with a ₦7,500 "screening fee"',
    teaser:
      'A job forward promises thousands of vacancies — and asks for a small payment before shortlisting.',
    post: {
      platform: 'whatsapp',
      group: 'Job Alerts NG 🇳🇬',
      sender: 'Job Alerts NG 🇳🇬',
      senderSub: 'Group · 847 members',
      initials: 'JA',
      forwarded: 'Forwarded many times',
      time: '09:15',
      text: `*MASSIVE RECRUITMENT ONGOING* 🚨

12,400 vacancies across Nigeria. SSCE, OND, HND, BSc all eligible. Age 18–45.

Salary: ₦180,000 – ₦450,000 monthly
Location: Your state of residence

📌 Screening fee: *₦7,500* (covers form + medical)
📌 Pay to: Acct 00•••••821, Zenith, HR PROCUREMENT CONSULT LTD

Send proof of payment to this number to be shortlisted immediately.

⚠️ Don't tell anybody, slots are limited to serious people only.`,
    },
    reflect: [
      {
        id: 'r1',
        q: 'What caught your attention first?',
        hint: 'The salary? The number of vacancies? The word "immediately"?',
        placeholder: 'The salary range felt high but not impossible…',
      },
      {
        id: 'r2',
        q: 'What would you need to see before paying anything?',
        hint: 'Name the specific proof, not just "more information".',
        placeholder: 'The advert on the organisation\'s own website…',
      },
      {
        id: 'r3',
        q: 'Why might this message say "don\'t tell anybody"?',
        hint: 'What does secrecy prevent?',
        placeholder: 'So nobody warns me…',
      },
    ],
    signals: [
      {
        kind: 'money',
        tone: 'caution',
        note: 'Payment is requested before any assessment happens.',
        what: 'A ₦7,500 fee is due upfront, to a private company account, in exchange for being "shortlisted immediately".',
        why: 'In legitimate recruitment, the employer pays to hire. Fees charged before an interview convert applicants into revenue — the process does not need to go anywhere for the scheme to profit.',
        how: 'Check the organisation\'s own careers page for its stated policy on fees. Most public bodies state plainly that applications are free.',
      },
      {
        kind: 'source',
        tone: 'caution',
        note: 'The account name does not match any named employer.',
        what: 'The message never names the actual employer. Money goes to "HR PROCUREMENT CONSULT LTD" — a middleman with no stated relationship to any of the 12,400 vacancies.',
        why: 'A mismatch between who is advertising, who is hiring and who is being paid is one of the clearest structural warning signs in a recruitment message.',
        how: 'Ask three separate questions: Who is hiring? Who posted this? Who receives the money? If those are three different unexplained parties, pause.',
      },
      {
        kind: 'manipulation',
        tone: 'caution',
        note: '"Don\'t tell anybody" isolates you from advice.',
        what: 'The secrecy instruction is framed as exclusivity — slots for "serious people only".',
        why: 'Secrecy removes the single most effective protection anyone has: a second opinion. A genuine mass recruitment has no reason to be confidential; it is trying to reach as many people as possible.',
        how: 'Treat any request for secrecy as a reason to tell someone. Say it out loud to one person before acting.',
      },
      {
        kind: 'evidence',
        tone: 'missing',
        note: 'No job description, no closing date, no reference number.',
        what: 'Twelve thousand roles are advertised without a single job title, department, grade level or application reference.',
        why: 'Real vacancies are specific because specificity is what lets candidates self-select. Vagueness is not sloppiness here — it widens the net so that everyone feels eligible.',
        how: 'Ask what role, exactly, you are applying for. If the message cannot answer that, there is nothing to apply to.',
      },
      {
        kind: 'origin',
        tone: 'check',
        note: 'It arrived in a group whose admin nobody knows.',
        what: 'The message is posted by a broadcast-style group rather than a person, and is also marked as forwarded many times.',
        why: 'Groups built purely to redistribute alerts have no editorial responsibility. Nobody in the chain is accountable if the information turns out to cost someone money.',
        how: 'Look at who created the group and whether they ever answer questions. An account that only posts and never replies is a distribution channel, not a source.',
      },
      {
        kind: 'urgency',
        tone: 'check',
        note: 'Shortlisting is promised "immediately" on payment.',
        what: 'Speed is the reward being offered — pay now, be shortlisted now.',
        why: 'Coupling urgency directly to payment is designed to close the gap in which you might think, ask, or check. The rush is the product.',
        how: 'Deliberately add a delay. Tell yourself you will decide tomorrow morning. Almost nothing genuine is lost in a night.',
      },
      {
        kind: 'corroboration',
        tone: 'missing',
        note: 'A recruitment this large would be widely covered.',
        what: '12,400 vacancies nationwide would be significant labour news and would normally appear on the employer\'s portal and in national coverage.',
        why: 'Independent corroboration is not proof, but its total absence around a very large claim is meaningful information.',
        how: 'Search the exact vacancy figure alongside the sector. Notice whether results lead back to the same forwarded text or to genuinely separate reporting.',
      },
    ],
    lesson: {
      title: 'Follow the money, not the promise',
      hook: 'Ask who pays, who is paid, and what the payer gets if nothing else ever happens.',
      body: 'Most recruitment scams do not need you to get a job — they only need you to pay a small, plausible amount. The fee is deliberately low enough to feel like a reasonable risk against a large promised salary. That imbalance is the mechanism, and you can spot it without knowing anything about the employer.',
      takeaways: [
        'Legitimate employers pay to recruit; applicants do not pay to be considered.',
        'A small fee against a huge promise is a designed ratio, not a coincidence.',
        'If the money goes to a name that is not the employer, that gap is the story.',
      ],
      practice: 'Next job forward you see: before anything else, find the sentence that asks for money.',
    },
    skills: ['source', 'evidence', 'bias'],
    resources: ['dubawa', 'fij', 'efcc', 'africacheck'],
  },

  /* ------------------------------------------------------------------ 3 */
  {
    id: 'bank-alert',
    category: 'Fake bank alert',
    tone: 'caution',
    title: 'A credit alert, then a polite request to send it back',
    teaser:
      'An SMS shows money arriving. Minutes later, a caller explains it was a mistake and asks you to return it.',
    post: {
      platform: 'sms',
      sender: 'ZenithAlert',
      senderSub: 'SMS · today',
      initials: 'ZA',
      forwarded: null,
      time: '13:07',
      text: `Acct: 30••••5512
CR: NGN185,000.00
Desc: TRF FRM ADEYEMI O J
Bal: NGN191,430.55
Date: 03-AUG-2026 13:07

---

Follow-up call, 13:14:

"Good afternoon ma. I am calling from the bank. A customer mistakenly sent ₦185,000 to your account instead of his supplier. He is crying here in the branch. Please can you transfer it back to the account I will send you now? We are reversing it manually because the system is down. Do it before 2pm so my supervisor will not query me."`,
    },
    reflect: [
      {
        id: 'r1',
        q: 'What emotions does this raise before you have checked anything?',
        hint: 'Fear, sympathy, relief, pressure — all of them are worth naming.',
        placeholder: 'I felt sorry for the person, and a bit panicked…',
      },
      {
        id: 'r2',
        q: 'What is the one thing you could confirm before moving any money?',
        hint: 'Something you can see with your own eyes rather than being told.',
        placeholder: 'Whether the money is actually in my balance…',
      },
      {
        id: 'r3',
        q: 'What would make you feel safe enough to act?',
        hint: 'Describe the proof, and notice whether the caller can supply it.',
        placeholder: 'Confirmation from the bank on a number I dialled myself…',
      },
    ],
    signals: [
      {
        kind: 'source',
        tone: 'caution',
        note: 'The sender ID and the caller both identify themselves — that is not verification.',
        what: 'The SMS displays a bank-like sender name, and the caller states they work at the bank. Both identities are self-declared.',
        why: 'Sender names on SMS can be set to almost any text, and a phone call carries no proof of employment. Identity that arrives inside the message cannot verify the message.',
        how: 'Hang up. Dial the number printed on your own bank card or in the bank\'s app — never a number the caller supplies — and ask them directly.',
      },
      {
        kind: 'evidence',
        tone: 'check',
        note: 'A text is a notification, not a balance.',
        what: 'The alert shows a credit and a new balance, but nothing in the message proves the funds settled in the account.',
        why: 'A text can be composed by anyone. Your actual balance lives in the bank\'s systems, and that is the only place worth looking.',
        how: 'Open your banking app or visit an ATM and check the balance yourself, independently of the message.',
      },
      {
        kind: 'urgency',
        tone: 'caution',
        note: 'A hard 2pm deadline plus an emotional story.',
        what: '"Before 2pm", "he is crying", "my supervisor will query me" — three separate pressures arriving together.',
        why: 'Combining a deadline with someone else\'s distress makes hesitation feel unkind as well as slow. That combination is a common structure in high-pressure fraud.',
        how: 'Say plainly: "I will confirm with my bank first." A genuine caller can wait; a scripted one will escalate, and the escalation itself is informative.',
      },
      {
        kind: 'manipulation',
        tone: 'caution',
        note: 'The "system is down" explains away the normal process.',
        what: 'The claim that reversals must be done manually pre-empts the obvious question — why can the bank not simply reverse it?',
        why: 'Ready-made explanations for why the standard, safe procedure cannot be used are a recognisable pattern. The story exists to move the action from the institution onto you.',
        how: 'Notice when you are being asked to do something an institution would normally do itself. Ask why, and check the answer with the institution.',
      },
      {
        kind: 'context',
        tone: 'missing',
        note: 'What is absent: any reference you could quote back.',
        what: 'No ticket number, no branch, no staff ID, no case reference — nothing that would let you or the bank trace this interaction later.',
        why: 'Traceability is standard in real banking operations precisely because money is involved. Its absence removes any way to hold anyone accountable.',
        how: 'Ask for a reference number and the caller\'s full name and branch. Then verify those details on a channel you chose.',
      },
      {
        kind: 'authority',
        tone: 'check',
        note: 'Bank authority is invoked to make refusal feel rude.',
        what: 'The framing positions you as helping a bank official solve a problem, which makes saying no feel like obstruction.',
        why: 'Politeness is a real force. Fraud that borrows institutional authority is often designed so that the safe response feels socially awkward.',
        how: 'Give yourself a script in advance: "I don\'t move money on phone calls. I\'ll call the bank myself." Practice saying it once, out loud.',
      },
    ],
    lesson: {
      title: 'Verify on a channel you chose',
      hook: 'Never check a message using contact details the message gave you.',
      body: 'The single strongest habit in this whole app is choosing your own route back. If a message, call or SMS asks you to confirm something, confirm it through a number or app you already had — printed on your card, saved in your phone, or typed in yourself. This one rule defeats most impersonation, because the impersonator only controls the channel they handed you.',
      takeaways: [
        'Use the number on your bank card, never the number in the message.',
        'A notification is not a balance. Look at the account itself.',
        'Saying "I will call you back" costs nothing and ends most scripted calls.',
      ],
      practice:
        'Right now, save your bank\'s official customer line in your phone. Then it is always the number you already had.',
    },
    skills: ['source', 'evidence', 'bias'],
    resources: ['cbn', 'efcc', 'ngcert'],
  },

  /* ------------------------------------------------------------------ 4 */
  {
    id: 'fuel-scarcity',
    category: 'Fake fuel scarcity news',
    tone: 'check',
    title: 'Petrol "goes up at midnight" — buy now',
    teaser:
      'A voice-note transcript warns of a price jump tonight. Queues form before anyone checks.',
    post: {
      platform: 'whatsapp',
      group: 'Estate Residents',
      sender: 'Chidi (Block C)',
      senderSub: 'Estate Residents · 212 members',
      initials: 'CB',
      forwarded: 'Forwarded',
      time: '17:52',
      text: `Guys serious information 🚨

My cousin works in the depot. He said filling stations got a circular this evening. From 12 midnight petrol is going to *₦1,850/litre*. Marketers are already closing their pumps to hoard.

Go and buy fuel NOW before the queues start. Also buy for your generator, they say it will last 3 weeks minimum.

Please share to your estate groups let people know. This one is not rumour, it is from inside 🙏`,
    },
    reflect: [
      {
        id: 'r1',
        q: 'What in this message made it feel like inside information?',
        hint: 'Look for the specific phrase that does that work.',
        placeholder: '"My cousin works in the depot"…',
      },
      {
        id: 'r2',
        q: 'If this were true, who else would already know?',
        hint: 'Think about who a real circular would reach.',
        placeholder: 'Every marketer, every newsroom, the regulator…',
      },
      {
        id: 'r3',
        q: 'What happens if many people act on this at once, even if it is wrong?',
        hint: 'Some messages create the reality they describe.',
        placeholder: 'Queues would form and it would look confirmed…',
      },
    ],
    signals: [
      {
        kind: 'origin',
        tone: 'check',
        note: 'The source is a relative of the sender, named only by relationship.',
        what: '"My cousin works in the depot" is the entire sourcing. There is no depot named, no document seen, no circular quoted.',
        why: 'Proximity to an industry feels like access, and it is persuasive precisely because it is personal. But a second-hand account of an unseen document is still one unverified step away from anything checkable.',
        how: 'Ask what the cousin actually saw. A document? A conversation? A forward of their own? Each answer changes how much weight the claim can carry.',
      },
      {
        kind: 'corroboration',
        tone: 'missing',
        note: 'A national price change has official channels.',
        what: 'Regulated fuel pricing changes are communicated by the regulator and major marketers, and are covered widely within hours.',
        why: 'When a claim describes something that would necessarily be public, its absence from public channels is genuine evidence — not proof of falsehood, but a real gap.',
        how: 'Check the regulator\'s site and two established newsrooms. If a circular exists, someone will have published or quoted it.',
      },
      {
        kind: 'urgency',
        tone: 'caution',
        note: '"Midnight" plus "buy now" plus "share now".',
        what: 'Three actions are stacked into one message: panic, purchase, propagate — all before verification.',
        why: 'Self-fulfilling messages are a distinct category. Rushing to buy creates the queues, and the queues then appear to confirm the original claim to everyone who sees them.',
        how: 'Notice when a message asks you to help create the very evidence it predicts. That loop is worth naming out loud.',
      },
      {
        kind: 'evidence',
        tone: 'missing',
        note: 'A circular is described but never shown.',
        what: 'The message references a document sent to filling stations, yet includes no photo, no letterhead, no reference number.',
        why: 'Describing evidence is not producing it. In a forwarding culture, a screenshot would normally travel with the claim if one existed.',
        how: 'Ask for the document. "Can you send the circular?" is a friendly question that resolves this quickly one way or the other.',
      },
      {
        kind: 'emotion',
        tone: 'check',
        note: 'Fear of missing out drives the ask.',
        what: 'The specific fear is not danger but disadvantage — that everyone else will fill up and you will not.',
        why: 'Scarcity messaging works on a social feeling rather than a factual one. It is unusually effective in groups where people know and watch each other.',
        how: 'Separate the two questions: "Is this true?" and "What do I lose if I wait two hours?" Usually the second answer is: very little.',
      },
      {
        kind: 'context',
        tone: 'missing',
        note: 'No mention of where, or for how long.',
        what: 'The claim does not say which states, which marketers, or whether this is a nationwide change or a local supply issue.',
        why: 'Fuel supply in Nigeria varies significantly by region and by depot. A message that flattens that variation loses the detail that would make it actionable.',
        how: 'Ask "where exactly?" Local specificity is usually the fastest way to test a sweeping claim.',
      },
    ],
    lesson: {
      title: 'Some messages create their own proof',
      hook: 'If enough people act on a rumour, the rumour starts to look confirmed.',
      body: 'Scarcity claims are unusual because sharing them changes the world they describe. A forward about queues produces queues; the queues are then photographed and shared as evidence. Recognising this loop is a skill in itself — it lets you separate "this is happening" from "this is happening because we were told it would".',
      takeaways: [
        'Ask whether the evidence existed before the message, or was caused by it.',
        '"Someone I know works there" is a relationship, not a document.',
        'Waiting two hours costs little and lets official channels catch up.',
      ],
      practice:
        'Next time you see a queue used as proof, ask: what started this queue — supply, or a forward?',
    },
    skills: ['source', 'context', 'bias'],
    resources: ['dubawa', 'africacheck', 'nmdpra'],
  },

  /* ------------------------------------------------------------------ 5 */
  {
    id: 'election-postponed',
    category: 'Fake election update',
    tone: 'caution',
    title: 'A breaking post says the election has been postponed',
    teaser:
      'A screenshot styled like a news flash circulates hours before polls. It names no journalist.',
    post: {
      platform: 'facebook',
      sender: 'Naija Breaking Updates',
      senderSub: 'Page · 412K followers · 2h',
      initials: 'NB',
      forwarded: null,
      time: '2h',
      text: `🔴 BREAKING 🔴

INEC HAS POSTPONED SATURDAY'S GOVERNORSHIP ELECTION BY TWO WEEKS DUE TO LOGISTICS FAILURE.

Voters are advised to STAY AT HOME. New date to be announced later.

SHARE SHARE SHARE 🔁 Let your people know before they waste transport money.`,
      engagement: { reactions: '8.2K', comments: '1.1K', shares: '19K' },
    },
    reflect: [
      {
        id: 'r1',
        q: 'Before checking anything — how confident do you feel that this is accurate?',
        hint: 'Notice the number, then notice what produced it.',
        placeholder: 'Fairly confident, because of how many shares it has…',
      },
      {
        id: 'r2',
        q: 'What is the cost of being wrong in each direction?',
        hint: 'What happens if you believe it and it is false? If you dismiss it and it is true?',
        placeholder: 'If I believe it wrongly, I do not vote…',
      },
      {
        id: 'r3',
        q: 'Where would an announcement like this appear first?',
        hint: 'Name the actual body, and where it publishes.',
        placeholder: 'The electoral commission\'s own channels…',
      },
    ],
    signals: [
      {
        kind: 'source',
        tone: 'caution',
        note: 'A page with a news-like name is not a newsroom.',
        what: '"Naija Breaking Updates" uses the visual grammar of news — red circles, the word BREAKING, all caps — but names no reporter, editor, or organisation behind it.',
        why: 'Newsroom style is easy to imitate and carries none of the accountability that makes it meaningful. The look of journalism is not journalism.',
        how: 'Check the page\'s About section and its transparency details. Look for a masthead, an address, named staff, and a corrections history.',
      },
      {
        kind: 'corroboration',
        tone: 'missing',
        note: 'No independent newsroom is cited or quoting it.',
        what: 'An election postponement would be simultaneously reported by every major outlet and confirmed by the commission itself. None is referenced here.',
        why: 'On genuinely major civic events, the absence of independent reporting within hours is one of the most reliable gaps you can look for.',
        how: 'Open the electoral commission\'s verified channels directly, then check two established newsrooms. Do not rely on further social posts.',
      },
      {
        kind: 'manipulation',
        tone: 'caution',
        note: 'It tells people to stay home.',
        what: 'The message ends with an instruction that would suppress turnout, framed as saving people transport money.',
        why: 'Where a claim carries a call to action that produces a concrete civic outcome, the action deserves as much scrutiny as the claim. Consequences here are not abstract.',
        how: 'Separate the claim from the instruction. Even if you are unsure about the claim, ask whether the instruction is safe to follow.',
      },
      {
        kind: 'evidence',
        tone: 'missing',
        note: 'No statement, signature or press release accompanies it.',
        what: 'Official electoral announcements come with a dated statement, a named official and a formal release. None appears.',
        why: 'Institutions with legal obligations document their decisions. The paperwork is the point, and its absence is noticeable.',
        how: 'Look for the primary document. If a body has decided something formally, there is almost always a file to find.',
      },
      {
        kind: 'emotion',
        tone: 'check',
        note: 'Engagement numbers feel like verification.',
        what: '19,000 shares creates a strong impression of confirmation before a single fact has been checked.',
        why: 'Popularity measures spread, not accuracy — and emotionally charged claims spread faster than careful ones. High numbers can indicate the opposite of reliability.',
        how: 'Read the share count as a measure of how many people felt something, not how many people checked something.',
      },
      {
        kind: 'date',
        tone: 'check',
        note: 'No date on the claimed decision.',
        what: 'The post says "postponed by two weeks" without stating when the decision was taken or by whom it was signed.',
        why: 'Undated claims are hard to falsify and easy to recirculate. Old genuine announcements are often reshared as if new.',
        how: 'Always look for the date inside the claim, not just the date of the post.',
      },
    ],
    lesson: {
      title: 'Popularity is not verification',
      hook: 'A number under a post tells you how far it travelled, not whether it is right.',
      body: 'Sharing counts measure emotional resonance. Research on how information moves online consistently finds that surprising and emotionally charged claims spread further and faster than measured ones. So a very high share count on a shocking claim is expected whether or not the claim holds up — which means it carries almost no evidential weight.',
      takeaways: [
        'Shares measure feeling, not accuracy.',
        'For civic claims, go to the institution\'s own channel first.',
        'When a claim tells you not to do something, weigh the instruction separately.',
      ],
      practice:
        'Next viral post you meet: cover the engagement numbers with your thumb, then judge the claim.',
    },
    skills: ['source', 'bias', 'headline'],
    resources: ['inec', 'africacheck', 'dubawa', 'factcheckhub'],
  },

  /* ------------------------------------------------------------------ 6 */
  {
    id: 'health-cure',
    category: 'Fake health advice',
    tone: 'caution',
    title: 'A three-day home cure for high blood pressure',
    teaser:
      'A forward offers a natural remedy and tells readers to stop their prescribed medication.',
    post: {
      platform: 'whatsapp',
      group: 'Church Family 🙏',
      sender: 'Deacon Emeka',
      senderSub: 'Church Family 🙏 · 156 members',
      initials: 'DE',
      forwarded: 'Forwarded many times',
      time: '05:31',
      text: `*NATURAL CURE FOR HIGH BP — 3 DAYS ONLY* 🌿

Doctors will NEVER tell you this because pharmaceutical companies are making billions.

Recipe:
• 3 bitter kola
• Warm water (not hot)
• 1 spoon of honey
• Take morning and night

A professor in Germany confirmed it works 100%. My uncle used it and threw away his BP medication after 3 days. He is 74 and strong 💪

STOP wasting money on drugs. Forward to all your loved ones, someone's life depends on it 🙏🙏`,
    },
    reflect: [
      {
        id: 'r1',
        q: 'Who in your life might act on this immediately?',
        hint: 'Health forwards travel fastest where they are most trusted.',
        placeholder: 'My father — he is always looking for alternatives…',
      },
      {
        id: 'r2',
        q: 'What evidence would genuinely change your mind about a health claim?',
        hint: 'Describe the kind of proof, not just "more proof".',
        placeholder: 'A published study, and my doctor\'s view…',
      },
      {
        id: 'r3',
        q: 'What is the cost if someone acts on this and it is wrong?',
        hint: 'Health claims have asymmetric consequences.',
        placeholder: 'Stopping BP medication could be dangerous…',
      },
    ],
    signals: [
      {
        kind: 'authority',
        tone: 'caution',
        note: '"A professor in Germany" is authority without identity.',
        what: 'No name, no university, no publication, no year. The authority is entirely generic.',
        why: 'Unnamed expertise cannot be checked, questioned or corrected. Its function is to borrow the feeling of scientific backing without any of the accountability.',
        how: 'Ask for one specific: which professor, at which institution, published where? A claim that cannot survive that question was never resting on evidence.',
      },
      {
        kind: 'manipulation',
        tone: 'caution',
        note: 'It pre-explains why experts would disagree.',
        what: '"Doctors will NEVER tell you this" gives a reason to discount any professional who contradicts the message.',
        why: 'This is an inoculation technique: it makes the strongest counter-evidence — a doctor saying otherwise — feel like confirmation of the conspiracy instead of a correction.',
        how: 'Notice when a message tells you in advance to distrust anyone who disagrees. Ask what evidence, if any, the message would accept as disproof.',
      },
      {
        kind: 'evidence',
        tone: 'missing',
        note: 'One relative\'s experience stands in for evidence.',
        what: '"My uncle used it" is a single anecdote, with no measurement, no comparison, and no follow-up beyond three days.',
        why: 'Blood pressure fluctuates naturally, and a person can feel well while their readings remain dangerous. One person\'s account cannot separate a real effect from ordinary variation.',
        how: 'Ask what was measured, by whom, and compared with what. Numbers before and after, taken properly, are a different class of evidence from "he is strong".',
      },
      {
        kind: 'context',
        tone: 'caution',
        note: 'The instruction to stop medication carries real risk.',
        what: 'The message directs readers to discontinue prescribed treatment, with no mention of tapering, monitoring, or consulting anyone.',
        why: 'This is the part with the highest cost of being wrong. Uncontrolled high blood pressure is a leading contributor to stroke and heart disease, and it usually has no symptoms.',
        how: 'Treat any "stop your medication" instruction as something to discuss with a pharmacist or clinician before anything else — including before deciding whether the rest is true.',
      },
      {
        kind: 'emotion',
        tone: 'check',
        note: 'Love and duty are used to drive forwarding.',
        what: '"Someone\'s life depends on it" reframes sharing as a moral obligation and hesitation as negligence.',
        why: 'Guilt is an effective distribution mechanism. It converts uncertainty into a reason to share rather than a reason to check.',
        how: 'Reverse the frame: if a life could depend on it, that is the strongest possible reason to verify before forwarding.',
      },
      {
        kind: 'corroboration',
        tone: 'missing',
        note: 'No health body is cited.',
        what: 'Neither national nor international health organisations are referenced, and the claim of a 100% cure is not attributed to any body that evaluates treatments.',
        why: 'Health claims have well-established places to be checked. Absence from all of them, combined with a certainty claim of "100%", is a meaningful pattern.',
        how: 'Check a national health agency and one international body. Look for whether they discuss the remedy at all.',
      },
      {
        kind: 'urgency',
        tone: 'check',
        note: '"3 days only" imposes a timeline on biology.',
        what: 'A precise, short timeframe is attached to a chronic condition normally managed over years.',
        why: 'Specific numbers feel like precision. Attached to vague evidence, they create false confidence — the figure sounds measured even though nothing was measured.',
        how: 'Ask where the number came from. A figure without a study behind it is decoration.',
      },
    ],
    lesson: {
      title: 'When the cost of being wrong is high, raise the bar',
      hook: 'Not every claim needs the same amount of evidence.',
      body: 'A rumour about a football transfer and a rumour about stopping medication do not deserve equal scrutiny, because being wrong costs wildly different amounts. A useful habit is to scale your checking to the consequence: the more irreversible the harm, the more independent the evidence you should want before acting — and health, money and safety claims sit at the top of that scale.',
      takeaways: [
        'Match the strength of evidence you need to the size of the possible harm.',
        '"Experts are hiding this" is designed to disarm the best correction available.',
        'Never stop prescribed medication based on a forward — ask a pharmacist, it is free and quick.',
      ],
      practice:
        'Before your next health forward: ask "what happens to someone who acts on this and it is wrong?"',
    },
    skills: ['evidence', 'source', 'bias'],
    resources: ['who', 'ncdc', 'nafdac', 'nigeriahealthwatch'],
  },

  /* ------------------------------------------------------------------ 7 */
  {
    id: 'chain-blessing',
    category: 'Religious chain message',
    tone: 'check',
    title: 'Forward to twelve people before midnight',
    teaser:
      'A prayer message promises a blessing for forwarding and hints at consequences for stopping.',
    post: {
      platform: 'whatsapp',
      group: 'Mama',
      sender: 'Mama',
      senderSub: '+234 806 •• •• 09',
      initials: 'M',
      forwarded: 'Forwarded many times',
      time: '04:58',
      text: `Good morning my child 🙏🏽

This prayer has travelled round the world 7 times. Whoever receives it and forwards it to *12 people* before midnight will receive unexpected favour within 4 days.

A woman in Enugu ignored it and lost her job the same week. A young man forwarded it and got a job in Canada 🇨🇦

Do not break the chain. God is watching who is faithful 🙏

Type AMEN and send to 12 contacts NOW.`,
    },
    reflect: [
      {
        id: 'r1',
        q: 'How does it feel to consider not forwarding this?',
        hint: 'This one is about the feeling more than the facts.',
        placeholder: 'A bit uneasy, even though I know…',
      },
      {
        id: 'r2',
        q: 'What is this message actually asking you to do?',
        hint: 'Separate the prayer from the instruction.',
        placeholder: 'To send it to 12 people…',
      },
      {
        id: 'r3',
        q: 'How could you honour the sender without forwarding it?',
        hint: 'Respect and compliance are not the same thing.',
        placeholder: 'Reply to her directly and thank her…',
      },
    ],
    signals: [
      {
        kind: 'manipulation',
        tone: 'check',
        note: 'A reward and a punishment are attached to sharing.',
        what: 'Favour within four days for forwarding; a lost job for ignoring it. Both outcomes are tied to the act of sharing, not to the content.',
        why: 'This is the defining structure of a chain message. The content is a vehicle; the instruction to replicate is the actual payload, and reward-plus-threat is what keeps it moving across generations.',
        how: 'Ask what the message would still be if you removed the forwarding instruction. If very little remains, you have identified a chain.',
      },
      {
        kind: 'evidence',
        tone: 'missing',
        note: 'Two stories, no names, no way to check either.',
        what: '"A woman in Enugu" and "a young man" have no names, dates or details. Neither can be found or asked.',
        why: 'Unfalsifiable anecdotes are persuasive precisely because they cannot be tested. They are also symmetrical: one reward story, one punishment story, covering both possible choices.',
        how: 'Notice paired anecdotes. When a message contains exactly one success and exactly one failure, it is usually built rather than observed.',
      },
      {
        kind: 'emotion',
        tone: 'check',
        note: 'It links faith to compliance.',
        what: '"God is watching who is faithful" reframes a decision about a phone message as a test of belief.',
        why: 'Tying an action to someone\'s deepest commitments makes declining feel like a spiritual failure rather than a practical choice. This is worth naming gently, because the sender is usually acting out of genuine love.',
        how: 'Hold both truths: the sender\'s care is real, and the forwarding instruction is a mechanism. You can accept one without obeying the other.',
      },
      {
        kind: 'urgency',
        tone: 'check',
        note: 'A midnight deadline with a fixed number.',
        what: '"12 people before midnight" combines a precise count with a hard cut-off.',
        why: 'Specific numbers make an arbitrary instruction feel like a rule. The precision is doing emotional work, not informational work.',
        how: 'Ask where the number twelve comes from. Chain messages rarely survive that question.',
      },
      {
        kind: 'context',
        tone: 'missing',
        note: 'The claim "travelled the world 7 times" is unverifiable by design.',
        what: 'There is no way to measure or check this, and no source is offered for it.',
        why: 'Claims that cannot be checked either way tend to survive longest, because nothing can dislodge them.',
        how: 'Ask: could this claim ever be shown to be wrong? If not, it carries no information.',
      },
    ],
    lesson: {
      title: 'You can honour the sender without forwarding the message',
      hook: 'Chain messages exploit love. Refusing the instruction is not refusing the person.',
      body: 'The hardest forwards to handle are the ones from people who love us. The move that works is separating the relationship from the mechanism: reply warmly and directly to the person, and simply do not pass on the chain. "Thank you Mama, I received it and I prayed" honours everything real in the exchange while quietly ending the replication.',
      takeaways: [
        'Reply to the sender personally — that is what they actually wanted.',
        'A message that rewards sharing and punishes stopping is a chain, whatever its subject.',
        'You never owe a forward. You do owe kindness.',
      ],
      practice:
        'Draft one warm reply you could send to any chain message. Save it. You will use it often.',
    },
    skills: ['bias', 'context', 'evidence'],
    resources: ['unesco-mil', 'africacheck'],
  },

  /* ------------------------------------------------------------------ 8 */
  {
    id: 'data-giveaway',
    category: 'Fake giveaway',
    tone: 'caution',
    title: '25GB free data for the network\'s anniversary',
    teaser:
      'A giveaway link asks you to share to five groups before you can claim.',
    post: {
      platform: 'whatsapp',
      group: 'Uni Squad 🎓',
      sender: 'Tunde',
      senderSub: 'Uni Squad 🎓 · 38 members',
      initials: 'T',
      forwarded: 'Forwarded many times',
      time: '11:20',
      text: `🎉🎉 25GB FREE DATA 🎉🎉

To celebrate our anniversary we are giving *25GB* to every subscriber. Valid on all networks. I have claimed mine already ✅

Claim here 👉 https://mtn-anniversary-25gb.claimgift-ng.xyz/?ref=8842

⚠️ You must share to *5 groups or 20 friends* to unlock the download button, otherwise it will not work.

Offer expires in 2 hours ⏰`,
    },
    reflect: [
      {
        id: 'r1',
        q: 'What would you check first before tapping that link?',
        hint: 'You do not need to open it to learn a lot about it.',
        placeholder: 'The web address itself…',
      },
      {
        id: 'r2',
        q: 'Why would a real company require you to share before claiming?',
        hint: 'Think about who gains from the sharing.',
        placeholder: 'They would not — they already have my number…',
      },
      {
        id: 'r3',
        q: 'What does "I have claimed mine already" add?',
        hint: 'Social proof from someone you know is powerful.',
        placeholder: 'It makes it feel tested and safe…',
      },
    ],
    signals: [
      {
        kind: 'link',
        tone: 'caution',
        note: 'The brand name sits on an unrelated domain.',
        what: 'The address is mtn-anniversary-25gb.claimgift-ng.xyz. The owning domain is claimgift-ng.xyz — the brand name is only a label in front of it.',
        why: 'Companies run promotions on their own domains. A brand appearing as a prefix to somebody else\'s domain is the single most common structure in giveaway scams.',
        how: 'Read to the last dot. Then ask: would this company really run a promotion on a .xyz address it does not own?',
      },
      {
        kind: 'manipulation',
        tone: 'caution',
        note: 'Sharing is required before the reward unlocks.',
        what: '"Share to 5 groups to unlock the download button" makes distribution a condition of the prize.',
        why: 'This is a growth mechanism disguised as a rule. The reward may never exist; the sharing definitely does, and it is what the page is actually collecting.',
        how: 'Ask what the page gains from your sharing. If distribution is mandatory, distribution is the point.',
      },
      {
        kind: 'source',
        tone: 'check',
        note: 'A friend\'s endorsement is not verification.',
        what: '"I have claimed mine already" comes from someone trusted, but there is no evidence the data actually arrived.',
        why: 'Social proof from a real friend is far more persuasive than any advert. It also travels ahead of the outcome — people share the claim in the moment, not the result days later.',
        how: 'Ask, warmly: "Did the data actually land?" It is a friendly question and it resolves this immediately.',
      },
      {
        kind: 'urgency',
        tone: 'check',
        note: 'A two-hour expiry.',
        what: 'The window is short enough to discourage checking and long enough to feel plausible.',
        why: 'Genuine promotions run for days or weeks because reach is the goal. Two-hour windows optimise for impulse.',
        how: 'Let it expire. If it was real and you missed it, you lost a promotion. If it was not, you lost nothing.',
      },
      {
        kind: 'corroboration',
        tone: 'missing',
        note: 'Nothing on the company\'s own channels.',
        what: 'A national data giveaway would be on the operator\'s verified social accounts, its app, and probably an SMS to subscribers.',
        why: 'Companies publicise real promotions loudly through channels they control. A promotion that only exists in forwards has no owner.',
        how: 'Open the operator\'s official app or verified page and look for the offer there. Do not search from the link.',
      },
      {
        kind: 'evidence',
        tone: 'missing',
        note: 'No terms, no eligibility, no operator name in the body.',
        what: 'There are no terms and conditions, no validity period for the data, and no legal entity named anywhere.',
        why: 'Real promotions carry terms because they carry obligations. Their absence indicates nobody intends to be held to anything.',
        how: 'Look for the small print. If there is none at all, there is no promise being made.',
      },
    ],
    lesson: {
      title: 'When sharing is required to claim, sharing is the product',
      hook: 'Ask what the page gets from you before you ask what you get from it.',
      body: 'Every online offer is an exchange. When a page makes distribution mandatory before the reward, it has told you plainly which side of the exchange it cares about. The prize may be entirely fictional, but the reach you provide is real, immediate, and lends the page your credibility with everyone who trusts you.',
      takeaways: [
        'Mandatory sharing before a reward is a growth mechanism, not a promotion.',
        'Check the operator\'s own app or verified page — never the link you were sent.',
        'Your forward carries your reputation. That is the thing actually being spent.',
      ],
      practice:
        'Look at the last giveaway you saw. Find the sentence that requires sharing.',
    },
    skills: ['source', 'evidence', 'bias'],
    resources: ['ngcert', 'dubawa', 'ncc'],
  },

  /* ------------------------------------------------------------------ 9 */
  {
    id: 'investment-scheme',
    category: 'Investment scam',
    tone: 'caution',
    title: '₦50,000 becomes ₦350,000 in fourteen days',
    teaser:
      'A trading scheme shows screenshots of payouts and describes itself as government-approved.',
    post: {
      platform: 'whatsapp',
      group: 'Smart Investors NG 💵',
      sender: 'Coach Kelvin 💵',
      senderSub: 'Smart Investors NG 💵 · 1,204 members',
      initials: 'CK',
      forwarded: null,
      time: '20:04',
      text: `Congratulations to today's winners 🎊🎊

₦50,000 ➡️ ₦350,000 in 14 days
₦100,000 ➡️ ₦700,000 in 14 days

This is *CBN approved* forex/crypto arbitrage. 100% risk free, capital 100% secured 🔒

Testimonies 👇 (screenshots attached)
"I have paid my rent from this platform" — Blessing, Ibadan
"I bought a car in 3 months" — Musa, Kaduna

Only 7 slots left for this batch. Minimum ₦50,000. DM me now, registration closes 10pm tonight.

NOTE: Do not discuss this platform outside the group. Competitors are trying to shut us down.`,
    },
    reflect: [
      {
        id: 'r1',
        q: 'What is the promised return, and does it match anything you know?',
        hint: 'Seven times your money in two weeks. Compare it to anything familiar.',
        placeholder: 'That is far above any savings rate…',
      },
      {
        id: 'r2',
        q: 'What would "risk free" have to mean for this to be true?',
        hint: 'Return and risk are usually linked. What would break that link?',
        placeholder: 'Someone else absorbing all the risk…',
      },
      {
        id: 'r3',
        q: 'Why might the group forbid outside discussion?',
        hint: 'Who would you likely talk to, and what might they say?',
        placeholder: 'Because someone outside would recognise it…',
      },
    ],
    signals: [
      {
        kind: 'evidence',
        tone: 'caution',
        note: 'The return promised is extraordinary and unexplained.',
        what: 'A 600% return in fourteen days, described as both guaranteed and risk-free, with no explanation of what generates it beyond the words "forex/crypto arbitrage".',
        why: 'Return and risk move together — that relationship is the foundation of finance. A claim of high return with zero risk is not an unusually good offer; it is a claim that the relationship does not apply, which needs extraordinary evidence.',
        how: 'Ask exactly where the money comes from. If the answer cannot be explained in plain language, that is the finding.',
      },
      {
        kind: 'authority',
        tone: 'caution',
        note: '"CBN approved" is asserted, not evidenced.',
        what: 'No licence number, no register entry, no regulator reference is given for the approval claim.',
        why: 'Financial regulators maintain public registers precisely so that claims like this can be checked. Naming a regulator without a licence number invokes authority while avoiding it.',
        how: 'Search the regulator\'s own public register for the company name. Absence from the register is meaningful.',
      },
      {
        kind: 'manipulation',
        tone: 'caution',
        note: 'Secrecy is enforced, framed as protection.',
        what: '"Do not discuss this platform outside the group" is presented as defending the scheme against competitors.',
        why: 'Isolation from outside opinion is a recognised feature of investment fraud. The people most likely to recognise the pattern are exactly the ones you are being told not to consult.',
        how: 'Describe the offer to one person outside the group, in your own words. Notice how it sounds when you say it aloud.',
      },
      {
        kind: 'source',
        tone: 'check',
        note: 'Testimonials cannot be traced or contacted.',
        what: 'First names and cities only. Screenshots of payouts are images, which can be edited or borrowed.',
        why: 'Testimony is the easiest kind of evidence to manufacture, and screenshots carry no verification. Both are chosen for their emotional weight rather than their checkability.',
        how: 'Ask whether you could contact any named person independently. If not, treat it as marketing rather than evidence.',
      },
      {
        kind: 'urgency',
        tone: 'caution',
        note: 'Seven slots, closing at 10pm.',
        what: 'Artificial scarcity plus a same-night deadline on a decision involving at least ₦50,000.',
        why: 'The size of the decision and the length of the window are deliberately mismatched. Financial decisions of this size normally warrant days.',
        how: 'Impose your own rule: no money moves the same day it is proposed. Sleep on every financial decision.',
      },
      {
        kind: 'context',
        tone: 'missing',
        note: 'No company, no address, no directors, no terms.',
        what: 'There is no registered company name, no office, no named directors, and no written agreement.',
        why: 'If something goes wrong, these details are the only route to recourse. Their absence means there is nobody to pursue.',
        how: 'Look up the company on the corporate registry. If there is no company to look up, there is no counterparty.',
      },
      {
        kind: 'emotion',
        tone: 'check',
        note: 'It sells relief, not returns.',
        what: 'Rent paid, a car bought — the testimonies describe pressures lifted rather than financial performance.',
        why: 'Appeals aimed at real financial stress are especially effective because the need is genuine. That does not make the offer genuine, and recognising the appeal is not a judgement on anyone who felt it.',
        how: 'Notice which feeling the offer is answering. Then ask whether the evidence would convince you if you did not have that need.',
      },
    ],
    lesson: {
      title: 'Risk and return travel together',
      hook: '"Guaranteed high return" describes something that does not exist, not something rare.',
      body: 'Anything offering a return far above ordinary rates is being paid for by someone taking on risk. When an offer claims both very high returns and zero risk, the honest question is: who is absorbing it? In schemes that pay early participants with later participants\' money, the answer is the people who join last — and there is no way to know in advance whether that is you.',
      takeaways: [
        'Ask plainly: where does the money come from? Demand an answer you can follow.',
        'Check the regulator\'s public register yourself — approval claims are checkable.',
        'A rule that beats every deadline: no money moves the same day it is proposed.',
      ],
      practice:
        'Say the offer out loud to one person outside the group. Notice what changes.',
    },
    skills: ['evidence', 'source', 'bias'],
    resources: ['sec-ng', 'cbn', 'efcc', 'fij'],
  },

  /* ----------------------------------------------------------------- 10 */
  {
    id: 'ai-flood-image',
    category: 'AI-generated image',
    tone: 'check',
    title: 'A dramatic photo of a collapsed bridge',
    teaser:
      'A striking image spreads with an alarming caption. Look closely at the picture itself.',
    post: {
      platform: 'x',
      sender: 'LagosPulse',
      senderSub: '@lagos_pulse_ng · 47m',
      initials: 'LP',
      forwarded: null,
      time: '47m',
      text: `BREAKING: Major bridge collapses in Lagos after heavy flooding. Hundreds feared trapped. Avoid the area completely.

Government has said NOTHING. Share this so the world can see 🇳🇬💔`,
      illustration: 'flood-bridge',
      engagement: { reactions: '31K', comments: '4.2K', shares: '52K' },
    },
    reflect: [
      {
        id: 'r1',
        q: 'Look at the image for twenty seconds. What do you notice?',
        hint: 'Look at edges, hands, text, reflections and repeating shapes.',
        placeholder: 'The writing on the sign looks strange…',
      },
      {
        id: 'r2',
        q: 'What would confirm that this happened, beyond the photo?',
        hint: 'Photos travel alone. What would travel with a real event?',
        placeholder: 'Multiple photos from different angles, emergency services…',
      },
      {
        id: 'r3',
        q: 'Why does "the government has said nothing" make it more shareable?',
        hint: 'It converts silence into evidence.',
        placeholder: 'It makes sharing feel like a duty…',
      },
    ],
    signals: [
      {
        kind: 'ai',
        tone: 'check',
        note: 'Several details behave the way generated images tend to.',
        what: 'Text on the signage does not resolve into real words. A vehicle in the middle distance blends into the railing without a clear boundary. The crowd contains repeated figures, and one person\'s hand does not have a countable number of fingers.',
        why: 'Image generators reproduce the overall look of a scene very convincingly but struggle with rule-bound detail — legible writing, hands, and consistent repeated structures. These are useful places to look, though none of them alone is proof.',
        how: 'Zoom into three places: any writing, any hands, and any repeating pattern like railings or crowds. Ask whether each obeys its own rules.',
      },
      {
        kind: 'visual',
        tone: 'check',
        note: 'Light and reflection are not fully consistent.',
        what: 'Shadows on the left of the frame fall in a different direction from those on the right, and the water reflects the sky but not the structure standing in it.',
        why: 'Real scenes obey a single light source and consistent physics. Composites and generated images frequently break this in ways that feel wrong before you can name why.',
        how: 'Pick two objects and trace their shadows. If they point differently without a second light source, note it.',
      },
      {
        kind: 'origin',
        tone: 'missing',
        note: 'No photographer, no location, no time.',
        what: 'The post names no photographer, no precise location, and no timestamp for when the image was taken as opposed to posted.',
        why: 'Real event photography usually has a traceable origin. An image with no provenance is asking to be believed on its appearance alone.',
        how: 'Run a reverse image search. It shows whether the image has appeared before, and often where it truly came from.',
      },
      {
        kind: 'corroboration',
        tone: 'missing',
        note: 'A single image, from a single account.',
        what: 'A bridge collapse in a major city would generate many images from many angles, plus emergency response, traffic diversions and immediate broadcast coverage.',
        why: 'Genuine large events produce a flood of independent material within minutes. A dramatic event evidenced by exactly one image is a pattern worth noticing.',
        how: 'Search for any second, independent image of the same scene. Multiple angles from unconnected people is strong corroboration.',
      },
      {
        kind: 'manipulation',
        tone: 'check',
        note: 'Official silence is presented as proof of a cover-up.',
        what: '"Government has said NOTHING" turns the absence of confirmation into evidence, and frames sharing as a corrective duty.',
        why: 'This construction is unfalsifiable: silence confirms it, and a denial would also confirm it. It also short-circuits the normal check of waiting for official response.',
        how: 'Ask what response would change the claim. If nothing could, the claim is not making a testable statement.',
      },
      {
        kind: 'emotion',
        tone: 'check',
        note: 'Fear plus civic duty.',
        what: '"Hundreds feared trapped" and "share so the world can see" pair alarm with a moral instruction.',
        why: 'Alarming visual claims spread faster than any correction that follows. In genuine emergencies, inaccurate information also diverts attention from real response efforts.',
        how: 'In a suspected emergency, check the emergency service\'s own channel first. That is both the fastest verification and the most useful information.',
      },
    ],
    lesson: {
      title: 'Zoom in on text, hands and reflections',
      hook: 'Generated images get the overall feeling right and the small rules wrong.',
      body: 'You do not need a detector to look carefully. Image generators work by producing what a scene usually looks like, which means they are excellent at atmosphere and unreliable at anything governed by strict rules: writing that must spell real words, hands that must have five fingers, railings that must repeat evenly, light that must come from one place. Those are the places to zoom. As generators improve, single clues get weaker — so the strongest check remains provenance: where did this image first appear?',
      takeaways: [
        'Zoom into any writing first — generated text usually falls apart.',
        'Reverse image search tells you where a picture has been before.',
        'Real major events produce many images from many people, fast.',
      ],
      practice:
        'Pick any striking photo in your feed today and zoom into one piece of text in it.',
    },
    skills: ['visual', 'source', 'context'],
    resources: ['reverse-image', 'invid', 'africacheck', 'unesco-mil'],
  },
]

/* ------------------------------------------------------------------ Decide */
export const DECISION_OPTIONS = [
  {
    id: 'share-confident',
    label: 'Share confidently',
    desc: 'I have checked enough that I would stand behind this.',
    icon: 'send',
    response: {
      title: 'That is a real decision, and it is yours to make.',
      body: 'Sharing with confidence is a legitimate outcome — media literacy is not the same as never sharing. The question worth sitting with is what specifically convinced you. If you can name the source you checked and where you found it, your confidence is resting on something. If the honest answer is "it felt right", that is worth noticing too, without any judgement.',
      nudge: 'Try finishing this sentence: "I am confident because I saw ____ on ____."',
    },
  },
  {
    id: 'verify',
    label: 'Verify further',
    desc: 'I want to check one or two things first.',
    icon: 'search',
    response: {
      title: 'This is usually the most useful answer.',
      body: 'Choosing to check is not indecision — it is the habit this whole app is built around. The most effective version is specific: pick exactly one thing to verify and one place to verify it, rather than a vague intention to look into it later.',
      nudge: 'Name one check and one source. For example: "the domain, on the organisation\'s official site".',
    },
  },
  {
    id: 'share-context',
    label: 'Share with context',
    desc: 'I will pass it on with what I noticed.',
    icon: 'chat',
    response: {
      title: 'This is often the kindest option in a family group.',
      body: 'Adding context lets you stay part of the conversation instead of silently withdrawing from it. It also models the habit for everyone else in the group, which spreads further than a correction ever would. Keep it short, warm, and about the message rather than the person who sent it.',
      nudge: 'Try: "I got this too — I could not find it on the official site yet. Has anyone else checked?"',
    },
  },
  {
    id: 'hold',
    label: 'Do not share yet',
    desc: 'I will hold this until I know more.',
    icon: 'pause',
    response: {
      title: 'Holding is an action, not an absence of one.',
      body: 'Choosing not to forward is the quietest and most underrated intervention available. Nothing is lost by waiting — genuine information stays true, and official channels catch up quickly. If the message came from someone you love, a warm direct reply keeps the relationship whole without passing the message on.',
      nudge: 'If you want to reply: "Thank you for thinking of me — I am still checking this one."',
    },
  },
]

export function challengeOfTheDay(date = new Date()) {
  const dayNumber = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000,
  )
  return CHALLENGES[dayNumber % CHALLENGES.length]
}

export function getChallenge(id) {
  return CHALLENGES.find((c) => c.id === id) || CHALLENGES[0]
}
