import { useState } from 'react'
import Icon from './Icon.jsx'
import { Card, Chip } from './UI.jsx'
import { SignalCard } from './Journey.jsx'
import { OUTCOME_OPTIONS } from '../lib/investigation.js'

/* =========================================================================
   The investigation screen, as small pieces. Every section is built from
   what the reader entered earlier; none of them rules on truth.
   ========================================================================= */

export function SectionMark({ number, title, sub }) {
  return (
    <div className="sectionmark">
      <span className="sectionmark__num" aria-hidden="true">
        {number}
      </span>
      <span>
        <h2 className="sectionmark__title">{title}</h2>
        {sub && <p className="sectionmark__sub">{sub}</p>}
      </span>
    </div>
  )
}

/* ---------------------------------------------------------- ClaimCard */
export function ClaimCard({ text, claim }) {
  const [expanded, setExpanded] = useState(false)
  const long = text.length > 240
  const shown = long && !expanded ? `${text.slice(0, 240).trimEnd()}…` : text

  return (
    <Card variant="pad-lg" className="stack" style={{ '--flow': 'var(--s-4)' }}>
      <p className="eyebrow">Your claim</p>

      <blockquote className="claimquote">{shown}</blockquote>

      {long && (
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          style={{ alignSelf: 'flex-start', marginLeft: -12 }}
          onClick={() => setExpanded((e) => !e)}
        >
          {expanded ? 'Show less' : 'Show the full message'}
        </button>
      )}

      <p style={{ color: 'var(--ink-2)' }}>{claim.why}</p>
    </Card>
  )
}

/* ------------------------------------------------ PreviousAnswersCard */
export function PreviousAnswersCard({ recap }) {
  if (!recap.length) return null

  return (
    <Card variant="sunken" className="stack" style={{ '--flow': 'var(--s-3)' }}>
      <p className="eyebrow">Based on what you told us</p>
      <ul className="recap">
        {recap.map((r) => (
          <li className="recap__item" key={r.label}>
            <Icon name="check" size={14} strokeWidth={3} className="recap__tick" />
            <span>
              <span className="recap__label">{r.label}:</span> <strong>{r.value}</strong>
            </span>
          </li>
        ))}
      </ul>
    </Card>
  )
}

/* ------------------------------------------------------ WhatWeNoticed */
export function WhatWeNoticed({ signals }) {
  if (!signals.length) return null

  return (
    <div className="stack" style={{ '--flow': 'var(--s-3)' }}>
      {signals.map((signal, i) => (
        <SignalCard key={`${signal.kind}-${i}`} signal={signal} index={i} />
      ))}
    </div>
  )
}

/* ----------------------------------------------- InvestigationQuestions */
export function InvestigationQuestions({ questions }) {
  return (
    <ol className="qlist">
      {questions.map((q, i) => (
        <li className="qlist__item" key={i}>
          <span className="qlist__num" aria-hidden="true">
            {i + 1}
          </span>
          <span>{q}</span>
        </li>
      ))}
    </ol>
  )
}

/* ----------------------------------------------------- EvidenceChecklist */
export function EvidenceChecklist({ items }) {
  const [checked, setChecked] = useState([])
  const toggle = (id) =>
    setChecked((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))

  return (
    <div className="stack" style={{ '--flow': 'var(--s-3)' }}>
      <div className="options" role="group" aria-label="Evidence to look for">
        {items.map((item) => {
          const on = checked.includes(item.id)
          return (
            <button
              key={item.id}
              type="button"
              role="checkbox"
              aria-checked={on}
              className={`option ${on ? 'is-checked' : ''}`}
              onClick={() => toggle(item.id)}
            >
              <span className="option__mark option__mark--square" aria-hidden="true">
                <Icon name="check" size={14} strokeWidth={3} />
              </span>
              <span className="option__body">
                <span className="option__title">{item.label}</span>
                <span className="option__desc">{item.note}</span>
                {item.fromUser && (
                  <span style={{ display: 'inline-block', marginTop: 8 }}>
                    <Chip tone="accent">You said you&rsquo;d trust this</Chip>
                  </span>
                )}
              </span>
            </button>
          )
        })}
      </div>

      <p className="xs muted">
        {checked.length === 0
          ? 'Tick these off as you find them. An unticked list is a perfectly good place to stop.'
          : `${checked.length} of ${items.length} found so far.`}
      </p>
    </div>
  )
}

/* ---------------------------------------------------------- WhereToCheck */
export function WhereToCheck({ categories, children }) {
  return (
    <div className="stack" style={{ '--flow': 'var(--s-3)' }}>
      {categories.map((c) => (
        <div className="nextstep" key={c.id}>
          <span className="nextstep__icon" aria-hidden="true">
            <Icon name={c.icon} size={18} />
          </span>
          <span>
            <span className="nextstep__title">{c.label}</span>
            <span className="nextstep__body">{c.note}</span>
          </span>
        </div>
      ))}
      {children}
    </div>
  )
}

/* --------------------------------------------------------- ReflectionCard */
export function ReflectionCard({ value, onChange }) {
  const picked = OUTCOME_OPTIONS.find((o) => o.id === value)

  return (
    <Card variant="pad-lg" className="stack" style={{ '--flow': 'var(--s-4)' }}>
      <div>
        <h2 style={{ fontSize: 'var(--t-h3)' }}>After investigating&hellip;</h2>
        <p className="small muted" style={{ marginTop: 4 }}>
          Did you find enough evidence?
        </p>
      </div>

      <div className="row row--wrap" style={{ gap: 'var(--s-2)' }} role="radiogroup" aria-label="Did you find enough evidence?">
        {OUTCOME_OPTIONS.map((o) => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={value === o.id}
            className={`chip ${value === o.id ? 'chip--accent' : 'chip--outline'}`}
            style={{ cursor: 'pointer', padding: '10px 17px' }}
            onClick={() => onChange(value === o.id ? null : o.id)}
          >
            {o.label}
          </button>
        ))}
      </div>

      {picked && (
        <p
          className="small anim-fade-up"
          style={{
            padding: 'var(--s-4)',
            borderRadius: 'var(--r-md)',
            background: 'var(--accent-soft)',
            color: 'var(--accent-soft-ink)',
            fontWeight: 560,
          }}
        >
          {picked.response}
        </p>
      )}
    </Card>
  )
}
