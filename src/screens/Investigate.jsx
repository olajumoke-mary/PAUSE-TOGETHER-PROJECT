import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import Icon from '../components/Icon.jsx'
import MessageCard from '../components/MessageCard.jsx'
import { BackLink } from '../components/AppShell.jsx'
import { Button, Card, Chip, Reveal } from '../components/UI.jsx'
import {
  Breather,
  JourneyRail,
  LessonCard,
  ReflectionForm,
  SignalCard,
} from '../components/Journey.jsx'
import { ResourceList } from '../components/Decide.jsx'
import {
  ClaimCard,
  EvidenceChecklist,
  InvestigationQuestions,
  PreviousAnswersCard,
  ReflectionCard,
  SectionMark,
  WhatWeNoticed,
  WhereToCheck,
} from '../components/Investigation.jsx'
import { buildInvestigation } from '../lib/investigation.js'
import { buildGuidance, guidanceFromChallenge } from '../lib/guidance.js'
import { getChallenge } from '../data/challenges.js'
import { getSkill } from '../data/skills.js'
import { analyseMessage, OWN_LESSON } from '../lib/analyze.js'
import {
  FRAMEWORK,
  FRAMEWORK_QUESTIONS,
  REFLECTION_PROMPTS,
  countAnswered,
} from '../data/reflection.js'
import { useStore } from '../lib/store.jsx'

const OWN_KIND_LABEL = {
  whatsapp: 'A message you received',
  social: 'A social media caption you saw',
  headline: 'A news headline you read',
  url: 'A link you were sent',
}

const OWN_RESOURCES = ['unesco-mil', 'dubawa', 'africacheck', 'google-factcheck', 'reverse-image', 'ifcn']

function useSubject(mode, id) {
  const { state } = useStore()

  return useMemo(() => {
    if (mode === 'own') {
      const entry = state.savedMessages.find((m) => m.id === id)
      if (!entry) return null
      const analysis = analyseMessage(entry.text)
      return {
        own: true,
        id: entry.id,
        category: 'Your own message',
        title: 'Let’s look at this together',
        teaser: OWN_KIND_LABEL[entry.kind] || 'Something you received',
        post: {
          platform: entry.kind === 'whatsapp' ? 'whatsapp' : 'own',
          sender: 'Your message',
          senderSub: OWN_KIND_LABEL[entry.kind] || 'Pasted by you',
          initials: 'YOU',
          time: new Date(entry.date).toLocaleTimeString('en-NG', {
            hour: '2-digit',
            minute: '2-digit',
          }),
          text: entry.text,
        },
        signals: analysis.signals,
        summary: analysis.summary,
        lesson: OWN_LESSON,
        skills: ['source', 'evidence', 'context'],
        resources: OWN_RESOURCES,
      }
    }
    const c = getChallenge(id)
    return { ...c, own: false }
  }, [mode, id, state.savedMessages])
}

export default function Investigate({ mode, id }) {
  const { state, dispatch, growSkills, bump, markDay, notify } = useStore()
  const subject = useSubject(mode, id)

  const [step, setStep] = useState('pause')
  const [answers, setAnswers] = useState({})
  const [outcome, setOutcome] = useState(null)
  const headingRef = useRef(null)

  useEffect(() => {
    setStep('pause')
    setAnswers({})
    setOutcome(null)
  }, [id, mode])

  useEffect(() => {
    // Move focus to the new step so keyboard and screen reader users follow along.
    headingRef.current?.focus()
  }, [step])

  // Hooks must run on every render, including when the message is missing —
  // so these sit above the early return below.
  const guidance = useMemo(
    () =>
      !subject
        ? null
        : subject.own
          ? buildGuidance({ text: subject.post.text, signals: subject.signals })
          : guidanceFromChallenge(subject),
    [subject],
  )

  const investigation = useMemo(
    () =>
      !subject
        ? null
        : buildInvestigation({
            text: subject.post.text,
            signals: subject.signals || [],
            answers,
          }),
    [subject, answers],
  )

  if (!subject) {
    return (
      <section className="section shell shell--reading stack">
        <BackLink>Back to today</BackLink>
        <Card className="stack">
          <h2>We could not find that message</h2>
          <p className="lead">
            Investigations of your own messages are stored on this device only, so they disappear if
            you clear your browser data.
          </p>
          <div>
            <Button as="a" href="#/" variant="primary" iconAfter="arrow">
              Back to today’s challenge
            </Button>
          </div>
        </Card>
      </section>
    )
  }

  // "What we noticed" only appears when there is something to notice, so the
  // numbering has to close the gap rather than start at 2.
  const hasNoticed = (investigation?.signals.length || 0) > 0
  const sectionNo = (i) => (hasNoticed ? i + 1 : i)

  const railStep = step === 'done' ? 'understand' : step
  const answeredCount = countAnswered(answers)

  function finish() {
    setStep('done')

    markDay()
    bump('investigations')
    if (subject.own) bump('ownInvestigations')
    if (answeredCount) bump('reflections', answeredCount)
    growSkills(subject.skills || ['source'], 1)
    dispatch({
      type: 'complete-challenge',
      id: subject.id,
      own: subject.own,
    })
    notify('Investigation complete — skills updated', 'check-circle')
  }

  return (
    <div className="section--tight shell shell--reading">
      <div className="stack" style={{ '--flow': 'var(--s-5)' }}>
        <div className="row row--between row--wrap">
          <BackLink to={subject.own ? '#/#own' : '#/'}>
            {subject.own ? 'Back' : 'Back to today'}
          </BackLink>
          <Chip tone="outline">{subject.category}</Chip>
        </div>

        <JourneyRail current={railStep} />
      </div>

      <div style={{ marginTop: 'var(--s-8)' }}>
        {/* ---------------------------------------------------------- PAUSE */}
        {step === 'pause' && (
          <div className="anim-fade-up stack" style={{ '--flow': 'var(--s-7)' }}>
            <h1 ref={headingRef} tabIndex={-1} className="sr-only">
              Step one: Pause
            </h1>
            <Breather seconds={5} onDone={() => setStep('think')} title="First, we pause.">
              These five seconds aren&rsquo;t a delay&mdash;they&rsquo;re a chance to think before you
              react. Some of the most misleading messages rely on us moving too fast.
            </Breather>
          </div>
        )}

        {/* ---------------------------------------------------------- THINK */}
        {step === 'think' && (
          <div className="anim-fade-up stack" style={{ '--flow': 'var(--s-6)' }}>
            <div className="stack" style={{ '--flow': 'var(--s-3)' }}>
              <p className="eyebrow">Step two — Think</p>
              <h1 ref={headingRef} tabIndex={-1}>
                Before we analyze anything, what stands out to you first?
              </h1>
              <p className="lead">
                There are no right or wrong answers. Write your first impressions before we look at
                the evidence.
              </p>
            </div>

            <MessageCard post={subject.post} showFictionNote={!subject.own} />

            <ReflectionForm
              prompts={REFLECTION_PROMPTS}
              answers={answers}
              onChange={(qid, value) => setAnswers((a) => ({ ...a, [qid]: value }))}
              onSubmit={() => setStep('investigate')}
              submitLabel="Now let’s investigate together"
            />
          </div>
        )}

        {/* ---------------------------------------------------- INVESTIGATE */}
        {step === 'investigate' && (
          <div className="anim-fade-up stack" style={{ '--flow': 'var(--s-7)' }}>
            <div className="stack" style={{ '--flow': 'var(--s-3)' }}>
              <p className="eyebrow">Step three — Investigate</p>
              <h1 ref={headingRef} tabIndex={-1}>
                Let&rsquo;s break this down together
              </h1>
              <p className="creed">
                This app helps you think critically — not tell you what to believe.
              </p>
            </div>

            <ClaimCard text={subject.post.text} claim={investigation.claim} />

            <PreviousAnswersCard recap={investigation.recap} />

            {investigation.signals.length > 0 && (
              <section className="stack" style={{ '--flow': 'var(--s-4)' }}>
                <SectionMark
                  number={sectionNo(0)}
                  title="What we noticed"
                  sub="Observations about the wording. Open any that interest you — none of them is a verdict."
                />
                <WhatWeNoticed signals={investigation.signals} />
              </section>
            )}

            <section className="stack" style={{ '--flow': 'var(--s-4)' }}>
              <SectionMark
                number={sectionNo(1)}
                title="Questions worth asking"
                sub="Built from your claim and the type you chose. There are no answers waiting behind them."
              />
              <InvestigationQuestions questions={investigation.questions} />
            </section>

            <section className="stack" style={{ '--flow': 'var(--s-4)' }}>
              <SectionMark
                number={sectionNo(2)}
                title="Evidence to look for"
                sub="Starting with what you said would convince you."
              />
              <EvidenceChecklist items={investigation.evidence} />
            </section>

            <section className="stack" style={{ '--flow': 'var(--s-4)' }}>
              <SectionMark
                number={sectionNo(3)}
                title="Where could you verify this?"
                sub="Categories to begin with. The looking is yours to do."
              />
              <WhereToCheck categories={investigation.whereToCheck}>
                <details className="card card--tight">
                  <summary className="small" style={{ fontWeight: 620 }}>
                    Specific places to start
                  </summary>
                  <div style={{ marginTop: 'var(--s-4)' }}>
                    <ResourceList ids={subject.resources} title="" />
                  </div>
                </details>
              </WhereToCheck>
            </section>

            <ReflectionCard value={outcome} onChange={setOutcome} />

            <Button variant="primary" size="lg" block onClick={() => setStep('understand')} iconAfter="arrow">
              Continue to the learning moment
            </Button>
          </div>
        )}

        {/* ----------------------------------------------------- UNDERSTAND */}
        {step === 'understand' && (
          <div className="anim-fade-up stack" style={{ '--flow': 'var(--s-6)' }}>
            <div className="stack" style={{ '--flow': 'var(--s-3)' }}>
              <p className="eyebrow">Step four — Understand</p>
              <h1 ref={headingRef} tabIndex={-1}>
                What you just practiced
              </h1>
            </div>

            <LessonCard lesson={guidance.lesson} />

            <Card variant="pad-lg" className="stack" style={{ '--flow': 'var(--s-4)' }}>
              <div>
                <h3>The habit you just used</h3>
                <p className="small muted" style={{ marginTop: 4 }}>
                  These four questions work on any message, with or without this app open.
                </p>
              </div>

              <div className="row row--wrap" style={{ gap: 'var(--s-2)' }}>
                {FRAMEWORK.map((f, i) => (
                  <Fragment key={f.id}>
                    {i > 0 && (
                      <span className="muted" aria-hidden="true">
                        →
                      </span>
                    )}
                    <Chip tone={i === 0 ? 'outline' : 'accent'}>{f.label}</Chip>
                  </Fragment>
                ))}
              </div>

              <ol className="qlist">
                {FRAMEWORK_QUESTIONS.map((q, i) => (
                  <li className="qlist__item" key={i}>
                    <span className="qlist__num" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span>{q}</span>
                  </li>
                ))}
              </ol>
            </Card>

            <Button variant="primary" size="lg" block onClick={finish} iconAfter="arrow">
              Finish this investigation
            </Button>
          </div>
        )}

        {/* ----------------------------------------------------------- DONE */}
        {step === 'done' && (
          <div className="anim-fade-up stack" style={{ '--flow': 'var(--s-7)' }}>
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
                <Icon name="check" size={32} strokeWidth={2.4} />
              </span>
              <p className="eyebrow">All done</p>
              <h1 ref={headingRef} tabIndex={-1}>
                That is one more message you looked at properly.
              </h1>
              <p className="lead" style={{ marginInline: 'auto' }}>
                You paused, wrote down what you noticed, and worked through the message a piece at
                a time. That sequence is the habit — the specific message matters much less than
                the practice of running it.
              </p>
            </div>

            <Card className="stack" style={{ '--flow': 'var(--s-4)' }}>
              <h3>Skills you practiced</h3>
              <div className="row row--wrap">
                {(subject.skills || []).map((sid) => {
                  const skill = getSkill(sid)
                  if (!skill) return null
                  return (
                    <Chip key={sid} tone="support" icon={skill.icon}>
                      {skill.name}
                    </Chip>
                  )
                })}
              </div>
              <p className="small muted">
                Each investigation moves these a little. Growth is fastest at the start and never
                quite finishes — which is honest, because neither does the skill.
              </p>
            </Card>

            <div className="stack" style={{ '--flow': 'var(--s-3)' }}>
              <Button as="a" href="#/" variant="primary" size="lg" block icon="home">
                Back to Today
              </Button>
              <Button as="a" href="#/practice" variant="ghost" block>
                Try a two-minute mission
              </Button>
              <Button as="a" href="#/progress" variant="ghost" block>
                See your progress
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
