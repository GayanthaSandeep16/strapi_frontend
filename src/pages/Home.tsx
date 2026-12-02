import { Link } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'
import type { Article, Page, Product } from '../types'
import { ArticleCard, Grid, Heading, ProductCard, Status } from '../components/ui'

export default function Home() {
  const a = useFetch<Page<Article>>('/api/articles?populate[coverImage]=true&populate[author]=true&populate[category]=true&filters[featured][$eq]=true&sort=publishedDate:desc&pagination[pageSize]=3')
  const p = useFetch<Page<Product>>('/api/products?populate[image]=true&populate[category]=true&filters[featured][$eq]=true&pagination[pageSize]=4')
  return (
    <div className="space-y-16">
      <section className="rounded-3xl bg-gradient-to-br from-accent to-indigo-500 text-white px-8 py-16 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold">Strapi Showcase</h1>
        <p className="mt-4 text-white/80 max-w-xl mx-auto">A tiny React front end for a headless Strapi 5 CMS.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/articles" className="rounded-full bg-white text-accent px-5 py-2 font-medium hover:bg-slate-100">Browse articles</Link>
          <Link to="/products" className="rounded-full border border-white/60 px-5 py-2 font-medium hover:bg-white/10">Browse products</Link>
        </div>
      </section>
      <section>
        <Heading to="/articles" cta="All articles">Featured articles</Heading>
        <Status {...a} empty={a.data?.data.length === 0} emptyText="No featured articles.">
          <Grid>{a.data?.data.map((x) => <ArticleCard key={x.documentId} a={x} />)}</Grid>
        </Status>
      </section>
      <section>
        <Heading to="/products" cta="All products">Featured products</Heading>
        <Status {...p} empty={p.data?.data.length === 0} emptyText="No featured products.">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{p.data?.data.map((x) => <ProductCard key={x.documentId} p={x} />)}</div>
        </Status>
      </section>
    </div>
  )
}
