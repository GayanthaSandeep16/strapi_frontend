import type { Media } from './types'

export const BASE = import.meta.env.VITE_STRAPI_URL ?? 'http://localhost:1337'

export async function get<T>(path: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(BASE + path, { signal })
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
  return res.json()
}

export const mediaUrl = (m?: Media | null) =>
  m?.url ? (m.url.startsWith('http') ? m.url : BASE + m.url) : undefined
