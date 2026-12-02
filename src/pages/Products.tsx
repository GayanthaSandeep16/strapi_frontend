import { useSearchParams } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'
import type { Category, Page, Product } from '../types'
import { Grid, ProductCard, Status } from '../components/ui'

export default function Products() {
  const [sp, setSp] = useSearchParams()
  const category = sp.get('category') ?? ''
  let path = '/api/products?populate[image]=true&populate[category]=true&pagination[pageSize]=24'
  if (category) path += `&filters[category][slug][$eq]=${encodeURIComponent(category)}`
  const prods = useFetch<Page<Product>>(path)
  const cats = useFetch<Page<Category>>('/api/categories')
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Products</h1>
        <select value={category} onChange={(e) => setSp(e.target.value ? { category: e.target.value } : {})}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2">
          <option value="">All categories</option>
          {cats.data?.data.map((c) => <option key={c.documentId} value={c.slug}>{c.name}</option>)}
        </select>
      </div>
      <Status {...prods} empty={prods.data?.data.length === 0} emptyText="No products found.">
        <Grid>{prods.data?.data.map((p) => <ProductCard key={p.documentId} p={p} />)}</Grid>
      </Status>
    </div>
  )
}
