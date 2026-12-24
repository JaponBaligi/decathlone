import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const catalogDir = join(dirname(fileURLToPath(import.meta.url)), '../../public/images/catalog')

export function localImageUrl(url) {
  if (!url) return url
  try {
    const id = new URL(url).pathname.split('/').filter(Boolean)[0]
    if (id && existsSync(join(catalogDir, `${id}.jpg`))) return `/images/catalog/${id}.jpg`
  } catch {
    /* keep remote */
  }
  return url
}

export function kurusToLira(kurus) {
  return Number((kurus / 100).toFixed(2))
}

export function formatTry(kurus) {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
  }).format(kurusToLira(kurus))
}

export function mapProduct(product, brandById, categoryById, sportById) {
  if (!product) return null
  const brand = brandById.get(product.brandId)
  const category = categoryById.get(product.categoryId)
  const sport = product.sportId ? sportById.get(product.sportId) : null
  return {
    id: product.id,
    sku: product.sku,
    slug: product.slug,
    name: product.name,
    brand: brand?.name || '',
    brandSlug: brand?.slug || '',
    categoryId: product.categoryId,
    categorySlug: category?.slug || '',
    categoryName: category?.name || '',
    sportId: product.sportId,
    sportSlug: sport?.slug || null,
    sportName: sport?.name || null,
    description: product.description,
    priceKurus: product.priceKurus,
    compareAtKurus: product.compareAtKurus,
    priceLabel: formatTry(product.priceKurus),
    compareAtLabel: product.compareAtKurus ? formatTry(product.compareAtKurus) : null,
    discountPercent:
      product.compareAtKurus && product.compareAtKurus > product.priceKurus
        ? Math.floor((1 - product.priceKurus / product.compareAtKurus) * 100 + 1e-9)
        : null,
    rating: product.rating,
    reviewCount: product.reviewCount,
    gender: product.gender,
    isNew: Boolean(product.isNew),
    isDeal: Boolean(product.isDeal),
    freeStorePickup: Boolean(product.freeStorePickup),
    imageUrl: localImageUrl(product.imageUrl),
  }
}
