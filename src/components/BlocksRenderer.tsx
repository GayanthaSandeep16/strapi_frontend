import type { ReactNode } from 'react'
import type { Block, Inline } from '../types'

function inline(nodes: Inline[]): ReactNode {
  return nodes.map((n, i) => {
    if (n.type === 'link') return <a key={i} href={n.url} className="text-accent underline">{inline(n.children)}</a>
    let el: ReactNode = n.text
    if (n.code) el = <code className="rounded bg-slate-100 px-1 py-0.5 text-sm">{el}</code>
    if (n.bold) el = <strong>{el}</strong>
    if (n.italic) el = <em>{el}</em>
    if (n.underline) el = <u>{el}</u>
    if (n.strikethrough) el = <s>{el}</s>
    return <span key={i}>{el}</span>
  })
}

const sizes = ['', 'text-4xl', 'text-3xl', 'text-2xl', 'text-xl', 'text-lg', 'text-base']

export default function BlocksRenderer({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5 leading-relaxed text-lg">
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'heading': {
            const H = `h${b.level}` as 'h1'
            return <H key={i} className={`${sizes[b.level]} font-bold pt-3`}>{inline(b.children)}</H>
          }
          case 'paragraph': return <p key={i}>{inline(b.children)}</p>
          case 'quote': return <blockquote key={i} className="border-l-4 border-accent pl-4 italic text-slate-600">{inline(b.children)}</blockquote>
          case 'code': return <pre key={i} className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100"><code>{inline(b.children)}</code></pre>
          case 'list': {
            const L = b.format === 'ordered' ? 'ol' : 'ul'
            return <L key={i} className={`pl-6 space-y-1 ${b.format === 'ordered' ? 'list-decimal' : 'list-disc'}`}>
              {b.children.map((li, j) => <li key={j}>{inline(li.children)}</li>)}
            </L>
          }
          default: return null
        }
      })}
    </div>
  )
}
