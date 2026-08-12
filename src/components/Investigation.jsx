import { useState } from 'react'
import { Card } from './UI.jsx'

/* =========================================================================
   The investigation step. One open question — "what would you want to
   know?" — with a few possible things to wonder about. It never rules on
   truth.
   ========================================================================= */

/* ---------------------------------------------------------- ClaimCard */
export function ClaimCard({ text }) {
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
    </Card>
  )
}

/* ----------------------------------------------------------- WonderCard */
export function WonderCard({ questions }) {
  return (
    <Card variant="pad-lg" className="stack" style={{ '--flow': 'var(--s-4)' }}>
      <div>
        <h2 style={{ fontSize: 'var(--t-h3)' }}>
          Before deciding if this is helpful, what would you want to know?
        </h2>
        <p className="small muted" style={{ marginTop: 4 }}>
          You don&rsquo;t have to decide if it&rsquo;s true or false yet. Questions come first —
          they are the habit this app is for.
        </p>
      </div>

      <div className="stack" style={{ '--flow': 'var(--s-3)' }}>
        <p className="eyebrow">Possible things:</p>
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
      </div>
    </Card>
  )
}
