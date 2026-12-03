import Image from 'next/image'
import Link from 'next/link'
import Countdown from '@/components/Countdown'
import Mark60 from '@/components/Mark60'
import Reveal from '@/components/Reveal'
import PhotoWall from '@/components/PhotoWall'
import { Cover, fmt } from '@/components/ui'
import { ANNIVERSARY, REGISTER_URL } from '@/lib/config'
import { albumPhotos, getAlbums, getEvents, getNews } from '@/lib/strapi'


const H2 = 'font-serif text-3xl font-medium leading-tight text-maroon sm:text-4xl'
const WISHES = [
  { name: 'Dr. Harini', role: 'Prime Minister of Sri Lanka', quote: 'Sixty years of service to internal medicine is a proud milestone for our nation. My warmest congratulations to every member of the College.' },
  { name: 'Dr. K. Fernando', role: 'Minister of Health, Sri Lanka', quote: 'The Ceylon College of Physicians has shaped generations of clinicians. I wish you many more years of excellence and care.' },
  { name: 'Prof. S. Wickramasinghe', role: 'Director General of Health Services', quote: 'Your commitment to education and patient care strengthens our entire health system. Congratulations on this diamond anniversary.' },
  { name: 'Prof. J. Whitfield', role: 'President, Royal College of Physicians, London', quote: 'We value our long friendship with the Ceylon College of Physicians and look forward to many more years of collaboration.' },
  { name: 'Prof. R. Nair', role: 'Professor of Medicine, overseas university', quote: 'It has been an honour to work with your Fellows. Best wishes on sixty years of advancing medicine in Sri Lanka.' },
]
const LINK = 'text-sm font-medium text-teal hover:text-teal-dark'

export default async function Home() {
  const [news, events, albums] = await Promise.all([getNews(), getEvents(), getAlbums()])
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[calc(100svh-12rem)] items-center overflow-hidden bg-cream">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[70%]" aria-hidden>
          <Image src="/hero-building.jpg" alt="" fill priority sizes="70vw" className="object-cover opacity-35 sepia-[.35]" />
          <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-cream/40" />
        </div>
        {/* bottom-right maroon wave with champagne ribbon, as in the approved design */}
        <svg viewBox="0 0 800 330" preserveAspectRatio="none" className="pointer-events-none absolute bottom-0 right-0 h-[230px] w-[85%] lg:h-[340px] lg:w-[52%]" aria-hidden>
          <defs>
            <linearGradient id="wm" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#5a0310" /><stop offset="1" stopColor="#7e0516" /></linearGradient>
            <linearGradient id="wr" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#f6ead3" stopOpacity="0" /><stop offset=".45" stopColor="#e7cf9f" /><stop offset="1" stopColor="#c9a24d" /></linearGradient>
          </defs>
          <path d="M40 330C330 322 650 225 800 0" fill="none" stroke="#c9a24d" strokeWidth="1.5" opacity=".5" />
          <path d="M120 330C380 322 640 250 800 24L800 84C650 272 400 335 120 330Z" fill="url(#wr)" />
          <path d="M220 330C460 326 660 292 800 104L800 330Z" fill="url(#wm)" />
          <path d="M220 330C460 326 660 292 800 104" fill="none" stroke="#e7cf9f" strokeWidth="2" opacity=".8" />
        </svg>
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-32 pt-16 lg:grid-cols-[1.1fr_1fr] lg:pb-40 lg:pt-24">
          <div>
            <h1 className="font-serif text-5xl font-medium leading-[1.1] text-balance text-black/85 sm:text-6xl">Sixty years of <span className="text-maroon">advancing internal medicine</span> in Sri Lanka</h1>
            <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-black/70">Join the Ceylon College of Physicians as we celebrate sixty years of medical excellence, education and better healthcare for all.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={REGISTER_URL} className="rounded-full bg-teal px-8 py-3 font-medium text-white hover:bg-teal-dark">Become a member</a>
              <Link href="/about" className="rounded-full border border-maroon px-8 py-3 font-medium text-maroon hover:bg-maroon hover:text-white">Read our story</Link>
            </div>
          </div>
          <Mark60 />
        </div>
      </section>

      {/* Countdown, overlapping the hero edge */}
      <div className="relative z-10 mx-auto -mt-20 max-w-6xl px-5">
        <div className="grid items-center gap-6 rounded-2xl border border-black/10 bg-white p-6 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.18)] lg:grid-cols-[1fr_1.5fr] lg:p-8">
          <div>
            <h2 className="font-serif text-2xl font-medium text-maroon">Counting down to our 60th anniversary</h2>
            <p className="mt-1 text-sm text-black/60">{fmt(ANNIVERSARY)} · Colombo</p>
          </div>
          <Countdown />
        </div>
      </div>

      {/* Wishes */}
      <section className="mx-auto max-w-6xl px-5 pt-24">
        <h2 className={H2}>Wishes for our 60th year</h2>
        <p className="mt-2 max-w-[60ch] text-black/60">Messages from leaders in government, medicine and education, at home and abroad.</p>
        {/* Endless marquee: the list is rendered twice and the track slides by exactly one copy. Pauses on hover. */}
        <div className="group mt-10 overflow-hidden motion-reduce:overflow-x-auto">
          <div className="flex w-max animate-[marquee_50s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
            {[0, 1].map(copy => WISHES.map(w => (
              <figure key={copy + w.name} aria-hidden={copy === 1} className="mr-6 flex w-[85vw] max-w-sm shrink-0 flex-col overflow-hidden rounded-2xl border border-black/10 bg-white">
                <div className="flex-1 p-6">
                  <span className="font-serif text-5xl leading-none text-maroon/30" aria-hidden>“</span>
                  <blockquote className="mt-2 text-lg leading-relaxed text-black/75">{w.quote}</blockquote>
                </div>
                <figcaption className="bg-maroon px-6 py-4 text-white">
                  <p className="font-serif text-lg font-medium">{w.name}</p>
                  <p className="text-sm text-white/80">{w.role}</p>
                </figcaption>
              </figure>
            )))}
          </div>
        </div>
      </section>

      {/* News */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="mb-10 flex items-end justify-between gap-4"><h2 className={H2}>Latest news</h2><Link href="/news" className={LINK}>All news →</Link></div>
        <div className="grid gap-6 lg:grid-cols-5">
          {news[0] && (
            <Reveal className="lg:col-span-3">
              <Link href={`/news/${news[0].slug}`} className="group relative block h-full min-h-[420px] overflow-hidden rounded-2xl bg-maroon-dark">
                <div className="absolute inset-0"><Cover media={news[0].coverImage} className="h-full w-full" priority /></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:px-8">
                  <span className="absolute inset-0 origin-left scale-x-0 bg-maroon/[.88] transition-transform duration-300 ease-out group-hover:scale-x-100" />
                  <div className="relative">
                  <p className="text-sm text-white/80">{fmt(news[0].publishedDate)}</p>
                  <h3 className="mt-1 max-w-[32ch] font-serif text-2xl font-medium leading-tight sm:text-3xl">{news[0].title}</h3>
                  <span className="mt-3 inline-block text-sm font-medium">Read story →</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          )}
          <div className="grid gap-6 lg:col-span-2">
            {news.slice(1, 4).map((n, i) => (
              <Reveal key={n.slug} delay={0.1 + i * 0.1}>
                <Link href={`/news/${n.slug}`} className="group flex gap-4 rounded-2xl border border-black/10 bg-white p-3 transition-colors duration-200 hover:border-teal">
                  <Cover media={n.coverImage} className="aspect-square w-28 shrink-0 rounded-xl sm:w-32" />
                  <div className="py-1"><p className="text-sm text-black/60">{fmt(n.publishedDate)}</p>
                    <h3 className="mt-1 font-serif text-lg font-medium leading-snug group-hover:text-maroon">{n.title}</h3></div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <div className="mb-10 flex items-end justify-between gap-4"><h2 className={H2}>Upcoming events</h2><Link href="/events" className={LINK}>All events →</Link></div>
          <ul className="divide-y divide-black/10 border-y border-black/10">
            {events.slice(0, 4).map((e, i) => (
              <Reveal key={e.slug} delay={i * 0.05}>
                <li className="grid items-center gap-x-8 gap-y-1 py-6 sm:grid-cols-[7rem_1fr_auto]">
                  <div className="font-serif text-2xl font-medium text-maroon">{fmt(e.startDate, { day: 'numeric', month: 'short' })}<span className="ml-2 text-sm font-normal text-black/50">{fmt(e.startDate, { year: 'numeric' })}</span></div>
                  <div><h3 className="font-serif text-xl font-medium">{e.title}</h3><p className="text-sm text-black/60">{e.venue}</p></div>
                  <a href={e.registrationUrl ?? REGISTER_URL} className="text-sm font-medium text-teal hover:text-teal-dark">Register →</a>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Gallery */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="mb-10 flex items-end justify-between gap-4"><h2 className={H2}>From the gallery</h2><Link href="/gallery" className={LINK}>Full gallery →</Link></div>
        <Reveal><PhotoWall photos={albumPhotos(albums).slice(0, 5)} /></Reveal>
      </section>

      {/* CTA: repeats the hero action */}
      <section className="bg-maroon text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-20 md:flex-row md:items-center">
          <div>
            <h2 className="font-serif text-3xl font-medium leading-tight sm:text-4xl">Be part of the next sixty years</h2>
            <p className="mt-3 max-w-[55ch] text-white/75">Membership and Fellowship are open to physicians across Sri Lanka and overseas.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href={REGISTER_URL} className="rounded-full bg-white px-8 py-3 font-medium text-maroon hover:bg-cream">Become a member</a>
            <a href="https://platform.ccp.lk" className="rounded-full border border-white/50 px-8 py-3 font-medium hover:bg-white/10">Member login</a>
          </div>
        </div>
      </section>
    </>
  )
}
