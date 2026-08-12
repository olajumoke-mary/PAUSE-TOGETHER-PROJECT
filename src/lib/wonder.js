/* =========================================================================
   Pause Together — What would you want to know?

   The investigation step does not break a message down and it never rules
   on truth. It asks one open question — "before deciding if this is
   helpful, what would you want to know?" — and offers a few possible
   things the reader might wonder about. Everything here is a prompt to
   think, never a verdict.
   ========================================================================= */

import { detectTopic } from './explain.js'
import { classifyMessage } from './guidance.js'

/* --------------------------------------------------------------- Topics */
/* Questions a reader would genuinely want answered before believing a
   claim on this topic. The concrete, "is this actually how it works?"
   flavour comes from here. */

const TOPIC_WONDERS = {
  wildlife: [
    'Is this something that happens naturally, or does it need human help?',
    'What do people who actually study this say about it?',
    'Could doing this harm the animal if it goes wrong?',
    'Where did this story or image first come from?',
  ],
  health: [
    'Is this what a doctor, pharmacist or health agency would actually recommend?',
    'Is it safe for everyone, or only for some people?',
    'How much, how often and for how long is it meant to be used?',
    'What happens to someone who follows it and it turns out to be wrong?',
  ],
  food: [
    'Is this what nutrition experts actually say?',
    'Is the amount the part that matters?',
    'Is this advice the same for everyone, or does it depend on the person?',
    'What does the official guidance for this food say?',
  ],
  money: [
    'Who is actually behind this offer?',
    'Who receives the money, and what is promised in return?',
    'Is the person or company licensed to do this?',
    'What happens if nothing is delivered?',
  ],
  weather: [
    'Is this based on measured records, and over how long?',
    'Where exactly is this supposed to happen?',
    'What does the official weather agency say?',
  ],
  politics: [
    'When did this happen, and who announced it?',
    'Is there an official statement you could actually read?',
    'Which ministry or official is named — if any?',
  ],
  education: [
    'Does this appear on the school or ministry’s own website?',
    'What are the real eligibility requirements and deadlines?',
    'Who actually issued the announcement?',
  ],
  safety: [
    'Where and when is this supposed to have happened?',
    'What do the police or emergency services say?',
    'Is anyone who was actually there saying the same thing?',
  ],
  tech: [
    'Which device, version or setting does this apply to?',
    'Does the company’s own page say the same thing?',
    'Is there an independent source saying the same thing?',
  ],
  work: [
    'Does this opening appear on the employer’s own careers page?',
    'Is an application fee being asked for — and should there be one?',
    'Who is the named contact, and could you actually reach them?',
  ],
  general: [
    'Who said this first — not just who sent it?',
    'Is there an independent source saying the same thing?',
    'When was this written, and is it still current?',
    'What would change your mind about it?',
  ],
}

/* --------------------------------------------------------- Claim types */
/* Only used when the claim's type is not the same as its topic, so a
   money claim about money does not repeat itself. */

const TYPE_WONDERS = {
  money: 'Who would you need to be able to reach — and what if they disappear?',
  job: 'Would you recognise the employer, or is it a name you have never seen before?',
  news: 'Which established newsroom or official body is reporting this, if any?',
  chain: 'What would be left of this message if the instruction to forward it were removed?',
  link: 'What can you learn from the address alone, without opening it?',
  opinion: 'Which parts of this could be checked, and which are someone’s judgement?',
  question: 'Could the question be narrowed enough to have one clear answer?',
  claim: 'Which single detail could you check first, in under five minutes?',
}

/* ------------------------------------------------------------ Signals */
/* Keyed by the signal kind the analyser found, so the possible questions
   follow what was actually noticed in the message. */

const SIGNAL_WONDERS = {
  source: 'Who said this first — not just who sent it?',
  origin: 'Where did this begin — could you follow it back one step at a time?',
  evidence: 'What would count as good evidence here, and is any of it present?',
  context: 'What has been left out that you would need to make sense of this?',
  date: 'When did this happen, as opposed to when it reached you?',
  emotion: 'Which words are working on your feelings rather than informing you?',
  urgency: 'What would you actually lose by waiting a day before acting on this?',
  manipulation: 'What is this message asking you to do, and who benefits when you do it?',
  authority: 'Which named person or organisation stands behind this claim?',
  visual: 'What in the image could you check — the writing, the shadows, where it first appeared?',
  ai: 'If this image were made rather than taken, which detail would give it away?',
  corroboration: 'If this were accurate, who else would be reporting it by now?',
  money: 'Who receives the money, and what happens if nothing is delivered?',
  link: 'Where does that address actually lead when you read it from the last dot backwards?',
}

export function buildWonderQuestions({ text = '', signals = [] }) {
  const topic = detectTopic(text)
  const classification = classifyMessage(text)
  const out = []
  const push = (q) => {
    if (q && !out.includes(q)) out.push(q)
  }

  for (const q of TOPIC_WONDERS[topic.id] || TOPIC_WONDERS.general) push(q)
  if (classification.id !== topic.id) push(TYPE_WONDERS[classification.id])

  for (const s of signals) push(SIGNAL_WONDERS[s.kind])

  return out.slice(0, 6)
}
