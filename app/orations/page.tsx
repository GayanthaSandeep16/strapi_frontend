import { PageHead } from '@/components/ui'
import { getOrations } from '@/lib/strapi'

export const metadata = { title: 'Orations · CCP' }

export default async function Orations() {
  const orations = await getOrations()
  return (
    <>
      <PageHead title="Orations" sub="Memorial and named orations delivered at the College." />
      <div className="mx-auto max-w-5xl space-y-14 px-5 py-14">
        {orations.map(o => (
          <section key={o.slug}>
            <h2 className="font-serif text-3xl text-maroon">{o.name}</h2>
            <p className="mt-2 max-w-3xl text-black/70">{o.description}</p>
            <div className="mt-5 overflow-x-auto rounded-lg border border-black/10">
              <table className="w-full text-left text-sm">
                <thead className="bg-maroon text-white"><tr><th className="px-4 py-3">Year</th><th className="px-4 py-3">Topic</th><th className="px-4 py-3">Orator</th></tr></thead>
                <tbody className="divide-y divide-black/10">
                  {[...(o.recipients ?? [])].sort((a, b) => b.year - a.year).map(r => (
                    <tr key={r.year} className="hover:bg-cream"><td className="px-4 py-3 font-semibold text-teal">{r.year}</td><td className="px-4 py-3">{r.topic}</td><td className="px-4 py-3 whitespace-nowrap">{r.orator}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
        {!orations.length && <p>No orations yet.</p>}
      </div>
    </>
  )
}
