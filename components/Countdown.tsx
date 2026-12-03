'use client'
import { useEffect, useState } from 'react'
import { ANNIVERSARY } from '@/lib/config'

const target = new Date(ANNIVERSARY).getTime()

export default function Countdown() {
  const [now, setNow] = useState<number | null>(null) // null until mounted: avoids SSR/client mismatch
  useEffect(() => {
    setNow(Date.now())
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])

  const left = Math.max(0, target - (now ?? target))
  const parts = [
    ['Days', Math.floor(left / 864e5)],
    ['Hours', Math.floor(left / 36e5) % 24],
    ['Minutes', Math.floor(left / 6e4) % 60],
    ['Seconds', Math.floor(left / 1e3) % 60],
  ] as const

  if (now !== null && left === 0) return <p className="font-serif text-3xl text-maroon">Celebrating 60 years today</p>
  return (
    <div role="timer" aria-label="Time until the 60th anniversary" className="grid grid-cols-4 divide-x divide-black/10">
      {parts.map(([label, v]) => (
        <div key={label} className="px-2 text-center sm:px-6">
          <div className="font-serif text-4xl font-medium tabular-nums text-maroon sm:text-5xl">{now === null ? '--' : String(v).padStart(2, '0')}</div>
          <div className="mt-1 text-sm text-black/60">{label}</div>
        </div>
      ))}
    </div>
  )
}
