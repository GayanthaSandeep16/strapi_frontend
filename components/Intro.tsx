'use client'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from './Logo'

// Logo-reveal: ring draws in, CCP fades up, "60" scales in, then overlay lifts. Once per session, skippable.
export default function Intro() {
  const [show, setShow] = useState(false)
  // flag is set on finish, not on start: React strict mode re-runs the effect and would otherwise cancel the timer
  const done = () => { sessionStorage.setItem('intro', '1'); setShow(false) }
  useEffect(() => {
    const skip = sessionStorage.getItem('intro') || matchMedia('(prefers-reduced-motion: reduce)').matches
    if (skip) return
    setShow(true)
    const t = setTimeout(done, 4200)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-maroon-dark text-white"
          exit={{ y: '-100%' }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="relative h-56 w-56">
            <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden>
              <motion.circle cx="50" cy="50" r="46" fill="none" stroke="#1b5771" strokeWidth="2.5" strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, ease: 'easeInOut' }} />
              <motion.circle cx="50" cy="50" r="38" fill="none" stroke="white" strokeWidth="1" opacity={0.5}
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, delay: 0.3, ease: 'easeInOut' }} />
            </svg>
            <motion.div className="absolute inset-0 flex flex-col items-center justify-center font-serif"
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.7 }}>
              <span className="flex h-44 w-44 items-center justify-center rounded-full bg-white"><Logo className="h-40 w-40" /></span>
            </motion.div>
          </div>
          <motion.div className="mt-8 text-center" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2, duration: 0.8 }}>
            <div className="font-serif text-6xl font-bold">60 <span className="text-3xl font-normal">years</span></div>
            <div className="mt-2 text-sm uppercase tracking-[0.3em] text-white/70">Ceylon College of Physicians · 1967 – 2027</div>
          </motion.div>
          <button onClick={done} className="absolute bottom-8 right-8 text-sm text-white/70 underline-offset-4 hover:text-white hover:underline">Skip intro</button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
