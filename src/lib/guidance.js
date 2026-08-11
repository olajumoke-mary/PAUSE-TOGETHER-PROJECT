/* =========================================================================
   Pause Together — Guidance

   Turns an analysed message into the three things the investigation screen
   shows, and the reflection the Understand step shows:

     1. What we noticed        — the type of message, and what stands out
     2. Think about it         — questions that push the thinking further
     3. Continue investigating — where to go looking next

   Nothing here decides whether anything is true. Every question and every
   next step hands the checking back to the reader.

   Everything is derived from the patterns the analyser actually found, so
   two different messages produce two different sets.
   ========================================================================= */

/* ------------------------------------------------------- Classification */

const TYPES = [
  {
    id: 'question',
    label: 'A question being asked',
    note: 'This reads as a question rather than a claim, so the useful work is narrowing what is actually being asked.',
    test: (t) =>
      /\?\s*$/.test(t.trim()) ||
      /^\s*(what|why|how|who|when|where|which|is|are|was|were|does|do|did|can|could|should|would|will)\b/i.test(t),
  },
  {
    id: 'health',
    label: 'A health claim or remedy',
    note: 'Health messages carry a high cost of being wrong, which raises the standard of evidence worth asking for.',
    test: (t) =>
      /\b(cure|cures|remedy|treatment|disease|cancer|diabetes|blood pressure|bp\b|covid|vaccine|virus|infection|symptom|drug|medicine|medication|herbal|dosage|doctor|hospital|clinic|health)\b/i.test(
        t,
      ),
  },
  {
    id: 'money',
    label: 'An offer involving money',
    note: 'Where money moves, the cost of being wrong is high and usually cannot be reversed.',
    test: (t) =>
      /₦|\b(ngn|naira|dollars?|payment|pay|fee|transfer|deposit|investment|invest|profit|returns?|giveaway|free data|bonus|grant|loan|cash|forex|crypto|bitcoin)\b/i.test(
        t,
      ),
  },
  {
    id: 'job',
    label: 'A recruitment or opportunity message',
    note: 'Recruitment messages are worth checking against the employer’s own channels before anything else.',
    test: (t) => /\b(recruitment|vacanc|job|hiring|employment|apply|applicant|shortlist|salary|cv\b|interview)\w*/i.test(t),
  },
  {
    id: 'news',
    label: 'A news-style claim about an event',
    note: 'Claims about events can be checked against what independent newsrooms and official bodies are reporting.',
    test: (t) =>
      /\b(breaking|announce[sd]?|reported|report|confirmed|government|minister|president|police|election|inec|court|killed|died|attack|collapse|banned|approved)\b/i.test(
        t,
      ),
  },
  {
    id: 'chain',
    label: 'A message asking to be forwarded',
    note: 'When sharing is built into the message, the instruction deserves as much attention as the information.',
    test: (t) => /\b(forward|share|broadcast|pass (this|it) on|do not break|amen|blessing)\b/i.test(t),
  },
  {
    id: 'link',
    label: 'Mostly a link',
    note: 'With little text to read, most of what can be learned sits in the address itself.',
    test: (t) => {
      const words = t.split(/\s+/).filter(Boolean)
      return words.length <= 8 && /(https?:\/\/|\w+\.\w{2,})/i.test(t)
    },
  },
  {
    id: 'opinion',
    label: 'A judgement or opinion',
    note: 'Opinions can be well argued but cannot be verified, so the useful question is what they rest on.',
    test: (t) =>
      /\b(worst|best|terrible|wonderful|should|must|useless|amazing|awful|greatest|hate|love|disgraceful|unacceptable)\b/i.test(
        t,
      ),
  },
]

const DEFAULT_TYPE = {
  id: 'claim',
  label: 'A statement presented as fact',
  note: 'It states something about the world, which means it can in principle be checked against a source.',
}

export function classifyMessage(text = '') {
  const t = String(text)
  return TYPES.find((type) => type.test(t)) || DEFAULT_TYPE
}

/* ----------------------------------------------------------- Questions */
/* Keyed by the signal kind that triggered them, so the questions a reader
   sees follow from what was actually noticed in their message. */

export const SIGNAL_QUESTIONS = {
  source: 'Who said this first — not who sent it to you? Can you follow the chain back a step?',
  origin: 'If you tried to trace this to its origin, where would the trail stop?',
  evidence: 'What would count as good evidence here, and does the message actually offer any of it?',
  context: 'What has been left out that you would need in order to understand this properly?',
  date: 'When did this happen, as opposed to when it reached you?',
  emotion: 'How did this make you feel before you thought about it? Does the feeling survive a plain reading?',
  urgency: 'What would you actually lose by waiting a day before acting on this?',
  manipulation: 'What is this message asking you to do, and who benefits when you do it?',
  authority: 'Which specific person or organisation is behind this claim, and could you reach them?',
  visual: 'What in the image could you check — the writing, the shadows, where it first appeared?',
  ai: 'If this image were made rather than taken, what detail would give it away?',
  corroboration: 'If this were accurate, who else would be reporting it by now?',
  money: 'Who receives the money, and what happens if nothing is delivered?',
  link: 'Where does that address actually lead when you read it from the last dot backwards?',
}

const TYPE_QUESTIONS = {
  question: 'What exactly is being asked here? Could the question be narrowed enough to have one answer?',
  health: 'What would a pharmacist or clinician say about this, and how quickly could you ask one?',
  money: 'What is being promised, and what is being asked of you in return?',
  job: 'Which organisation is hiring, and does this appear on their own careers page?',
  news: 'Which independent newsroom is carrying this, if any?',
  chain: 'What would remain of this message if the instruction to share it were removed?',
  link: 'What can you learn from the address alone, without opening it?',
  opinion: 'What facts would someone need to establish before this judgement could stand?',
  claim: 'What single detail in this could you check first, in under five minutes?',
}

const GENERAL_QUESTIONS = [
  'What would have to be true for this to hold up?',
  'What would change your mind about it?',
  'Who would you trust to tell you whether this is right, and why them?',
]

/* -------------------------------------------------------- Next steps */

const NEXT_STEPS = {
  link: {
    title: 'Read the address before you open it',
    body: 'Find the last dot and read the two parts around it. That is who owns the page. On a phone, press and hold a link to preview it without opening.',
  },
  money: {
    title: 'Check the organisation on its own channels',
    body: 'Go to the company or agency directly — its official site or app — rather than any link you were sent. Nothing should move until the recipient checks out.',
  },
  corroboration: {
    title: 'Look for independent coverage',
    body: 'Search two or three distinctive words from the message. Then notice whether the results are genuinely separate sources, or copies of the same forward.',
  },
  date: {
    title: 'Pin down when this happened',
    body: 'Search the claim together with a year. A great deal of misinformation is real information from years ago, reshared as though it were this week.',
  },
  authority: {
    title: 'Find the named source',
    body: 'Look for the person or body the claim is attributed to, and see whether they have said it anywhere you can reach.',
  },
  visual: {
    title: 'Run a reverse image search',
    body: 'Upload or paste the picture into a reverse image search. It shows where an image has appeared before, which is usually the fastest way to place it.',
  },
  ai: {
    title: 'Zoom in, then check where it came from',
    body: 'Look closely at any writing, hands and repeated patterns. Then run a reverse image search, because provenance beats any single visual clue.',
  },
  health: {
    title: 'Ask a health source you can reach',
    body: 'A pharmacist can answer most medicine questions for free, and national health agencies publish plain-language guidance.',
  },
}

const DEFAULT_NEXT_STEPS = [
  {
    title: 'Search a distinctive phrase from it',
    body: 'Copy an unusual sentence and search it. If everything you find is the same forward, you have learned that it has no independent source yet.',
  },
  {
    title: 'Ask the person who sent it',
    body: '"Where did you get this?" is a friendly question that often resolves things in one step — and reaching a dead end is itself a finding.',
  },
]

/* ------------------------------------------------------ Skill phrases */

const SKILL_PHRASES = {
  source: 'Separating who sent a message from who first said it',
  origin: 'Tracing a claim back toward its origin',
  evidence: 'Telling the difference between a claim and evidence for it',
  context: 'Noticing what has been left out, not only what is present',
  date: 'Asking when something happened, not just when it arrived',
  emotion: 'Spotting language written to move you rather than inform you',
  urgency: 'Recognising a deadline as something that itself needs checking',
  manipulation: 'Seeing what a message is asking you to do, and who gains',
  authority: 'Asking for a name behind an appeal to authority',
  visual: 'Looking closely at an image instead of accepting it whole',
  ai: 'Checking the small details a generated image tends to get wrong',
  corroboration: 'Asking who else would be reporting this',
  money: 'Slowing down when money is involved',
  link: 'Reading a web address properly before trusting it',
}

/* ---------------------------------------------------------- Lessons */
/* One idea, plus the habit to carry into real life. */

const LESSONS = {
  link: {
    idea: 'The most official-looking part of a web address is usually the part that matters least. What decides where you land is the owning domain at the end, and everything in front of it can be invented by whoever controls it.',
    nextTime: 'Before opening a link, read it from the last dot backwards and ask whether that owner makes sense for the claim.',
  },
  money: {
    idea: 'Return and risk move together. When something offers a large benefit for little risk, the honest question is not whether it is generous but who is absorbing the risk instead.',
    nextTime: 'Make it a rule that no money moves the same day it is proposed. Almost nothing genuine is lost by sleeping on it.',
  },
  urgency: {
    idea: 'Urgency is often a design choice rather than a fact. A short deadline works by removing the moment in which you would normally stop and check.',
    nextTime: 'Treat the deadline itself as a claim to verify, then ask what you would really lose by waiting a day.',
  },
  emotion: {
    idea: 'Emotional wording is not evidence, but it strongly predicts how far a message travels. Strong feeling also makes small details easier to skip past.',
    nextTime: 'Reread the message in plain, flat language in your head. Whatever survives is the actual claim, and it is usually much smaller.',
  },
  authority: {
    idea: 'Unnamed expertise cannot be questioned or corrected. Borrowing the feeling of authority is cheap; being accountable for a claim is not.',
    nextTime: 'Ask for one specific: which person, at which organisation, saying it where.',
  },
  corroboration: {
    idea: 'Significant claims leave traces. If something important were true, people with something to lose would usually be reporting it too.',
    nextTime: 'Search a distinctive phrase and check whether the results are separate sources or copies of the same message.',
  },
  date: {
    idea: 'Missing context changes meaning. An undated claim can recirculate for years, and a great deal of misinformation is genuine information from another time.',
    nextTime: 'Ask when something happened, as distinct from when it reached you.',
  },
  context: {
    idea: 'A message can contain no false statement at all and still leave you unable to understand what happened. What is missing often matters more than what is said.',
    nextTime: 'Ask what you would need to know before this could mean anything — a place, a period, a comparison.',
  },
  evidence: {
    idea: 'Strong claims need strong evidence. Evidence is strongest when someone who does not trust you could still go and check it for themselves.',
    nextTime: 'Ask what would count as proof here, then notice whether any of it is actually offered.',
  },
  source: {
    idea: 'The person who sent you a message is a relationship, not a source. We lend a claim the credibility of whoever handed it to us, which is exactly what makes trusted groups such an effective route for bad information.',
    nextTime: 'Ask where something started, not just who sent it.',
  },
  origin: {
    idea: 'Tracing a claim often ends at a gap rather than a source. Reaching "I cannot find where this began" is a real finding, not a failure.',
    nextTime: 'Follow a claim back one step at a time and notice where the trail stops.',
  },
  manipulation: {
    idea: 'When a message tells you what to do with it, that instruction is doing work of its own. Content that is optimised for spreading is not necessarily optimised for being right.',
    nextTime: 'Separate the information from the instruction and judge each on its own.',
  },
  visual: {
    idea: 'Images carry a feeling of proof that they have not earned. A picture can be real and still be from another place, another year, or another story entirely.',
    nextTime: 'Before believing a striking image, check where it first appeared.',
  },
  ai: {
    idea: 'Generated images get the overall impression right and the small rules wrong — writing that must spell words, hands that must have five fingers, light that must come from one place.',
    nextTime: 'Zoom into any text in a striking image first, then check where the image came from.',
  },
}

const TYPE_LESSONS = {
  question: {
    idea: 'Broad questions usually need narrowing before they can be answered well. A question that could mean several things will attract an answer to whichever meaning the answerer picked.',
    nextTime: 'Before accepting an answer, check that the question was specific enough to have one.',
  },
  health: {
    idea: 'Not every claim deserves the same scrutiny. Scale the evidence you ask for to the cost of being wrong — and with health, that cost is high and often hard to reverse.',
    nextTime: 'Before acting on health advice, ask what happens to someone who follows it and it turns out to be wrong.',
  },
  opinion: {
    idea: 'Facts and opinions are not rivals, but mixing them lets a checkable detail make an unchecked judgement feel proven.',
    nextTime: 'Separate the parts you could verify from the parts that are someone’s position.',
  },
  claim: {
    idea: 'A claim is only as strong as what stands behind it. The useful question is not "does this sound right?" but "could someone who distrusts me go and check it?"',
    nextTime: 'Pick the single most checkable detail and check just that one.',
  },
}

/* ------------------------------------------------------------- Build */

const TONE_RANK = { caution: 0, check: 1, missing: 2, support: 3, neutral: 4 }

export function buildGuidance({ text = '', signals = [] } = {}) {
  const classification = classifyMessage(text)

  const ranked = [...signals].sort(
    (a, b) => (TONE_RANK[a.tone] ?? 9) - (TONE_RANK[b.tone] ?? 9),
  )
  const kinds = [...new Set(ranked.map((s) => s.kind))]

  /* ---- Think about it ---- */
  const questions = []
  const push = (q) => {
    if (q && !questions.includes(q)) questions.push(q)
  }
  push(TYPE_QUESTIONS[classification.id])
  for (const kind of kinds) {
    if (questions.length >= 5) break
    push(SIGNAL_QUESTIONS[kind])
  }
  for (const q of GENERAL_QUESTIONS) {
    if (questions.length >= 3) break
    push(q)
  }

  /* ---- Continue investigating ---- */
  const nextSteps = []
  const seen = new Set()
  const addStep = (step) => {
    if (step && !seen.has(step.title)) {
      seen.add(step.title)
      nextSteps.push(step)
    }
  }
  if (NEXT_STEPS[classification.id]) addStep(NEXT_STEPS[classification.id])
  for (const kind of kinds) {
    if (nextSteps.length >= 3) break
    addStep(NEXT_STEPS[kind])
  }
  for (const step of DEFAULT_NEXT_STEPS) {
    if (nextSteps.length >= 3) break
    addStep(step)
  }

  /* ---- The lesson ---- */
  const dominant = kinds.find((k) => LESSONS[k])
  const base = LESSONS[dominant] || TYPE_LESSONS[classification.id] || TYPE_LESSONS.claim

  const skills = kinds
    .map((k) => SKILL_PHRASES[k])
    .filter(Boolean)
    .slice(0, 4)
  if (skills.length < 2) {
    skills.push('Reading a message slowly before reacting to it')
  }

  return {
    classification,
    questions,
    nextSteps,
    lesson: {
      title: 'One idea to take with you',
      idea: base.idea,
      skills,
      nextTime: base.nextTime,
    },
  }
}

/* Authored challenges keep their hand-written lesson; this maps it onto the
   same shape so both paths render through one component. */
export function lessonFromChallenge(challenge) {
  const signals = challenge.signals || []
  const kinds = [...new Set(signals.map((s) => s.kind))]
  const skills = kinds
    .map((k) => SKILL_PHRASES[k])
    .filter(Boolean)
    .slice(0, 4)

  const l = challenge.lesson || {}
  const firstSentence = String(l.body || '').split(/(?<=\.)\s+/)[0] || ''

  return {
    title: l.title || 'One idea to take with you',
    idea: [l.hook, firstSentence].filter(Boolean).join(' '),
    skills: skills.length ? skills : ['Reading a message slowly before reacting to it'],
    nextTime: l.practice || 'Pick the single most checkable detail and check just that one.',
  }
}

export function guidanceFromChallenge(challenge) {
  const built = buildGuidance({
    text: challenge.post?.text || '',
    signals: challenge.signals || [],
  })
  return { ...built, lesson: lessonFromChallenge(challenge) }
}
