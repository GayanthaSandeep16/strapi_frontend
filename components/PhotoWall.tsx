'use client'
import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'

export interface Photo { src: string; alt?: string; caption?: string }

// Bento mosaic (first photo large) + keyboard-friendly lightbox.
const SPAN = ['col-span-2 row-span-2', '', '', '', ''] // one big photo left, 2x2 right (5 photos)
export default function PhotoWall({ photos, bento = true }: { photos: Photo[]; bento?: boolean }) {
  const [open, setOpen] = useState<number | null>(null)
  const n = photos.length
  const go = useCallback((d: number) => setOpen(i => (i === null ? i : (i + d + n) % n)), [n])
  useEffect(() => {
    if (open === null) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' ? setOpen(null) : e.key === 'ArrowRight' ? go(1) : e.key === 'ArrowLeft' ? go(-1) : 0
    addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [open, go])

  return (
    <>
      <div className={`grid grid-cols-2 gap-4 sm:grid-cols-4 ${bento ? 'sm:auto-rows-[220px]' : 'sm:auto-rows-[220px]'} auto-rows-[180px]`}>
        {photos.map((p, i) => (
          <button key={p.src + i} onClick={() => setOpen(i)} aria-label={`Open photo ${i + 1}`}
            className={`group relative overflow-hidden rounded-xl bg-maroon-dark ${bento ? SPAN[i % SPAN.length] : ''}`}>
            <Image src={p.src} alt={p.alt ?? ''} fill sizes="(min-width:640px) 25vw, 50vw" className="object-cover" />
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-4 py-3 text-left text-sm font-medium text-white">
              <span className="absolute inset-0 origin-left scale-x-0 bg-maroon/[.88] transition-transform duration-300 ease-out group-hover:scale-x-100" />
              <span className="relative truncate opacity-0 transition-opacity duration-300 group-hover:opacity-100">CCP highlights{p.caption && p.caption.toLowerCase() !== 'ccp highlights' ? ` · ${p.caption}` : ''}</span>
              <span className="relative shrink-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">View photo →</span>
            </span>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {open !== null && (
          <motion.div role="dialog" aria-modal aria-label="Photo viewer" className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div key={open} className="relative h-full max-h-[85vh] w-full max-w-5xl" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
              <Image src={photos[open].src} alt={photos[open].alt ?? ''} fill sizes="100vw" className="object-contain" priority />
            </motion.div>
            <button aria-label="Close" onClick={() => setOpen(null)} className="absolute right-5 top-5 text-3xl text-white/80 hover:text-white">×</button>
            {n > 1 && <>
              <button aria-label="Previous" onClick={e => { e.stopPropagation(); go(-1) }} className="absolute left-4 text-4xl text-white/80 hover:text-white">‹</button>
              <button aria-label="Next" onClick={e => { e.stopPropagation(); go(1) }} className="absolute right-4 text-4xl text-white/80 hover:text-white">›</button>
            </>}
            <p className="absolute bottom-5 text-sm text-white/70">{open + 1} / {n}{photos[open].caption ? ` · ${photos[open].caption}` : ''}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
