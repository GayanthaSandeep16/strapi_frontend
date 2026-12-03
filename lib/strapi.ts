import { STRAPI } from './config'
import * as mock from './mock'

export interface Media { url: string; alternativeText?: string | null; width?: number; height?: number }
export interface NewsItem { slug: string; title: string; excerpt?: string; body?: unknown; coverImage?: Media | null; publishedDate?: string; category?: string }
export interface EventItem { slug: string; title: string; description?: string; startDate: string; endDate?: string; venue?: string; series?: string; coverImage?: Media | null; registrationUrl?: string }
export interface Album { slug: string; title: string; date?: string; description?: string; coverImage?: Media | null; photos?: Media[] }

export const mediaUrl = (m?: Media | null) => m?.url ? (m.url.startsWith('http') ? m.url : STRAPI + m.url) : undefined

// Strapi v5 REST returns flat { data: [...] }. If Strapi is down, fall back to mock data.
async function list<T>(path: string, fallback: T[]): Promise<T[]> {
  try {
    const res = await fetch(STRAPI + path, { next: { revalidate: 60 }, signal: AbortSignal.timeout(2500) })
    if (!res.ok) throw new Error(String(res.status))
    const { data } = await res.json()
    return data?.length ? data : fallback
  } catch { return fallback }
}

export const getNews = () => list<NewsItem>('/api/news?populate=coverImage&sort=publishedDate:desc', mock.news)
export const getEvents = async () => {
  const all = await list<EventItem>('/api/events?populate=coverImage&sort=startDate:asc', mock.events)
  return all.filter(e => new Date(e.endDate ?? e.startDate) >= new Date()).sort((a, b) => +new Date(a.startDate) - +new Date(b.startDate))
}
export const getAlbums = () => list<Album>('/api/gallery-albums?populate=*&sort=date:desc', mock.albums)

export interface PageItem { slug: string; title: string; body?: string; heroImage?: Media | null }
export interface Member { name: string; role?: string; photo?: Media | null; order?: number }
export interface Settings { siteName?: string; contactEmail?: string; phone?: string; address?: string; socialLinks?: Record<string, string> }
export interface FileMedia extends Media { size?: number; ext?: string }
export interface Resource { documentId: string; title: string; category: 'newsletter' | 'guideline' | 'abstract-book' | 'publication'; year: number; issue?: string; file?: FileMedia | null }
export interface Oration { slug: string; name: string; description?: string; recipients?: { year: number; topic?: string; orator: string }[] }
export interface President { documentId: string; name: string; year: number; photo?: Media | null; bio?: string }

export const getPage = async (slug: string) =>
  (await list<PageItem>(`/api/pages?filters[slug][$eq]=${slug}&populate=heroImage`, []))[0]
export const getResources = () => list<Resource>('/api/resources?populate=file&sort=year:desc&pagination[pageSize]=100', [])
export const getOrations = () => list<Oration>('/api/orations?populate=recipients', [])
export const getPresidents = () => list<President>('/api/past-presidents?populate=photo&sort=year:desc&pagination[pageSize]=100', [])
export const getCouncil = () => list<Member>('/api/council-members?populate=photo&sort=order:asc', [])
export async function getSettings(): Promise<Settings> {
  try {
    const res = await fetch(STRAPI + '/api/site-setting', { next: { revalidate: 60 }, signal: AbortSignal.timeout(2500) })
    return res.ok ? (await res.json()).data ?? {} : {}
  } catch { return {} }
}

// All photos across albums as a flat list (for the homepage wall / lightbox).
export const albumPhotos = (albums: Album[]) =>
  albums.flatMap(a => (a.photos?.length ? a.photos : a.coverImage ? [a.coverImage] : []).map(m => ({ src: mediaUrl(m)!, alt: m.alternativeText ?? a.title, caption: a.title })))
    .filter(p => p.src)
