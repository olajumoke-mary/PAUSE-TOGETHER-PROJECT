/* =========================================================================
   Pause Together — The reflection framework

   The reflection stage is not a questionnaire. It rehearses a four-step
   habit the reader can run without this app in front of them:

       PAUSE → NOTICE → IDENTIFY → VERIFY → REFLECT

   The same four prompts appear for every message — the daily challenges,
   anything a reader pastes, and Family Mode — because a habit only forms
   through repetition. Answers live for the current session only and never
   feed into the investigation.
   ========================================================================= */

export const FRAMEWORK = [
  { id: 'pause', label: 'Pause', blurb: 'Give yourself a few seconds before reacting.' },
  { id: 'notice', label: 'Notice', blurb: 'Notice what caught your attention.' },
  { id: 'identify', label: 'Identify', blurb: 'Identify the kind of claim it is.' },
  { id: 'verify', label: 'Verify', blurb: 'Think about what evidence would convince you.' },
  { id: 'reflect', label: 'Reflect', blurb: 'Reflect on who could be affected.' },
]

/* The four questions to carry out of the app. */
export const FRAMEWORK_QUESTIONS = [
  'Why did this catch my attention?',
  'What kind of claim is this?',
  'What evidence would convince me?',
  'Who could be affected if this is wrong?',
]

export const REFLECTION_PROMPTS = [
  {
    id: 'notice',
    stage: 'Notice',
    type: 'chips',
    q: 'What made this message catch your attention?',
    hint: 'Messages travel furthest when they reach a feeling first. Naming the feeling is the skill — it is not a confession.',
    options: [
      { id: 'surprise', label: 'Surprise' },
      { id: 'fear', label: 'Fear' },
      { id: 'anger', label: 'Anger' },
      { id: 'urgency', label: 'Urgency' },
      { id: 'curiosity', label: 'Curiosity' },
      { id: 'hope', label: 'Hope' },
      { id: 'sadness', label: 'Sadness' },
      { id: 'other', label: 'Something else' },
    ],
    noteLabel: 'Anything you want to add?',
    /* The box is shared across every emotion, so the placeholder follows
       whichever one was picked most recently rather than assuming fear. */
    placeholders: {
      fear: 'What about this made you feel concerned?',
      curiosity: 'What made you want to know more?',
      surprise: 'What surprised you about this?',
      anger: 'What about this frustrated or upset you?',
      urgency: 'What made this feel urgent?',
      hope: 'What made this feel hopeful?',
      sadness: 'What made this feel sad?',
      other: 'Describe what caught your attention.',
    },
    placeholder: 'What in the message made you feel that way?',
  },
  {
    id: 'identify',
    stage: 'Identify',
    type: 'choice',
    q: 'What kind of claim is this?',
    hint: 'Different kinds of statement need different kinds of checking. Pick whatever it looks like to you — nothing here is marked.',
    options: [
      { id: 'fact', label: 'A factual claim', desc: 'States something that could in principle be checked.' },
      { id: 'opinion', label: 'An opinion', desc: 'Someone’s judgement, which can be argued but not verified.' },
      { id: 'advice', label: 'Advice', desc: 'Tells you to do something, or not to.' },
      { id: 'speculation', label: 'Speculation', desc: 'A guess about what might happen or might be true.' },
      { id: 'satire', label: 'Satire or a joke', desc: 'Written to entertain rather than to inform.' },
      { id: 'unsure', label: 'Hard to say yet', desc: 'Not obvious which — and noticing that is useful in itself.' },
    ],
  },
  {
    id: 'verify',
    stage: 'Verify',
    type: 'chips',
    q: 'What evidence would make this trustworthy to you?',
    hint: 'Decide what would convince you before you go looking. It is the difference between checking and hunting for agreement.',
    options: [
      { id: 'official', label: 'An official organisation' },
      { id: 'expert', label: 'A named expert' },
      { id: 'research', label: 'Scientific research' },
      { id: 'reporting', label: 'Independent reporting' },
      { id: 'multiple', label: 'Several sources agreeing' },
      { id: 'original', label: 'The original document' },
    ],
    noteLabel: 'What exactly would you want to see?',
    placeholder: 'Input your evidence',
  },
  {
    id: 'reflect',
    stage: 'Reflect',
    type: 'text',
    q: 'Who might act on this if you shared it?',
    hint: 'Not a trick question, and not a judgement. Picturing the reader changes what sharing means.',
    placeholder: 'My mother would try it straight away…',
  },
]

/* ------------------------------------------------------------- Answers */
/* One uniform shape for every prompt type, so storing, counting and
   displaying an answer never depends on which type it came from. */

export function emptyAnswer() {
  return { picked: [], note: '' }
}

export function getAnswer(answers, id) {
  return answers[id] || emptyAnswer()
}

export function isAnswered(value) {
  if (!value) return false
  return (value.picked?.length || 0) > 0 || Boolean(value.note?.trim())
}

export function countAnswered(answers) {
  return REFLECTION_PROMPTS.filter((p) => isAnswered(answers[p.id])).length
}

export function formatAnswer(prompt, value) {
  if (!isAnswered(value)) return ''
  const labels = (value.picked || [])
    .map((id) => prompt.options?.find((o) => o.id === id)?.label)
    .filter(Boolean)
  const note = value.note?.trim()
  if (labels.length && note) return `${labels.join(', ')} — ${note}`
  if (labels.length) return labels.join(', ')
  return note || ''
}
