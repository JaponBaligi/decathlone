import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const dataDir = join(dirname(fileURLToPath(import.meta.url)), '../data')

function readJson(name) {
  return JSON.parse(readFileSync(join(dataDir, name), 'utf8'))
}

export const products = readJson('products.json')
export const categories = readJson('categories.json')
export const brands = readJson('brands.json')
export const sports = readJson('sports.json')
export const stores = readJson('stores.json')
export const cmsPages = readJson('cms.json')
export const dealsFacets = readJson('deals-facets.json')
export const home = readJson('home.json')
export const campaigns = readJson('campaigns.json')
export const banners = readJson('banners.json')

export const brandById = new Map(brands.map((b) => [b.id, b]))
export const categoryById = new Map(categories.map((c) => [c.id, c]))
export const sportById = new Map(sports.map((s) => [s.id, s]))
export const productBySlug = new Map(products.map((p) => [p.slug, p]))
export const variantById = new Map()

for (const product of products) {
  for (const variant of product.variants) {
    variantById.set(variant.id, { ...variant, productId: product.id, product })
  }
}
