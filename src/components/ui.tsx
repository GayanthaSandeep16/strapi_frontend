import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { BASE, mediaUrl } from '../api'
import type { Article, Media, Product } from '../types'

/** Renders loading / error / empty states, else children. */
export function Status({ loading, error, empty, emptyText = 'Nothing here yet.', children }:
  { loading: boolean; error: Error | null; empty?: boolean; emptyText?: string; children: ReactNode }) {
  if (loading) return <div className="py-16 text-center text-slate-400 animate-pulse">Loading…</div>
  if (error) return <div className="py-16 text-center text-red-600">Could not reach the CMS at {BASE}. Is Strapi running?</div>
  if (empty) return <div className="py-16 text-center text-slate-500">{emptyText}</div>
  return <>{children}</>
}

export const Img = ({ media, className = '' }: { media?: Media | null; className?: string }) => {
  const src = mediaUrl(media)
  return src
    ? <img src={src} alt={media?.alternativeText ?? ''} loading="lazy" className={`object-cover ${className}`} />
    : <div className={`bg-slate-200 ${className}`} />
}

export const Badge = ({ children, tone = 'accent' }: { children: ReactNode; tone?: 'accent' | 'red' | 'gray' }) => (
  <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
    tone === 'accent' ? 'bg-accent/10 text-accent' : tone === 'red' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600'}`}>
    {children}
  </span>
)

export const Grid = ({ children }: { children: ReactNode }) =>
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{children}</div>

export const Heading = ({ children, to, cta }: { children: ReactNode; to?: string; cta?: string }) => (
  <div className="flex items-end justify-between mb-5">
    <h2 className="text-2xl font-bold">{children}</h2>
    {to && <Link to={to} className="text-sm font-medium text-accent hover:underline">{cta} →</Link>}
  </div>
)

const card = 'group block overflow-hidden rounded-xl bg-white border border-slate-200 transition hover:-translate-y-0.5 hover:shadow-lg'
export const fmtDate = (d?: string) => d ? new Date(d).toLocaleDateString(undefined, { dateStyle: 'medium' }) : ''
export const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

export function ArticleCard({ a }: { a: Article }) {
  return (
    <Link to={`/articles/${a.slug}`} className={card}>
      <Img media={a.coverImage} className="aspect-video w-full" />
      <div className="p-5 space-y-2">
        {a.category && <Badge>{a.category.name}</Badge>}
        <h3 className="font-semibold text-lg leading-snug group-hover:text-accent">{a.title}</h3>
        <p className="text-sm text-slate-600 line-clamp-2">{a.excerpt}</p>
        <p className="text-xs text-slate-500 pt-1">
          {a.author?.name} · {a.readingTime} min read · {fmtDate(a.publishedDate)}
        </p>
      </div>
    </Link>
  )
}

export function ProductCard({ p }: { p: Product }) {
  return (
    <Link to={`/products/${p.slug}`} className={card}>
      <div className="relative">
        <Img media={p.image} className="aspect-square w-full" />
        {p.featured && <span className="absolute top-3 right-3 text-xl text-amber-400 drop-shadow" title="Featured">★</span>}
      </div>
      <div className="p-5 space-y-2">
        <div className="flex gap-2 flex-wrap">
          {p.category && <Badge>{p.category.name}</Badge>}
          {!p.inStock && <Badge tone="red">Out of stock</Badge>}
        </div>
        <h3 className="font-semibold group-hover:text-accent">{p.name}</h3>
        <p className="font-bold">{usd.format(p.price)}</p>
      </div>
    </Link>
  )
}
