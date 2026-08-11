import Icon from './Icon.jsx'
import { getResources } from '../data/resources.js'

/* ------------------------------------------------------------ Resources */
export function ResourceList({ ids, items, title = 'If you want to go deeper' }) {
  const list = items || getResources(ids)
  if (!list.length) return null

  return (
    <section className="stack" style={{ '--flow': 'var(--s-4)' }}>
      <div className="stack" style={{ '--flow': 'var(--s-2)' }}>
        <h3>{title}</h3>
        <p className="small muted">
          Optional starting points for your own checking. Listing a source here is not a claim that
          this particular message is right or wrong — it is where you could look next.
        </p>
      </div>

      <div className="grid grid--2-lg">
        {list.map((r) => (
          <a
            key={r.id}
            className="resource"
            href={r.url}
            target="_blank"
            rel="noopener noreferrer nofollow"
          >
            <span className="resource__art" aria-hidden="true">
              <Icon name="book" size={19} />
            </span>
            <span className="resource__body">
              <span className="resource__name">
                {r.name}
                <Icon name="external" size={13} strokeWidth={2} style={{ flex: 'none', opacity: 0.6 }} />
              </span>
              <span className="resource__why">{r.why}</span>
            </span>
            <span className="sr-only">Opens in a new tab</span>
          </a>
        ))}
      </div>
    </section>
  )
}
