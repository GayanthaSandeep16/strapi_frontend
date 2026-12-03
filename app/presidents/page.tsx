import Reveal from '@/components/Reveal'
import { Cover, PageHead } from '@/components/ui'
import { getPresidents } from '@/lib/strapi'

export const metadata = { title: 'Past Presidents · CCP' }

export default async function Presidents() {
  const list = await getPresidents()
  return (
    <>
      <PageHead title="Past Presidents" sub="Sixty years of leadership, 1967 – 2027." />
      <ol className="relative mx-auto max-w-3xl px-5 py-14 before:absolute before:bottom-14 before:left-[3.25rem] before:top-14 before:w-px before:bg-teal/40 sm:before:left-[4.25rem]">
        {list.map(p => (
          <li key={p.documentId} className="relative mb-8 flex items-center gap-5">
            <Reveal className="flex w-full items-center gap-5">
              <span className="z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-maroon font-serif text-sm font-bold text-white ring-4 ring-white sm:h-16 sm:w-16 sm:text-base">{p.year}</span>
              <div className="flex flex-1 items-center gap-4 rounded-lg border border-black/10 p-4">
                <Cover media={p.photo} className="h-16 w-16 shrink-0 rounded-full" />
                <div><p className="font-serif text-xl">{p.name}</p>{p.bio && <p className="text-sm text-black/60">{p.bio}</p>}</div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </>
  )
}
