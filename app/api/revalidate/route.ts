import { revalidatePath } from 'next/cache'

// Strapi webhook target: POST /api/revalidate?secret=... on publish/update, so edits show instantly instead of after the 60s cache.
export async function POST(req: Request) {
  if (new URL(req.url).searchParams.get('secret') !== process.env.REVALIDATE_SECRET) return new Response('forbidden', { status: 403 })
  revalidatePath('/', 'layout')
  return Response.json({ revalidated: true })
}
