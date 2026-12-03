import Image from 'next/image'

// Real CCP crest, cropped from the supplied logo (public/crest.png, 134px source, so ask CCP for the vector/hi-res).
export default function Logo({ className = 'h-10 w-10' }: { className?: string }) {
  return <Image src="/crest.png" alt="Ceylon College of Physicians crest" width={512} height={512} priority className={className} />
}
