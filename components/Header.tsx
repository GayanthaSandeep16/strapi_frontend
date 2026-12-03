import Link from 'next/link'
import Logo from './Logo'

const nav = [['About', '/about'], ['News', '/news'], ['Events', '/events'], ['Resources', '/resources'], ['Gallery', '/gallery'], ['Contact', '/contact']]

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href="/" className="flex items-center gap-3 text-maroon">
          <Logo className="h-12 w-12" />
          <span className="font-serif leading-tight"><span className="block text-lg font-bold">Ceylon College</span><span className="block text-sm">of Physicians</span></span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {nav.map(([l, h]) => <Link key={h} href={h} className="text-sm font-medium hover:text-teal">{l}</Link>)}
          <a href="https://platform.ccp.lk" className="rounded bg-teal px-4 py-2 text-sm font-semibold text-white hover:bg-teal-dark">Member login</a>
        </nav>
        {/* native <details> = no JS menu */}
        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded border border-maroon/30 px-3 py-2 text-sm text-maroon">Menu</summary>
          <div className="absolute right-0 mt-2 flex w-48 flex-col rounded-lg border border-black/10 bg-white p-2 shadow-lg">
            {nav.map(([l, h]) => <Link key={h} href={h} className="rounded px-3 py-2 hover:bg-cream">{l}</Link>)}
            <a href="https://platform.ccp.lk" className="rounded px-3 py-2 font-semibold text-teal">Member login</a>
          </div>
        </details>
      </div>
    </header>
  )
}
