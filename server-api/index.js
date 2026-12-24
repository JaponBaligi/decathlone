import express from 'express'
import cors from 'cors'
import {
  banners,
  brands,
  campaigns,
  categories,
  cmsPages,
  dealsFacets,
  home,
  productBySlug,
  products,
  sports,
  stores,
} from './lib/store.js'
import { mapped, buildFilters, filterProducts, paginate, sortProducts } from './lib/query.js'
import { localImageUrl } from './lib/money.js'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors({ origin: true }))
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'decathlon-clone-api' })
})

app.get('/api/catalog/products', (req, res) => {
  const filtered = sortProducts(filterProducts(req.query), req.query.sort)
  res.json(paginate(filtered, req.query.page, req.query.pageSize))
})

app.get('/api/catalog/products/:slug', (req, res) => {
  const product = productBySlug.get(req.params.slug)
  if (!product) return res.status(404).json({ error: 'Ürün bulunamadı.' })
  const related = products
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, 8)
    .map(mapped)
  res.json({
    ...mapped(product),
    variants: product.variants,
    images: (product.images || []).map((img) => ({ ...img, url: localImageUrl(img.url) })),
    related,
    colors: [...new Set(product.variants.map((v) => v.color))],
    sizes: [...new Set(product.variants.map((v) => v.size))],
  })
})

app.get('/api/catalog/filters', (req, res) => {
  const filtered = filterProducts(req.query)
  if (req.query.deal === '1' || req.query.deal === 'true') {
    const pick = (list, { uniqueSlug = false } = {}) => {
      const rows = list || []
      const collisions = uniqueSlug
        ? rows.reduce((m, x) => m.set(x.slug, (m.get(x.slug) || 0) + 1), new Map())
        : null
      return rows.map((x) => ({
        slug: uniqueSlug && collisions.get(x.slug) > 1 && x.id != null ? `${x.slug}#${x.id}` : x.slug,
        name: x.name,
        count: x.count,
      }))
    }
    return res.json({
      brands: pick(dealsFacets.brands),
      genders: pick(dealsFacets.genders),
      colors: pick(dealsFacets.colors),
      sports: pick(dealsFacets.sports, { uniqueSlug: true }),
      sizes: pick(dealsFacets.sizes),
      categories: pick(dealsFacets.natures),
      price: dealsFacets.price || buildFilters(filtered).price,
    })
  }
  res.json(buildFilters(filtered))
})

app.get('/api/catalog/categories', (_req, res) => {
  const byParent = new Map()
  for (const row of categories) {
    const key = row.parentId ?? 0
    if (!byParent.has(key)) byParent.set(key, [])
    byParent.get(key).push(row)
  }
  const tree = (byParent.get(0) || []).map((parent) => ({
    id: parent.id,
    slug: parent.slug,
    name: parent.name,
    gender: parent.gender,
    children: (byParent.get(parent.id) || []).map((c) => ({
      id: c.id,
      slug: c.slug,
      name: c.name,
      gender: c.gender,
    })),
  }))
  res.json(tree)
})

app.get('/api/catalog/sports', (_req, res) => {
  res.json(sports.map(({ slug, name }) => ({ slug, name })).sort((a, b) => a.name.localeCompare(b.name, 'tr')))
})

app.get('/api/catalog/brands', (_req, res) => {
  res.json(brands.map(({ slug, name }) => ({ slug, name })).sort((a, b) => a.name.localeCompare(b.name, 'tr')))
})

app.get('/api/catalog/brands/:slug', (req, res) => {
  const brand = brands.find((b) => b.slug === req.params.slug)
  if (!brand) return res.status(404).json({ error: 'Marka bulunamadı.' })
  const items = products.filter((p) => p.brandId === brand.id)
  res.json({
    ...brand,
    productCount: items.length,
    products: items.slice(0, 24).map(mapped),
  })
})

app.get('/api/catalog/search/suggestions', (req, res) => {
  const q = String(req.query.q || '').trim()
  if (!q) return res.json({ products: [], brands: [], categories: [] })
  const matched = filterProducts({ q }).slice(0, 8).map(mapped)
  const brandHits = brands.filter((b) => b.name.toLocaleLowerCase('tr-TR').includes(q.toLocaleLowerCase('tr-TR'))).slice(0, 5)
  const categoryHits = categories
    .filter((c) => c.name.toLocaleLowerCase('tr-TR').includes(q.toLocaleLowerCase('tr-TR')))
    .slice(0, 5)
    .map(({ slug, name }) => ({ slug, name }))
  res.json({ products: matched, brands: brandHits, categories: categoryHits })
})

app.get('/api/catalog/home', (_req, res) => {
  const bySlug = (slugs) => slugs.map((slug) => productBySlug.get(slug)).filter(Boolean).map(mapped)
  res.json({
    sections: [
      { id: 'popular', title: 'Popüler Ürünler', products: bySlug(home.popularSlugs) },
      { id: 'featured', title: 'Sizin İçin Seçtiklerimiz', products: bySlug(home.featuredSlugs) },
      { id: 'layered', title: 'Katmanlı Giyim', products: bySlug(home.layeredSlugs) },
    ],
    services: home.services,
  })
})

app.get('/api/catalog/campaigns', (_req, res) => {
  res.json(campaigns)
})

app.get('/api/catalog/campaigns/:slug', (req, res) => {
  const campaign = campaigns.find((c) => c.slug === req.params.slug)
  if (!campaign) return res.status(404).json({ error: 'Kampanya bulunamadı.' })
  res.json(campaign)
})

app.get('/api/catalog/banners', (_req, res) => {
  res.json(banners)
})

app.get('/api/catalog/recommendations', (req, res) => {
  const slug = String(req.query.slug || '')
  const product = productBySlug.get(slug)
  const pool = product
    ? products.filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    : products.filter((p) => p.isDeal)
  res.json(pool.sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 8).map(mapped))
})

app.get('/api/cms', (_req, res) => {
  const grouped = {}
  for (const page of cmsPages) {
    if (!grouped[page.section]) grouped[page.section] = []
    grouped[page.section].push({ slug: page.slug, title: page.title })
  }
  res.json(grouped)
})

app.get('/api/cms/:slug', (req, res) => {
  const page = cmsPages.find((p) => p.slug === req.params.slug)
  if (!page) return res.status(404).json({ error: 'Sayfa bulunamadı.' })
  res.json(page)
})

app.get('/api/stores', (req, res) => {
  const city = req.query.city ? String(req.query.city) : ''
  const q = req.query.q ? String(req.query.q).toLocaleLowerCase('tr-TR') : ''
  const list = stores.filter((store) => {
    if (city && store.city !== city) return false
    if (!q) return true
    const blob = `${store.name} ${store.district} ${store.address}`.toLocaleLowerCase('tr-TR')
    return blob.includes(q)
  })
  res.json(list.sort((a, b) => a.city.localeCompare(b.city, 'tr') || a.name.localeCompare(b.name, 'tr')))
})

app.get('/api/stores/cities', (_req, res) => {
  res.json([...new Set(stores.map((s) => s.city))].sort((a, b) => a.localeCompare(b, 'tr')))
})

app.get('/api/stores/:slug', (req, res) => {
  const store = stores.find((s) => s.slug === req.params.slug)
  if (!store) return res.status(404).json({ error: 'Mağaza bulunamadı.' })
  res.json(store)
})

app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({ error: 'Sunucu hatası.' })
})

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`)
})
