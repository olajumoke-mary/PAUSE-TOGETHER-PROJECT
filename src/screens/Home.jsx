import { useMemo, useState } from 'react'
import Icon from '../components/Icon.jsx'
import { Button, Chip, Feedback } from '../components/UI.jsx'
import { JOURNEY_STEPS } from '../components/Journey.jsx'
import { CHALLENGES, challengeOfTheDay } from '../data/challenges.js'
import { MISSIONS } from '../data/exercises.js'
import { assessInput } from '../lib/analyze.js'
import { useStore } from '../lib/store.jsx'
import { useNavigate } from '../lib/router.js'
import '../styles/home.css'

const INPUT_KINDS = [
  { id: 'whatsapp', label: 'Your message', placeholder: 'Paste your message' },
  {
    id: 'social',
    label: 'Social caption',
    placeholder: 'Paste the caption or post text you saw on Facebook, X, Instagram or TikTok…',
  },
  {
    id: 'headline',
    label: 'News headline',
    placeholder: 'Paste the headline, and the first paragraph too if you have it…',
  },
  { id: 'url', label: 'A link', placeholder: 'Paste the web address here…' },
]

const SKILL = {
  headline: 'Wording',
  evidence: 'Evidence',
  source: 'Source',
  visual: 'Images',
  context: 'Context',
}

/* A round score ring, like a rating badge. */
function Ring({ value, max, label, size = 64 }) {
  const r = 26
  const c = 2 * Math.PI * r
  const filled = max ? (value / max) * c : 0
  return (
    <span className="ring" style={{ width: size, height: size }}>
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r={r} className="ring__track" />
        {filled > 0 && (
          <circle
            cx="32"
            cy="32"
            r={r}
            className="ring__fill"
            strokeDasharray={`${filled} ${c}`}
            transform="rotate(-90 32 32)"
          />
        )}
      </svg>
      <span className="ring__label">{label}</span>
    </span>
  )
}

/* The hero picture: one forwarded message, rated like a card. */
function HeroCard() {
  return (
    <div className="rate" aria-label="Example: a forwarded student grant message showing 3 of 4 warning signs">
      <span className="orb orb--pause" aria-hidden="true">
        <Icon name="pause" size={30} strokeWidth={2.4} />
      </span>
      <span className="orb orb--bubble" aria-hidden="true">
        <Icon name="send" size={14} strokeWidth={2.2} /> Forwarded many times
      </span>

      <div className="rate__head">
        <span className="rate__avatar">A</span>
        <span className="rate__who">
          <b>Aunty Bisi</b>
          <small>Family Group · 9:41 PM</small>
        </span>
        <Ring value={3} max={4} label="3/4" size={56} />
      </div>
      <p className="rate__text">
        FEDERAL GOVERNMENT STUDENT GRANT 2026. ₦500,000 for every student. Registration closes
        TONIGHT. Forward to 10 groups!
      </p>
      <div className="rate__metrics">
        <span>
          <small>Source</small>
          <b>Unknown</b>
        </span>
        <span>
          <small>Evidence</small>
          <b>None</b>
        </span>
        <span>
          <small>Deadline</small>
          <b>Tonight</b>
        </span>
      </div>
      <a className="rate__btn" href="#/investigate/scholarship-grant">
        <Icon name="pause" size={16} strokeWidth={2.4} /> Pause and look closer
      </a>
    </div>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const { state, dispatch } = useStore()
  const challenge = useMemo(() => challengeOfTheDay(), [])
  const [kind, setKind] = useState('whatsapp')
  const [text, setText] = useState('')

  const active = INPUT_KINDS.find((k) => k.id === kind)
  const done = !!state.completedChallenges[challenge.id]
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

  function goToOwn() {
    document.getElementById('own')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      {/* ------------------------------------------------------------ Hero */}
      <section className="shell ph-top">
        <div className="ph-hero">
          <div className="ph-hero__text">
            <Chip tone="accent" dot>
              Media literacy for families
            </Chip>
            <h1 className="ph-title">
              Pause before you <span className="ph-pill">pass it on.</span>
            </h1>
            <p className="ph-lead">
              Practice on the messages your family already receives. A few minutes a day to
              question, check and decide together.
            </p>
            <div className="ph-actions">
              <Button
                as="a"
                href={`#/investigate/${challenge.id}`}
                variant="primary"
                size="lg"
                iconAfter="arrow"
              >
                {done ? 'Revisit today’s challenge' : 'Start today’s challenge'}
              </Button>
              <Button type="button" size="lg" className="ph-ghost" onClick={goToOwn}>
                Check my own message
              </Button>
            </div>
          </div>

          <div className="ph-hero__art">
            <HeroCard />
          </div>

          <dl className="ph-stats">
            <div>
              <dt>5 min</dt>
              <dd>a day</dd>
            </div>
            <div>
              <dt>{CHALLENGES.length}</dt>
              <dd>Nigerian scenarios</dd>
            </div>
            <div>
              <dt>{MISSIONS.length}</dt>
              <dd>two-minute missions</dd>
            </div>
            <div>
              <dt>0</dt>
              <dd>accounts or uploads</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* -------------------------------------------------------- Missions */}
      <section className="shell ph-section">
        <div className="ph-head">
          <div>
            <p className="eyebrow">Practice</p>
            <h2 className="ph-h2">Two-minute missions</h2>
          </div>
          <a className="ph-link" href="#/practice">
            See all {MISSIONS.length} <Icon name="arrow" size={16} />
          </a>
        </div>

        <div className="ph-grid">
          {MISSIONS.slice(0, 6).map((m) => {
            const complete = !!state.completedMissions[m.id]
            return (
              <a key={m.id} href={`#/practice/${m.id}`} className="mcard">
                <div className="mcard__top">
                  <span className="mcard__art" aria-hidden="true">
                    <Icon name={m.icon} size={26} />
                  </span>
                  <span className="mcard__title">
                    <b>{m.title}</b>
                    <small>{m.blurb}</small>
                  </span>
                </div>
                <div className="mcard__foot">
                  <span>
                    <small>Time</small>
                    <b>{m.minutes} min</b>
                  </span>
                  <span>
                    <small>Skill</small>
                    <b>{SKILL[m.skill] || 'Thinking'}</b>
                  </span>
                  <Ring value={complete ? 1 : 0} max={1} label={complete ? 'Done' : 'New'} size={48} />
                </div>
              </a>
            )
          })}
        </div>
      </section>

      {/* ------------------------------------- Today + your own message */}
      <section className="shell ph-section">
        <div className="ph-split">
          <div className="today">
            <p className="eyebrow">Today&rsquo;s challenge</p>
            <h2 className="ph-h3">{challenge.title}</h2>
            <p className="today__teaser">{challenge.teaser}</p>
            <ol className="today__steps">
              {JOURNEY_STEPS.map((s, i) => (
                <li key={s.id}>
                  <span>{i + 1}</span>
                  {s.label}
                </li>
              ))}
            </ol>
            <Button
              as="a"
              href={`#/investigate/${challenge.id}`}
              variant="primary"
              block
              iconAfter="arrow"
            >
              {done ? 'Revisit it' : 'Start now'}
            </Button>
          </div>

          <form className="own" id="own" onSubmit={investigateOwn}>
            <p className="eyebrow">Your turn</p>
            <h2 className="ph-h3">Check a message you received</h2>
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
            <label className="sr-only" htmlFor="own-input">
              Paste the {active.label.toLowerCase()}
            </label>
            <textarea
              id="own-input"
              className="textarea"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={active.placeholder}
              rows={5}
            />
            <p className="own__note">
              <Icon name="lock" size={13} strokeWidth={2} /> Nothing leaves your device.
            </p>
            {showNote && (
              <Feedback
                tone={check.level === 'block' ? 'check' : 'missing'}
                icon="info"
                title={check.title}
              >
                {check.body}
              </Feedback>
            )}
            <Button type="submit" variant="primary" block disabled={!canSubmit} iconAfter="arrow">
              {canSubmit
                ? check.level === 'warn'
                  ? 'Look at it anyway'
                  : 'Investigate this together'
                : 'Paste something to begin'}
            </Button>
          </form>
        </div>

        {state.savedMessages.length > 0 && (
          <div className="ph-recent">
            <p className="eyebrow">Your recent investigations</p>
            <div className="ph-rows">
              {state.savedMessages.slice(0, 4).map((m) => (
                <a key={m.id} href={`#/investigate/own/${m.id}`} className="prow">
                  <span className="prow__body">
                    <small>
                      {INPUT_KINDS.find((k) => k.id === m.kind)?.label || 'Message'} ·{' '}
                      {new Date(m.date).toLocaleDateString('en-NG', { day: 'numeric', month: 'short' })}
                    </small>
                    <b>
                      {m.text.slice(0, 80)}
                      {m.text.length > 80 ? '…' : ''}
                    </b>
                  </span>
                  <Icon name="chevron" size={18} />
                </a>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ---------------------------------------------------------- Family */}
      <section className="shell ph-section">
        <div className="band">
          <div>
            <p className="band__eyebrow">Family Mode</p>
            <h2 className="band__title">Look at the same message, side by side.</h2>
            <p className="band__text">
              Everyone answers privately on one phone, then you compare. Nobody is marked right.
            </p>
          </div>
          <a className="band__btn" href="#/family">
            Start a family session <Icon name="arrow" size={18} />
          </a>
        </div>
      </section>

      {/* -------------------------------------------------------- Library */}
      <section className="shell ph-section ph-section--last">
        <div className="ph-head">
          <div>
            <p className="eyebrow">The library</p>
            <h2 className="ph-h2">{CHALLENGES.length} scenarios to practice on</h2>
          </div>
        </div>
        <div className="ph-rows ph-rows--2">
          {CHALLENGES.map((c) => {
            const complete = !!state.completedChallenges[c.id]
            return (
              <a key={c.id} href={`#/investigate/${c.id}`} className="prow">
                <span className="prow__body">
                  <small>{c.category}</small>
                  <b>{c.title}</b>
                </span>
                {complete ? (
                  <span className="prow__done">
                    <Icon name="check" size={14} strokeWidth={2.6} /> Done
                  </span>
                ) : (
                  <Icon name="chevron" size={18} />
                )}
              </a>
            )
          })}
        </div>
      </section>
    </>
  )
}
