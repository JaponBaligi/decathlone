import { defineStore } from 'pinia'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import type { CartItem, ProductDetail } from '~/types'
import { guestCartKey, readDemoDb, writeDemoDb } from '~/utils/demoDb'
import { formatTry } from '~/utils/money'
import { useAuthStore } from '~/stores/auth'

function summarize(items: CartItem[]) {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotalKurus = items.reduce((sum, item) => sum + item.priceKurus * item.quantity, 0)
  return { items, itemCount, subtotalKurus, subtotalLabel: formatTry(subtotalKurus) }
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[],
    itemCount: 0,
    subtotalLabel: '₺0,00',
    subtotalKurus: 0,
    loading: false,
  }),
  actions: {
    apply(items: CartItem[]) {
      const next = summarize(items)
      this.items = next.items
      this.itemCount = next.itemCount
      this.subtotalKurus = next.subtotalKurus
      this.subtotalLabel = next.subtotalLabel
    },
    async persist(items: CartItem[]) {
      const auth = useAuthStore()
      const { $firebaseEnabled, $firestore } = useNuxtApp()
      if ($firebaseEnabled && $firestore && auth.user) {
        await setDoc(doc($firestore, 'carts', auth.user.uid), { items })
        return
      }
      if (!import.meta.client) return
      const db = readDemoDb()
      db.carts[guestCartKey(auth.user?.uid || null)] = items
      writeDemoDb(db)
    },
    mergeItems(base: CartItem[], extra: CartItem[]) {
      const items = [...base]
      for (const item of extra) {
        const existing = items.find((row) => row.variantId === item.variantId)
        if (existing) existing.quantity += item.quantity
        else items.push({ ...item })
      }
      return items
    },
    async fetchCart() {
      if (!import.meta.client) return
      this.loading = true
      try {
        const auth = useAuthStore()
        const { $firebaseEnabled, $firestore } = useNuxtApp()
        if ($firebaseEnabled && $firestore && auth.user) {
          try {
            const snap = await getDoc(doc($firestore, 'carts', auth.user.uid))
            const items = ((snap.data()?.items as CartItem[]) || [])
            this.apply(items)
          } catch {
            this.apply([])
          }
          return
        }
        const db = readDemoDb()
        this.apply(db.carts[guestCartKey(auth.user?.uid || null)] || [])
      } finally {
        this.loading = false
      }
    },
    async adoptGuestCart() {
      if (!import.meta.client) return
      const auth = useAuthStore()
      if (!auth.user) return
      const db = readDemoDb()
      const guestItems = db.carts.guest || []
      await this.fetchCart()
      if (!guestItems.length) return
      const merged = this.mergeItems(this.items, guestItems)
      this.apply(merged)
      await this.persist(merged)
      db.carts.guest = []
      writeDemoDb(db)
    },
    async addProduct(product: ProductDetail, variantId: number, quantity = 1) {
      const variant = product.variants.find((v) => v.id === variantId)
      if (!variant) throw new Error('Varyant seçin.')
      const items = [...this.items]
      const existing = items.find((item) => item.variantId === variantId)
      if (existing) existing.quantity += quantity
      else {
        items.push({
          id: `${product.id}-${variantId}`,
          variantId,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          brand: product.brand,
          color: variant.color,
          size: variant.size,
          quantity,
          priceKurus: product.priceKurus,
          priceLabel: product.priceLabel,
          imageUrl: product.imageUrl,
          stock: variant.stock,
        })
      }
      this.apply(items)
      await this.persist(items)
    },
    async addItem(variantId: number, quantity = 1) {
      const { api } = useApi()
      const product = this.items.find((i) => i.variantId === variantId)
      if (product) {
        await this.updateQty(product.id, product.quantity + quantity)
        return
      }
      throw new Error('Ürün sepete eklenemedi.')
    },
    async updateQty(id: string, quantity: number) {
      const items = this.items
        .map((item) => (item.id === id ? { ...item, quantity } : item))
        .filter((item) => item.quantity > 0)
      this.apply(items)
      await this.persist(items)
    },
    async removeItem(id: string) {
      const items = this.items.filter((item) => item.id !== id)
      this.apply(items)
      await this.persist(items)
    },
    async clear() {
      this.apply([])
      await this.persist([])
    },
  },
})
