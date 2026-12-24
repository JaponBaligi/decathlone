import {
  brandById,
  categoryById,
  categories,
  products,
  sportById,
} from './store.js'
import { mapProduct } from './money.js'

const COLLECTION_KEYWORDS = {
  'kis-urunleri': ['mont', 'polar', 'içlik', 'bot', 'kayak', 'bere', 'eldiven'],
  montlar: ['mont'],
  polarlar: ['polar'],
  iclikler: ['içlik', 'termal'],
  'ic-giyim': ['içlik', 'termal'],
  'su-gecirmezler': ['su geçirmez'],
  yagmurluklar: ['yağmurluk'],
  'su-gecirmez-ayakkabilar': ['kar bot', 'çizme', 'su geçirmez bot', 'su geçirmez ayakkabı'],
  'evde-spor-aletleri': ['fitness', 'kettlebell', 'dambıl', 'halter', 'barbell', 'pilates', 'yoga', 'ağırlık'],
  'kosu-bantlari-eliptik-bisikletler': ['koşu band', 'eliptik'],
  cantalar: ['çanta', 'backpack', 'bag'],
  coraplar: ['çorap'],
  semsiyeler: ['şemsiye'],
  'termos-ve-mataralar': ['termos', 'matara'],
}

const GENDER_GROUPS = {
  kadin: ['kadin'],
  erkek: ['erkek'],
  cocuk: ['cocuk', 'kiz-cocuk', 'erkek-cocuk', 'bebek', 'kiz-bebek', 'erkek-bebek'],
  'kiz-cocuk': ['cocuk', 'kiz-cocuk'],
  'erkek-cocuk': ['cocuk', 'erkek-cocuk'],
  bebek: ['cocuk', 'bebek', 'kiz-bebek', 'erkek-bebek'],
  'kiz-bebek': ['cocuk', 'bebek', 'kiz-bebek'],
  'erkek-bebek': ['cocuk', 'bebek', 'erkek-bebek'],
  yetiskin: ['erkek', 'kadin'],
  unisex: ['unisex'],
  'unisex-tum-yas-gruplari-icin-uygun': ['unisex'],
  at: ['at'],
  midilli: ['midilli'],
}

function norm(value) {
  return String(value || '')
    .toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

function includesText(haystack, needle) {
  return norm(haystack).includes(norm(needle))
}

function childCategoryIds(slug) {
  const parent = categories.find((c) => c.slug === slug)
  if (!parent) return new Set()
  const ids = new Set([parent.id])
  for (const category of categories) {
    if (category.parentId === parent.id) ids.add(category.id)
  }
  return ids
}

export function mapped(product) {
  return mapProduct(product, brandById, categoryById, sportById)
}

export function filterProducts(query) {
  const q = query.q ? String(query.q) : ''
  const collection = query.collection ? String(query.collection) : ''
  const category = query.category ? String(query.category) : ''
  const sport = query.sport ? String(query.sport).split('#')[0] : ''
  const brands = query.brand ? String(query.brand).split(',').filter(Boolean) : []
  const genders = query.gender ? GENDER_GROUPS[String(query.gender)] || [String(query.gender)] : []
  const color = query.color ? String(query.color).replace(/-/g, ' ') : ''
  const size = query.size ? String(query.size) : ''
  const minPrice = query.minPrice ? Number(query.minPrice) : null
  const maxPrice = query.maxPrice ? Number(query.maxPrice) : null
  const deal = query.deal === '1' || query.deal === 'true'
  const categoryIds = category ? childCategoryIds(category) : null
  const keywords = collection ? COLLECTION_KEYWORDS[collection] : null

  return products.filter((product) => {
    const brand = brandById.get(product.brandId)
    const sportRow = product.sportId ? sportById.get(product.sportId) : null
    if (q) {
      const hit =
        includesText(product.name, q) ||
        includesText(product.description, q) ||
        includesText(brand?.name, q)
      if (!hit) return false
    }
    if (keywords?.length) {
      const blob = `${product.name} ${product.description} ${brand?.name || ''}`
      if (!keywords.some((term) => includesText(blob, term))) return false
    }
    if (categoryIds && !categoryIds.has(product.categoryId)) return false
    if (sport && sportRow?.slug !== sport) return false
    if (brands.length && !brands.includes(brand?.slug)) return false
    if (genders.length && !genders.includes(product.gender)) return false
    if (deal && !product.isDeal) return false
    if (minPrice != null && product.priceKurus < minPrice) return false
    if (maxPrice != null && product.priceKurus > maxPrice) return false
    if (color) {
      const ok = product.variants.some(
        (v) => v.stock > 0 && includesText(v.color, color),
      )
      if (!ok) return false
    }
    if (size) {
      const sizeName = size.replace(/-/g, ' ')
      const ok = product.variants.some((v) => {
        if (v.stock <= 0) return false
        return norm(v.size) === norm(sizeName) || norm(String(v.size).replace(/\s+/g, '-')) === norm(size)
      })
      if (!ok) return false
    }
    return true
  })
}

export function sortProducts(list, sort) {
  const copy = [...list]
  switch (sort) {
    case 'price_asc':
      return copy.sort((a, b) => a.priceKurus - b.priceKurus)
    case 'price_desc':
      return copy.sort((a, b) => b.priceKurus - a.priceKurus)
    case 'rating':
      return copy.sort((a, b) => b.rating - a.rating)
    case 'newest':
      return copy.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.id - a.id)
    default:
      return copy.sort((a, b) => b.reviewCount - a.reviewCount)
  }
}

export function paginate(list, page, pageSize) {
  const safePage = Math.max(1, Number(page) || 1)
  const safeSize = Math.min(48, Math.max(1, Number(pageSize) || 24))
  const start = (safePage - 1) * safeSize
  return {
    items: list.slice(start, start + safeSize).map(mapped),
    page: safePage,
    pageSize: safeSize,
    total: list.length,
    totalPages: Math.ceil(list.length / safeSize) || 1,
  }
}

function countBy(list, keyFn) {
  const map = new Map()
  for (const item of list) {
    const key = keyFn(item)
    if (!key) continue
    map.set(key, (map.get(key) || 0) + 1)
  }
  return map
}

export function buildFilters(list) {
  const brandCounts = countBy(list, (p) => brandById.get(p.brandId)?.slug)
  const genderCounts = countBy(list, (p) => p.gender)
  const sportCounts = countBy(list, (p) => (p.sportId ? sportById.get(p.sportId)?.slug : null))
  const categoryCounts = countBy(list, (p) => categoryById.get(p.categoryId)?.slug)
  const colorCounts = new Map()
  const sizeCounts = new Map()
  for (const product of list) {
    const colors = new Set()
    const sizes = new Set()
    for (const variant of product.variants) {
      if (variant.stock <= 0) continue
      colors.add(variant.color)
      sizes.add(variant.size)
    }
    for (const color of colors) colorCounts.set(color, (colorCounts.get(color) || 0) + 1)
    for (const size of sizes) sizeCounts.set(size, (sizeCounts.get(size) || 0) + 1)
  }
  const prices = list.map((p) => p.priceKurus)
  return {
    brands: [...brandCounts.entries()]
      .map(([slug, count]) => ({ slug, name: [...brandById.values()].find((b) => b.slug === slug)?.name || slug, count }))
      .sort((a, b) => b.count - a.count),
    genders: [...genderCounts.entries()].map(([slug, count]) => ({ slug, count })),
    colors: [...colorCounts.entries()]
      .map(([slug, count]) => ({ slug, name: slug, count }))
      .sort((a, b) => b.count - a.count),
    sports: [...sportCounts.entries()]
      .map(([slug, count]) => ({ slug, name: [...sportById.values()].find((s) => s.slug === slug)?.name || slug, count }))
      .sort((a, b) => b.count - a.count),
    sizes: [...sizeCounts.entries()]
      .map(([slug, count]) => ({ slug, name: slug, count }))
      .sort((a, b) => b.count - a.count),
    categories: [...categoryCounts.entries()]
      .map(([slug, count]) => ({ slug, name: [...categoryById.values()].find((c) => c.slug === slug)?.name || slug, count }))
      .sort((a, b) => b.count - a.count),
    price: {
      min: prices.length ? Math.min(...prices) : 0,
      max: prices.length ? Math.max(...prices) : 0,
    },
  }
}
