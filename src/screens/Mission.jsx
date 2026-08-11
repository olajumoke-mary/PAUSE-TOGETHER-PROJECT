import { useEffect, useMemo, useRef, useState } from 'react'
import Icon from '../components/Icon.jsx'
import Illustration from '../components/Illustration.jsx'
import { BackLink } from '../components/AppShell.jsx'
import { Button, Card, Chip, Feedback, LineBar } from '../components/UI.jsx'
import { getMission, MISSIONS } from '../data/exercises.js'
import { getSkill } from '../data/skills.js'
import { useStore } from '../lib/store.jsx'

const norm = (s) => s.replace(/[^\p{L}\p{N}%]/gu, '').toLowerCase()

/* ------------------------------------------------------------- Highlight */
function HighlightRound({ round, checked, picked, setPicked }) {
  const tokens = useMemo(() => round.text.split(/(\s+)/), [round.text])
  const targets = useMemo(() => new Set(round.targets.map(norm)), [round.targets])

  return (
    <div className="tokens">
      {tokens.map((tok, i) => {
        if (/^\s+$/.test(tok)) return <span key={i}>{tok}</span>
        const key = norm(tok)
        if (!key) return <span key={i}>{tok}</span>
        const isPicked = picked.includes(i)
        const isTarget = targets.has(key)
        let cls = 'token token--pick'
        if (!checked && isPicked) cls += ' is-picked'
        if (checked && isPicked && isTarget) cls += ' is-hit'
        if (checked && isPicked && !isTarget) cls += ' is-miss'
        if (checked && !isPicked && isTarget) cls += ' is-revealed'

        return (
          <button
            key={i}
            type="button"
            className={cls}
            disabled={checked}
            aria-pressed={isPicked}
            onClick={() =>
              setPicked((p) => (p.includes(i) ? p.filter((n) => n !== i) : [...p, i]))
            }
          >
            {tok}
          </button>
        )
      })}
    </div>
  )
}

/* ---------------------------------------------------------------- Choice */
function ChoiceRound({ round, multi, checked, selected, setSelected }) {
  return (
    <div className="options" role={multi ? 'group' : 'radiogroup'} aria-label={round.prompt}>
      {round.options.map((opt) => {
        const isSel = selected.includes(opt.id)
        let cls = 'option'
        if (!checked && isSel) cls += ' is-selected'
        if (checked && opt.correct) cls += ' is-correct'
        if (checked && !opt.correct && !isSel) cls += ' is-off'

        return (
          <div key={opt.id}>
            <button
              type="button"
              role={multi ? 'checkbox' : 'radio'}
              aria-checked={isSel}
              disabled={checked}
              className={cls}
              onClick={() =>
                setSelected((s) =>
                  multi
                    ? s.includes(opt.id)
                      ? s.filter((x) => x !== opt.id)
                      : [...s, opt.id]
                    : [opt.id],
                )
              }
            >
              <span className="option__mark" aria-hidden="true">
                <Icon name="check" size={14} strokeWidth={3} />
              </span>
              <span className="option__body">
                <span className="option__title">{opt.label}</span>
                {opt.desc && <span className="option__desc">{opt.desc}</span>}
              </span>
            </button>
            {checked && (isSel || opt.correct) && opt.feedback && (
              <p
                className="small"
                style={{
                  padding: '10px 16px 2px 54px',
                  color: 'var(--ink-2)',
                  lineHeight: 1.55,
                }}
              >
                {opt.feedback}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}

/* ------------------------------------------------------------------ Sort */
function SortRound({ round, buckets, checked, assigned, setAssigned }) {
  return (
    <div className="stack" style={{ '--flow': 'var(--s-3)' }}>
      {round.items.map((item) => {
        const value = assigned[item.id]
        const right = checked && value === item.answer
        return (
          <div
            key={item.id}
            className="card card--tight"
            style={{
              borderColor: checked
                ? right
                  ? 'var(--tone-support)'
                  : 'var(--line-strong)'
                : 'var(--line)',
            }}
          >
            <p className="small" style={{ marginBottom: 'var(--s-3)', fontWeight: 560 }}>
              {item.text}
            </p>
            <div className="row row--wrap" style={{ gap: 'var(--s-2)' }}>
              {buckets.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  disabled={checked}
                  aria-pressed={value === b.id}
                  className={`btn btn--sm ${value === b.id ? 'btn--soft' : ''}`}
                  style={
                    checked && b.id === item.answer
                      ? { borderColor: 'var(--tone-support)', color: 'var(--tone-support)' }
                      : undefined
                  }
                  onClick={() => setAssigned((a) => ({ ...a, [item.id]: b.id }))}
                >
                  {b.label}
                </button>
              ))}
              {checked && (
                <Chip tone={right ? 'support' : 'check'}>
                  {right ? 'Matches' : `We would say: ${buckets.find((b) => b.id === item.answer)?.label}`}
                </Chip>
              )}
            </div>
            {checked && (
              <p className="small muted" style={{ marginTop: 'var(--s-3)' }}>
                {item.why}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}

/* --------------------------------------------------------------- Hotspot */
function HotspotRound({ round, checked, found, setFound }) {
  return (
    <div className="stack" style={{ '--flow': 'var(--s-4)' }}>
      <div className="hotspot-frame">
        <Illustration name={round.illustration} />
        {round.spots.map((spot) => {
          const isFound = found.includes(spot.id)
          return (
            <button
              key={spot.id}
              type="button"
              className={`hotspot ${isFound ? 'is-found' : ''} ${checked ? 'is-shown' : ''}`}
              style={{ left: `${spot.x}%`, top: `${spot.y}%`, width: `${spot.w}%`, height: `${spot.h}%` }}
              onClick={() => !isFound && setFound((f) => [...f, spot.id])}
              aria-label={isFound || checked ? spot.label : 'Unmarked area of the picture'}
              aria-pressed={isFound}
            >
              {(isFound || checked) && (
                <span className="hotspot__tag">
                  <Icon name={isFound ? 'check' : 'search'} size={12} strokeWidth={2.6} />
                  {spot.label}
                </span>
              )}
            </button>
          )
        })}
      </div>
      <p className="xs muted center">
        This is a drawing made for the exercise, not a photograph. Tap anywhere you find odd —
        {' '}
        {found.length} of {round.spots.length} marked.
      </p>
      {(checked || found.length > 0) && (
        <div className="stack" style={{ '--flow': 'var(--s-3)' }}>
          {round.spots
            .filter((s) => checked || found.includes(s.id))
            .map((s) => (
              <div key={s.id} className="card card--tight card--sunken">
                <p className="small" style={{ fontWeight: 620, marginBottom: 4 }}>
                  {found.includes(s.id) ? '✓ ' : ''}
                  {s.label}
                </p>
                <p className="small muted">{s.why}</p>
              </div>
            ))}
        </div>
      )}
    </div>
  )
}

/* ============================================================== Runner === */
export default function Mission({ id }) {
  const mission = getMission(id)
  const { dispatch, growSkills, bump, markDay, notify } = useStore()

  const [index, setIndex] = useState(0)
  const [checked, setChecked] = useState(false)
  const [picked, setPicked] = useState([])
  const [selected, setSelected] = useState([])
  const [assigned, setAssigned] = useState({})
  const [found, setFound] = useState([])
  const [complete, setComplete] = useState(false)
  const headingRef = useRef(null)

  useEffect(() => {
    setIndex(0)
    setChecked(false)
    setComplete(false)
    reset()
  }, [id])

  useEffect(() => {
    headingRef.current?.focus()
  }, [index, complete])

  function reset() {
    setPicked([])
    setSelected([])
    setAssigned({})
    setFound([])
  }

  if (!mission) {
    return (
      <section className="section shell shell--reading stack">
        <BackLink to="#/practice">All missions</BackLink>
        <h1>That mission does not exist</h1>
        <Button as="a" href="#/practice" variant="primary">
          Browse the missions
        </Button>
      </section>
    )
  }

  const round = mission.rounds[index]
  const isLast = index === mission.rounds.length - 1
  const skill = getSkill(mission.skill)

  const ready = (() => {
    switch (mission.type) {
      case 'highlight':
        return picked.length > 0
      case 'single':
        return selected.length === 1
      case 'multi':
        return selected.length > 0
      case 'sort':
        return round.items.every((i) => assigned[i.id])
      case 'hotspot':
        return found.length > 0
      default:
        return true
    }
  })()

  function finishMission() {
    setComplete(true)
    markDay()
    bump('missions')
    growSkills([mission.skill], 0.75)
    dispatch({ type: 'complete-mission', id: mission.id })
    notify(`Mission complete — ${skill?.name} practiced`, 'target')
  }

  function next() {
    if (isLast) finishMission()
    else {
      setIndex((i) => i + 1)
      setChecked(false)
      reset()
    }
  }

  /* ---- Completion ---- */
  if (complete) {
    const others = MISSIONS.filter((m) => m.id !== mission.id).slice(0, 3)
    return (
      <section className="section shell shell--reading stack" style={{ '--flow': 'var(--s-7)' }}>
        <BackLink to="#/practice">All missions</BackLink>

        <div className="center stack" style={{ '--flow': 'var(--s-4)' }}>
          <span
            style={{
              display: 'grid',
              placeItems: 'center',
              width: 72,
              height: 72,
              marginInline: 'auto',
              borderRadius: '50%',
              background: 'var(--accent-soft)',
              color: 'var(--accent-soft-ink)',
            }}
            aria-hidden="true"
          >
            <Icon name="target" size={32} />
          </span>
          <h1 ref={headingRef} tabIndex={-1}>
            Mission complete
          </h1>
          <p className="lead" style={{ marginInline: 'auto' }}>
            You practiced <strong>{skill?.name}</strong>. {skill?.growsWhen}
          </p>
        </div>

        <Card variant="sunken" className="stack" style={{ '--flow': 'var(--s-3)' }}>
          <p className="eyebrow">Carry this with you</p>
          <p style={{ color: 'var(--ink-2)' }}>{mission.rounds[mission.rounds.length - 1].explain}</p>
        </Card>

        <div className="stack" style={{ '--flow': 'var(--s-3)' }}>
          <h3>Try another</h3>
          {others.map((m) => (
            <a key={m.id} href={`#/practice/${m.id}`} className="card card--interactive card--tight">
              <div className="row">
                <span
                  style={{
                    display: 'grid',
                    placeItems: 'center',
                    width: 38,
                    height: 38,
                    flex: 'none',
                    borderRadius: 12,
                    background: 'var(--accent-soft)',
                    color: 'var(--accent-soft-ink)',
                  }}
                  aria-hidden="true"
                >
                  <Icon name={m.icon} size={19} />
                </span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span className="option__title" style={{ display: 'block' }}>
                    {m.title}
                  </span>
                  <span className="option__desc" style={{ display: 'block' }}>
                    {m.blurb}
                  </span>
                </span>
                <Icon name="arrow" size={18} style={{ color: 'var(--ink-4)', flex: 'none' }} />
              </div>
            </a>
          ))}
        </div>

        <Button as="a" href="#/" variant="ghost" block>
          Back to today’s challenge
        </Button>
      </section>
    )
  }

  /* ---- Round ---- */
  return (
    <section className="section--tight shell shell--reading stack" style={{ '--flow': 'var(--s-6)' }}>
      <div className="row row--between row--wrap">
        <BackLink to="#/practice">All missions</BackLink>
        <Chip tone="outline">
          {skill?.name} · {mission.minutes} min
        </Chip>
      </div>

      <div className="stack" style={{ '--flow': 'var(--s-3)' }}>
        <h1 ref={headingRef} tabIndex={-1}>
          {mission.title}
        </h1>
        <p className="lead">{mission.intro}</p>
        {mission.rounds.length > 1 && (
          <>
            <LineBar
              value={index + (checked ? 1 : 0)}
              max={mission.rounds.length}
              label="Mission progress"
            />
            <p className="xs muted">
              Round {index + 1} of {mission.rounds.length}
            </p>
          </>
        )}
      </div>

      <Card variant="pad-lg" className="stack" style={{ '--flow': 'var(--s-5)' }}>
        <h2 style={{ fontSize: 'var(--t-h3)' }}>{round.prompt}</h2>

        {round.context && (
          <div className="card card--sunken card--tight stack" style={{ '--flow': 'var(--s-2)' }}>
            {round.context.map((line, i) => (
              <p key={i} className="small" style={{ color: 'var(--ink-2)' }}>
                {line}
              </p>
            ))}
          </div>
        )}

        {mission.type === 'highlight' && (
          <HighlightRound round={round} checked={checked} picked={picked} setPicked={setPicked} />
        )}
        {(mission.type === 'single' || mission.type === 'multi') && (
          <ChoiceRound
            round={round}
            multi={mission.type === 'multi'}
            checked={checked}
            selected={selected}
            setSelected={setSelected}
          />
        )}
        {mission.type === 'sort' && (
          <SortRound
            round={round}
            buckets={mission.buckets}
            checked={checked}
            assigned={assigned}
            setAssigned={setAssigned}
          />
        )}
        {mission.type === 'hotspot' && (
          <HotspotRound round={round} checked={checked} found={found} setFound={setFound} />
        )}

        {checked && (
          <Feedback tone="support" icon="sparkle" title="Here’s what we notice">
            {round.explain}
          </Feedback>
        )}

        {!checked ? (
          <Button variant="primary" size="lg" block disabled={!ready} onClick={() => setChecked(true)}>
            {ready ? 'Show me what you notice' : 'Make a choice to continue'}
          </Button>
        ) : (
          <Button variant="primary" size="lg" block onClick={next} iconAfter="arrow">
            {isLast ? 'Finish mission' : 'Next round'}
          </Button>
        )}
      </Card>

      <p className="xs muted center">
        Nothing here is scored against you. The explanation appears whatever you choose.
      </p>
    </section>
  )
}
