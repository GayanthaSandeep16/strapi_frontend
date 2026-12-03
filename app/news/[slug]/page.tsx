import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Body, Cover, PageHead, fmt } from '@/components/ui'
import { getNews } from '@/lib/strapi'

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const n = (await getNews()).find(x => x.slug === slug)
  if (!n) notFound()
  return (
    <>
      <PageHead title={n.title} sub={`${n.category ?? 'News'} · ${fmt(n.publishedDate)}`} />
      <article className="mx-auto max-w-3xl px-5 py-12">
        {n.coverImage && <Cover media={n.coverImage} className="mb-8 aspect-[16/9] rounded-lg" />}
        <Body body={n.body ?? n.excerpt} />
        <Link href="/news" className="mt-10 inline-block font-semibold text-teal hover:underline">← Back to news</Link>
      </article>
    </>
  )
}
