import Icon from '../components/Icon.jsx'
import { Button, Card, Chip, Reveal, SectionHead } from '../components/UI.jsx'
import { resourcesByGroup } from '../data/resources.js'

const PRINCIPLES = [
  {
    icon: 'heart',
    title: 'We never say “you are wrong”',
    body: 'Believing a well-made forward is not a failure of intelligence — these messages are designed by people who study persuasion. Every explanation here is written as something we work out together, because shame closes the conversation that media literacy depends on.',
  },
  {
    icon: 'scale',
    title: 'We do not hand down verdicts',
    body: 'This app deliberately withholds “true” and “false”. Not because truth does not matter, but because a verdict teaches you about one message, while the questions behind it work on every message you will ever receive.',
  },
  {
    icon: 'info',
    title: 'We are clear about uncertainty',
    body: 'Where something is unclear, we say so. The analysis of your own messages reads wording only — it has no internet access and no knowledge of the claim. Saying that plainly is more useful than sounding confident.',
  },
  {
    icon: 'lock',
    title: 'Nothing leaves your device',
    body: 'No account, no server, no analytics. Your reflections, your family’s answers and any message you paste stay in this browser. That is why your progress disappears if you clear your browser data.',
  },
]

export default function LearnMore() {
  const groups = resourcesByGroup()

  return (
    <>
      <section className="hero shell">
        <span className="hero__halo hero__halo--a" aria-hidden="true" />
        <span className="hero__halo hero__halo--b" aria-hidden="true" />
        <div className="stack" style={{ '--flow': 'var(--s-4)' }}>
          <Chip tone="accent" dot>
            Learn more
          </Chip>
          <h1 className="display" style={{ maxWidth: '16ch' }}>
            Where to check things properly
          </h1>
          <p className="lead">
            These are starting points for your own investigation — not proof that any particular
            message is right or wrong. Every link opens outside this app.
          </p>
        </div>
      </section>

      <section className="section--tight shell">
        <Card variant="sunken" className="stack">
          <h3>What this app does not do</h3>
          <p className="small" style={{ color: 'var(--ink-2)' }}>
            It does not rule on whether any specific claim is true. What it can do is show you the
            patterns a careful reader looks for, explain why each one matters, and hand the
            checking back to you — because that is the skill that keeps working after you close
            the app.
          </p>
        </Card>
      </section>

      {groups.map((group, gi) =>
        group.items.length ? (
          <section className="section--tight shell" key={group.id}>
            <Reveal>
              <SectionHead eyebrow={`0${gi + 1}`} title={group.label} />
            </Reveal>
            <div className="grid grid--2-lg">
              {group.items.map((r, i) => (
                <Reveal key={r.id} delay={(i % 2) * 60}>
                  <a
                    className="resource"
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    style={{ height: '100%' }}
                  >
                    <span className="resource__art" aria-hidden="true">
                      <Icon name="book" size={19} />
                    </span>
                    <span className="resource__body">
                      <span className="resource__name">
                        {r.name}
                        <Icon
                          name="external"
                          size={13}
                          strokeWidth={2}
                          style={{ flex: 'none', opacity: 0.6 }}
                        />
                      </span>
                      <span className="resource__why">{r.why}</span>
                      {r.tag && (
                        <span style={{ display: 'inline-block', marginTop: 10 }}>
                          <Chip tone="outline">{r.tag}</Chip>
                        </span>
                      )}
                    </span>
                    <span className="sr-only">Opens in a new tab</span>
                  </a>
                </Reveal>
              ))}
            </div>
          </section>
        ) : null,
      )}

      {/* --------------------------------------------------- How we write */}
      <section className="section shell">
        <Reveal>
          <SectionHead
            eyebrow="How this app is written"
            title="Four commitments"
            lead="These shape every sentence in Pause Together, including the ones you have already read."
          />
        </Reveal>
        <div className="grid grid--2-lg">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 60}>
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
                  <Icon name={p.icon} size={21} />
                </span>
                <h3 style={{ marginBottom: 8 }}>{p.title}</h3>
                <p className="small" style={{ color: 'var(--ink-2)' }}>
                  {p.body}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------- About */}
      <section className="section--tight shell shell--reading">
        <Reveal>
          <Card variant="pad-lg" className="stack" style={{ '--flow': 'var(--s-4)' }}>
            <h2 style={{ fontSize: 'var(--t-h2)' }}>About the examples</h2>
            <p style={{ color: 'var(--ink-2)' }}>
              Every message in the daily challenges is fictional. They are written in the style of
              forwards that circulate widely in Nigeria — scholarship notices, recruitment adverts,
              bank alerts, fuel and election rumours, health remedies, chain prayers, giveaways,
              investment schemes and generated images — because practicing on something familiar is
              what makes the habit transfer.
            </p>
            <p style={{ color: 'var(--ink-2)' }}>
              None of them reproduces a real announcement, and none describes the conduct of any real
              person or organisation. Where a genuine institution is named, it appears as the target
              of an impersonation, which is exactly the pattern these scenarios teach you to notice.
            </p>
            <p style={{ color: 'var(--ink-2)' }}>
              Nigeria is the case study because WhatsApp carries so much of the country&rsquo;s news,
              health advice, religious life and community information. The skills are not
              Nigeria-specific. The examples are, deliberately.
            </p>
            <div className="row row--wrap" style={{ marginTop: 'var(--s-2)' }}>
              <Button as="a" href="#/" variant="primary" iconAfter="arrow">
                Back to today&rsquo;s challenge
              </Button>
              <Button as="a" href="#/practice" variant="ghost">
                Practice a skill
              </Button>
            </div>
          </Card>
        </Reveal>
      </section>
    </>
  )
}
