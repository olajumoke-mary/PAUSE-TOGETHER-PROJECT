/* =========================================================================
   Pause Together — Claim-specific explanations

   Every observation must read as though it were written about THIS claim.
   The test each one has to pass:

     "If you swapped the reader's message for a completely different one,
      would this sentence still make sense?"

   If yes, it is a textbook definition and does not belong here.

   Two things make an explanation specific:

     1. QUOTING the exact wording that triggered the observation.
     2. TOPIC — a claim about wildlife needs a different "why it matters"
        and a different "where to check" than a claim about money.

   Nothing here decides whether the claim is true.
   ========================================================================= */

/* ------------------------------------------------------------- Topics */
/* subject  — sentence-start noun phrase for the topic
   depends  — what claims on this topic actually turn on
   where    — the kind of place a reader would go to check
   Order matters: the most specific tests come first. */

const TOPICS = [
  {
    id: 'wildlife',
    test: /\b(whale|whales|dolphin|shark|barnacle|animal|animals|wildlife|bird|birds|snake|elephant|lion|marine|conservation|species|habitat|pet|dog|cat|cattle|livestock)\b/i,
    subject: 'Guidance about interacting with animals',
    depends: 'expert advice and the specific situation',
    where: 'a wildlife or conservation organisation',
    evidence: 'a conservation guideline, an expert assessment, or anyone who studies this',
    missing: 'which animals, in which situations, and who should be doing it',
  },
  {
    id: 'health',
    test: /\b(health|cure|cures|remedy|disease|blood pressure|medicine|medication|drug|drugs|doctor|clinic|hospital|symptom|cancer|diabetes|vaccine|treatment|dose|body|immune|infection|pregnan\w+|mental health)\b/i,
    subject: 'Health advice',
    depends: 'dose, a person’s own circumstances and medical guidance',
    where: 'a pharmacist or a national health agency',
    evidence: 'a study, a dose, or a clinician’s guidance',
    missing: 'how much, how often, and for whom',
  },
  {
    id: 'food',
    test: /\b(food|eat|eating|diet|nutrition|sugar|salt|fruit|vegetable|meal|cooking|beverage|alcohol|caffeine)\b/i,
    subject: 'Claims about food and diet',
    depends: 'quantity, how often, and who is eating it',
    where: 'a national nutrition or food safety authority',
    evidence: 'a quantity, a frequency, or a nutrition source',
    missing: 'how much, how often, and for whom',
  },
  {
    id: 'money',
    test: /₦|\b(naira|money|invest\w*|profit|loan|salary|grant|payment|bank|price|cost|fee|crypto|forex|bitcoin|refund|cash)\b/i,
    subject: 'Claims involving money',
    depends: 'the exact terms, the timing, and who is offering it',
    where: 'the regulator’s public register, or the organisation’s own site',
    evidence: 'the terms, the issuing body, or a reference you could quote back',
    missing: 'how much, by when, and on what terms',
  },
  {
    id: 'weather',
    test: /\b(weather|climate|rain|rainfall|temperature|flood|drought|season|storm|humidity|harmattan|heat|cold)\b/i,
    subject: 'Claims about weather and climate',
    depends: 'measurement over long periods, in a specific place',
    where: 'a meteorological agency’s published records',
    evidence: 'a measurement, a period, or a place being compared',
    missing: 'where, and over what period',
  },
  {
    id: 'politics',
    test: /\b(government|minister|president|election|policy|senate|governor|inec|ministry|parliament|court|law|bill|council)\b/i,
    subject: 'Claims about official action',
    depends: 'a public record that anyone can look up',
    where: 'the ministry or agency’s own announcements',
    evidence: 'a statement, a document, or a named official',
    missing: 'when it happened, and which body decided it',
  },
  {
    id: 'education',
    test: /\b(school|student|students|university|exam|tuition|scholarship|jamb|waec|neco|admission|teacher|campus|nysc)\b/i,
    subject: 'Claims about education programmes',
    depends: 'an official announcement with dates and eligibility',
    where: 'the institution’s or education ministry’s own website',
    evidence: 'a circular, a deadline, or eligibility criteria',
    missing: 'who is eligible, and by when',
  },
  {
    id: 'safety',
    test: /\b(crime|police|kidnap\w*|robbery|attack|accident|fire|security|arrest|violence|emergency)\b/i,
    subject: 'Claims about safety',
    depends: 'where and when it happened, and who recorded it',
    where: 'police or emergency service statements',
    evidence: 'a location, a date, or a police statement',
    missing: 'where, when, and how it was recorded',
  },
  {
    id: 'tech',
    test: /\b(phone|app|ai\b|computer|internet|software|whatsapp|facebook|google|device|battery|network|data plan|website)\b/i,
    subject: 'Claims about technology',
    depends: 'which version, which setting, and under what conditions',
    where: 'the platform’s or manufacturer’s own documentation',
    evidence: 'a version, a setting, or the platform’s own documentation',
    missing: 'which device, which version, and under what conditions',
  },
  {
    id: 'work',
    test: /\b(job|jobs|recruit\w*|vacanc\w+|employ\w*|hiring|interview|workplace|career)\b/i,
    subject: 'Claims about jobs and hiring',
    depends: 'who the employer is and what their own channels say',
    where: 'the employer’s official careers page',
    evidence: 'the employer’s name, a job title, or an official posting',
    missing: 'which employer, which role, and by when',
  },
]

const GENERAL_TOPIC = {
  id: 'general',
  subject: 'A claim like this',
  depends: 'context that the wording leaves out',
  where: 'whoever said it first',
  evidence: 'a source, a number, or a document',
  missing: 'how much, how often, and for whom',
}

export function detectTopic(text = '') {
  return TOPICS.find((t) => t.test.test(String(text))) || GENERAL_TOPIC
}

const lower = (s) => (s ? s.charAt(0).toLowerCase() + s.slice(1) : s)
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s)

/* "Claims about weather ... depend", but "Health advice ... depends". */
const dependsVerb = (topic) => (/^claims\b/i.test(topic.subject) ? 'depend' : 'depends')

/* "Why it matters" leads with the general reason noticing this helps — then
   grounds it in the topic, descriptively. It never says the claim is wrong,
   only what a reader on this topic would usually go and ask about. */
const withTopic = (principle, topic) =>
  `${principle} For ${lower(topic.subject)}, that usually means asking about ${topic.depends}.`

/* --------------------------------------------------- Phrase extraction */

/* "we should do it", "you must never", "everyone needs to" */
const DIRECTIVE_RE =
  /\b((?:we|you|everyone|people|they|nobody|no one)\s+(?:should|must|need to|needs to|have to|has to|ought to)(?:\s+[a-z]+){0,2})/i

/* "always drink", "never eat", "don't share" */
const IMPERATIVE_RE = /\b((?:always|never)\s+[a-z]+|do\s?n[o']?t\s+[a-z]+)/i

export function findDirective(text = '') {
  const m = String(text).match(DIRECTIVE_RE) || String(text).match(IMPERATIVE_RE)
  return m ? m[1].trim() : null
}

/* The clause a vague word actually sits in, so we can quote something the
   reader will recognise rather than a bare adjective. */
export function findClause(text = '', word = '') {
  if (!word) return null
  const sentences = String(text).split(/(?<=[.!?])\s+|\n+/)
  const hit = sentences.find((s) => new RegExp(`\\b${word}\\b`, 'i').test(s))
  if (!hit) return null
  const trimmed = hit.trim().replace(/^["“']|["”']$/g, '')
  return trimmed.length > 90 ? `${trimmed.slice(0, 87).trimEnd()}…` : trimmed
}

/* The claim's main assertion, short enough to quote back in a sentence.
   Leading hedges like "I think" are stripped so the quote is the claim
   itself rather than the framing around it. */
export function findAssertion(text = '') {
  const first =
    String(text)
      .split(/(?<=[.!?])\s+|\n+/)
      .map((x) => x.trim())
      .filter((x) => x.split(/\s+/).length >= 3)[0] || String(text).trim()

  const stripped = first
    .replace(/^(?:i\s+(?:think|believe|feel|heard|read)|apparently|reportedly|they say)\b[,:]?\s*/i, '')
    .replace(/[.!?]+$/, '')
    .trim()

  return stripped.length > 80 ? `${stripped.slice(0, 77).trimEnd()}…` : stripped
}

/* =========================================================================
   Explanation builders

   Each returns { what, why, how } already anchored to the claim.
   ========================================================================= */

export function explainHedging({ text, topic }) {
  const directive = findDirective(text)
  const quoted = directive || findAssertion(text)

  return {
    what: `The wording uses “${quoted}”, which presents this as applying broadly. It doesn’t include qualifiers such as “may”, “for some people”, “often”, “sometimes”, or “in some cases”.`,
    why: withTopic('Broad claims are often easier to remember and to share. Noticing whether a claim includes qualifiers helps you know what questions to ask, and what evidence to look for, before accepting or sharing it.', topic),
    how: `Look for the original source. Does it use the same wording, or does it include qualifications, conditions or exceptions that are not in this version? ${cap(topic.where)} is a place to start.`,
  }
}

export function explainVague({ text, word, topic }) {
  const clause = findClause(text, word)

  return {
    what: clause
      ? `In “${clause}”, the word “${word}” appears without a definition. The wording doesn’t say in what way, for whom, or by how much.`
      : `The word “${word}” appears without a definition. The wording doesn’t say in what way, for whom, or by how much.`,
    why: withTopic(`Words like “${word}” can be read differently by different people. Noticing an undefined term tells you which part of the claim you would need to pin down before it could be checked.`, topic),
    how: `Find the original source and see whether it defines “${word}” — with a measure, a threshold or a comparison that this version doesn’t include. ${cap(topic.where)} is a place to start.`,
  }
}

export function explainScope({ topic }) {
  return {
    what: `The wording doesn’t specify ${topic.missing}.`,
    why: withTopic('Claims stated without limits are quicker to read and easier to pass on. Noticing which details are unspecified tells you exactly what a fuller version would need to include.', topic),
    how: `Look for the original source and check whether it specifies ${topic.missing}. ${cap(topic.where)} is a place to start.`,
  }
}

export function explainNoEvidence({ topic }) {
  return {
    what: `The claim appears on its own. There is no ${topic.evidence} included with it.`,
    why: withTopic('A claim and the support for a claim are separate things, and only the claim is present here. Noticing that tells you what you would need to go and find.', topic),
    how: `Decide what would count as support for you, then look for that specific thing at ${topic.where}.`,
  }
}

export function explainOrigin({ text, topic }) {
  return {
    what: `Nothing in “${findAssertion(text)}” identifies who says so. There is no “according to”, no named person and no publication.`,
    why: withTopic('Attribution is what lets a reader follow something back and check it for themselves. Noticing that it is absent tells you the first thing to go looking for.', topic),
    how: `Search a distinctive phrase from it to find where the wording appeared first, then compare that against ${topic.where}.`,
  }
}

export function explainPersonal({ quote, topic }) {
  return {
    what: `The wording attributes this to one person: “${quote}”.`,
    why: 'Personal accounts describe one situation. Noticing that framing tells you what the claim currently rests on, and what a broader version would need to show.',
    how: `Look for whether ${topic.where} describes the same pattern across more than one case.`,
  }
}

export function explainDate({ topic }) {
  return {
    what: 'An event is described, but the wording includes no day, month or year.',
    why: 'Without a date, a message reads the same whenever it arrives. Noticing that helps you ask when something happened, separately from when it reached you.',
    how: `Search the claim together with a year, then compare the date against ${topic.where}.`,
  }
}
