import Image from 'next/image'

// "60 Years" anniversary mark: vector trace of the approved homepage design (public/mark-60.svg), wordmark set in type.
export default function Mark60() {
  return (
    <div className="mx-auto w-full max-w-[520px] text-center">
      <Image src="/mark-60.svg" alt="60 Years" width={1684} height={887} priority sizes="(min-width:1024px) 500px, 90vw" className="w-full drop-shadow-[0_18px_30px_rgba(123,30,46,0.18)]" />
      <p className="mt-6 whitespace-nowrap font-serif text-[13px] uppercase tracking-[0.2em] text-black/80 sm:text-lg sm:tracking-[0.24em]">Ceylon College of Physicians</p>
      <p className="mt-3 flex items-center gap-4 font-serif text-sm uppercase tracking-[0.4em] text-black/70"><span className="h-px flex-1 bg-black/25" />Sri Lanka<span className="h-px flex-1 bg-black/25" /></p>
    </div>
  )
}
