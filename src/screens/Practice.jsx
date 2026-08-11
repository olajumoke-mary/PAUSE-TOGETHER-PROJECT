import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import { Button, Card, Chip, Reveal, SectionHead, Segmented } from '../components/UI.jsx'
import { MISSIONS } from '../data/exercises.js'
import { SKILLS, getSkill } from '../data/skills.js'
import { useStore } from '../lib/store.jsx'

export default function Practice() {
  const { state } = useStore()
  const [filter, setFilter] = useState('all')

  const filters = [
    { id: 'all', label: 'All missions' },
    ...SKILLS.filter((s) => MISSIONS.some((m) => m.skill === s.id)).map((s) => ({
      id: s.id,
      label: s.short,
    })),
  ]

  const list = filter === 'all' ? MISSIONS : MISSIONS.filter((m) => m.skill === filter)
  const done = MISSIONS.filter((m) => state.completedMissions[m.id]).length

  return (
    <>
      <section className="hero shell">
        <span className="hero__halo hero__halo--a" aria-hidden="true" />
        <div className="stack" style={{ '--flow': 'var(--s-4)' }}>
          <Chip tone="accent" dot>
            Learn by practice
          </Chip>
          <h1 className="display" style={{ maxWidth: '16ch' }}>
            Improve by doing, not by reading
          </h1>
          <p className="lead">
            {MISSIONS.length} short missions, each building one specific habit. None takes more
            than two minutes, and none of them scores you against anybody.
          </p>
          <div className="row row--wrap">
            <Chip tone="support" icon="check">
              {done} of {MISSIONS.length} completed
            </Chip>
            <Chip tone="outline" icon="clock">
              About {MISSIONS.reduce((n, m) => n + m.minutes, 0)} minutes for all{' '}
              {MISSIONS.length}
            </Chip>
          </div>
        </div>
      </section>

      <section className="section--tight shell">
        <div style={{ marginBottom: 'var(--s-6)' }}>
          <Segmented items={filters} value={filter} onChange={setFilter} label="Filter by skill" />
        </div>

        <div className="grid grid--2">
          {list.map((m, i) => {
            const complete = state.completedMissions[m.id]
            const skill = getSkill(m.skill)
            return (
              <Reveal key={m.id} delay={(i % 4) * 55}>
                <a
                  href={`#/practice/${m.id}`}
                  className="card card--interactive"
                  style={{ height: '100%' }}
                >
                  <div className="row row--between" style={{ marginBottom: 'var(--s-4)' }}>
                    <span
                      className={`tile tile--${complete ? 'done' : m.skill}`}
                      aria-hidden="true"
                    >
                      <Icon name={m.icon} size={21} />
                    </span>
                    {complete ? (
                      <Chip tone="support" icon="check">
                        {complete.times > 1 ? `Done ${complete.times}×` : 'Done'}
                      </Chip>
                    ) : (
                      <Chip tone="outline">{m.minutes} min</Chip>
                    )}
                  </div>
                  <h3 style={{ marginBottom: 6 }}>{m.title}</h3>
                  <p className="small muted" style={{ marginBottom: 'var(--s-4)' }}>
                    {m.blurb}
                  </p>
                  <Chip icon={skill?.icon}>{skill?.name}</Chip>
                </a>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="section shell">
        <Reveal>
          <Card variant="pad-lg" className="stack">
            <SectionHead
              eyebrow="Why practice, not lectures"
              title="Habits form through repetition, not information"
            />
            <p style={{ color: 'var(--ink-2)' }}>
              Most people already know, in the abstract, that not everything online is true. The gap
              is not knowledge — it is the half-second between reading something and forwarding it.
              These missions rehearse that half-second, so the pause becomes automatic rather than
              something you have to remember.
            </p>
            <div className="row row--wrap">
              <Button as="a" href="#/" variant="soft" iconAfter="arrow">
                Today&rsquo;s full challenge
              </Button>
              <Button as="a" href="#/family" variant="ghost">
                Practice with your family
              </Button>
            </div>
          </Card>
        </Reveal>
      </section>
    </>
  )
}
