import { defineStore } from 'pinia'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import type { FavoriteItem, Product } from '~/types'
import { readDemoDb, writeDemoDb } from '~/utils/demoDb'
import { useAuthStore } from '~/stores/auth'

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({
    items: [] as FavoriteItem[],
  }),
  getters: {
    ids: (s) => s.items.map((i) => i.productId),
  },
  actions: {
    async persist() {
      const auth = useAuthStore()
      if (!auth.user) return
      const { $firebaseEnabled, $firestore } = useNuxtApp()
      if ($firebaseEnabled && $firestore) {
        await setDoc(doc($firestore, 'favorites', auth.user.uid), { items: this.items })
        return
      }
      if (!import.meta.client) return
      const db = readDemoDb()
      db.favorites[auth.user.uid] = this.items
      writeDemoDb(db)
    },
    async fetchFavorites() {
      if (!import.meta.client) return
      const auth = useAuthStore()
      if (!auth.user) {
        this.items = []
        return
      }
      const { $firebaseEnabled, $firestore } = useNuxtApp()
      if ($firebaseEnabled && $firestore) {
        try {
          const snap = await getDoc(doc($firestore, 'favorites', auth.user.uid))
          this.items = ((snap.data()?.items as FavoriteItem[]) || [])
        } catch {
          this.items = []
        }
        return
      }
      const db = readDemoDb()
      this.items = db.favorites[auth.user.uid] || []
    },
    has(productId: number) {
      return this.items.some((item) => item.productId === productId)
    },
    async toggle(product: Product) {
      const auth = useAuthStore()
      if (!auth.user) throw new Error('Favoriler için giriş yapın.')
      if (this.has(product.id)) this.items = this.items.filter((i) => i.productId !== product.id)
      else {
        this.items = [
          ...this.items,
          {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            imageUrl: product.imageUrl,
            priceLabel: product.priceLabel,
          },
        ]
      }
      await this.persist()
    },
  },
})
