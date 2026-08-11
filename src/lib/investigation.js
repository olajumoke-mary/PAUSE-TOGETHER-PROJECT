/* =========================================================================
   Pause Together — Investigation builder

   Everything the reader entered in Pause → Notice → Identify → Verify is
   carried forward here. The screen is generated from three things:

     • the claim itself (its wording)
     • the claim type they chose in step 2
     • the evidence they said would convince them in step 3

   It never checks a claim, never searches, and never rules on truth. It
   produces questions to ask, evidence to look for, and places to look.
   ========================================================================= */

import { SIGNAL_QUESTIONS, classifyMessage } from './guidance.js'
import { REFLECTION_PROMPTS } from '../data/reflection.js'

/* ------------------------------------------------------ Claim framing */

const CLAIM_TYPES = {
  fact: {
    label: 'a factual claim',
    why: 'This sounds like a claim about the world. Before deciding whether it is true, let’s break it down.',
  },
  opinion: {
    label: 'an opinion',
    why: 'You read this as a judgement. Opinions cannot be proved or disproved — but the reasons behind them can be examined.',
  },
  advice: {
    label: 'advice',
    why: 'This tells you to do something. The useful question is what the recommendation rests on, and what happens if it is wrong.',
  },
  speculation: {
    label: 'speculation',
    why: 'This is a guess about what might be true. A prediction cannot be checked yet, but the reasoning behind it can.',
  },
  satire: {
    label: 'satire or a joke',
    why: 'You read this as satire. Worth asking whether everyone who sees it would read it the same way.',
  },
  unsure: {
    label: 'hard to place',
    why: 'You weren’t sure what kind of statement this is. That is a good place to begin — working out the type usually comes before working out the truth.',
  },
}

const DEFAULT_CLAIM = {
  label: 'a statement worth examining',
  why: 'Let’s break this down before deciding what to make of it.',
}

/* ---------------------------------------------------- Wording probes */

const VAGUE_WORDS = [
  'bad', 'good', 'best', 'worst', 'better', 'worse', 'terrible', 'great',
  'awful', 'amazing', 'dangerous', 'safe', 'cheap', 'expensive', 'huge',
  'massive', 'poor', 'rich', 'hard', 'easy', 'unbearable', 'useless',
  'effective', 'healthy', 'unhealthy', 'strong', 'weak', 'high', 'low',
  'fast', 'slow', 'popular', 'common', 'rare', 'serious', 'severe', 'mild',
  'harmful', 'natural', 'toxic', 'clean', 'dirty', 'crowded', 'quiet',
]

const COMPARATIVE = /\b(than|better|worse|more|less|most|least|highest|lowest|cheaper|safer|faster|bigger|smaller)\b/i

const TIME_WORDS =
  /\b(today|yesterday|tomorrow|week|month|year|season|summer|winter|spring|autumn|january|february|march|april|may|june|july|august|september|october|november|december|19\d\d|20\d\d|always|never|daily|annually)\b/i

const QUANTITY = /\b(\d+(\.\d+)?\s?%|\d{2,})\b/

function findVagueWord(text) {
  const words = String(text).toLowerCase().match(/[a-z']+/g) || []
  return VAGUE_WORDS.find((v) => words.includes(v)) || null
}

/* ------------------------------------------------- Question building */

const TYPE_PROBES = {
  fact: [
    'Is this based on measured data, or on someone’s personal experience?',
    'Who would have collected that data, and would it be public?',
  ],
  opinion: [
    'What would someone who disagreed point to?',
    'Is any part of this checkable, underneath the judgement?',
  ],
  advice: [
    'What happens to someone who follows this and it turns out to be wrong?',
    'What is the recommendation actually based on?',
  ],
  speculation: [
    'What would have to happen first for this to come true?',
    'Has whoever said it been right about similar predictions before?',
  ],
  satire: [
    'Could someone reasonably read this as serious?',
    'Where was it first published, and does that source usually write this way?',
  ],
  unsure: [
    'Which parts of this could be checked, and which are someone’s view?',
    'If you had to split it in two — claim and judgement — where would the line fall?',
  ],
}

export function buildQuestions({ text = '', claimType, signals = [] }) {
  const out = []
  const push = (q) => {
    if (q && !out.includes(q) && out.length < 6) out.push(q)
  }

  const vague = findVagueWord(text)
  if (vague) push(`What does “${vague}” actually mean here?`)

  if (COMPARATIVE.test(text)) push('Compared with what, exactly?')
  else if (vague) push('Compared with what — is there a baseline being assumed?')

  if (!TIME_WORDS.test(text)) push('Over what period — a season, a year, or all the time?')

  if (QUANTITY.test(text)) push('Where does that number come from, and what was counted?')

  for (const probe of TYPE_PROBES[claimType] || TYPE_PROBES.fact) push(probe)

  for (const s of signals) push(SIGNAL_QUESTIONS[s.kind])

  push('What would change your mind about this?')
  return out.slice(0, 5)
}

/* ------------------------------------------------- Evidence checklist */

const EVIDENCE_ITEMS = {
  official: {
    label: 'Official data from a government agency or regulator',
    note: 'The body that actually collects the numbers, not a summary of them.',
  },
  expert: {
    label: 'A named expert, with their institution',
    note: '"Experts say" is not a source. A name and an affiliation is.',
  },
  research: {
    label: 'Peer-reviewed research or a scientific report',
    note: 'Look at what was measured, over how long, and on how many people.',
  },
  reporting: {
    label: 'Independent reporting with a corrections policy',
    note: 'A newsroom that publishes its mistakes is telling you something useful.',
  },
  multiple: {
    label: 'At least two sources that do not share an origin',
    note: 'Ten copies of one press release is still one source.',
  },
  original: {
    label: 'The original document, not a description of it',
    note: 'Descriptions drift. The primary document usually settles it.',
  },
  averages: {
    label: 'Long-term averages, not a single striking figure',
    note: 'One unusual month can be true and still be misleading.',
  },
  context: {
    label: 'The surrounding context — date, place and scale',
    note: 'A figure without those three is hard to interpret at all.',
  },
}

const TYPE_EVIDENCE = {
  fact: ['official', 'multiple', 'context'],
  opinion: ['reporting', 'context', 'multiple'],
  advice: ['expert', 'research', 'official'],
  speculation: ['expert', 'averages', 'context'],
  satire: ['original', 'reporting'],
  unsure: ['original', 'multiple', 'context'],
}

export function buildEvidence({ claimType, chosen = [] }) {
  const items = []
  const seen = new Set()
  const add = (id, fromUser) => {
    const item = EVIDENCE_ITEMS[id]
    if (!item || seen.has(id)) return
    seen.add(id)
    items.push({ id, ...item, fromUser })
  }

  // What the reader already said would convince them comes first.
  chosen.forEach((id) => add(id, true))
  ;(TYPE_EVIDENCE[claimType] || TYPE_EVIDENCE.fact).forEach((id) => add(id, false))

  return items.slice(0, 6)
}

/* ---------------------------------------------------- Where to check */

const SOURCE_CATEGORIES = {
  government: {
    label: 'Government agencies',
    note: 'The body responsible for the area — they usually publish the underlying figures.',
    icon: 'stamp',
  },
  academic: {
    label: 'Academic research',
    note: 'University departments and journals, for anything measured or studied.',
    icon: 'book',
  },
  journalism: {
    label: 'Independent journalism',
    note: 'Newsrooms that name their reporters and publish corrections.',
    icon: 'type',
  },
  original: {
    label: 'The original source',
    note: 'Trace it back to whoever said it first, and read what they actually wrote.',
    icon: 'compass',
  },
  health: {
    label: 'Health authorities',
    note: 'National health agencies, or a pharmacist — free, and usually quickest.',
    icon: 'heart',
  },
  regulator: {
    label: 'Financial regulators',
    note: 'Public registers show whether a company is licensed to do what it claims.',
    icon: 'wallet',
  },
  factcheck: {
    label: 'Fact-checking organisations',
    note: 'Not proof on their own — but they show their working, which you can follow.',
    icon: 'search',
  },
}

export function buildWhereToCheck({ classificationId, claimType }) {
  const ids = []
  if (classificationId === 'health') ids.push('health', 'academic')
  if (classificationId === 'money' || classificationId === 'job') ids.push('regulator', 'official')
  if (classificationId === 'news') ids.push('journalism', 'government')
  if (claimType === 'satire') ids.push('original', 'journalism')

  ids.push('government', 'academic', 'journalism', 'original', 'factcheck')

  const seen = new Set()
  return ids
    .filter((id) => SOURCE_CATEGORIES[id] && !seen.has(id) && seen.add(id))
    .slice(0, 4)
    .map((id) => ({ id, ...SOURCE_CATEGORIES[id] }))
}

/* -------------------------------------------------- Closing reflection */

export const OUTCOME_OPTIONS = [
  {
    id: 'yes',
    label: 'Yes',
    response:
      'Good. Note what convinced you — being able to name it is what makes the judgement yours rather than someone else’s.',
  },
  {
    id: 'not-yet',
    label: 'Not yet',
    response:
      'That is a real result, not a failure. Knowing what you still need is more useful than a conclusion you cannot support.',
  },
  {
    id: 'unsure',
    label: 'I’m still unsure',
    response: 'It’s okay to leave a claim unresolved until better evidence appears.',
  },
]

/* ------------------------------------------------------------- Build */

export function buildInvestigation({ text = '', signals = [], answers = {} }) {
  const classification = classifyMessage(text)
  const claimType = answers.identify?.picked?.[0] || null
  const chosenEvidence = answers.verify?.picked || []
  const claim = CLAIM_TYPES[claimType] || DEFAULT_CLAIM

  const order = { caution: 0, check: 1, missing: 2, support: 3, neutral: 4 }
  const ranked = [...signals].sort((a, b) => (order[a.tone] ?? 9) - (order[b.tone] ?? 9))

  /* What the reader told us, echoed back so the screens connect. */
  const recap = []
  const prompt = (id) => REFLECTION_PROMPTS.find((p) => p.id === id)
  const labelsFor = (id) => {
    const p = prompt(id)
    return (answers[id]?.picked || [])
      .map((pick) => p?.options?.find((o) => o.id === pick)?.label)
      .filter(Boolean)
  }

  const noticed = labelsFor('notice')
  if (noticed.length) recap.push({ label: 'This caught your attention because', value: noticed.join(', ') })
  const identified = labelsFor('identify')
  if (identified.length) recap.push({ label: 'You identified it as', value: identified[0] })
  const trusted = labelsFor('verify')
  if (trusted.length) recap.push({ label: 'You said you’d trust', value: trusted.join(', ') })

  return {
    classification,
    claimType,
    claim: { label: claim.label, why: claim.why },
    recap,
    signals: ranked,
    questions: buildQuestions({ text, claimType, signals: ranked }),
    evidence: buildEvidence({ claimType, chosen: chosenEvidence }),
    whereToCheck: buildWhereToCheck({ classificationId: classification.id, claimType }),
  }
}
