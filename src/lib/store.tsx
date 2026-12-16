import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import type { Plan } from '../content'

/*
  Everything the visitor does is kept in localStorage under one key: their
  enrolment, finished lessons, loved articles and newsletter address. Swap
  this for D1 and Sign in with Freebuff when you add real accounts.
*/
export type Enrolment = { ref: string; plan: Plan['id']; name: string; email: string; at: number }
type State = { enrolment: Enrolment | null; done: string[]; liked: string[]; subscribed: string | null }

const KEY = 'wild-margins:v1'
const EMPTY: State = { enrolment: null, done: [], liked: [], subscribed: null }

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return EMPTY
    const p = JSON.parse(raw) as Partial<State>
    return {
      enrolment: p.enrolment && typeof p.enrolment.ref === 'string' ? p.enrolment : null,
      done: Array.isArray(p.done) ? p.done.filter((x) => typeof x === 'string') : [],
      liked: Array.isArray(p.liked) ? p.liked.filter((x) => typeof x === 'string') : [],
      subscribed: typeof p.subscribed === 'string' ? p.subscribed : null,
    }
  } catch {
    return EMPTY
  }
}

type Store = State & {
  enrol: (e: Enrolment) => void
  unenrol: () => void
  toggleDone: (slug: string) => void
  toggleLiked: (slug: string) => void
  subscribe: (email: string | null) => void
}

const Ctx = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(load)
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* private mode: state just won't persist */
    }
  }, [state])
  const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v])
  const enrol = useCallback((e: Enrolment) => setState((s) => ({ ...s, enrolment: e })), [])
  const unenrol = useCallback(() => setState((s) => ({ ...s, enrolment: null })), [])
  const toggleDone = useCallback((slug: string) => setState((s) => ({ ...s, done: toggle(s.done, slug) })), [])
  const toggleLiked = useCallback((slug: string) => setState((s) => ({ ...s, liked: toggle(s.liked, slug) })), [])
  const subscribe = useCallback((email: string | null) => setState((s) => ({ ...s, subscribed: email })), [])
  const value = useMemo(() => ({ ...state, enrol, unenrol, toggleDone, toggleLiked, subscribe }), [state, enrol, unenrol, toggleDone, toggleLiked, subscribe])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore() {
  const s = useContext(Ctx)
  if (!s) throw new Error('useStore outside StoreProvider')
  return s
}
