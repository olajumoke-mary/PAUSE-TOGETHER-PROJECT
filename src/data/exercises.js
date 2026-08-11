/* =========================================================================
   Pause Together — Learn by Practice
   Short interactive missions. Every one is under two minutes.
   Feedback is always encouraging: we explain, we never mark someone wrong.
   ========================================================================= */

const ALL_MISSIONS = [
  /* ------------------------------------------------------------------ 1 */
  {
    id: 'emotional-wording',
    title: 'Spot the emotional wording',
    blurb: 'Find the words doing the persuading rather than the informing.',
    skill: 'headline',
    minutes: 2,
    icon: 'heart',
    type: 'highlight',
    intro:
      'Tap the words that are working on your feelings. Neutral words that simply describe something are not what we are after — and there is no penalty for a wrong tap.',
    rounds: [
      {
        prompt: 'Tap every word or phrase that is aimed at emotion rather than information.',
        text: 'SHOCKING! Angry residents SLAM government over disgraceful road collapse that has left innocent families stranded and desperate.',
        targets: ['SHOCKING', 'Angry', 'SLAM', 'disgraceful', 'innocent', 'desperate'],
        explain:
          'What remains once you take the emotion out is quite thin: residents criticised the government about a road collapse. "Slam", "shocking" and "disgraceful" are not facts about the road — they are instructions about how to feel. Notice that "collapse" and "stranded" stay, because those describe what happened.',
      },
      {
        prompt: 'Now try a health message. Which words are persuading rather than reporting?',
        text: 'Doctors are HIDING this miracle remedy. Thousands of desperate patients have been cured overnight while greedy companies stay silent.',
        targets: ['HIDING', 'miracle', 'desperate', 'cured', 'overnight', 'greedy'],
        explain:
          '"Miracle" and "cured" sound like outcomes but carry no measurement. "Hiding" and "greedy" assign motive without evidence, which pre-emptively discredits anyone who disagrees. Strip them out and there is no remaining claim you could check.',
      },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    id: 'strongest-evidence',
    title: 'Identify the strongest evidence',
    blurb: 'Four things are offered as proof. Only one can be checked by anyone.',
    skill: 'evidence',
    minutes: 2,
    icon: 'scale',
    type: 'single',
    intro:
      'Evidence is strongest when someone who does not trust you could still check it. Keep that test in mind.',
    rounds: [
      {
        prompt:
          'A message claims a new bridge in Lagos has been officially opened. Which of these would be the strongest support for that claim?',
        options: [
          {
            id: 'a',
            label: 'A screenshot of a WhatsApp message from someone who says they drove on it',
            desc: 'Personal, immediate, and from a real person.',
            feedback:
              'This feels persuasive because it is first-hand. But a screenshot can be edited, the person cannot be questioned by anyone else, and there is no way to confirm which bridge or when. First-hand does not mean checkable.',
          },
          {
            id: 'b',
            label: 'A dated statement on the state government\'s official website naming the project',
            desc: 'Formal, dated, attributable.',
            correct: true,
            feedback:
              'This is the strongest of the four because it is checkable by anyone, it is dated, and an accountable body has attached its name to it. If it turned out to be wrong, there is someone who can be asked about it — and that accountability is what makes evidence strong.',
          },
          {
            id: 'c',
            label: 'A photo of a bridge with a caption saying it opened today',
            desc: 'Visual and specific.',
            feedback:
              'A photo shows that a bridge exists, not that it opened today, nor that it is the bridge in question. Captions are claims attached to images — they carry no evidence of their own.',
          },
          {
            id: 'd',
            label: 'Twelve thousand shares and hundreds of congratulatory comments',
            desc: 'Widely believed by a lot of people.',
            feedback:
              'Popularity tells us the claim resonated, which is a fact about people rather than about the bridge. Emotional and surprising claims spread furthest, so high engagement can just as easily accompany something inaccurate.',
          },
        ],
        explain:
          'The useful test is not "does this feel convincing?" but "could a stranger who distrusts me verify this independently?" Official, dated, attributable records pass that test. Screenshots, captions and share counts do not.',
      },
    ],
  },

  /* ------------------------------------------------------------------ 3 */
  {
    id: 'find-original',
    title: 'Find the original source',
    blurb: 'Follow a claim back through four hands to where it actually began.',
    skill: 'source',
    minutes: 2,
    icon: 'compass',
    type: 'single',
    intro: 'A claim has passed through several people. Your job is to find where it truly started.',
    rounds: [
      {
        prompt:
          'You receive this chain. Which step is the original source of the claim?',
        context: [
          'Your cousin forwards a message to you.',
          'She got it from a group called "Naija News Fast".',
          'That group posted a screenshot of a tweet.',
          'The tweet says: "According to a report I saw, tuition will rise by 40% next session."',
        ],
        options: [
          {
            id: 'a',
            label: 'Your cousin',
            desc: 'She is who you received it from.',
            feedback:
              'She is the messenger, and she is who you can most easily ask — which makes her useful. But she is not where the claim began.',
          },
          {
            id: 'b',
            label: 'The group "Naija News Fast"',
            desc: 'A page that publishes news-style posts.',
            feedback:
              'The group redistributed a screenshot. It added reach and an air of authority, but it did not originate the claim, and it named no reporter.',
          },
          {
            id: 'c',
            label: 'The person who wrote the tweet',
            desc: 'The earliest named individual in the chain.',
            feedback:
              'Close — this is the earliest person you can see. But read their words carefully: they say "according to a report I saw". They are citing something else, so they are a relay too.',
          },
          {
            id: 'd',
            label: 'Nobody in this chain is the original source',
            desc: 'The chain ends in a reference to an unnamed report.',
            correct: true,
            feedback:
              'Exactly. The chain terminates in "a report I saw" — an unnamed document nobody has produced. Every visible step is a relay. The honest conclusion is that the original source has not been identified yet, and that is a finding in itself.',
          },
        ],
        explain:
          'Tracing a chain often ends not at a source but at a gap. Reaching "I cannot find where this began" is a successful outcome, not a failed one — it tells you precisely how much weight the claim can currently carry.',
      },
    ],
  },

  /* ------------------------------------------------------------------ 4 */
  {
    id: 'compare-headlines',
    title: 'Compare two headlines',
    blurb: 'Same event, two framings. Notice exactly what changes.',
    skill: 'headline',
    minutes: 2,
    icon: 'type',
    type: 'single',
    intro:
      'Both headlines below describe the same study. Read them slowly and look for what each one claims.',
    rounds: [
      {
        prompt: 'Which headline reports the study more carefully?',
        context: [
          'A: "Eating pepper soup CUTS heart disease risk by 30%, study proves"',
          'B: "Study finds link between spicy food and lower heart disease rates, researchers urge caution"',
        ],
        options: [
          {
            id: 'a',
            label: 'Headline A',
            desc: 'It is specific, gives a number and sounds authoritative.',
            feedback:
              'A sounds stronger, and that is the point worth noticing. "Cuts" claims cause; "proves" claims certainty; the 30% appears without any context about who was studied or for how long. Confidence and accuracy are different qualities.',
          },
          {
            id: 'b',
            label: 'Headline B',
            desc: 'It uses "link", attributes the finding, and notes caution.',
            correct: true,
            feedback:
              'B is more careful in three specific ways: it says "link" rather than "cuts", which does not claim cause; it attributes the finding to a study rather than stating it as fact; and it includes the researchers\' own caution. It is less exciting, and more honest.',
          },
        ],
        explain:
          'Watch for three words that do heavy lifting in health headlines. "Linked to" means two things appeared together. "Causes" means one produced the other — a much bigger claim needing much stronger evidence. "Proves" is rarely appropriate for a single study at all.',
      },
      {
        prompt: 'Same event, different framing. Which headline gives you more to check?',
        context: [
          'A: "Government finally admits failure on electricity"',
          'B: "Power minister says grid upgrade missed 2026 target, cites funding delays"',
        ],
        options: [
          {
            id: 'a',
            label: 'Headline A',
            desc: 'Direct and clear about the conclusion.',
            feedback:
              '"Finally admits failure" tells you how to feel but gives you almost nothing to verify. Who admitted it? About what, specifically? "Failure" is an interpretation, not a checkable event.',
          },
          {
            id: 'b',
            label: 'Headline B',
            desc: 'Names a person, a target and a stated reason.',
            correct: true,
            feedback:
              'B hands you three checkable things: who spoke, what the target was, and the reason given. You can verify each independently. A carefully worded headline is often recognisable by how much of it you could go and check.',
          },
        ],
        explain:
          'A useful habit: after reading a headline, ask "what could I actually go and verify here?" Headlines rich in specifics invite checking. Headlines rich in judgement discourage it.',
      },
    ],
  },

  /* ------------------------------------------------------------------ 5 */
  {
    id: 'fact-opinion',
    title: 'Fact or opinion?',
    blurb: 'Sort five statements. Some are checkable; some are positions.',
    skill: 'evidence',
    minutes: 2,
    icon: 'split',
    type: 'sort',
    intro:
      'A fact can be checked and could in principle be shown wrong. An opinion is a judgement — it can be well argued, but it cannot be verified. Neither is better; they are just different, and mixing them up is where trouble starts.',
    buckets: [
      { id: 'fact', label: 'Checkable claim' },
      { id: 'opinion', label: 'Opinion or judgement' },
    ],
    rounds: [
      {
        prompt: 'Sort each statement into the bucket you think fits.',
        items: [
          {
            id: 'i1',
            text: 'Lagos State recorded more rainfall in July than in June.',
            answer: 'fact',
            why: 'Rainfall is measured. Records exist, so this can be confirmed or contradicted.',
          },
          {
            id: 'i2',
            text: 'The rains this year have been unbearable.',
            answer: 'opinion',
            why: '"Unbearable" is a judgement about experience. Two people in the same street could reasonably disagree.',
          },
          {
            id: 'i3',
            text: 'The new policy takes effect on 1 September.',
            answer: 'fact',
            why: 'A date is either in the published policy or it is not. Checkable against the document.',
          },
          {
            id: 'i4',
            text: 'The new policy is the worst decision in a decade.',
            answer: 'opinion',
            why: '"Worst" requires a standard for comparison that the sentence never supplies. It is a position, not a measurement.',
          },
          {
            id: 'i5',
            text: 'Three hospitals in the state reported the same shortage last week.',
            answer: 'fact',
            why: 'A specific, countable claim. You could ask the hospitals or find the reports — even if doing so takes effort.',
          },
        ],
        explain:
          'Most persuasive writing blends the two, and that is not automatically dishonest — but the blend is where a checkable detail can be used to make an unchecked judgement feel proven. Separating them is often all it takes to see what a message is really claiming.',
      },
    ],
  },

  /* ------------------------------------------------------------------ 6 */
  {
    id: 'manipulated-images',
    title: 'Recognise manipulated images',
    blurb: 'Inspect a picture closely and tap what does not hold together.',
    skill: 'visual',
    minutes: 2,
    icon: 'image',
    type: 'hotspot',
    intro:
      'Tap the areas of this image that seem inconsistent. Look at text, hands, repeated patterns and shadows. Nothing here is a trap — tap anywhere you like.',
    rounds: [
      {
        prompt: 'Four details in this image do not hold together. Tap what you notice.',
        illustration: 'crowd-rally',
        spots: [
          {
            id: 's1',
            x: 12,
            y: 14,
            w: 30,
            h: 13,
            label: 'The banner text',
            why: 'The letters have the shape and rhythm of writing but do not spell words. Generated images produce text-like marks rather than real text, which is why signage is the fastest place to look.',
          },
          {
            id: 's2',
            x: 60,
            y: 47,
            w: 20,
            h: 20,
            label: 'The raised hand',
            why: 'This hand has six fingers. Hands are governed by rules a generator only approximates, so finger counts and joint directions are worth checking whenever a hand is visible.',
          },
          {
            id: 's3',
            x: 20,
            y: 60,
            w: 26,
            h: 18,
            label: 'The repeated faces',
            why: 'The same face appears three times in different positions. Real crowds do not repeat; generated ones often reuse a pattern across the frame.',
          },
          {
            id: 's4',
            x: 68,
            y: 74,
            w: 26,
            h: 16,
            label: 'The shadows',
            why: 'These shadows fall to the right while others in the scene fall to the left. A single outdoor light source cannot produce both.',
          },
        ],
        explain:
          'None of these is proof on its own — a photo can be odd for innocent reasons, and generators improve steadily. What makes them useful is the pattern: several independent details each breaking their own rules. And whatever the image shows, the strongest check is still provenance: where did it first appear?',
      },
    ],
  },

  /* ------------------------------------------------------------------ 7 */
  {
    id: 'missing-context',
    title: 'Detect missing context',
    blurb: 'A short, technically accurate report. What is not being said?',
    skill: 'context',
    minutes: 2,
    icon: 'puzzle',
    type: 'multi',
    intro:
      'Every statement below is plausible. Your task is to find what has been left out — select all that apply.',
    rounds: [
      {
        prompt:
          'Read this post, then select everything that is missing.',
        context: [
          '"Crime in the city rose 45% — the highest figure ever recorded. Residents are no longer safe."',
        ],
        options: [
          {
            id: 'a',
            label: 'The time period being compared',
            desc: 'Rose 45% since when?',
            correct: true,
            feedback:
              'Without a comparison period, 45% means nothing. Against last month, last year, or the same month five years ago are all different claims.',
          },
          {
            id: 'b',
            label: 'What counts as "crime" here',
            desc: 'Which offences are included?',
            correct: true,
            feedback:
              'Categories matter enormously. A rise driven by reported phone thefts is a different story from one driven by violent offences, and the word "crime" hides which it is.',
          },
          {
            id: 'c',
            label: 'The source of the figure',
            desc: 'Who produced this number?',
            correct: true,
            feedback:
              'Police records, a survey, and a newspaper tally can all produce different numbers for the same city. Without a source, the figure cannot be checked or interpreted.',
          },
          {
            id: 'd',
            label: 'The name of the city',
            desc: 'Which city is being described?',
            correct: true,
            feedback:
              'Yes — "the city" is never specified. A statistic with no place attached cannot be verified at all.',
          },
          {
            id: 'e',
            label: 'Whether reporting rates changed',
            desc: 'More reports can mean more reporting, not more crime.',
            correct: true,
            feedback:
              'This is the subtle one. If a new reporting app launched, recorded crime can rise while actual crime falls. Recorded and actual are different quantities.',
          },
        ],
        explain:
          'Every option was missing — which is the point. A sentence can contain no false statement at all and still leave you unable to understand what happened. "Highest ever recorded" is doing particular work here: recorded is not the same as occurred, and the difference is where the whole claim lives.',
      },
    ],
  },

  /* ------------------------------------------------------------------ 8 */
  {
    id: 'trustworthy-sites',
    title: 'Identify trustworthy websites',
    blurb: 'Four addresses claim to be official. Read them properly.',
    skill: 'source',
    minutes: 2,
    icon: 'link',
    type: 'single',
    intro:
      'Web addresses are read from the right. The last two parts before the first single slash decide where you actually go.',
    rounds: [
      {
        prompt:
          'A message says a Nigerian federal agency has published a notice. Which address is most likely to be that agency\'s own site?',
        options: [
          {
            id: 'a',
            label: 'nafdac-alerts.gov-ng-portal.info',
            desc: 'Contains the agency name and "gov-ng".',
            feedback:
              'Read backwards: the owning domain is gov-ng-portal.info. The hyphens are doing the work — "gov-ng" here is just text inside somebody else\'s .info domain, not the real .gov.ng suffix.',
          },
          {
            id: 'b',
            label: 'www.nafdac.gov.ng',
            desc: 'A short address ending in .gov.ng.',
            correct: true,
            feedback:
              'Read backwards, this ends in .gov.ng — the restricted suffix for Nigerian government bodies — with the agency name directly attached. That structure is much harder to fake than a lookalike, which is exactly why it is worth learning to read.',
          },
          {
            id: 'c',
            label: 'nafdac.gov.ng.verify-alert.com',
            desc: 'Begins with the exact official address.',
            feedback:
              'This is the most convincing of the impostors, because it starts with the genuine address in full. But the owning domain is verify-alert.com — everything before it is a subdomain that its owner invented.',
          },
          {
            id: 'd',
            label: 'officialnafdac.ng-health.xyz',
            desc: 'Says "official" and mentions health.',
            feedback:
              'The word "official" inside an address carries no authority — anyone can put it there. The owner here is ng-health.xyz.',
          },
        ],
        explain:
          'The habit is short: find the last dot, read the two parts around it, and ask whether that owner makes sense for the claim. Nigerian federal bodies use .gov.ng, universities use .edu.ng. Everything to the left of the owning domain can be anything at all.',
      },
    ],
  },
]

/* The three missions currently in the product. The rest stay defined above so
   they can be switched back on without rewriting the content. */
const ACTIVE = ['strongest-evidence', 'find-original', 'compare-headlines']

export const MISSIONS = ACTIVE.map((id) => ALL_MISSIONS.find((m) => m.id === id)).filter(Boolean)

export function getMission(id) {
  return MISSIONS.find((m) => m.id === id)
}
