import Link from 'next/link'
import { Body, Cover, PageHead } from '@/components/ui'
import { getCouncil, getPage } from '@/lib/strapi'

export const metadata = { title: 'About · CCP' }

const sections = [['who-we-are', 'Who we are'], ['history', 'Our history'], ['president-message', "President's message"]]

export default async function About() {
  const [pages, council] = await Promise.all([Promise.all(sections.map(([s]) => getPage(s))), getCouncil()])
  return (
    <>
      <PageHead title="About the College" sub="Who we are, and how we got here." />
      <div className="mx-auto max-w-3xl space-y-6 px-5 py-14">
        {sections.map(([slug, title], i) => pages[i] && (
          <section key={slug} className="space-y-4">
            <h2 className="font-serif text-3xl text-maroon">{title}</h2>
            {pages[i].heroImage && <Cover media={pages[i].heroImage} className="aspect-[16/9] rounded-lg" />}
            <Body body={pages[i].body} />
          </section>
        ))}
      </div>
      <div className="mx-auto flex max-w-3xl flex-wrap gap-3 px-5 pb-10">
        {[['Past Presidents', '/presidents'], ['Orations', '/orations'], ['Resources', '/resources']].map(([l, h]) => <Link key={h} href={h} className="rounded-full border border-teal px-5 py-2 text-sm font-semibold text-teal hover:bg-teal hover:text-white">{l} →</Link>)}
      </div>
      {council.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pb-16">
          <h2 className="mb-8 font-serif text-3xl text-maroon">Council</h2>
          <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
            {council.map(m => (
              <li key={m.name}>
                <Cover media={m.photo} className="aspect-square rounded-lg" />
                <p className="mt-3 font-semibold">{m.name}</p>
                <p className="text-sm text-black/60">{m.role}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
