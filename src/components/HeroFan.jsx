import Icon from './Icon.jsx'

// Three real-looking forwards fanned out like cards. The front one shows
// the three questions Pause Together asks before anything is shared.
const CARDS = [
  {
    pos: 'left',
    icon: 'whatsapp',
    sender: 'Job Alerts NG',
    sub: 'Group · 847 members',
    text: 'MASSIVE RECRUITMENT ONGOING 🚨 Pay a ₦7,500 screening fee today to secure your slot.',
    tag: 'Fee upfront',
  },
  {
    pos: 'right',
    icon: 'sms',
    sender: 'ZenithAlert',
    sub: 'SMS · today',
    text: 'Credit alert: ₦85,000. Sorry, it was sent by mistake. Kindly send it back today.',
    tag: 'Send it back',
  },
  {
    pos: 'front',
    icon: 'whatsapp',
    sender: 'Aunty Bisi',
    sub: 'Family Group',
    text: 'FEDERAL GOVERNMENT STUDENT GRANT 2026. ₦500,000 for every student. Registration closes TONIGHT. Forward to 10 groups!',
    checks: [
      ['Source', 'Unknown'],
      ['Evidence', 'None'],
      ['Deadline', 'Tonight'],
    ],
  },
]

export default function HeroFan() {
  return (
    <div
      className="fan"
      role="img"
      aria-label="Three forwarded messages fanned out like cards. The front one, a student grant closing tonight, is paused and checked: source unknown, no evidence, deadline tonight."
    >
      {CARDS.map((c) => (
        <div key={c.pos} className={`fan__card fan__card--${c.pos}`} aria-hidden="true">
          <div className="fan__head">
            <span className="fan__avatar">{c.sender[0]}</span>
            <span className="fan__who">
              <b>{c.sender}</b>
              <small>{c.sub}</small>
            </span>
            <Icon name={c.icon} size={18} className="fan__platform" />
          </div>
          <p className="fan__fwd">
            <Icon name="send" size={13} strokeWidth={2} /> Forwarded many times
          </p>
          <p className="fan__text">{c.text}</p>
          {c.tag && <span className="fan__tag">{c.tag}</span>}
          {c.checks && (
            <>
              <div className="fan__checks">
                {c.checks.map(([k, v]) => (
                  <span key={k}>
                    <small>{k}</small>
                    <b>{v}</b>
                  </span>
                ))}
              </div>
              <span className="fan__pause">
                <Icon name="pause" size={16} strokeWidth={2.2} /> Pause before you forward
              </span>
            </>
          )}
        </div>
      ))}
    </div>
  )
}
