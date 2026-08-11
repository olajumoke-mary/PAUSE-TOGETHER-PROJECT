import { useEffect, useMemo, useRef, useState } from 'react'
import Icon from '../components/Icon.jsx'
import MessageCard from '../components/MessageCard.jsx'
import { BackLink } from '../components/AppShell.jsx'
import { Button, Card, Chip, Feedback, Reveal } from '../components/UI.jsx'
import { LessonCard, ReflectionFields, SignalCard } from '../components/Journey.jsx'
import { ResourceList } from '../components/Decide.jsx'
import { lessonFromChallenge } from '../lib/guidance.js'
import { REFLECTION_PROMPTS, formatAnswer, getAnswer, isAnswered } from '../data/reflection.js'
import { CHALLENGES, challengeOfTheDay } from '../data/challenges.js'
import { useStore } from '../lib/store.jsx'

const COLOURS = [
  'linear-gradient(150deg, var(--sky-400), var(--sky-600))',
  'linear-gradient(150deg, var(--amber-300), var(--amber-500))',
  'linear-gradient(150deg, var(--violet-400), var(--violet-600))',
  'linear-gradient(150deg, var(--coral-300), var(--coral-500))',
]

const ROLE_SUGGESTIONS = ['Parent', 'Child', 'Sibling', 'Grandparent', 'Friend', 'Cousin']

const DISCUSSION = [
  'Where did the two of you notice different things? What did each of you see first?',
  'Did anyone feel the message was believable? What specifically made it feel that way?',
  'If this arrived in your family group tomorrow, who would reply first, and what would they say?',
  'What is one check you could agree to always do together before forwarding?',
]

function Avatar({ index, name, size = 32 }) {
  return (
    <span
      className="avatar"
      style={{ background: COLOURS[index % COLOURS.length], width: size, height: size, fontSize: size * 0.4 }}
      aria-hidden="true"
    >
      {name.trim().slice(0, 1).toUpperCase() || '?'}
    </span>
  )
}

export default function Family({ challengeId }) {
  const { dispatch, growSkills, bump, markDay, notify } = useStore()

  const [challenge, setChallenge] = useState(() =>
    challengeId ? CHALLENGES.find((c) => c.id === challengeId) || challengeOfTheDay() : challengeOfTheDay(),
  )
  const [people, setPeople] = useState([
    { id: 'p1', name: '', role: 'Parent' },
    { id: 'p2', name: '', role: 'Child' },
  ])
  const [stage, setStage] = useState('setup')
  const [turn, setTurn] = useState(0)
  const [answers, setAnswers] = useState({}) // { personId: { qId: text } }
  const headingRef = useRef(null)

  useEffect(() => {
    headingRef.current?.focus()
  }, [stage, turn])

  const ready = people.filter((p) => p.name.trim()).length >= 2
  const active = people[turn]

  const namedPeople = useMemo(() => people.filter((p) => p.name.trim()), [people])

  function setAnswer(personId, qId, value) {
    setAnswers((a) => ({ ...a, [personId]: { ...(a[personId] || {}), [qId]: value } }))
  }

  function addPerson() {
    if (people.length >= 4) return
    setPeople((p) => [...p, { id: `p${Date.now()}`, name: '', role: 'Friend' }])
  }

  function beginSession() {
    setPeople(namedPeople)
    setTurn(0)
    setStage('handoff')
  }

  function finishTurn() {
    if (turn + 1 < people.length) {
      setTurn((t) => t + 1)
      setStage('handoff')
    } else {
      setStage('compare')
    }
  }

  function completeSession() {
    setStage('done')
    markDay()
    bump('familySessions')
    bump('investigations')
    growSkills(challenge.skills || ['source'], 1)
    dispatch({ type: 'complete-challenge', id: challenge.id, decision: 'family' })
    notify('Family session complete', 'people')
  }

  /* ---------------------------------------------------------- SETUP ---- */
  if (stage === 'setup') {
    return (
      <>
        <section className="hero shell">
          <span className="hero__halo hero__halo--b" aria-hidden="true" />
          <div className="stack" style={{ '--flow': 'var(--s-4)' }}>
            <Chip tone="missing" dot>
              Family Mode
            </Chip>
            <h1 ref={headingRef} tabIndex={-1} className="display" style={{ maxWidth: '15ch' }}>
              Investigate it together
            </h1>
            <p className="lead">
              Everyone answers the same questions privately on this phone, one at a time. Then you
              read each other&rsquo;s answers before anything is explained. Nobody is corrected and
              nobody wins.
            </p>
          </div>
        </section>

        <section className="section--tight shell shell--reading stack" style={{ '--flow': 'var(--s-6)' }}>
          <Card className="stack" style={{ '--flow': 'var(--s-4)' }}>
            <div>
              <h2 style={{ fontSize: 'var(--t-h3)' }}>Who is taking part?</h2>
              <p className="small muted" style={{ marginTop: 4 }}>
                Two to four people. First names are enough, and they stay on this device.
              </p>
            </div>

            <div className="stack" style={{ '--flow': 'var(--s-3)' }}>
              {people.map((p, i) => (
                <div key={p.id} className="row" style={{ gap: 'var(--s-3)' }}>
                  <Avatar index={i} name={p.name || '?'} size={38} />
                  <div style={{ flex: 1, display: 'grid', gap: 8 }}>
                    <input
                      className="input"
                      placeholder={`Name (${i === 0 ? 'e.g. Mama' : 'e.g. Tobi'})`}
                      value={p.name}
                      aria-label={`Name of participant ${i + 1}`}
                      onChange={(e) =>
                        setPeople((list) =>
                          list.map((x) => (x.id === p.id ? { ...x, name: e.target.value } : x)),
                        )
                      }
                    />
                    <div className="row row--wrap" style={{ gap: 6 }}>
                      {ROLE_SUGGESTIONS.map((r) => (
                        <button
                          key={r}
                          type="button"
                          className={`chip ${p.role === r ? 'chip--accent' : 'chip--outline'}`}
                          style={{ cursor: 'pointer' }}
                          aria-pressed={p.role === r}
                          onClick={() =>
                            setPeople((list) =>
                              list.map((x) => (x.id === p.id ? { ...x, role: r } : x)),
                            )
                          }
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                  {people.length > 2 && (
                    <button
                      type="button"
                      className="iconbtn"
                      aria-label={`Remove participant ${i + 1}`}
                      onClick={() => setPeople((list) => list.filter((x) => x.id !== p.id))}
                    >
                      <Icon name="x" size={17} />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {people.length < 4 && (
              <Button variant="ghost" icon="plus" onClick={addPerson}>
                Add another person
              </Button>
            )}
          </Card>

          <Card className="stack" style={{ '--flow': 'var(--s-4)' }}>
            <div>
              <h2 style={{ fontSize: 'var(--t-h3)' }}>What will you investigate?</h2>
              <p className="small muted" style={{ marginTop: 4 }}>
                Pick something everyone will recognise from their own chats.
              </p>
            </div>
            <div className="stack" style={{ '--flow': 'var(--s-2)' }}>
              {CHALLENGES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`option ${challenge.id === c.id ? 'is-selected' : ''}`}
                  aria-pressed={challenge.id === c.id}
                  onClick={() => setChallenge(c)}
                >
                  <span className="option__mark" aria-hidden="true">
                    <Icon name="check" size={14} strokeWidth={3} />
                  </span>
                  <span className="option__body">
                    <span className="option__title">{c.title}</span>
                    <span className="option__desc">{c.category}</span>
                  </span>
                </button>
              ))}
            </div>
          </Card>

          <Button variant="primary" size="lg" block disabled={!ready} onClick={beginSession} iconAfter="arrow">
            {ready ? 'Start the session' : 'Add at least two names'}
          </Button>
        </section>
      </>
    )
  }

  /* -------------------------------------------------------- HANDOFF ---- */
  if (stage === 'handoff') {
    return (
      <section className="section shell shell--reading">
        <div className="shield stack" style={{ '--flow': 'var(--s-5)' }}>
          <span className="shield__eye" aria-hidden="true">
            <Icon name="eye-off" size={34} />
          </span>
          <div className="stack" style={{ '--flow': 'var(--s-2)' }}>
            <p className="eyebrow" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Turn {turn + 1} of {people.length}
            </p>
            <h1 ref={headingRef} tabIndex={-1} style={{ color: '#fff' }}>
              Pass the phone to {active.name}
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.85)', maxWidth: '32ch', marginInline: 'auto' }}>
              Everyone else, please look away. Answering without seeing the others is what makes the
              comparison worth having.
            </p>
          </div>
          <button
            type="button"
            className="btn btn--lg"
            style={{ background: '#fff', color: 'var(--violet-600)', borderColor: 'transparent' }}
            onClick={() => setStage('answer')}
          >
            I am {active.name} — I&rsquo;m ready
          </button>
        </div>
      </section>
    )
  }

  /* --------------------------------------------------------- ANSWER ---- */
  if (stage === 'answer') {
    const mine = answers[active.id] || {}
    return (
      <section className="section--tight shell shell--reading stack" style={{ '--flow': 'var(--s-6)' }}>
        <div className="row row--between row--wrap">
          <div className="row">
            <Avatar index={turn} name={active.name} />
            <div>
              <p className="small" style={{ fontWeight: 640, lineHeight: 1.2 }}>
                {active.name}
              </p>
              <p className="xs muted">{active.role}</p>
            </div>
          </div>
          <Chip tone="outline" icon="lock">
            Private
          </Chip>
        </div>

        <div className="stack" style={{ '--flow': 'var(--s-3)' }}>
          <h1 ref={headingRef} tabIndex={-1}>
            {active.name}, what do you notice?
          </h1>
          <p className="lead">
            Answer in your own words. Nobody will see this until everyone has finished, and there is
            nothing to get right.
          </p>
        </div>

        <MessageCard post={challenge.post} />

        <ReflectionFields
          prompts={REFLECTION_PROMPTS}
          answers={mine}
          onChange={(qid, value) => setAnswer(active.id, qid, value)}
        />

        <Button variant="primary" size="lg" block onClick={finishTurn} iconAfter="arrow">
          {turn + 1 < people.length ? 'Done — pass the phone on' : 'Done — compare our answers'}
        </Button>
      </section>
    )
  }

  /* -------------------------------------------------------- COMPARE ---- */
  if (stage === 'compare') {
    return (
      <section className="section--tight shell stack" style={{ '--flow': 'var(--s-7)' }}>
        <div className="stack" style={{ '--flow': 'var(--s-3)' }}>
          <Chip tone="missing" dot>
            Everyone has answered
          </Chip>
          <h1 ref={headingRef} tabIndex={-1}>
            Now read each other&rsquo;s answers
          </h1>
          <p className="lead">
            Take a minute with this before anything is explained. Differences here are the most
            interesting part of the whole exercise — they are not mistakes.
          </p>
        </div>

        {REFLECTION_PROMPTS.map((q, qi) => (
          <Reveal key={q.id} delay={qi * 60}>
            <div className="stack" style={{ '--flow': 'var(--s-4)' }}>
              <h2 style={{ fontSize: 'var(--t-h3)' }}>
                <span style={{ color: 'var(--ink-4)', marginRight: 8 }}>{qi + 1}.</span>
                {q.q}
              </h2>
              <div className={`compare ${people.length === 2 ? 'compare--2' : ''}`}>
                {people.map((p, i) => (
                  <div key={p.id} className="answer">
                    <div className="answer__who">
                      <Avatar index={i} name={p.name} />
                      <div>
                        <p className="small" style={{ fontWeight: 640, lineHeight: 1.2 }}>
                          {p.name}
                        </p>
                        <p className="xs muted">{p.role}</p>
                      </div>
                    </div>
                    <p className="answer__text">
                      {isAnswered(answers[p.id]?.[q.id]) ? (
                        formatAnswer(q, answers[p.id][q.id])
                      ) : (
                        <em>Left this one blank — which is also an answer worth talking about.</em>
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}

        <Card variant="sunken" className="stack" style={{ '--flow': 'var(--s-3)' }}>
          <h3>Talk about these before you continue</h3>
          <ul className="stack" style={{ '--flow': 'var(--s-2)', paddingLeft: '1.1em' }}>
            {DISCUSSION.map((d) => (
              <li key={d} className="small" style={{ color: 'var(--ink-2)' }}>
                {d}
              </li>
            ))}
          </ul>
        </Card>

        <Button variant="primary" size="lg" block onClick={() => setStage('reveal')} iconAfter="arrow">
          We&rsquo;ve talked — show us what to look for
        </Button>
      </section>
    )
  }

  /* --------------------------------------------------------- REVEAL ---- */
  if (stage === 'reveal') {
    return (
      <section className="section--tight shell shell--reading stack" style={{ '--flow': 'var(--s-6)' }}>
        <div className="stack" style={{ '--flow': 'var(--s-3)' }}>
          <p className="eyebrow">Together now</p>
          <h1 ref={headingRef} tabIndex={-1}>
            Here&rsquo;s what we found
          </h1>
          <p className="lead">
            Read these aloud if you can. Each card explains something worth noticing, why it
            matters, and how anyone in the room could check it.
          </p>
        </div>

        <Feedback tone="missing" icon="people" title="A note before you read">
          If someone in the room said they found this believable, they were reading it the way it was
          designed to be read. That is information about the message, not about them.
        </Feedback>

        <div className="stack" style={{ '--flow': 'var(--s-3)' }}>
          {challenge.signals.map((s, i) => (
            <SignalCard key={i} signal={s} index={i} defaultOpen={i === 0} />
          ))}
        </div>

        <Button variant="primary" size="lg" block onClick={() => setStage('lesson')} iconAfter="arrow">
          Continue to the learning moment
        </Button>
      </section>
    )
  }

  /* --------------------------------------------------------- LESSON ---- */
  if (stage === 'lesson') {
    return (
      <section className="section--tight shell shell--reading stack" style={{ '--flow': 'var(--s-6)' }}>
        <h1 ref={headingRef} tabIndex={-1} className="sr-only">
          Learning moment
        </h1>
        <LessonCard lesson={lessonFromChallenge(challenge)} />

        <Button variant="primary" size="lg" block onClick={completeSession} iconAfter="arrow">
          Finish the session
        </Button>
      </section>
    )
  }

  /* ----------------------------------------------------------- DONE ---- */
  return (
    <section className="section shell shell--reading stack" style={{ '--flow': 'var(--s-7)' }}>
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
          <Icon name="people" size={32} />
        </span>
        <h1 ref={headingRef} tabIndex={-1}>
          You did that one together
        </h1>
        <p className="lead" style={{ marginInline: 'auto' }}>
          {people.map((p) => p.name).join(' and ')} each looked at the same message and then talked
          about it. That conversation is worth more than any verdict this app could have given you.
        </p>
      </div>

      <div className="row row--wrap" style={{ justifyContent: 'center' }}>
        {people.map((p, i) => (
          <Chip key={p.id} tone="support">
            <Avatar index={i} name={p.name} size={18} />
            {p.name}
          </Chip>
        ))}
      </div>

      <ResourceList ids={challenge.resources} />

      <div className="stack" style={{ '--flow': 'var(--s-3)' }}>
        <Button
          variant="primary"
          size="lg"
          block
          onClick={() => {
            setStage('setup')
            setAnswers({})
            setTurn(0)
          }}
          icon="refresh"
        >
          Run another session
        </Button>
        <Button as="a" href="#/progress" variant="ghost" block>
          See your progress
        </Button>
        <BackLink>Back to today</BackLink>
      </div>
    </section>
  )
}
