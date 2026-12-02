import { useEffect, useState } from 'react'
import { get } from '../api'

export function useFetch<T>(path: string | null) {
  const [state, set] = useState<{ data: T | null; loading: boolean; error: Error | null }>({ data: null, loading: true, error: null })
  useEffect(() => {
    if (!path) return
    const ac = new AbortController()
    set((s) => ({ ...s, loading: true, error: null }))
    get<T>(path, ac.signal)
      .then((data) => set({ data, loading: false, error: null }))
      .catch((error) => { if (!ac.signal.aborted) set({ data: null, loading: false, error }) })
    return () => ac.abort()
  }, [path])
  return state
}
