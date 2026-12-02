import { Link, useParams } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'
import type { Page, Product } from '../types'
import { Badge, Img, Status, usd } from '../components/ui'

export default function ProductDetail() {
  const { slug = '' } = useParams()
  const r = useFetch<Page<Product>>(`/api/products?filters[slug][$eq]=${encodeURIComponent(slug)}&populate[image]=true&populate[category]=true`)
  const p = r.data?.data[0]
  return (
    <Status {...r} empty={!p} emptyText="Product not found.">
      {p && (
        <div className="space-y-6">
          <Link to="/products" className="text-sm text-accent hover:underline">← All products</Link>
          <div className="grid gap-10 md:grid-cols-2">
            <Img media={p.image} className="aspect-square w-full rounded-2xl" />
            <div className="space-y-4">
              <div className="flex gap-2">{p.category && <Badge>{p.category.name}</Badge>}{p.featured && <Badge tone="gray">★ Featured</Badge>}</div>
              <h1 className="text-4xl font-extrabold">{p.name}</h1>
              <p className="text-3xl font-bold text-accent">{usd.format(p.price)}</p>
              <p className="text-sm text-slate-500">SKU: {p.sku}</p>
              {p.inStock ? <Badge>In stock</Badge> : <Badge tone="red">Out of stock</Badge>}
              <p className="text-slate-700 leading-relaxed">{p.description}</p>
            </div>
          </div>
        </div>
      )}
    </Status>
  )
}
