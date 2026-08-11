import { Fragment, useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { SIGNAL_KINDS } from '../data/challenges.js'
import { getAnswer, isAnswered } from '../data/reflection.js'

export const JOURNEY_STEPS = [
  { id: 'pause', label: 'Pause' },
  { id: 'think', label: 'Think' },
  { id: 'investigate', label: 'Investigate' },
  { id: 'understand', label: 'Understand' },
]

/* ------------------------------------------------------------ Journey rail */
export function JourneyRail({ current }) {
  const index = JOURNEY_STEPS.findIndex((s) => s.id === current)

  const label = JOURNEY_STEPS[index]?.label ?? JOURNEY_STEPS[0].label

  return (
    <nav aria-label="Investigation progress">
      <p className="sr-only" role="status">
        Step {index + 1} of {JOURNEY_STEPS.length}: {label}
      </p>
      <div className="journey" aria-hidden="true">
        {JOURNEY_STEPS.map((step, i) => (
          <Fragment key={step.id}>
            <div
              className={`journey__step ${i === index ? 'is-active' : ''} ${
                i < index ? 'is-done' : ''
              }`}
            >
              <span className="journey__dot">
                {i < index ? <Icon name="check" size={14} strokeWidth={2.6} /> : i + 1}
              </span>
              <span className="journey__label">{step.label}</span>
            </div>
            {i < JOURNEY_STEPS.length - 1 && (
              <span className={`journey__line ${i < index ? 'is-filled' : ''}`}>
                <span />
              </span>
            )}
          </Fragment>
        ))}
      </div>
    </nav>
  )
}

/* ------------------------------------------------------------- The breather */
export function Breather({ seconds = 5, onDone, title, children }) {
  const [left, setLeft] = useState(seconds)

  useEffect(() => {
    if (left <= 0) return undefined
    const t = setTimeout(() => setLeft((n) => n - 1), 1000)
    return () => clearTimeout(t)
  }, [left])

  const ready = left <= 0

  return (
    <div className="center stack" style={{ '--flow': 'var(--s-5)' }}>
      <div className="breather" aria-hidden="true">
        <span className="breather__ring" />
        <span className="breather__ring breather__ring--2" />
        <span className="breather__count">{ready ? <Icon name="check" size={44} strokeWidth={2.2} /> : left}</span>
      </div>
      <div className="stack" style={{ '--flow': 'var(--s-2)' }}>
        <h2>{title}</h2>
        <p className="lead" style={{ marginInline: 'auto' }}>
          {children}
        </p>
      </div>
      <p className="sr-only" role="status">
        {ready ? 'You can continue now.' : `${left} seconds remaining.`}
      </p>
      <div>
        <button
          type="button"
          className="btn btn--primary btn--lg"
          onClick={onDone}
          disabled={!ready}
        >
          <span>{ready ? 'I am ready' : `Take a breath… ${left}`}</span>
          {ready && (
            <span className="btn__icon btn__icon--arrow">
              <Icon name="arrow" size={18} />
            </span>
          )}
        </button>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------- Signal card */
const TONE_ICON = {
  check: 'search',
  caution: 'info',
  support: 'check-circle',
  missing: 'puzzle',
  neutral: 'info',
}

export function SignalCard({ signal, defaultOpen = false, index }) {
  const [open, setOpen] = useState(defaultOpen)
  const meta = SIGNAL_KINDS[signal.kind] || { label: signal.kind, icon: 'info' }
  const panelId = `signal-panel-${signal.kind}-${index}`
  const btnId = `signal-btn-${signal.kind}-${index}`

  return (
    <div className={`signal tone-${signal.tone} ${open ? 'is-open' : ''}`}>
      <button
        type="button"
        id={btnId}
        className="signal__trigger"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="signal__icon" aria-hidden="true">
          <Icon name={meta.icon} size={19} />
        </span>
        <span className="signal__heading">
          <span className="signal__title">{signal.label || meta.label}</span>
          {signal.note && <span className="signal__note">{signal.note}</span>}
        </span>
        <span className="signal__caret" aria-hidden="true">
          <Icon name="chevron" size={19} />
        </span>
      </button>

      <div className="signal__panel" id={panelId} role="region" aria-labelledby={btnId}>
        <div>
          <div className="signal__content">
            <div className="signal__block">
              <p className="signal__blocklabel">
                <Icon name={TONE_ICON[signal.tone] || 'info'} size={13} strokeWidth={2.2} />
                What we notice
              </p>
              <p className="signal__blocktext" style={{ whiteSpace: 'pre-line' }}>
                {signal.what}
              </p>
            </div>
            <div className="signal__block">
              <p className="signal__blocklabel">
                <Icon name="info" size={13} strokeWidth={2.2} />
                Why it matters
              </p>
              <p className="signal__blocktext">{signal.why}</p>
            </div>
            <div className="signal__block">
              <p className="signal__blocklabel">
                <Icon name="compass" size={13} strokeWidth={2.2} />
                How to check it yourself
              </p>
              <p className="signal__blocktext">{signal.how}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* --------------------------------------------------------- Reflection form */
/* Three prompt types, all rendered with the existing chip / option / textarea
   components so the reflection stage looks exactly as it did before. */

function PromptCard({ prompt, index, value, onChange }) {
  const picked = value.picked || []
  const note = value.note || ''

  // Follows the most recent selection, so the hint changes the moment a
  // different option is tapped.
  const placeholder = prompt.placeholders?.[picked[picked.length - 1]] || prompt.placeholder

  const toggle = (id) => {
    if (prompt.type === 'choice') {
      onChange({ ...value, picked: picked[0] === id ? [] : [id] })
    } else {
      onChange({
        ...value,
        picked: picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id],
      })
    }
  }

  return (
    <div className="card stack" style={{ '--flow': 'var(--s-4)' }}>
      <div>
        <p className="eyebrow" style={{ color: 'var(--accent)' }}>
          Step {index + 1} · {prompt.stage}
        </p>
        <label
          className="field__label"
          htmlFor={`q-${prompt.id}`}
          style={{ marginTop: 6, marginBottom: 0 }}
        >
          {prompt.q}
        </label>
        {prompt.hint && (
          <p className="field__hint" style={{ marginTop: 6, marginBottom: 0 }}>
            {prompt.hint}
          </p>
        )}
      </div>

      {prompt.type === 'chips' && (
        <div className="row row--wrap" style={{ gap: 'var(--s-2)' }} role="group" aria-label={prompt.q}>
          {prompt.options.map((o) => (
            <button
              key={o.id}
              type="button"
              className={`chip ${picked.includes(o.id) ? 'chip--accent' : 'chip--outline'}`}
              style={{ cursor: 'pointer', padding: '9px 15px' }}
              aria-pressed={picked.includes(o.id)}
              onClick={() => toggle(o.id)}
            >
              {o.label}
            </button>
          ))}
        </div>
      )}

      {prompt.type === 'choice' && (
        <div className="options" role="radiogroup" aria-label={prompt.q}>
          {prompt.options.map((o) => (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={picked[0] === o.id}
              className={`option ${picked[0] === o.id ? 'is-selected' : ''}`}
              onClick={() => toggle(o.id)}
            >
              <span className="option__mark" aria-hidden="true">
                <Icon name="check" size={14} strokeWidth={3} />
              </span>
              <span className="option__body">
                <span className="option__title">{o.label}</span>
                {o.desc && <span className="option__desc">{o.desc}</span>}
              </span>
            </button>
          ))}
        </div>
      )}

      {prompt.type !== 'choice' && (
        <div>
          {prompt.noteLabel && (
            <p className="field__hint" style={{ marginBottom: 'var(--s-2)' }}>
              {prompt.noteLabel}
            </p>
          )}
          <textarea
            id={`q-${prompt.id}`}
            className="textarea"
            rows={3}
            style={{ minHeight: 92 }}
            placeholder={placeholder}
            value={note}
            onChange={(e) => onChange({ ...value, note: e.target.value })}
          />
        </div>
      )}
    </div>
  )
}

export function ReflectionFields({ prompts, answers, onChange }) {
  return (
    <div className="stack" style={{ '--flow': 'var(--s-4)' }}>
      {prompts.map((prompt, i) => (
        <PromptCard
          key={prompt.id}
          prompt={prompt}
          index={i}
          value={getAnswer(answers, prompt.id)}
          onChange={(v) => onChange(prompt.id, v)}
        />
      ))}
    </div>
  )
}

export function ReflectionForm({ prompts, answers, onChange, onSubmit, submitLabel = 'Continue' }) {
  const answered = prompts.filter((p) => isAnswered(answers[p.id])).length

  return (
    <form
      className="stack"
      style={{ '--flow': 'var(--s-6)' }}
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit()
      }}
    >
      <ReflectionFields prompts={prompts} answers={answers} onChange={onChange} />

      <div className="stack" style={{ '--flow': 'var(--s-3)' }}>
        <p className="small muted center">
          {answered === 0
            ? 'You can continue without answering — but even one line makes the next part land differently.'
            : `${answered} of ${prompts.length} answered. Your words stay on this device, and never reach the investigation.`}
        </p>
        <button type="submit" className="btn btn--primary btn--lg btn--block">
          <span>{submitLabel}</span>
          <span className="btn__icon btn__icon--arrow">
            <Icon name="arrow" size={18} />
          </span>
        </button>
      </div>
    </form>
  )
}

/* ------------------------------------------------------------ Lesson card */
export function LessonCard({ lesson }) {
  return (
    <article className="lesson stack" style={{ '--flow': 'var(--s-6)' }}>
      <span className="lesson__badge">
        <Icon name="sparkle" size={13} strokeWidth={2.2} />
        Learning moment · under a minute
      </span>

      <div className="stack" style={{ '--flow': 'var(--s-3)' }}>
        <h2>{lesson.title}</h2>
        <p className="lead" style={{ color: 'var(--ink)' }}>
          {lesson.idea}
        </p>
      </div>

      <div className="stack" style={{ '--flow': 'var(--s-3)' }}>
        <h3 style={{ fontSize: 'var(--t-body)' }}>The skill you practiced</h3>
        <ul className="lesson__takeaways">
          {lesson.skills.map((t, i) => (
            <li className="lesson__takeaway" key={i}>
              <span className="lesson__num" aria-hidden="true">
                <Icon name="check" size={13} strokeWidth={3} />
              </span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>

      {lesson.nextTime && (
        <div className="stack" style={{ '--flow': 'var(--s-3)' }}>
          <h3 style={{ fontSize: 'var(--t-body)' }}>
            Next time you see something similar&hellip;
          </h3>
          <p
            className="small"
            style={{
              padding: 'var(--s-4)',
              borderRadius: 'var(--r-md)',
              background: 'var(--accent-soft)',
              color: 'var(--accent-soft-ink)',
              fontWeight: 560,
            }}
          >
            <Icon
              name="target"
              size={15}
              strokeWidth={2.2}
              style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }}
            />
            {lesson.nextTime}
          </p>
        </div>
      )}
    </article>
  )
}
