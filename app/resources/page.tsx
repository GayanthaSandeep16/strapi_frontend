import Link from 'next/link'
import { PageHead } from '@/components/ui'
import { getResources, mediaUrl, type Resource } from '@/lib/strapi'

export const metadata = { title: 'Resources · CCP' }

const CATS: [Resource['category'], string][] = [['newsletter', 'Newsletters'], ['guideline', 'Guidelines'], ['abstract-book', 'Abstract books'], ['publication', 'Publications']]
const mb = (kb?: number) => kb ? `${(kb / 1024).toFixed(kb > 10240 ? 0 : 1)} MB` : ''

export default async function Resources() {
  const all = await getResources()
  return (
    <>
      <PageHead title="Resources" sub="Newsletters, clinical guidelines and publications, kept in one place." />
      <div className="mx-auto max-w-4xl space-y-14 px-5 py-14">
        {CATS.map(([cat, label]) => {
          const items = all.filter(r => r.category === cat)
          if (!items.length) return null
          const years = [...new Set(items.map(r => r.year))].sort((a, b) => b - a)
          return (
            <section key={cat}>
              <h2 className="mb-5 border-b-2 border-teal pb-2 font-serif text-3xl text-maroon">{label}</h2>
              {years.map(y => (
                <div key={y} className="mb-6">
                  <h3 className="mb-2 text-sm font-semibold uppercase tracking-widest text-black/50">{y}</h3>
                  <ul className="divide-y divide-black/10 rounded-lg border border-black/10">
                    {items.filter(r => r.year === y).map(r => (
                      <li key={r.documentId}>
                        <a href={mediaUrl(r.file)} target="_blank" rel="noopener" className="group flex items-center gap-4 px-4 py-4 hover:bg-cream">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-maroon text-xs font-bold text-white">PDF</span>
                          <span className="flex-1"><span className="block font-medium group-hover:text-teal">{r.title}</span>{r.issue && <span className="text-sm text-black/50">{r.issue}</span>}</span>
                          <span className="text-sm text-black/50">{mb(r.file?.size)}</span>
                          <span className="text-teal">↓</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          )
        })}
        <Link href="/orations" className="block rounded-lg bg-cream p-6 font-serif text-xl text-maroon hover:bg-white hover:shadow">Orations &amp; awards →</Link>
      </div>
    </>
  )
}
