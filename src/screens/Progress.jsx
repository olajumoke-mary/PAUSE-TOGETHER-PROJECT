import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import { Button, Card, Chip, Reveal, SectionHead, Sheet, Stat } from '../components/UI.jsx'
import { BADGES, SKILLS, levelFor } from '../data/skills.js'
import { MISSIONS } from '../data/exercises.js'
import { CHALLENGES } from '../data/challenges.js'
import { useStore } from '../lib/store.jsx'

/* A six-point radar so growth is visible as a shape, not just numbers. */
function SkillRadar({ skills }) {
  const size = 260
  const cx = size / 2
  const cy = size / 2
  const radius = 92
  const n = SKILLS.length

  const point = (i, r) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2
    return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r]
  }

  const rings = [0.25, 0.5, 0.75, 1]
  const outline = (r) => SKILLS.map((_, i) => point(i, radius * r).join(',')).join(' ')
  const shape = SKILLS.map((s, i) => point(i, radius * Math.max(0.06, (skills[s.id] || 0) / 100)).join(',')).join(' ')

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      style={{ width: '100%', maxWidth: 300, marginInline: 'auto' }}
      role="img"
      aria-label={`Skill profile: ${SKILLS.map((s) => `${s.name} ${Math.round(skills[s.id] || 0)} out of 100`).join(', ')}`}
    >
      {rings.map((r) => (
        <polygon
          key={r}
          points={outline(r)}
          fill="none"
          stroke="var(--line)"
          strokeWidth="1"
        />
      ))}
      {SKILLS.map((s, i) => {
        const [x, y] = point(i, radius)
        return <line key={s.id} x1={cx} y1={cy} x2={x} y2={y} stroke="var(--line)" strokeWidth="1" />
      })}
      <polygon
        points={shape}
        fill="var(--accent)"
        fillOpacity="0.22"
        stroke="var(--accent)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {SKILLS.map((s, i) => {
        const [x, y] = point(i, radius * Math.max(0.06, (skills[s.id] || 0) / 100))
        return <circle key={s.id} cx={x} cy={y} r="3.6" fill="var(--accent)" />
      })}
      {SKILLS.map((s, i) => {
        const [x, y] = point(i, radius + 22)
        return (
          <text
            key={s.id}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="10.5"
            fontWeight="650"
            fill="var(--ink-3)"
            fontFamily="var(--font-sans)"
          >
            {s.short}
          </text>
        )
      })}
    </svg>
  )
}

export default function Progress() {
  const { state, streak, week, dispatch } = useStore()
  const [confirmReset, setConfirmReset] = useState(false)

  const earned = BADGES.filter((b) => state.badges.includes(b.id))
  const locked = BADGES.filter((b) => !state.badges.includes(b.id))

  const average = Math.round(
    SKILLS.reduce((sum, s) => sum + (state.skills[s.id] || 0), 0) / SKILLS.length,
  )
  const overall = levelFor(average)
  const started = state.stats.investigations + state.stats.missions > 0

  return (
    <>
      <section className="hero shell">
        <span className="hero__halo hero__halo--a" aria-hidden="true" />
        <div className="stack" style={{ '--flow': 'var(--s-4)' }}>
          <Chip tone="accent" dot>
            Your progress
          </Chip>
          <h1 className="display" style={{ maxWidth: '15ch' }}>
            {started ? overall.label : 'Ready when you are'}
          </h1>
          <p className="lead">
            {started
              ? overall.note
              : 'Nothing here yet. Complete one investigation and you will start to see where your thinking is strongest.'}
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------- Streak */}
      <section className="section--tight shell">
        <Reveal>
          <Card variant="pad-lg" className="stack" style={{ '--flow': 'var(--s-5)' }}>
            <div className="row row--between row--wrap">
              <div>
                <h2 style={{ fontSize: 'var(--t-h3)' }}>This week</h2>
                <p className="small muted" style={{ marginTop: 4 }}>
                  {streak > 0
                    ? `${streak} ${streak === 1 ? 'day' : 'days'} in a row. Missing a day does not erase anything.`
                    : 'A single investigation marks the day. Start whenever you like.'}
                </p>
              </div>
              <Chip tone="check" icon="flame">
                {streak} day{streak === 1 ? '' : 's'}
              </Chip>
            </div>

            <div className="streak">
              {week.map((d) => (
                <div
                  key={d.key}
                  className={`streak__day ${d.done ? 'is-done' : ''} ${d.isToday ? 'is-today' : ''}`}
                >
                  <span className="streak__pip">
                    <Icon name="check" size={17} strokeWidth={2.8} />
                  </span>
                  <span>{d.label}</span>
                  <span className="sr-only">
                    {d.key} — {d.done ? 'practiced' : 'no practice yet'}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
      </section>

      {/* ------------------------------------------------------- Skills */}
      <section className="section--tight shell">
        <Reveal>
          <SectionHead
            eyebrow="Six skills"
            title="Where your thinking is growing"
            lead="These move a little with every investigation and mission. They are a picture of practice, not a score, and there is nobody to compare them with."
          />
        </Reveal>

        <div className="grid grid--2-lg" style={{ alignItems: 'start' }}>
          <Reveal>
            <Card variant="pad-lg">
              <SkillRadar skills={state.skills} />
              <p className="small muted center" style={{ marginTop: 'var(--s-4)' }}>
                A balanced shape matters more than a large one. A gap simply shows where the next
                practice would help most.
              </p>
            </Card>
          </Reveal>

          <Reveal delay={80}>
            <Card variant="pad-lg" className="stack" style={{ '--flow': 'var(--s-5)' }}>
              {SKILLS.map((s) => {
                const value = state.skills[s.id] || 0
                const level = levelFor(value)
                return (
                  <div key={s.id} className="meter">
                    <div className="meter__head">
                      <span className="meter__name">
                        <Icon
                          name={s.icon}
                          size={15}
                          strokeWidth={2}
                          style={{ display: 'inline', verticalAlign: '-2px', marginRight: 7, color: 'var(--accent)' }}
                        />
                        {s.name}
                      </span>
                      <span className="meter__value">{level.label}</span>
                    </div>
                    <div
                      className="meter__track"
                      role="progressbar"
                      aria-valuenow={Math.round(value)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={s.name}
                    >
                      <div className="meter__fill" style={{ width: `${Math.max(2, value)}%` }} />
                    </div>
                    <p className="xs muted">{s.blurb}</p>
                  </div>
                )
              })}
            </Card>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------- Stats */}
      <section className="section--tight shell">
        <div className="grid grid--3">
          <Reveal>
            <Stat icon="search" value={state.stats.investigations} label="Investigations completed" />
          </Reveal>
          <Reveal delay={50}>
            <Stat icon="target" value={`${Object.keys(state.completedMissions).length}/${MISSIONS.length}`} label="Practice missions" />
          </Reveal>
          <Reveal delay={100}>
            <Stat icon="people" value={state.stats.familySessions} label="Family sessions" />
          </Reveal>
          <Reveal delay={150}>
            <Stat icon="quill" value={state.stats.reflections} label="Reflections written first" />
          </Reveal>
          <Reveal delay={200}>
            <Stat icon="bookmark" value={state.stats.ownInvestigations} label="Your own messages checked" />
          </Reveal>
          <Reveal delay={250}>
            <Stat icon="calendar" value={state.activeDays.length} label="Days practiced" />
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------- Badges */}
      <section className="section--tight shell">
        <Reveal>
          <SectionHead
            eyebrow="Milestones"
            title="Badges for habits, not for points"
            lead="Each one marks something you actually did — including the quiet choices that nobody else would notice."
          />
        </Reveal>

        <div className="grid grid--3">
          {[...earned, ...locked].map((b, i) => {
            const has = state.badges.includes(b.id)
            return (
              <Reveal key={b.id} delay={(i % 3) * 55}>
                <div className={`badge ${has ? 'is-earned' : 'is-locked'}`}>
                  <span className="badge__art" aria-hidden="true">
                    <Icon name={has ? b.icon : 'lock'} size={24} />
                  </span>
                  <span className="badge__name">{b.name}</span>
                  <span className="badge__note">{b.note}</span>
                  <span className="sr-only">{has ? 'Earned' : 'Not yet earned'}</span>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* ------------------------------------------------- Keep going */}
      <section className="section shell">
        <Reveal>
          <Card variant="pad-lg" className="stack" style={{ '--flow': 'var(--s-4)' }}>
            <h2 style={{ fontSize: 'var(--t-h3)' }}>What would help most next</h2>
            <p style={{ color: 'var(--ink-2)' }}>
              {(() => {
                const weakest = [...SKILLS].sort(
                  (a, b) => (state.skills[a.id] || 0) - (state.skills[b.id] || 0),
                )[0]
                const mission = MISSIONS.find((m) => m.skill === weakest.id)
                return (
                  <>
                    Your smallest area right now is <strong>{weakest.name}</strong> — {weakest.blurb.toLowerCase()}
                    {mission ? ` The "${mission.title}" mission works on exactly that.` : ''}
                  </>
                )
              })()}
            </p>
            <div className="row row--wrap">
              <Button as="a" href="#/practice" variant="primary" iconAfter="arrow">
                Choose a mission
              </Button>
              <Button as="a" href="#/" variant="ghost">
                Today&rsquo;s challenge
              </Button>
            </div>
            <p className="xs muted">
              {Object.keys(state.completedChallenges).length} of {CHALLENGES.length} scenarios in the
              library worked through so far.
            </p>
          </Card>
        </Reveal>
      </section>

      {/* -------------------------------------------------------- Data */}
      <section className="section--tight shell shell--reading">
        <Card variant="sunken" className="stack" style={{ '--flow': 'var(--s-3)' }}>
          <h3 style={{ fontSize: 'var(--t-body)' }}>Your data</h3>
          <p className="small muted">
            Everything on this page is stored in this browser only. There is no account, no server,
            and nothing is sent anywhere. Clearing your browser data clears this too.
          </p>
          <div>
            <Button variant="ghost" size="sm" icon="trash" onClick={() => setConfirmReset(true)}>
              Reset my progress
            </Button>
          </div>
        </Card>
      </section>

      <Sheet open={confirmReset} onClose={() => setConfirmReset(false)} labelledBy="reset-title">
        <div className="stack" style={{ '--flow': 'var(--s-4)' }}>
          <h2 id="reset-title" style={{ fontSize: 'var(--t-h3)' }}>
            Reset everything?
          </h2>
          <p style={{ color: 'var(--ink-2)' }}>
            This clears your skills, streak, badges and saved messages from this device. It cannot be
            undone.
          </p>
          <div className="row row--wrap">
            <Button
              variant="primary"
              onClick={() => {
                dispatch({ type: 'reset' })
                setConfirmReset(false)
              }}
            >
              Yes, reset
            </Button>
            <Button variant="ghost" onClick={() => setConfirmReset(false)}>
              Keep my progress
            </Button>
          </div>
        </div>
      </Sheet>
    </>
  )
}
