import { createContext, useContext, useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { BADGES, SKILLS } from '../data/skills.js'

const KEY = 'pause-together/v1'

const emptySkills = () => Object.fromEntries(SKILLS.map((s) => [s.id, 0]))

const INITIAL = {
  version: 1,
  theme: 'system',
  name: '',
  skills: emptySkills(),
  stats: {
    investigations: 0,
    ownInvestigations: 0,
    familySessions: 0,
    reflections: 0,
    missions: 0,
    holds: 0,
    contextShares: 0,
  },
  activeDays: [],
  completedChallenges: {},
  completedMissions: {},
  badges: [],
  savedMessages: [],
}

export function todayKey(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return INITIAL
    const parsed = JSON.parse(raw)
    return {
      ...INITIAL,
      ...parsed,
      skills: { ...emptySkills(), ...(parsed.skills || {}) },
      stats: { ...INITIAL.stats, ...(parsed.stats || {}) },
    }
  } catch {
    return INITIAL
  }
}

/* Diminishing returns: early practice moves the needle most, and progress
   never quite saturates — there is always somewhere left to grow. */
function grow(current, weight = 1) {
  const headroom = 100 - current
  const step = Math.max(1.5, headroom * 0.16) * weight
  return Math.min(100, Math.round((current + step) * 10) / 10)
}

function reducer(state, action) {
  switch (action.type) {
    case 'theme':
      return { ...state, theme: action.value }

    case 'name':
      return { ...state, name: action.value }

    case 'mark-day': {
      const day = todayKey()
      if (state.activeDays.includes(day)) return state
      return { ...state, activeDays: [...state.activeDays, day].slice(-400) }
    }

    case 'grow-skills': {
      const skills = { ...state.skills }
      for (const id of action.skills || []) {
        if (skills[id] === undefined) continue
        skills[id] = grow(skills[id], action.weight ?? 1)
      }
      return { ...state, skills }
    }

    case 'bump': {
      const stats = { ...state.stats }
      stats[action.stat] = (stats[action.stat] || 0) + (action.by ?? 1)
      return { ...state, stats }
    }

    case 'complete-challenge':
      return {
        ...state,
        completedChallenges: {
          ...state.completedChallenges,
          [action.id]: { date: todayKey(), decision: action.decision, own: !!action.own },
        },
      }

    case 'complete-mission':
      return {
        ...state,
        completedMissions: {
          ...state.completedMissions,
          [action.id]: {
            date: todayKey(),
            times: (state.completedMissions[action.id]?.times || 0) + 1,
          },
        },
      }

    case 'save-message':
      return { ...state, savedMessages: [action.entry, ...state.savedMessages].slice(0, 12) }

    case 'award':
      if (state.badges.includes(action.id)) return state
      return { ...state, badges: [...state.badges, action.id] }

    case 'reset':
      return { ...INITIAL, theme: state.theme }

    default:
      return state
  }
}

const StoreCtx = createContext(null)

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load)
  const [toasts, setToasts] = useState([])
  const toastId = useRef(0)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* storage may be unavailable in private mode — the app still works */
    }
  }, [state])

  /* ---- Theme ---- */
  useEffect(() => {
    const root = document.documentElement
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = state.theme === 'dark' || (state.theme === 'system' && media.matches)
      root.setAttribute('data-theme', dark ? 'dark' : 'light')
    }
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [state.theme])

  const notify = useCallback((message, icon = 'check') => {
    const id = ++toastId.current
    setToasts((t) => [...t, { id, message, icon }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3600)
  }, [])

  /* ---- Badge evaluation ---- */
  const progressSnapshot = useMemo(
    () => ({
      ...state.stats,
      daysActive: state.activeDays.length,
      skills: state.skills,
    }),
    [state.stats, state.activeDays, state.skills],
  )

  useEffect(() => {
    for (const badge of BADGES) {
      if (state.badges.includes(badge.id)) continue
      let earned = false
      try {
        earned = badge.test(progressSnapshot)
      } catch {
        earned = false
      }
      if (earned) {
        dispatch({ type: 'award', id: badge.id })
        notify(`Badge earned — ${badge.name}`, 'badge')
      }
    }
  }, [progressSnapshot, state.badges, notify])

  const api = useMemo(
    () => ({
      state,
      dispatch,
      notify,
      toasts,
      markDay: () => dispatch({ type: 'mark-day' }),
      growSkills: (skills, weight) => dispatch({ type: 'grow-skills', skills, weight }),
      bump: (stat, by) => dispatch({ type: 'bump', stat, by }),
      streak: computeStreak(state.activeDays),
      week: computeWeek(state.activeDays),
    }),
    [state, notify, toasts],
  )

  return <StoreCtx.Provider value={api}>{children}</StoreCtx.Provider>
}

export function useStore() {
  const ctx = useContext(StoreCtx)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}

/* ------------------------------------------------------------------ dates */
function dayOffsetKey(offset) {
  const d = new Date()
  d.setDate(d.getDate() - offset)
  return todayKey(d)
}

export function computeStreak(days) {
  const set = new Set(days)
  let streak = 0
  // Today not yet practiced still keeps yesterday's streak alive.
  const start = set.has(dayOffsetKey(0)) ? 0 : 1
  for (let i = start; i < 400; i++) {
    if (set.has(dayOffsetKey(i))) streak++
    else break
  }
  return streak
}

export function computeWeek(days) {
  const set = new Set(days)
  const labels = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
  const today = new Date()
  const out = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    out.push({
      key: todayKey(d),
      label: labels[d.getDay()],
      done: set.has(todayKey(d)),
      isToday: i === 0,
    })
  }
  return out
}
