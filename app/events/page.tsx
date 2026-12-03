import Link from 'next/link'
import { PageHead, fmt } from '@/components/ui'
import { getEvents } from '@/lib/strapi'
import { REGISTER_URL } from '@/lib/config'

export const metadata = { title: 'Events · CCP' }

export default async function Events({ searchParams }: { searchParams: Promise<{ series?: string }> }) {
  const { series } = await searchParams
  const all = await getEvents()
  const seriesList = [...new Set(all.map(e => e.series).filter(Boolean))] as string[]
  const events = series ? all.filter(e => e.series === series) : all
  const chip = (on: boolean) => `rounded-full border px-4 py-1.5 text-sm ${on ? 'border-teal bg-teal text-white' : 'border-black/15 hover:border-teal hover:text-teal'}`
  return (
    <>
      <PageHead title="Events" sub="Lectures, forums and academic sessions, with dates." />
      <div className="mx-auto max-w-4xl space-y-4 px-5 py-14">
        {seriesList.length > 1 && (
          <div className="flex flex-wrap gap-2 pb-2">
            <Link href="/events" className={chip(!series)}>All</Link>
            {seriesList.map(x => <Link key={x} href={`/events?series=${encodeURIComponent(x)}`} className={chip(series === x)}>{x}</Link>)}
          </div>
        )}
        {events.map(e => (
          <div key={e.slug} className="flex gap-5 rounded-lg border border-black/10 p-5">
            <div className="h-fit w-20 shrink-0 rounded bg-maroon py-3 text-center text-white"><div className="font-serif text-3xl">{fmt(e.startDate, { day: 'numeric' })}</div><div className="text-xs uppercase">{fmt(e.startDate, { month: 'short', year: 'numeric' })}</div></div>
            <div className="flex-1">
              {e.series && <p className="text-xs uppercase tracking-wider text-teal">{e.series}</p>}
              <h2 className="font-serif text-2xl">{e.title}</h2>
              <p className="text-sm text-black/60">{new Date(e.startDate).toLocaleTimeString('en-GB', { timeZone: 'Asia/Colombo', hour: '2-digit', minute: '2-digit' })} · {e.venue}</p>
              <p className="mt-2">{e.description}</p>
              <a href={e.registrationUrl ?? REGISTER_URL} className="mt-3 inline-block rounded bg-teal px-4 py-2 text-sm font-semibold text-white hover:bg-teal-dark">Register</a>
            </div>
          </div>
        ))}
        {!events.length && <p>No upcoming events.</p>}
      </div>
    </>
  )
}
