import { useEffect, useRef, useState, useId } from 'react'
import Icon from './Icon.jsx'

/* ------------------------------------------------------------------ Button */
export function Button({
  as = 'button',
  variant = 'default',
  size,
  block,
  icon,
  iconAfter,
  className = '',
  children,
  ...rest
}) {
  const Tag = as
  const classes = [
    'btn',
    variant !== 'default' && `btn--${variant}`,
    size && `btn--${size}`,
    block && 'btn--block',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Tag className={classes} {...rest}>
      {icon && (
        <span className="btn__icon">
          <Icon name={icon} size={18} />
        </span>
      )}
      <span>{children}</span>
      {iconAfter && (
        <span
          className={`btn__icon ${iconAfter === 'arrow' ? 'btn__icon--arrow' : ''}`}
        >
          <Icon name={iconAfter} size={18} />
        </span>
      )}
    </Tag>
  )
}

/* -------------------------------------------------------------------- Card */
export function Card({ as = 'div', variant, className = '', children, ...rest }) {
  const Tag = as
  const classes = ['card', variant && `card--${variant}`, className].filter(Boolean).join(' ')
  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  )
}

/* -------------------------------------------------------------------- Chip */
export function Chip({ tone, dot, icon, className = '', children }) {
  const classes = ['chip', tone && `chip--${tone}`, className].filter(Boolean).join(' ')
  return (
    <span className={classes}>
      {dot && <span className="chip__dot" />}
      {icon && <Icon name={icon} size={13} strokeWidth={2} />}
      {children}
    </span>
  )
}

/* ------------------------------------------------------------------ Reveal */
export function Reveal({ delay = 0, as = 'div', className = '', children, ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  const Tag = as

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
    )
    io.observe(node)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'is-in' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/* ----------------------------------------------------------------- Section */
export function SectionHead({ eyebrow, title, lead, action, id }) {
  return (
    <header className="stack" style={{ '--flow': 'var(--s-3)', marginBottom: 'var(--s-6)' }} id={id}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <div className="row row--between row--wrap" style={{ alignItems: 'flex-end' }}>
        <h2 style={{ flex: '1 1 320px' }}>{title}</h2>
        {action}
      </div>
      {lead && <p className="lead">{lead}</p>}
    </header>
  )
}

/* ------------------------------------------------------------------- Field */
export function Field({ label, hint, children, id }) {
  const auto = useId()
  const fieldId = id || auto
  return (
    <div className="field">
      <label className="field__label" htmlFor={fieldId}>
        {label}
      </label>
      {hint && <p className="field__hint">{hint}</p>}
      {typeof children === 'function' ? children(fieldId) : children}
    </div>
  )
}

/* -------------------------------------------------------------- Segmented */
export function Segmented({ items, value, onChange, label }) {
  return (
    <div className="segmented" role="tablist" aria-label={label}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          role="tab"
          aria-selected={value === item.id}
          className="segmented__item"
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------- Sheet */
export function Sheet({ open, onClose, labelledBy, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.()
      if (e.key !== 'Tab') return
      const focusables = ref.current?.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      )
      if (!focusables?.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    ref.current?.querySelector('button, a, input, textarea')?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose?.()
      }}
    >
      <div className="sheet" role="dialog" aria-modal="true" aria-labelledby={labelledBy} ref={ref}>
        <div className="sheet__grip" />
        {children}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ Toasts */
export function ToastLayer({ toasts }) {
  return (
    <div className="toast-layer" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div className="toast" key={t.id}>
          <Icon name={t.icon} size={19} className="toast__icon" />
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  )
}

/* --------------------------------------------------------------- Stat tile */
export function Stat({ value, label, icon }) {
  return (
    <div className="stat">
      {icon && (
        <span style={{ color: 'var(--accent)', display: 'block', marginBottom: 'var(--s-2)' }}>
          <Icon name={icon} size={20} />
        </span>
      )}
      <div className="stat__value">{value}</div>
      <div className="stat__label">{label}</div>
    </div>
  )
}

/* ------------------------------------------------------------ Empty state */
export function Empty({ icon = 'info', title, children }) {
  return (
    <div className="empty">
      <Icon name={icon} size={26} />
      <div>
        <p style={{ fontWeight: 620, color: 'var(--ink-2)' }}>{title}</p>
        {children && <p className="small" style={{ marginTop: 4 }}>{children}</p>}
      </div>
    </div>
  )
}

/* --------------------------------------------------------------- Feedback */
export function Feedback({ tone = 'support', icon = 'check-circle', title, children }) {
  return (
    <div className={`feedback tone-${tone}`} role="status">
      <span className="feedback__icon">
        <Icon name={icon} size={21} />
      </span>
      <div>
        {title && <p className="feedback__title">{title}</p>}
        <div className="feedback__text">{children}</div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------- Line bar */
export function LineBar({ value, max = 100, label }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100))
  return (
    <div
      className="linebar"
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div className="linebar__fill" style={{ width: `${pct}%` }} />
    </div>
  )
}

/* ------------------------------------------------- Fiction disclosure tag */
export function FictionNote({ children = 'Fictional example, written for practice' }) {
  return (
    <span className="fiction-note">
      <Icon name="info" size={13} strokeWidth={2} />
      {children}
    </span>
  )
}
