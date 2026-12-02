import { Link, useParams } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'
import type { Article, Page } from '../types'
import BlocksRenderer from '../components/BlocksRenderer'
import { Badge, fmtDate, Img, Status } from '../components/ui'

export default function ArticleDetail() {
  const { slug = '' } = useParams()
  const r = useFetch<Page<Article>>(`/api/articles?filters[slug][$eq]=${encodeURIComponent(slug)}&populate[coverImage]=true&populate[author][populate][profilePicture]=true&populate[category]=true&populate[tags]=true`)
  const a = r.data?.data[0]
  return (
    <Status {...r} empty={!a} emptyText="Article not found.">
      {a && (
        <article className="mx-auto max-w-3xl space-y-6">
          <Link to="/articles" className="text-sm text-accent hover:underline">← All articles</Link>
          <Img media={a.coverImage} className="aspect-video w-full rounded-2xl" />
          <h1 className="text-4xl font-extrabold leading-tight">{a.title}</h1>
          <div className="flex items-center gap-3">
            <Img media={a.author?.profilePicture} className="h-11 w-11 rounded-full" />
            <div className="text-sm">
              <p className="font-medium">{a.author?.name}{a.author?.designation && <span className="text-slate-500 font-normal"> · {a.author.designation}</span>}</p>
              <p className="text-slate-500">{fmtDate(a.publishedDate)} · {a.readingTime} min read</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {a.category && <Badge>{a.category.name}</Badge>}
            {a.tags?.map((t) => <Badge key={t.documentId} tone="gray">#{t.name}</Badge>)}
          </div>
          {a.content && <BlocksRenderer blocks={a.content} />}
        </article>
      )}
    </Status>
  )
}
