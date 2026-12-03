import Image from 'next/image'
import { mediaUrl, type Media } from '@/lib/strapi'

export const fmt = (d?: string, o: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) =>
  d ? new Date(d).toLocaleDateString('en-GB', { timeZone: 'Asia/Colombo', ...o }) : ''

export function Cover({ media, className = 'aspect-[16/10]', priority }: { media?: Media | null; className?: string; priority?: boolean }) {
  const src = mediaUrl(media)
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-maroon to-maroon-dark ${className}`}>
      {src ? <Image src={src} alt={media?.alternativeText ?? ''} fill priority={priority} sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
        : <span className="absolute inset-0 flex items-center justify-center font-serif text-5xl text-white/25">CCP</span>}
    </div>
  )
}

export function PageHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <section className="bg-maroon text-white">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <h1 className="font-serif text-4xl sm:text-5xl">{title}</h1>
        {sub && <p className="mt-3 max-w-2xl text-white/80">{sub}</p>}
        <div className="mt-6 h-1 w-16 bg-teal" />
      </div>
    </section>
  )
}

// Strapi "blocks" or plain text -> paragraphs. ponytail: flattens inline formatting, upgrade to @strapi/blocks-react-renderer if rich text matters.
type Node = { type?: string; text?: string; children?: Node[] }
const text = (n: Node): string => n.text ?? (n.children ?? []).map(text).join('')
export function Body({ body }: { body: unknown }) {
  // The CMS stores rich text as HTML. Content is editor-authored in Strapi Admin (trusted); sanitize first if that ever changes.
  if (typeof body === 'string' && /<[a-z][\s\S]*>/i.test(body))
    return <div className="rich text-lg leading-relaxed" dangerouslySetInnerHTML={{ __html: body }} />
  const paras = typeof body === 'string' ? body.split('\n\n') : Array.isArray(body) ? (body as Node[]).map(text) : []
  return <div className="space-y-5 text-lg leading-relaxed">{paras.filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}</div>
}
