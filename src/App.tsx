import { Link, NavLink, Route, Routes } from 'react-router-dom'
import { useFetch } from './hooks/useFetch'
import type { Page } from './types'
import Home from './pages/Home'
import Articles from './pages/Articles'
import ArticleDetail from './pages/ArticleDetail'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'

const link = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-1.5 rounded-full text-sm font-medium transition ${isActive ? 'bg-accent text-white' : 'text-slate-600 hover:bg-slate-100'}`

function Footer() {
  const a = useFetch<Page<unknown>>('/api/articles?pagination[pageSize]=1')
  const p = useFetch<Page<unknown>>('/api/products?pagination[pageSize]=1')
  const n = (r: typeof a) => r.data?.meta.pagination.total ?? '–'
  return (
    <footer className="mt-20 border-t border-slate-200 py-8 text-center text-sm text-slate-500">
      Content served from Strapi 5 · {n(a)} articles · {n(p)} products
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-slate-200">
        <nav className="mx-auto max-w-6xl px-4 h-14 flex items-center gap-2">
          <Link to="/" className="font-bold text-lg mr-4">Strapi<span className="text-accent">Showcase</span></Link>
          <NavLink to="/" end className={link}>Home</NavLink>
          <NavLink to="/articles" className={link}>Articles</NavLink>
          <NavLink to="/products" className={link}>Products</NavLink>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-6xl px-4 py-10 flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/articles/:slug" element={<ArticleDetail />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="*" element={<p className="text-center py-20 text-slate-500">Page not found.</p>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
