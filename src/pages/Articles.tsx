import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'
import type { Article, Category, Page, Tag } from '../types'
import { ArticleCard, Grid, Status } from '../components/ui'

export default function Articles() {
  const [sp, setSp] = useSearchParams()
  const q = sp.get('q') ?? '', category = sp.get('category') ?? '', tag = sp.get('tag') ?? ''
  const page = Number(sp.get('page') ?? 1)
  const [text, setText] = useState(q)

  const update = (patch: Record<string, string>) => {
    const n = new URLSearchParams(sp)
    for (const [k, v] of Object.entries(patch)) v ? n.set(k, v) : n.delete(k)
    setSp(n)
  }

  // debounce search box -> URL
  useEffect(() => {
    if (text === q) return
    const t = setTimeout(() => update({ q: text, page: '' }), 300)
    return () => clearTimeout(t)
  }, [text]) // eslint-disable-line react-hooks/exhaustive-deps

  let path = `/api/articles?populate[coverImage]=true&populate[author]=true&populate[category]=true&sort=publishedDate:desc&pagination[pageSize]=9&pagination[page]=${page}`
  if (q) path += `&filters[title][$containsi]=${encodeURIComponent(q)}`
  if (category) path += `&filters[category][slug][$eq]=${encodeURIComponent(category)}`
  if (tag) path += `&filters[tags][slug][$eq]=${encodeURIComponent(tag)}`

  const arts = useFetch<Page<Article>>(path)
  const cats = useFetch<Page<Category>>('/api/categories')
  const tags = useFetch<Page<Tag>>('/api/tags')
  const pg = arts.data?.meta.pagination

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Articles</h1>
      <div className="flex flex-wrap gap-3">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Search titles…"
          className="flex-1 min-w-48 rounded-lg border border-slate-300 bg-white px-3 py-2 focus:outline-accent" />
        <select value={category} onChange={(e) => update({ category: e.target.value, page: '' })}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2">
          <option value="">All categories</option>
          {cats.data?.data.map((c) => <option key={c.documentId} value={c.slug}>{c.name}</option>)}
        </select>
      </div>
      <div className="flex flex-wrap gap-2">
        {tags.data?.data.map((t) => (
          <button key={t.documentId} onClick={() => update({ tag: tag === t.slug ? '' : t.slug, page: '' })}
            className={`rounded-full border px-3 py-1 text-sm transition ${tag === t.slug ? 'bg-accent text-white border-accent' : 'bg-white border-slate-300 hover:border-accent'}`}>
            #{t.name}
          </button>
        ))}
      </div>
      <Status {...arts} empty={arts.data?.data.length === 0} emptyText="No articles match your filters.">
        <Grid>{arts.data?.data.map((a) => <ArticleCard key={a.documentId} a={a} />)}</Grid>
        {pg && pg.pageCount > 1 && (
          <div className="flex items-center justify-center gap-4 pt-8">
            <button disabled={page <= 1} onClick={() => update({ page: String(page - 1) })} className="rounded-lg border px-4 py-2 disabled:opacity-40 bg-white">← Prev</button>
            <span className="text-sm text-slate-500">Page {pg.page} of {pg.pageCount}</span>
            <button disabled={page >= pg.pageCount} onClick={() => update({ page: String(page + 1) })} className="rounded-lg border px-4 py-2 disabled:opacity-40 bg-white">Next →</button>
          </div>
        )}
      </Status>
    </div>
  )
}
