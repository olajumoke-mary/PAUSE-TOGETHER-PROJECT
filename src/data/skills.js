/* =========================================================================
   Pause Together — Skills
   Progress is described as growing ability, never as a score against others.
   ========================================================================= */

export const SKILLS = [
  {
    id: 'source',
    name: 'Source Verification',
    short: 'Source',
    icon: 'shield',
    blurb: 'Tracing a message back to whoever first said it, and judging whether they can be held to it.',
    growsWhen: 'You ask where something started instead of who sent it.',
  },
  {
    id: 'evidence',
    name: 'Evidence Evaluation',
    short: 'Evidence',
    icon: 'scale',
    blurb: 'Telling the difference between a claim, an anecdote, a screenshot and something you could actually check.',
    growsWhen: 'You name the specific proof you would need before deciding.',
  },
  {
    id: 'context',
    name: 'Context Analysis',
    short: 'Context',
    icon: 'puzzle',
    blurb: 'Noticing what has been left out — the date, the place, the other half of the sentence.',
    growsWhen: 'You spot information that is missing rather than only judging what is present.',
  },
  {
    id: 'bias',
    name: 'Bias Awareness',
    short: 'Bias',
    icon: 'compass',
    blurb: 'Recognising when a message fits what you already believe, and slowing down because of it.',
    growsWhen: 'You notice your own reaction before you evaluate the claim.',
  },
  {
    id: 'headline',
    name: 'Headline Analysis',
    short: 'Headlines',
    icon: 'type',
    blurb: 'Reading how a claim is worded — what it states, what it merely implies, and what it hides.',
    growsWhen: 'You separate what a headline says from what it suggests.',
  },
  {
    id: 'visual',
    name: 'Visual Verification',
    short: 'Visuals',
    icon: 'image',
    blurb: 'Looking closely at images and video for the small details that do not hold together.',
    growsWhen: 'You zoom in on text, hands and reflections before believing a picture.',
  },
]

export const SKILL_LEVELS = [
  { min: 0, label: 'Starting out', note: 'Every expert began exactly here.' },
  { min: 20, label: 'Noticing', note: 'You are beginning to spot patterns on your own.' },
  { min: 40, label: 'Questioning', note: 'You ask the second question, not just the first.' },
  { min: 60, label: 'Checking', note: 'You reach for a source before you reach for share.' },
  { min: 80, label: 'Guiding', note: 'You can walk someone else through this calmly.' },
]

export function levelFor(value) {
  let level = SKILL_LEVELS[0]
  for (const l of SKILL_LEVELS) if (value >= l.min) level = l
  return level
}

export function getSkill(id) {
  return SKILLS.find((s) => s.id === id)
}

/* ---------------------------------------------------------------- Badges */
export const BADGES = [
  {
    id: 'first-pause',
    name: 'First Pause',
    note: 'Completed your first investigation',
    icon: 'pause',
    test: (p) => p.investigations >= 1,
  },
  {
    id: 'week-one',
    name: 'Seven Days',
    note: 'Practiced on seven separate days',
    icon: 'calendar',
    test: (p) => p.daysActive >= 7,
  },
  {
    id: 'own-message',
    name: 'Own Investigator',
    note: 'Investigated a message you received yourself',
    icon: 'search',
    test: (p) => p.ownInvestigations >= 1,
  },
  {
    id: 'family-first',
    name: 'Together',
    note: 'Completed a Family Mode session',
    icon: 'people',
    test: (p) => p.familySessions >= 1,
  },
  {
    id: 'reflector',
    name: 'Reflector',
    note: 'Wrote 10 reflections before seeing any analysis',
    icon: 'quill',
    test: (p) => p.reflections >= 10,
  },
  {
    id: 'practice-five',
    name: 'Practiced',
    note: 'Finished five practice missions',
    icon: 'target',
    test: (p) => p.missions >= 5,
  },
  {
    id: 'source-sleuth',
    name: 'Source Sleuth',
    note: 'Reached Checking level in Source Verification',
    icon: 'shield',
    test: (p) => (p.skills?.source ?? 0) >= 60,
  },
  {
    id: 'all-round',
    name: 'Well Rounded',
    note: 'Reached Questioning level in all six skills',
    icon: 'star',
    test: (p) => Object.keys(p.skills || {}).length >= 6 && Object.values(p.skills).every((v) => v >= 40),
  },
]
