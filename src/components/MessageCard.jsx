import Icon from './Icon.jsx'
import Illustration from './Illustration.jsx'
import { FictionNote } from './UI.jsx'

const PLATFORM = {
  whatsapp: { icon: 'pen', name: 'A written message' },
  facebook: { icon: 'facebook', name: 'Facebook' },
  x: { icon: 'x_social', name: 'X' },
  sms: { icon: 'sms', name: 'SMS' },
  own: { icon: 'bookmark', name: 'Your message' },
}

const URL_RE = /((?:https?:\/\/)?(?:[\w-]+\.)+[a-z]{2,}(?:\/[^\s]*)?)/gi

/* Renders *bold*, line breaks and links without dangerouslySetInnerHTML. */
function formatLine(line, key) {
  const pieces = []
  let cursor = 0
  const boldRe = /\*([^*\n]+)\*/g
  let m
  while ((m = boldRe.exec(line))) {
    if (m.index > cursor) pieces.push(line.slice(cursor, m.index))
    pieces.push(<strong key={`${key}-b${m.index}`}>{m[1]}</strong>)
    cursor = m.index + m[0].length
  }
  if (cursor < line.length) pieces.push(line.slice(cursor))

  return pieces.flatMap((piece, i) => {
    if (typeof piece !== 'string') return piece
    const parts = piece.split(URL_RE)
    return parts.map((part, j) => {
      if (!part) return null
      if (URL_RE.test(part) && /\.[a-z]{2,}/i.test(part)) {
        URL_RE.lastIndex = 0
        return (
          <span className="bubble__link" key={`${key}-u${i}-${j}`}>
            {part}
          </span>
        )
      }
      URL_RE.lastIndex = 0
      return <span key={`${key}-t${i}-${j}`}>{part}</span>
    })
  })
}

export function MessageBody({ text }) {
  return (
    <span className="bubble__text">
      {String(text)
        .split('\n')
        .map((line, i) => (
          <span key={i} style={{ display: 'block', minHeight: line ? undefined : '0.6em' }}>
            {formatLine(line, i)}
          </span>
        ))}
    </span>
  )
}

export default function MessageCard({ post, showFictionNote = true, compact = false }) {
  const platform = PLATFORM[post.platform] || PLATFORM.whatsapp
  const isFeed = post.platform === 'facebook' || post.platform === 'x'

  return (
    <figure style={{ margin: 0 }}>
      <div className={`post ${isFeed ? 'post--feed' : ''}`}>
        <div className="post__head">
          <span className="post__avatar" aria-hidden="true">
            {post.initials || post.sender?.slice(0, 2).toUpperCase()}
          </span>
          <span className="post__who">
            <span className="post__name">{post.sender}</span>
            <span className="post__sub">{post.senderSub}</span>
          </span>
          <span className="post__platform" title={platform.name}>
            <Icon name={platform.icon} size={20} strokeWidth={1.4} />
            <span className="sr-only">Shown as it would appear on {platform.name}</span>
          </span>
        </div>

        <div className="post__body">
          <div className="bubble">
            {post.forwarded && (
              <span className="bubble__forwarded">
                <Icon name="arrow" size={12} strokeWidth={2} />
                {post.forwarded}
              </span>
            )}

            {post.illustration && (
              <div className="bubble__image">
                <Illustration name={post.illustration} />
              </div>
            )}

            <MessageBody text={post.text} />

            {!isFeed && (
              <span className="bubble__meta">
                {post.time}
                <Icon name="check" size={13} strokeWidth={2.4} />
              </span>
            )}
          </div>
        </div>

        {post.engagement && (
          <div className="post__engagement">
            <span>
              <Icon name="heart" size={14} strokeWidth={2} style={{ display: 'inline' }} />{' '}
              {post.engagement.reactions}
            </span>
            <span>{post.engagement.comments} comments</span>
            <span>{post.engagement.shares} shares</span>
          </div>
        )}
      </div>

      {showFictionNote && !compact && (
        <figcaption style={{ marginTop: 'var(--s-3)' }}>
          <FictionNote>
            {post.illustration
              ? 'Fictional example. The picture is a drawing made for this exercise, not a photograph.'
              : 'Fictional example, written for practice'}
          </FictionNote>
        </figcaption>
      )}
    </figure>
  )
}
