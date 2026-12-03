import { PageHead } from '@/components/ui'
import { getSettings } from '@/lib/strapi'

export const metadata = { title: 'Contact · CCP' }

export default async function Contact() {
  const s = await getSettings()
  return (
    <>
      <PageHead title="Contact us" />
      <div className="mx-auto max-w-3xl space-y-3 px-5 py-14 text-lg">
        <p className="font-serif text-2xl text-maroon">{s.siteName ?? 'Ceylon College of Physicians'}</p>
        {s.address && <p>{s.address}</p>}
        {s.phone && <p>{s.phone}</p>}
        {s.contactEmail && <p><a className="text-teal underline" href={`mailto:${s.contactEmail}`}>{s.contactEmail}</a></p>}
        {s.socialLinks && <p className="flex gap-5 pt-2 text-base">{Object.entries(s.socialLinks).map(([k, v]) => <a key={k} href={v} className="capitalize text-teal underline">{k}</a>)}</p>}
        <iframe title="Map" loading="lazy" className="mt-8 h-80 w-full rounded-lg border-0" src={`https://maps.google.com/maps?q=${encodeURIComponent('Postgraduate Institute of Medicine, Rodney Street, Colombo 08')}&output=embed`} />
      </div>
    </>
  )
}
