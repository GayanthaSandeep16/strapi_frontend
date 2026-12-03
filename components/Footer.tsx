import Link from 'next/link'
import { getSettings } from '@/lib/strapi'

export default async function Footer() {
  const s = await getSettings()
  return (
    <footer className="bg-maroon-dark text-white/80">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
        <div>
          <p className="font-serif text-xl text-white">Ceylon College of Physicians</p>
          <p className="mt-2 text-sm">The premier professional body for specialists in internal medicine in Sri Lanka. Est. 1967.</p>
        </div>
        <div className="text-sm">
          <p className="mb-2 font-semibold text-white">Visit</p>
          <p>{s.address ?? 'Colombo, Sri Lanka'}</p>{s.phone && <p className="mt-1">{s.phone}</p>}
        </div>
        <div className="text-sm">
          <p className="mb-2 font-semibold text-white">Explore</p>
          <ul className="space-y-1">
            {[['About', '/about'], ['News', '/news'], ['Events', '/events'], ['Gallery', '/gallery']].map(([l, h]) => <li key={h}><Link href={h} className="hover:text-white">{l}</Link></li>)}
            {[['Resources', '/resources'], ['Orations', '/orations'], ['Past Presidents', '/presidents']].map(([l, h]) => <li key={h}><Link href={h} className="hover:text-white">{l}</Link></li>)}
            {Object.entries(s.socialLinks ?? {}).map(([k, v]) => <li key={k}><a href={v} className="capitalize hover:text-white">{k}</a></li>)}
            <li><a href="https://platform.ccp.lk" className="hover:text-white">Member login</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">Proposal demo · not the official site</div>
    </footer>
  )
}
