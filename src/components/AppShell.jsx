import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'
import { useStore } from '../lib/store.jsx'

export const NAV = [
  { id: 'home', href: '#/', label: 'Today', icon: 'home', match: (p) => p === '/' || p.startsWith('/investigate') },
  { id: 'practice', href: '#/practice', label: 'Practice', icon: 'target', match: (p) => p.startsWith('/practice') },
  { id: 'family', href: '#/family', label: 'Family', icon: 'people', match: (p) => p.startsWith('/family') },
  { id: 'progress', href: '#/progress', label: 'Progress', icon: 'badge', match: (p) => p.startsWith('/progress') },
  { id: 'learn', href: '#/learn', label: 'Learn more', icon: 'book', match: (p) => p.startsWith('/learn') || p.startsWith('/about') },
]

function ThemeToggle() {
  const { state, dispatch } = useStore()
  const [isDark, setIsDark] = useState(
    () => document.documentElement.getAttribute('data-theme') === 'dark',
  )

  // The resolved theme is written to <html> by the store (it may follow the
  // device), so watch the attribute rather than deriving it once at render.
  useEffect(() => {
    const root = document.documentElement
    const sync = () => setIsDark(root.getAttribute('data-theme') === 'dark')
    sync()
    const mo = new MutationObserver(sync)
    mo.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
    return () => mo.disconnect()
  }, [])

  const next = isDark ? 'light' : 'dark'

  return (
    <button
      type="button"
      className="iconbtn"
      onClick={() => dispatch({ type: 'theme', value: next })}
      aria-label={`Switch to ${next} appearance`}
      title={`Switch to ${next} appearance${state.theme === 'system' ? ' (currently following your device)' : ''}`}
    >
      <Icon name={isDark ? 'sun' : 'moon'} size={19} />
    </button>
  )
}

export function TopBar({ path }) {
  const [stuck, setStuck] = useState(false)
  const { streak } = useStore()

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`topbar ${stuck ? 'is-stuck' : ''}`}>
      <div className="shell topbar__inner">
        <a href="#/" className="brand">
          <span className="brand__mark" aria-hidden="true">
            <Icon name="family-mark" size={21} style={{ color: '#fff' }} />
          </span>
          <span className="brand__name">
            Pause Together
            <span className="brand__tag">Learn before you share</span>
          </span>
        </a>

        <nav className="navtabs" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="navtabs__link"
              aria-current={item.match(path) ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="row" style={{ gap: 'var(--s-2)' }}>
          {streak > 0 && (
            <span
              className="chip chip--check"
              title={`${streak} day practice streak`}
              style={{ padding: '7px 12px' }}
            >
              <Icon name="flame" size={14} strokeWidth={2} />
              {streak}
              <span className="sr-only"> day practice streak</span>
            </span>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

export function TabBar({ path }) {
  return (
    <nav className="tabbar" aria-label="Sections">
      {NAV.map((item) => (
        <a
          key={item.id}
          href={item.href}
          className="tabbar__link"
          aria-current={item.match(path) ? 'page' : undefined}
        >
          <span className="tabbar__icon" aria-hidden="true">
            <Icon name={item.icon} size={22} strokeWidth={item.match(path) ? 2 : 1.7} />
          </span>
          {item.label}
        </a>
      ))}
    </nav>
  )
}

export function BackLink({ to = '#/', children = 'Back' }) {
  return (
    <a
      href={to}
      className="btn btn--ghost btn--sm"
      style={{ marginLeft: -12, color: 'var(--ink-3)' }}
    >
      <span className="btn__icon">
        <Icon name="back" size={17} />
      </span>
      <span>{children}</span>
    </a>
  )
}
