/* =========================================================================
   Pause Together — Investigation helper for your own messages
   -------------------------------------------------------------------------
   IMPORTANT, AND STATED IN THE UI TOO:

   This does not decide whether anything is true. It runs entirely on your
   device, it has no internet access, and it knows nothing about the claim
   being made. All it can do is read the WORDING and STRUCTURE of a message
   and point out patterns that are worth a closer look — the same way a
   trained eye would skim a forward before deciding what to check.

   A message can contain every pattern below and still be accurate.
   A message can contain none of them and still be false.
   Everything here is a prompt to investigate, never a verdict.
   ========================================================================= */

import {
  detectTopic,
  explainDate,
  explainHedging,
  explainNoEvidence,
  explainOrigin,
  explainPersonal,
  explainScope,
  explainVague,
} from './explain.js'

const SHORTENERS = [
  'bit.ly', 'tinyurl.com', 'cutt.ly', 't.co', 'is.gd', 'rb.gy', 'shorturl.at',
  'ow.ly', 'buff.ly', 'rebrand.ly', 'shorte.st', 'tiny.cc', 'bl.ink',
]

const RISKIER_TLDS = [
  'xyz', 'top', 'click', 'link', 'live', 'online', 'site', 'icu', 'tk', 'ml',
  'ga', 'cf', 'gq', 'buzz', 'rest', 'cam', 'zip', 'mov', 'work', 'quest', 'info',
]

const OFFICIAL_NG_SUFFIXES = ['gov.ng', 'edu.ng', 'mil.ng']

const BRAND_TOKENS = [
  'mtn', 'glo', 'airtel', '9mobile', 'gtbank', 'gtb', 'zenith', 'accessbank',
  'uba', 'firstbank', 'fidelity', 'sterling', 'opay', 'palmpay', 'kuda',
  'moniepoint', 'paystack', 'flutterwave', 'cbn', 'nnpc', 'nysc', 'jamb',
  'waec', 'neco', 'inec', 'nafdac', 'ncdc', 'efcc', 'npower', 'dstv', 'gotv',
  'binance', 'whatsapp', 'facebook', 'netflix',
]

const MULTI_SLDS = ['co', 'com', 'gov', 'edu', 'org', 'net', 'ac', 'mil', 'sch']

const PATTERNS = {
  urgency: [
    /\bnow\b/i, /\btoday\b/i, /\bmidnight\b/i, /\btonight\b/i, /\bhurry\b/i,
    /\bimmediately\b/i, /\bexpires?\b/i, /\bclosing\b/i, /\bcloses?\b/i,
    /\blast chance\b/i, /\blimited\b/i, /\bdeadline\b/i, /\bslots? (?:left|remain)/i,
    /\bbefore (?:it|they|the)\b/i, /\bact fast\b/i, /\bfinal (?:call|hours?)\b/i,
    /\bonly \d+\b/i, /\b\d+ ?(?:hours?|hrs?|minutes?) left\b/i,
  ],
  emotion: [
    /\bshocking\b/i, /\bbreaking\b/i, /\burgent\b/i, /\bmiracle\b/i, /\bexposed?\b/i,
    /\bdestroy(?:ed|s)?\b/i, /\bslams?\b/i, /\bdisgraceful\b/i, /\bunbelievable\b/i,
    /\bterrifying\b/i, /\bhorrific\b/i, /\boutrage(?:ous)?\b/i, /\bscandal\b/i,
    /\bdesperate\b/i, /\bheartbreaking\b/i, /\bwarning\b/i, /\bdanger(?:ous)?\b/i,
    /\bcrisis\b/i, /\bpanic\b/i, /\bfinally\b/i,
  ],
  certainty: [
    /\b100 ?%/i, /\bguarantee(?:d)?\b/i, /\brisk[- ]free\b/i, /\bproven\b/i,
    /\bproves?\b/i, /\bdefinitely\b/i, /\bno doubt\b/i, /\bcertainly\b/i,
    /\bcure[sd]?\b/i, /\bnever fails?\b/i, /\balways works?\b/i, /\bconfirmed\b/i,
  ],
  forwarding: [
    /\bforward (?:this |it )?to\b/i, /\bshare (?:this |it )?(?:to|with)\b/i,
    /\bsend (?:this |it )?to \d+/i, /\bbroadcast\b/i, /\bdo ?n[o']?t break the chain\b/i,
    /\bshare share\b/i, /\bpass (?:this|it) on\b/i, /\btell everybody\b/i,
    /\bshare to \d+ (?:groups?|friends?|people)/i, /\blet (?:the )?world (?:see|know)\b/i,
  ],
  money: [
    /₦/, /\bngn\b/i, /\bnaira\b/i, /\bpay(?:ment)?\b/i, /\bfee\b/i, /\btransfer\b/i,
    /\bdeposit\b/i, /\baccount (?:number|no|details)/i, /\bacct\b/i, /\bsend money\b/i,
    /\bregistration fee\b/i, /\bminimum of\b/i, /\binvest(?:ment)?\b/i, /\bprofit\b/i,
    /\breturns?\b/i, /\bbitcoin|crypto|forex\b/i,
  ],
  vagueAuthority: [
    /\bdoctors? (?:say|said|know|are)\b/i, /\bexperts? (?:say|said|agree)\b/i,
    /\bscientists? (?:say|said|found)\b/i, /\ba professor\b/i, /\bresearchers? (?:say|found)\b/i,
    /\bgovernment sources?\b/i, /\bsources? (?:say|said|confirm)\b/i,
    /\bmy (?:cousin|uncle|brother|sister|friend|aunt|neighbour|neighbor)\b/i,
    /\bsomeone (?:who )?works? (?:at|in|for)\b/i, /\binsider\b/i,
    /\bit (?:is|has been) (?:said|reported|confirmed)\b/i, /\bthey say\b/i,
    /\baccording to a report\b/i, /\bstudies show\b/i,
  ],
  secrecy: [
    /\bdo ?n[o']?t tell\b/i, /\bkeep (?:this|it) (?:quiet|secret|between)\b/i,
    /\bthey do ?n[o']?t want you to know\b/i, /\bhiding\b/i, /\bhidden\b/i,
    /\bmedia (?:is|are|has been) silent\b/i, /\bcover[- ]?up\b/i,
    /\bcensored\b/i, /\bthe truth (?:they|nobody)\b/i, /\bmainstream media\b/i,
    /\bhas said nothing\b/i, /\bwo ?n[o']?t report\b/i,
  ],
  chain: [
    /\bforward to \d+\b/i, /\bwithin \d+ (?:days?|hours?)\b/i, /\bblessing\b/i,
    /\bfavou?r\b/i, /\bdo not ignore\b/i, /\bgod is watching\b/i, /\bamen\b/i,
    /\bround the world \d+ times?\b/i, /\bsomething good will happen\b/i,
    /\bwhoever (?:reads|receives|ignores)\b/i,
  ],
  contact: [
    /\bdm me\b/i, /\bwhats ?app (?:me|this)\b/i, /\bcall this number\b/i,
    /\bsend (?:proof|evidence) of payment\b/i, /\bclick (?:here|the link)\b/i,
    /\bregister (?:here|now)\b/i, /\bapply (?:here|now)\b/i,
  ],
}

const DATE_HINT =
  /\b(?:\d{1,2}[\/-]\d{1,2}[\/-]\d{2,4}|\d{4}-\d{2}-\d{2}|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.? \d{1,2}|\d{1,2} (?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*|\b(?:19|20)\d{2}\b)/i

const ATTRIBUTION_HINT =
  /\b(?:according to [A-Z]|said [A-Z]|told (?:reuters|the|our)|in a statement|press release|spokesperson|reported by [A-Z]|published (?:in|by))/


/* Words that carry a judgement without defining it. */
const VAGUE_CLAIM_WORDS = [
  'bad', 'good', 'best', 'worst', 'better', 'worse', 'terrible', 'great',
  'awful', 'amazing', 'dangerous', 'safe', 'unsafe', 'cheap', 'expensive',
  'huge', 'massive', 'poor', 'rich', 'hard', 'easy', 'useless', 'effective',
  'healthy', 'unhealthy', 'strong', 'weak', 'high', 'low', 'fast', 'slow',
  'popular', 'common', 'rare', 'serious', 'severe', 'mild', 'harmful',
  'natural', 'toxic', 'clean', 'dirty', 'wrong', 'right', 'better',
]

const HEDGE_HINT =
  /\b(may|might|could|can|sometimes|often|usually|generally|tends? to|in some cases|some people|appears? to|suggests?|linked to|associated with|according to)\b/i

const EVIDENCE_HINT =
  /\b(study|studies|research|trial|survey|data|report|journal|published|percent|%|according to|source|evidence|measured|professor|doctor|scientist)\b/i

const PERSONAL_HINT =
  /\b(I (?:think|believe|feel|heard|read|was told)|my (?:uncle|aunt|friend|mother|father|cousin|brother|sister|neighbour|neighbor|colleague)|someone (?:told|said)|they say|people say)\b/i

const EVENT_HINT =
  /\b(announced?|approved?|banned?|cancell?ed|collapsed?|died|killed|launched?|opened?|postponed?|raised?|released?|reported?|resigned?|signed?|started?|stopped?|won|lost|arrested|increased?|reduced?|happened|occurred|breaking|just (?:in|now)|has (?:been|now)|have been|was|were|yesterday|this morning|last night|new (?:price|rate|policy|law))\b/i

const TIME_HINT =
  /\b(today|yesterday|tomorrow|week|month|year|season|summer|winter|daily|weekly|monthly|annually|always|never|19\d\d|20\d\d|morning|night|hour)\b/i


/* =========================================================================
   Input guard

   Real people paste all sorts of things. Without a check, a greeting or a
   line of gibberish would come back with confident-sounding observations
   about missing evidence and undefined wording, which is both useless and
   slightly absurd. This decides whether there is a claim worth examining,
   and says so plainly when there is not.
   ========================================================================= */

const GREETING_RE =
  /^\s*(hi|hello|hey|good\s+(morning|afternoon|evening|night)|happy\s+(birthday|new\s+year|christmas|easter|sunday|anniversary)|congratulations|congrats|well\s+done|thank(s| you)|how\s+are\s+you|God\s+bless|amen|sorry|please\s+help|test(ing)?)\b/i

/* Something being asserted, rather than just said. */
const ASSERTION_RE =
  /\b(is|are|was|were|has|have|had|will|would|can|could|should|must|does|do|did|causes?|cures?|prevents?|means?|costs?|kills?|helps?|makes?|says?|claims?|reports?|because|than|percent|%)\b/i

/* A pure question — asking something, rather than stating it. */
const QUESTION_RE =
  /^\s*(what|why|how|who|when|where|which|is|are|was|were|does|do|did|can|could|should|would|will|has|have)\b[\s\S]*\?\s*$/i

/* Event verbs count as assertions too: "INEC postponed the election" states
   something without using is/are/was. */
function asserts(text) {
  return ASSERTION_RE.test(text) || EVENT_HINT.test(text)
}

/* A greeting stays a greeting even though it contains "have" or "is". */
function isSocial(text, wordCount) {
  return GREETING_RE.test(text) && wordCount < 16
}

export function assessInput(raw) {
  const text = String(raw || '').trim()
  const words = text.match(/[\p{L}'’]+/gu) || []

  if (!text) {
    return { level: 'block', code: 'empty' }
  }

  if (words.length < 4) {
    return {
      level: 'block',
      code: 'short',
      title: 'There isn’t much to work with yet',
      body: 'Paste the whole message, or at least a full sentence. A few words on their own don’t give us enough to ask useful questions about.',
    }
  }

  /* Tokens that behave like words: they contain a vowel and are a sane length. */
  const wordish = words.filter((w) => /[aeiouаеиоуыэюя]/i.test(w) && w.length <= 24)
  if (wordish.length / words.length < 0.5) {
    return {
      level: 'block',
      code: 'unreadable',
      title: 'We can’t read this as a message',
      body: 'This looks like random characters rather than something someone sent. Try pasting the message itself.',
    }
  }

  if (isSocial(text, words.length)) {
    return {
      level: 'warn',
      code: 'social',
      title: 'This reads like a personal message',
      body: 'There may be no claim here to investigate — which is a good sign, not a problem. You can carry on if you want to look anyway.',
    }
  }

  if (!asserts(text)) {
    return {
      level: 'warn',
      code: 'no-claim',
      title: 'We couldn’t find a clear claim',
      body: 'Nothing here states that something is the case, so there may be little to check. Carry on if you’d like to look anyway.',
    }
  }

  return { level: 'ok', code: 'ok' }
}

/* Does the text assert something we can examine the shape of? Greetings and
   fragments do not, and a pure question is asking rather than claiming — so
   observations about hedging or undefined wording would read as nonsense. */
function isClaimLike(text, wordCount) {
  if (wordCount < 4) return false
  if (isSocial(text, wordCount)) return false
  if (QUESTION_RE.test(text)) return false
  return asserts(text)
}

/* Attribution and dating stay relevant even for questions — "who said this?"
   is a fair thing to ask about a rumour someone is checking. */
function isSourceable(text, wordCount) {
  if (wordCount < 4) return false
  if (isSocial(text, wordCount)) return false
  return asserts(text) || QUESTION_RE.test(text)
}


const URL_RE = /\b((?:https?:\/\/)?(?:[\w-]+\.)+[a-z]{2,}(?:\/[^\s]*)?)/gi

/* ------------------------------------------------------------------ URLs */

function registrableDomain(host) {
  const parts = host.split('.')
  if (parts.length <= 2) return host
  const secondLast = parts[parts.length - 2]
  const last = parts[parts.length - 1]
  // Handle two-part suffixes like .gov.ng, .co.uk, .com.ng
  if (last.length === 2 && MULTI_SLDS.includes(secondLast)) {
    return parts.slice(-3).join('.')
  }
  return parts.slice(-2).join('.')
}

export function inspectUrl(raw) {
  let host = ''
  let hadScheme = /^https?:\/\//i.test(raw)
  try {
    const u = new URL(hadScheme ? raw : `http://${raw}`)
    host = u.hostname.toLowerCase()
  } catch {
    return null
  }
  if (!host.includes('.')) return null

  const domain = registrableDomain(host)
  const prefix = host.slice(0, Math.max(0, host.length - domain.length)).replace(/\.$/, '')
  const tld = host.split('.').pop()
  const notes = []

  if (OFFICIAL_NG_SUFFIXES.some((s) => domain.endsWith(s))) {
    notes.push({
      tone: 'support',
      text: `Ends in .${domain.split('.').slice(-2).join('.')}, a restricted suffix used by Nigerian institutions.`,
    })
  }

  if (SHORTENERS.includes(domain)) {
    notes.push({
      tone: 'check',
      text: 'This is a link shortener, so the real destination is hidden until you open it.',
    })
  }

  if (RISKIER_TLDS.includes(tld)) {
    notes.push({
      tone: 'check',
      text: `The ending .${tld} is inexpensive and widely available, so it appears often in throwaway campaign pages. Plenty of legitimate sites use it too.`,
    })
  }

  const brandHit = BRAND_TOKENS.find(
    (b) => prefix.includes(b) && !domain.includes(b),
  )
  if (brandHit) {
    notes.push({
      tone: 'caution',
      text: `The name "${brandHit}" appears before the owning domain, not inside it. The address is owned by ${domain}, not by ${brandHit}.`,
    })
  }

  if (/\d{1,3}(\.\d{1,3}){3}/.test(host)) {
    notes.push({ tone: 'caution', text: 'The address is a raw IP number rather than a name.' })
  }

  if (host.includes('xn--')) {
    notes.push({
      tone: 'caution',
      text: 'This address contains non-Latin characters encoded as punycode, which can make one domain look like another.',
    })
  }

  const hyphens = (domain.match(/-/g) || []).length
  if (hyphens >= 2) {
    notes.push({
      tone: 'check',
      text: `The owning domain contains ${hyphens} hyphens, a common way to string official-sounding words together.`,
    })
  }

  if (!hadScheme) {
    notes.push({ tone: 'neutral', text: 'Pasted without http/https, so we assumed the default.' })
  }

  return { raw, host, domain, prefix, tld, notes }
}

/* --------------------------------------------------------------- helpers */

function findMatches(text, list) {
  const hits = []
  for (const re of list) {
    const m = text.match(re)
    if (m && !hits.includes(m[0])) hits.push(m[0])
  }
  return hits
}

function capsRatio(text) {
  const words = text.split(/\s+/).filter((w) => /[A-Za-z]{3,}/.test(w))
  if (words.length < 6) return 0
  const shouty = words.filter((w) => w === w.toUpperCase() && /[A-Z]{3,}/.test(w))
  return shouty.length / words.length
}

function quote(list, max = 4) {
  return list.slice(0, max).map((s) => `"${s.trim()}"`).join(', ')
}

/* ------------------------------------------------------------- the engine */

export function analyseMessage(input) {
  const text = (input || '').trim()
  const signals = []
  const lower = text.toLowerCase()
  const words = lower.match(/[a-z']+/g) || []
  const wordSet = new Set(words)
  const wordCount = words.length
  const claimLike = isClaimLike(text, wordCount)
  const topic = detectTopic(text)
  const sourceable = isSourceable(text, wordCount)

  /* ---- Links ---- */
  const urls = [...new Set((text.match(URL_RE) || []).map((u) => u.trim()))]
    .map(inspectUrl)
    .filter(Boolean)

  if (urls.length) {
    const worst = urls.some((u) => u.notes.some((n) => n.tone === 'caution'))
    signals.push({
      kind: 'link',
      tone: worst ? 'caution' : 'check',
      note: `${urls.length} web ${urls.length === 1 ? 'address' : 'addresses'} found.`,
      what: urls
        .map(
          (u) =>
            `${u.raw} — the owning domain is ${u.domain}. ${u.notes.map((n) => n.text).join(' ')}`,
        )
        .join('\n\n'),
      why: 'A web address is read from the right. Everything before the owning domain can be written by whoever controls it, which is why official-sounding words are often stacked at the front.',
      how: 'Find the last dot in the address and read the two parts around it. Then ask whether that owner makes sense for the claim being made. Press and hold a link on your phone to preview it without opening.',
      urls,
    })
  }

  /* ---- Urgency ---- */
  const urgency = findMatches(text, PATTERNS.urgency)
  if (urgency.length >= 2) {
    signals.push({
      kind: 'urgency',
      tone: urgency.length >= 4 ? 'caution' : 'check',
      note: `${urgency.length} time-pressure phrases.`,
      what: `We noticed ${quote(urgency, 5)}.`,
      why: 'Time pressure changes how quickly something gets read and passed on. Noticing it lets you treat the deadline as a separate claim from the information, and decide how much time you actually need.',
      how: 'Treat the deadline itself as a claim to verify. Then decide what you would actually lose by waiting until tomorrow.',
    })
  }

  /* ---- Emotional wording ---- */
  const emotion = findMatches(text, PATTERNS.emotion)
  const caps = capsRatio(text)
  const bangs = (text.match(/!/g) || []).length
  const emojis = (text.match(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu) || []).length

  if (emotion.length >= 2 || caps > 0.12 || bangs >= 3) {
    const bits = []
    if (emotion.length) bits.push(`emotive wording such as ${quote(emotion, 4)}`)
    if (caps > 0.12) bits.push(`${Math.round(caps * 100)}% of words in full capitals`)
    if (bangs >= 3) bits.push(`${bangs} exclamation marks`)
    if (emojis >= 5) bits.push(`${emojis} emoji`)
    signals.push({
      kind: 'emotion',
      tone: 'check',
      note: 'The language is doing persuasive work.',
      what: `We noticed ${bits.join(', ')}.`,
      why: 'Wording that carries strong feeling affects how quickly something is read and shared. Noticing it lets you separate your reaction from the claim itself.',
      how: 'Rewrite the message in plain, flat language in your head. Whatever survives is the actual claim — and it is usually much smaller.',
    })
  }

  /* ---- Certainty ---- */
  const certainty = findMatches(text, PATTERNS.certainty)
  if (certainty.length) {
    signals.push({
      kind: 'evidence',
      tone: 'check',
      note: 'Absolute certainty is claimed.',
      what: `Phrases like ${quote(certainty)} state certainty without showing the working behind it.`,
      why: 'Sources vary in how much certainty they express. Noticing the level of confidence in the wording tells you what standard of evidence would match it.',
      how: 'Ask what would have to be measured for this certainty to be justified, and whether the message shows any of it.',
    })
  }

  /* ---- Forwarding instruction ---- */
  const forwarding = findMatches(text, PATTERNS.forwarding)
  if (forwarding.length) {
    signals.push({
      kind: 'manipulation',
      label: 'Built-in instruction to share',
      tone: 'caution',
      note: 'The message asks to be spread.',
      what: `It contains an instruction to distribute: ${quote(forwarding)}.`,
      why: 'An instruction to share is part of the message, separate from what the message says. Noticing it lets you judge the information and the request independently.',
      how: 'Separate the information from the instruction, and judge each on its own. You can find something interesting and still not pass it on.',
    })
  }

  /* ---- Chain structure ---- */
  const chain = findMatches(text, PATTERNS.chain)
  if (chain.length >= 2 && forwarding.length) {
    signals.push({
      kind: 'manipulation',
      label: 'Chain-message structure',
      tone: 'check',
      note: 'This has the structure of a chain message.',
      what: `Sharing appears to be tied to an outcome — we noticed ${quote(chain)}.`,
      why: 'When an outcome is tied to sharing, that connection is worth noticing on its own. It tells you what the message is asking of you, separately from what it claims.',
      how: 'Reply warmly to the person who sent it without passing it on. That honours the relationship and ends the chain.',
    })
  }

  /* ---- Money ---- */
  const money = findMatches(text, PATTERNS.money)
  const accountish = /\b\d{10}\b/.test(text.replace(/[\s-]/g, ''))
  if (money.length >= 2 || accountish) {
    signals.push({
      kind: 'money',
      tone: money.length >= 4 || accountish ? 'caution' : 'check',
      note: 'Money is part of the ask.',
      what: `Financial language appears: ${quote(money, 5)}${accountish ? '. A ten-digit number that could be an account number is also present.' : '.'}`,
      why: 'Where money is involved, decisions are harder to reverse. Noticing it early gives you time to check the recipient before anything moves.',
      how: 'Ask three separate questions: who is asking, who receives the money, and what happens if nothing is delivered. Verify the recipient independently before anything moves.',
    })
  }

  /* ---- Vague authority ---- */
  const vague = findMatches(text, PATTERNS.vagueAuthority)
  if (vague.length) {
    signals.push({
      kind: 'authority',
      tone: 'check',
      note: 'Authority is invoked without a name.',
      what: `We noticed ${quote(vague)} — expertise or proximity referred to, but not identified.`,
      why: 'A reference to expertise without a name cannot be followed up. Noticing it tells you exactly which detail to look for.',
      how: 'Ask for one specific: which person, at which organisation, saying it where. A claim that cannot survive that question was not resting on evidence.',
    })
  }

  /* ---- Secrecy ---- */
  const secrecy = findMatches(text, PATTERNS.secrecy)
  if (secrecy.length) {
    signals.push({
      kind: 'manipulation',
      label: 'Framing that cannot be disproved',
      tone: 'caution',
      note: 'It explains in advance why others disagree.',
      what: `Phrases such as ${quote(secrecy)} frame silence or contradiction as proof.`,
      why: 'Wording that anticipates disagreement shapes how any response you find will read. Noticing it helps you decide in advance what evidence would change your mind.',
      how: 'Ask what response would change the claim. If nothing could, the claim is not making a testable statement.',
    })
  }

  /* ---- Contact / conversion ask ---- */
  const contact = findMatches(text, PATTERNS.contact)
  if (contact.length) {
    signals.push({
      kind: 'link',
      label: 'Where it sends you next',
      tone: 'check',
      note: 'You are being moved to a private channel.',
      what: `The message directs you onward: ${quote(contact)}.`,
      why: 'A move to a private channel takes the conversation away from anyone else who might look at it with you. Noticing it is a good moment to bring someone in.',
      how: 'Before responding privately, describe the offer out loud to one person outside the conversation.',
    })
  }

  /* ---- Date ----
     Asking "when did this happen?" only makes sense for a message that
     describes an event. A timeless claim ("cold water is bad") has no date
     to find, so this is gated on event-like wording rather than length. */
  if (!DATE_HINT.test(text) && EVENT_HINT.test(text) && sourceable) {
    signals.push({
      kind: 'date',
      tone: 'missing',
      note: 'No date appears anywhere in the message.',
      ...explainDate({ topic }),
    })
  }

  /* ---- Attribution ---- */
  if (!ATTRIBUTION_HINT.test(text) && sourceable) {
    signals.push({
      kind: 'origin',
      tone: 'missing',
      note: 'No named source is attributed.',
      ...explainOrigin({ text, topic }),
    })
  }

  /* ---- The shape of the claim itself -------------------------------
     Everything above looks for persuasion techniques. Most everyday claims
     use none of them and still deserve examining, so these look at how the
     claim is built rather than how it is sold. */

  const vagueWords = claimLike ? VAGUE_CLAIM_WORDS.filter((w) => wordSet.has(w)) : []
  if (vagueWords.length) {
    signals.push({
      kind: 'context',
      label: 'Wording that is not defined',
      tone: 'check',
      note: `“${vagueWords[0]}” is doing a lot of work here.`,
      ...explainVague({ text, word: vagueWords[0], topic }),
    })
  }

  const hasQuantity = /\b(\d+(\.\d+)?\s?%|\d+)\b/.test(text)
  const hasPopulation = /\b(some|many|most|few|children|adults|women|men|patients|people who|those who|anyone who|in nigeria|in lagos)\b/i.test(text)
  if (!hasQuantity && !hasPopulation && !TIME_HINT.test(text) && claimLike) {
    signals.push({
      kind: 'context',
      label: 'No scope given',
      tone: 'missing',
      note: 'No amount, no timeframe, no particular group.',
      ...explainScope({ topic }),
    })
  }

  if (!HEDGE_HINT.test(text) && claimLike) {
    signals.push({
      kind: 'evidence',
      label: 'Stated as a general rule',
      tone: 'check',
      note: 'No hedging — no “may”, “some”, or “in some cases”.',
      ...explainHedging({ text, topic }),
    })
  }

  if (!EVIDENCE_HINT.test(text) && claimLike) {
    signals.push({
      kind: 'evidence',
      label: 'No evidence offered',
      tone: 'missing',
      note: 'The claim stands on its own.',
      ...explainNoEvidence({ topic }),
    })
  }

  const personal = text.match(PERSONAL_HINT)
  if (personal) {
    signals.push({
      kind: 'source',
      label: 'Framed as personal experience',
      tone: 'check',
      note: `“${personal[0].trim()}” tells us whose view this is.`,
      ...explainPersonal({ quote: personal[0].trim(), topic }),
    })
  }

  const counts = signals.reduce((acc, s) => {
    acc[s.tone] = (acc[s.tone] || 0) + 1
    return acc
  }, {})

  return {
    signals,
    urls,
    counts,
    wordCount,
    summary:
      signals.length === 0
        ? 'Use the information below to learn and do your checking.'
        : `We noticed ${signals.length} ${signals.length === 1 ? 'pattern' : 'patterns'} worth a closer look. Use the information below to learn and do your checking.`,
  }
}

export const OWN_LESSON = {
  title: 'Patterns point you somewhere. They do not conclude anything.',
  hook: 'A checklist narrows where to look. It never replaces looking.',
  body: 'Everything this tool did was read wording. That is genuinely useful — persuasion techniques leave fingerprints, and learning to see them changes how you read everything. But wording cannot tell you whether a bridge collapsed, whether a grant exists, or whether a medicine works. Those answers live outside the message, in sources you go and find. The patterns tell you where to spend your five minutes.',
  takeaways: [
    'A message can be calm and wrong, or shouty and right. Wording narrows the search; it does not settle it.',
    'The strongest check is nearly always: who said this first, and is anyone independent saying it too?',
    'Search distinctive words from the message and see whether results are separate sources or copies.',
  ],
  practice: 'Pick the single most checkable detail in your message, and check just that one.',
}
