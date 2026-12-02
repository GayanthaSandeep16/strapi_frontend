# Strapi Showcase

Small React + Vite + TypeScript + Tailwind front end for a Strapi 5 CMS.

## Run
```
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
```
Config in `.env`: `VITE_STRAPI_URL=http://localhost:1337` (Strapi must be running; read endpoints must be public).

## Pages → endpoints
| Page | Endpoint |
|---|---|
| `/` | `/api/articles` and `/api/products` (`filters[featured]`) |
| `/articles` | `/api/articles` (search, category, tag, pagination), `/api/categories`, `/api/tags` |
| `/articles/:slug` | `/api/articles?filters[slug][$eq]=…&populate… |
| `/products` | `/api/products` (category filter), `/api/categories` |
| `/products/:slug` | `/api/products?filters[slug][$eq]=…` |
| footer | `meta.pagination.total` of articles and products |
