import PhotoWall from '@/components/PhotoWall'
import { PageHead, fmt } from '@/components/ui'
import { albumPhotos, getAlbums } from '@/lib/strapi'

export const metadata = { title: 'Gallery · CCP' }

export default async function Gallery() {
  const albums = await getAlbums()
  return (
    <>
      <PageHead title="Gallery" sub="Moments from sixty years of the College." />
      <div className="mx-auto max-w-6xl space-y-14 px-5 py-14">
        {albums.map(a => (
          <section key={a.slug}>
            <h2 className="font-serif text-2xl text-maroon">{a.title}</h2>
            <p className="mb-4 text-sm text-black/60">{fmt(a.date)} · {a.description}</p>
            <PhotoWall photos={albumPhotos([a])} bento={false} />
          </section>
        ))}
      </div>
    </>
  )
}
