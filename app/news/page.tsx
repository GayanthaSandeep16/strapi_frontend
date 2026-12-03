import Link from 'next/link'
import { Cover, PageHead, fmt } from '@/components/ui'
import { getNews } from '@/lib/strapi'

export const metadata = { title: 'News · CCP' }

export default async function News() {
  const news = await getNews()
  return (
    <>
      <PageHead title="News" sub="Announcements and highlights from the College." />
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-14 md:grid-cols-3">
        {news.map(n => (
          <Link key={n.slug} href={`/news/${n.slug}`} className="group overflow-hidden rounded-lg border border-black/10 transition hover:shadow-lg">
            <Cover media={n.coverImage} />
            <div className="p-5"><p className="text-xs uppercase tracking-wider text-teal">{n.category} · {fmt(n.publishedDate)}</p>
              <h2 className="mt-2 font-serif text-xl group-hover:text-maroon">{n.title}</h2>
              <p className="mt-2 text-sm text-black/60">{n.excerpt}</p></div>
          </Link>
        ))}
      </div>
    </>
  )
}
