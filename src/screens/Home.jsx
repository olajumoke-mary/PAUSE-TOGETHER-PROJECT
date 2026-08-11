import { useMemo, useState } from 'react'
import Icon from '../components/Icon.jsx'
import Illustration from '../components/Illustration.jsx'
import { Button, Card, Chip, Feedback, Reveal, SectionHead } from '../components/UI.jsx'
import { JOURNEY_STEPS } from '../components/Journey.jsx'
import { CHALLENGES, challengeOfTheDay } from '../data/challenges.js'
import { MISSIONS } from '../data/exercises.js'
import { assessInput } from '../lib/analyze.js'
import { useStore } from '../lib/store.jsx'
import { useNavigate } from '../lib/router.js'

const INPUT_KINDS = [
  {
    id: 'whatsapp',
    label: 'Your message',
    icon: 'whatsapp',
    placeholder: 'Paste your message',
  },
  {
    id: 'social',
    label: 'Social caption',
    icon: 'chat',
    placeholder: 'Paste the caption or post text you saw on Facebook, X, Instagram or TikTok…',
  },
  {
    id: 'headline',
    label: 'News headline',
    icon: 'type',
    placeholder: 'Paste the headline, and the first paragraph too if you have it…',
  },
  { id: 'url', label: 'A link', icon: 'link', placeholder: 'Paste the web address here…' },
]

function HowItWorks() {
  return (
    <div className="grid grid--3">
      {[
        {
          icon: 'pause',
          title: 'Practice daily',
          body: 'One realistic Nigerian example each day. Five minutes, no reading list.',
        },
        {
          icon: 'search',
          title: 'Investigate together',
          body: 'Reflect first, then work through what the message is doing and why.',
        },
        {
          icon: 'people',
          title: 'Learn as a family',
          body: 'Nobody corrects anybody. Everyone answers, then everyone compares.',
        },
      ].map((item, i) => (
        <Reveal key={item.title} delay={i * 70}>
          <Card style={{ height: '100%' }}>
            <span
              style={{
                display: 'grid',
                placeItems: 'center',
                width: 44,
                height: 44,
                borderRadius: 14,
                background: 'var(--accent-soft)',
                color: 'var(--accent-soft-ink)',
                marginBottom: 'var(--s-4)',
              }}
              aria-hidden="true"
            >
              <Icon name={item.icon} size={21} />
            </span>
            <h3 style={{ marginBottom: 6 }}>{item.title}</h3>
            <p className="small muted">{item.body}</p>
          </Card>
        </Reveal>
      ))}
    </div>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const { state, dispatch, streak } = useStore()
  const challenge = useMemo(() => challengeOfTheDay(), [])
  const [kind, setKind] = useState('whatsapp')
  const [text, setText] = useState('')

  const active = INPUT_KINDS.find((k) => k.id === kind)
  const done = !!state.completedChallenges[challenge.id]
  const missionsDone = Object.keys(state.completedMissions).length
  // Real users paste greetings, single words and gibberish. Say so kindly
  // rather than returning confident observations about nothing.
  const check = assessInput(text)
  const showNote = text.trim().length > 0 && check.level !== 'ok' && check.code !== 'empty'
  const canSubmit = check.level !== 'block'

  function investigateOwn(e) {
    e.preventDefault()
    if (!canSubmit) return
    const id = `own-${Date.now().toString(36)}`
    dispatch({
      type: 'save-message',
      entry: { id, kind, text: text.trim(), date: new Date().toISOString() },
    })
    setText('')
    navigate(`/investigate/own/${id}`)
  }

  const today = new Date().toLocaleDateString('en-NG', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  return (
    <>
      {/* ------------------------------------------------------------ Hero */}
      <section className="hero shell">
        <span className="hero__halo hero__halo--a" aria-hidden="true" />
        <span className="hero__halo hero__halo--b" aria-hidden="true" />

        <div className="hero__grid">
          <div className="hero__intro stack" style={{ '--flow': 'var(--s-5)' }}>
            <div className="row row--wrap" style={{ gap: 'var(--s-2)' }}>
              <Chip tone="accent" dot>
                Media literacy for families
              </Chip>
              <Chip tone="outline">{today}</Chip>
            </div>

            <h1 className="display" style={{ maxWidth: '13ch' }}>
              Pause before you pass it on.
            </h1>

            <p className="lead">
              Pause Together turns the messages your family already receives into a few minutes
              of daily practice — so you learn to question, check and decide together, instead of
              forwarding first and wondering later.
            </p>
          </div>

          <Reveal className="hero__art">
            <div className="hero__figure">
              <Illustration name="pause-together" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------ How */}
      <section className="section shell">
        <Reveal>
          <SectionHead
            eyebrow="How it works"
            title="A habit, not a course"
            lead="Pause Together is not a fact-checking service and not an AI detector. It is a place to practice the thinking that comes before believing or forwarding anything."
          />
        </Reveal>
        <HowItWorks />

        <Reveal delay={140}>
          <Card
            variant="sunken"
            style={{ marginTop: 'var(--s-6)' }}
            className="stack"
          >
            <h3>What this app does not do</h3>
            <p className="small" style={{ color: 'var(--ink-2)' }}>
              It does not rule on whether any specific claim is true. What it can do is show you the
              patterns a careful reader looks for, explain why each one matters, and hand the
              checking back to you — because that is the skill that keeps working after you close
              the app.
            </p>
            <div className="row row--wrap">
              <Button as="a" href="#/learn" variant="soft" size="sm" iconAfter="arrow">
                Where to check things properly
              </Button>
            </div>
          </Card>
        </Reveal>
      </section>

      {/* ------------------------------------------- Investigate your own */}
      <section className="section shell" id="own">
        <Reveal>
          <SectionHead
            eyebrow="Your turn"
            title="Investigate your own message"
            lead="Received something you are unsure about? Paste below and we will walk through it together — what we noticed first, then questions worth asking, then where to check next."
          />
        </Reveal>

        <Reveal delay={60}>
          <Card variant="pad-lg">
            <form className="stack" style={{ '--flow': 'var(--s-5)' }} onSubmit={investigateOwn}>
              <div>
                <p className="eyebrow" style={{ marginBottom: 'var(--s-3)' }}>
                  What are you looking at?
                </p>
                <div className="segmented" role="tablist" aria-label="Type of content">
                  {INPUT_KINDS.map((k) => (
                    <button
                      key={k.id}
                      type="button"
                      role="tab"
                      aria-selected={kind === k.id}
                      className="segmented__item"
                      onClick={() => setKind(k.id)}
                    >
                      {k.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="sr-only" htmlFor="own-input">
                  Paste the {active.label.toLowerCase()}
                </label>
                <textarea
                  id="own-input"
                  className="textarea"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={active.placeholder}
                  rows={6}
                />
                <p className="xs muted" style={{ marginTop: 'var(--s-2)' }}>
                  <Icon
                    name="lock"
                    size={13}
                    strokeWidth={2}
                    style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }}
                  />
                  Nothing leaves your device. There is no account and no upload.
                </p>
              </div>

              {showNote && (
                <Feedback
                  tone={check.level === 'block' ? 'check' : 'missing'}
                  icon="info"
                  title={check.title}
                >
                  {check.body}
                </Feedback>
              )}

              <Button type="submit" variant="primary" size="lg" block disabled={!canSubmit} iconAfter="arrow">
                {canSubmit
                  ? check.level === 'warn'
                    ? 'Look at it anyway'
                    : 'Investigate this together'
                  : 'Paste something to begin'}
              </Button>

              <div className="dropzone">
                <Icon name="upload" size={24} />
                <div>
                  <p style={{ fontWeight: 620, color: 'var(--ink-2)' }}>Screenshot upload</p>
                  <p className="xs">
                    Coming soon — you will be able to drop in a screenshot and we will read the text
                    from it. For now, copy the words across.
                  </p>
                </div>
                <Chip tone="outline">Not yet available</Chip>
              </div>
            </form>
          </Card>
        </Reveal>

        {state.savedMessages.length > 0 && (
          <Reveal delay={80}>
            <div className="stack" style={{ '--flow': 'var(--s-3)', marginTop: 'var(--s-6)' }}>
              <h3 className="small" style={{ color: 'var(--ink-3)' }}>
                Your recent investigations
              </h3>
              <div className="grid grid--2">
                {state.savedMessages.slice(0, 4).map((m) => (
                  <a
                    key={m.id}
                    href={`#/investigate/own/${m.id}`}
                    className="card card--interactive card--tight"
                  >
                    <div className="row row--between" style={{ marginBottom: 6 }}>
                      <Chip tone="outline">
                        {INPUT_KINDS.find((k) => k.id === m.kind)?.label || 'Message'}
                      </Chip>
                      <span className="xs muted">
                        {new Date(m.date).toLocaleDateString('en-NG', {
                          day: 'numeric',
                          month: 'short',
                        })}
                      </span>
                    </div>
                    <p className="small" style={{ color: 'var(--ink-2)' }}>
                      {m.text.slice(0, 96)}
                      {m.text.length > 96 ? '…' : ''}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </section>

      {/* ------------------------------------------------- Today's challenge */}
      <section className="section--tight shell" id="today">
        <Reveal>
          <SectionHead
            eyebrow="Daily practice"
            title="Today&rsquo;s challenge"
            lead="Nothing of your own to check? Practice on a message written for exactly that — a new one waits each day."
          />
        </Reveal>

        <Reveal delay={60}>
          <Card variant="pad-lg" className="stack" style={{ '--flow': 'var(--s-4)' }}>
            <Button
              as="a"
              href={`#/investigate/${challenge.id}`}
              variant="primary"
              size="lg"
              block
              iconAfter="arrow"
            >
              {done ? 'Revisit today’s challenge' : 'Start today’s challenge'}
            </Button>

            <p className="small muted center">
              Five steps, about five minutes. We never open with &ldquo;true&rdquo; or
              &ldquo;false&rdquo;.
            </p>

            <Card variant="sunken" className="card--tight">
              <div className="journey journey--static" style={{ padding: '4px 0' }}>
                {JOURNEY_STEPS.map((s, i) => (
                  <div key={s.id} className="journey__step" style={{ opacity: 1 - i * 0.06 }}>
                    <span className="journey__dot" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span className="journey__label">{s.label}</span>
                  </div>
                ))}
              </div>
            </Card>
          </Card>
        </Reveal>
      </section>

      {/* ---------------------------------------------------- Quick practice */}
      <section className="section--tight shell">
        <Reveal>
          <SectionHead
            eyebrow="Learn by practice"
            title="Two-minute missions"
            lead="Short exercises instead of theory. Each one builds a single, specific habit."
            action={
              <Button as="a" href="#/practice" variant="soft" size="sm" iconAfter="arrow">
                See all {MISSIONS.length}
              </Button>
            }
          />
        </Reveal>

        <div className="scroller">
          {MISSIONS.slice(0, 5).map((m, i) => {
            const complete = !!state.completedMissions[m.id]
            return (
              <Reveal key={m.id} delay={i * 55}>
                <a href={`#/practice/${m.id}`} className="card card--interactive" style={{ height: '100%' }}>
                  <div className="row row--between" style={{ marginBottom: 'var(--s-4)' }}>
                    <span className={`tile tile--sm tile--${m.skill}`} aria-hidden="true">
                      <Icon name={m.icon} size={20} />
                    </span>
                    {complete ? (
                      <Chip tone="support" icon="check">
                        Done
                      </Chip>
                    ) : (
                      <Chip tone="outline">{m.minutes} min</Chip>
                    )}
                  </div>
                  <h3 style={{ marginBottom: 6 }}>{m.title}</h3>
                  <p className="small muted">{m.blurb}</p>
                </a>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* ---------------------------------------------------------- Family */}
      <section className="section shell">
        <Reveal>
          <Card variant="pad-lg" style={{ overflow: 'hidden' }}>
            <div
              className="grid"
              style={{ gap: 'var(--s-6)', gridTemplateColumns: 'minmax(0,1fr)' }}
            >
              <div className="stack" style={{ '--flow': 'var(--s-4)' }}>
                <Chip tone="missing" dot>
                  Family Mode
                </Chip>
                <h2>Investigate the same message, side by side</h2>
                <p className="lead">
                  A parent and a child, two siblings, or a group of friends each answer privately on
                  the same phone. Then you compare your reasoning before anything is explained.
                </p>
                <p className="small muted">
                  Nobody is marked right. The point is the conversation between the two answers.
                </p>
                <div className="row row--wrap">
                  <Button as="a" href="#/family" variant="primary" iconAfter="arrow">
                    Start a family session
                  </Button>
                </div>
              </div>
              <div style={{ maxWidth: 340, marginInline: 'auto', width: '100%' }}>
                <Illustration name="pause-together" />
              </div>
            </div>
          </Card>
        </Reveal>
      </section>

      {/* -------------------------------------------------------- Progress */}
      <section className="section--tight shell">
        <div className="grid grid--3">
          <Reveal>
            <Card style={{ height: '100%' }}>
              <p className="eyebrow" style={{ marginBottom: 'var(--s-3)' }}>
                Your practice
              </p>
              <p className="stat__value">{streak}</p>
              <p className="stat__label">
                {streak === 1 ? 'day in a row' : 'days in a row'}
                {streak === 0 && ' — today is a good day to begin'}
              </p>
            </Card>
          </Reveal>
          <Reveal delay={60}>
            <Card style={{ height: '100%' }}>
              <p className="eyebrow" style={{ marginBottom: 'var(--s-3)' }}>
                Investigations
              </p>
              <p className="stat__value">{state.stats.investigations}</p>
              <p className="stat__label">messages worked through carefully</p>
            </Card>
          </Reveal>
          <Reveal delay={120}>
            <Card style={{ height: '100%' }}>
              <p className="eyebrow" style={{ marginBottom: 'var(--s-3)' }}>
                Missions
              </p>
              <p className="stat__value">
                {missionsDone}
                <span style={{ color: 'var(--ink-4)', fontSize: '0.5em' }}> / {MISSIONS.length}</span>
              </p>
              <p className="stat__label">practice exercises completed</p>
            </Card>
          </Reveal>
        </div>
        <div className="center" style={{ marginTop: 'var(--s-5)' }}>
          <Button as="a" href="#/progress" variant="ghost" iconAfter="arrow">
            See how your skills are growing
          </Button>
        </div>
      </section>

      {/* -------------------------------------------------------- Library */}
      <section className="section--tight shell">
        <Reveal>
          <SectionHead
            eyebrow="The library"
            title="Ten Nigerian scenarios to practice on"
            lead="A new one appears each day, and you can work through any of them whenever you like."
          />
        </Reveal>
        <div className="grid grid--2">
          {CHALLENGES.map((c, i) => {
            const complete = !!state.completedChallenges[c.id]
            return (
              <Reveal key={c.id} delay={(i % 4) * 50}>
                <a href={`#/investigate/${c.id}`} className="card card--interactive" style={{ height: '100%' }}>
                  <div className="row row--between row--wrap" style={{ marginBottom: 'var(--s-3)' }}>
                    <Chip tone={c.tone === 'caution' ? 'caution' : 'check'} dot>
                      {c.category}
                    </Chip>
                    {complete && <Chip tone="support" icon="check">Done</Chip>}
                  </div>
                  <h3 style={{ marginBottom: 6 }}>{c.title}</h3>
                  <p className="small muted">{c.teaser}</p>
                </a>
              </Reveal>
            )
          })}
        </div>
      </section>

    </>
  )
}
