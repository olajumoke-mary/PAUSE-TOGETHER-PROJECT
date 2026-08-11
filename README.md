# Pause Together

**Learn Before You Share.**

A family-first media literacy companion. Nigeria is the case study, because WhatsApp
carries so much of the country's news, health advice, religious life and community
information — and because practicing on messages that feel familiar is what makes the
habit transfer.

This is **not** a fact-checking website, **not** an AI detector, and **not** an online
course. It is a place to practice the thinking that happens *before* believing or
forwarding anything.

---

## Run it

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:5173. Build with `npm run build`, preview with `npm run preview`.

Requires Node 18+. React 18 and Vite 5 are the only dependencies — no CSS framework, no
router library, no icon package, no analytics.

---

## The journey

Every experience — the daily challenge, your own pasted message, and Family Mode — runs
the same four steps, and none of them opens with "true" or "false":

```
Pause  →  Think  →  Investigate  →  Understand
```

1. **Pause** — a five-second breather before the message is examined at all.
2. **Think** — the four-step habit (Notice → Identify → Verify → Reflect), answered
   *before* any analysis is shown. The same four prompts every time, because a habit
   forms through repetition. Answers are session-only and never feed the investigation.
3. **Investigate** — expandable cards, each saying what we notice, **why it matters**,
   and **how to check it yourself**.
4. **Understand** — one practical lesson, under a minute, no article.

---

## What's in it

| Area | What it does |
| --- | --- |
| **Today's Nigerian Challenge** | A rotating daily scenario from a library of ten, styled as a real WhatsApp forward, SMS, Facebook post or X post. |
| **Investigate your own message** | Paste a forward, caption, headline or link and run the same four steps on it. Screenshot upload is stubbed as future-ready UI. |
| **Learn by Practice** | Three interactive missions — identify the strongest evidence, find the original source, compare two headlines. Each under two minutes. (Five more are written and kept in `exercises.js`, switched off via the `ACTIVE` list.) |
| **Family Mode** | Pass-the-phone sessions for 2–4 people. Each answers privately behind a shield screen, then everyone compares reasoning *before* anything is explained. |
| **Progress** | Six skills tracked as growth, plus a radar profile, weekly streak and eight habit-based badges. |
| **Learn More** | 25 external starting points — UNESCO MIL, independent fact-checkers, Nigerian official sources, health bodies and verification tools. |

### The ten scenarios

Fake scholarship announcement · fake recruitment message · fake bank alert · fake fuel
scarcity news · fake election update · fake health advice · religious chain message ·
fake giveaway · investment scam · AI-generated image.

---

## Content notes

**Every example message is fictional.** They are written in the style of forwards that
circulate widely in Nigeria, but none reproduces a real announcement and none describes
the conduct of any real person or organisation. Where a genuine institution is named, it
appears as the *target* of an impersonation — which is exactly the pattern the scenario
teaches you to notice. Each one carries a visible "fictional example" label.

The two "photographs" in the visual-verification exercises are hand-drawn SVGs containing
the exact inconsistencies the lesson asks you to find. The app says so wherever they appear.

---

## How the analyser is honest about itself

`src/lib/analyze.js` reads **wording and structure only**. It has no internet access and
no knowledge of any claim, so it cannot and does not decide whether a message is accurate.
It detects link structure, urgency phrasing, emotional intensity, certainty claims,
forwarding instructions, chain-message structure, financial asks, unnamed authority,
unfalsifiable framing, missing dates and missing attribution — then presents each as a
place to start investigating.

Two lines are stated in the UI, not just the source:

> A message can contain every pattern and still be accurate.
> A message can contain none of them and still be false.

Its summary points you at the cards rather than at a conclusion: *"Use the information
below to learn and do your checking."*

---

## Tone

Never "this is fake" or "you are wrong". Always "let's investigate together", "here's what
we found", "what evidence supports this claim?". Believing a well-made forward is not a
failure of intelligence — these messages are designed by people who study persuasion, and
shame closes the conversation media literacy depends on. Practice missions explain
whatever you choose; nothing is marked against you.

---

## Privacy

No account, no server, no analytics, no network requests. Reflections, family answers,
pasted messages and progress live in `localStorage` on the device. Clearing browser data
clears everything, and Progress → *Reset my progress* does the same deliberately.

---

## Accessibility

- Semantic landmarks, a skip link, and focus moved to each new step of the journey.
- All interactive controls are real buttons and links, keyboard-operable, with visible
  `:focus-visible` rings and 44px+ touch targets.
- `aria-expanded` / `aria-controls` on the investigation cards, `role="radiogroup"` and
  `role="checkbox"` on exercise choices, `aria-pressed` on toggles, `role="progressbar"`
  on every meter, and `aria-live` regions for feedback and toasts.
- The skill radar carries a full text alternative describing each value.
- Light and dark are both first-class, following the device by default with a manual
  override. Every animation respects `prefers-reduced-motion`.

---

## Structure

```
src/
  data/          challenges · exercises · skills & badges · resources
  lib/           store (localStorage + skills/badges) · hash router · analyser
  components/    Icon · UI primitives · MessageCard · Illustration · Journey · Resources · AppShell
  screens/       Home · Investigate · Practice · Mission · Family · Progress · LearnMore
  styles/        tokens · base · components
```

Design tokens live in `src/styles/tokens.css` — UNESCO blue as the single load-bearing
colour (`sky`), with `lagoon`, `amber`, `coral` and `violet` used semantically for signal
tones and skill categories, over cool neutrals biased slightly toward the accent. Both
themes are defined there; nothing else hard-codes a colour.
