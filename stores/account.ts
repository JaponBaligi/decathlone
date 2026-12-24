import { defineStore } from 'pinia'
import { collection, doc, getDoc, getDocs, query, setDoc, where } from 'firebase/firestore'
import type { Address, Order, Review } from '~/types'
import { readDemoDb, writeDemoDb } from '~/utils/demoDb'
import { formatTry } from '~/utils/money'
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'

export const useAccountStore = defineStore('account', {
  state: () => ({
    addresses: [] as Address[],
    orders: [] as Order[],
    reviews: [] as Review[],
  }),
  actions: {
    async fetchAddresses() {
      const auth = useAuthStore()
      if (!auth.user) {
        this.addresses = []
        return
      }
      const { $firebaseEnabled, $firestore } = useNuxtApp()
      if ($firebaseEnabled && $firestore) {
        const snap = await getDoc(doc($firestore, 'addresses', auth.user.uid))
        this.addresses = ((snap.data()?.items as Address[]) || [])
        return
      }
      this.addresses = readDemoDb().addresses[auth.user.uid] || []
    },
    async saveAddress(input: Omit<Address, 'id'> & { id?: string }) {
      const auth = useAuthStore()
      if (!auth.user) throw new Error('Giriş yapın.')
      const item: Address = {
        id: input.id || `addr-${Date.now()}`,
        title: input.title,
        fullName: input.fullName,
        phone: input.phone,
        city: input.city,
        district: input.district,
        line1: input.line1,
        isDefault: input.isDefault,
      }
      const next = [...this.addresses.filter((a) => a.id !== item.id), item]
      this.addresses = next
      const { $firebaseEnabled, $firestore } = useNuxtApp()
      if ($firebaseEnabled && $firestore) {
        await setDoc(doc($firestore, 'addresses', auth.user.uid), { items: next })
        return item
      }
      const db = readDemoDb()
      db.addresses[auth.user.uid] = next
      writeDemoDb(db)
      return item
    },
    async removeAddress(id: string) {
      const auth = useAuthStore()
      if (!auth.user) return
      this.addresses = this.addresses.filter((a) => a.id !== id)
      const { $firebaseEnabled, $firestore } = useNuxtApp()
      if ($firebaseEnabled && $firestore) {
        await setDoc(doc($firestore, 'addresses', auth.user.uid), { items: this.addresses })
        return
      }
      const db = readDemoDb()
      db.addresses[auth.user.uid] = this.addresses
      writeDemoDb(db)
    },
    async fetchOrders() {
      const auth = useAuthStore()
      if (!auth.user) {
        this.orders = []
        return
      }
      const { $firebaseEnabled, $firestore } = useNuxtApp()
      if ($firebaseEnabled && $firestore) {
        const q = query(collection($firestore, 'orders'), where('userId', '==', auth.user.uid))
        const snap = await getDocs(q)
        this.orders = snap.docs.map((d) => d.data() as Order)
        return
      }
      this.orders = readDemoDb().orders.filter((o) => o.userId === auth.user?.uid)
    },
    async getOrder(orderNumber: string) {
      await this.fetchOrders()
      const found = this.orders.find((o) => o.orderNumber === orderNumber)
      if (found) return found
      const { $firebaseEnabled, $firestore } = useNuxtApp()
      if ($firebaseEnabled && $firestore) {
        const snap = await getDoc(doc($firestore, 'orders', orderNumber))
        return snap.exists() ? (snap.data() as Order) : null
      }
      return readDemoDb().orders.find((o) => o.orderNumber === orderNumber) || null
    },
    async placeOrder(payload: {
      deliveryType: 'home' | 'store'
      paymentMethod: string
      storeId: number | null
      address: Order['shippingAddress']
    }) {
      const auth = useAuthStore()
      const cart = useCartStore()
      if (!cart.items.length) throw new Error('Sepet boş.')
      const orderNumber = `DCT${Date.now()}`
      const order: Order = {
        id: orderNumber,
        orderNumber,
        userId: auth.user?.uid || null,
        status: 'confirmed',
        deliveryType: payload.deliveryType,
        paymentMethod: payload.paymentMethod,
        subtotalKurus: cart.subtotalKurus,
        shippingKurus: 0,
        totalKurus: cart.subtotalKurus,
        totalLabel: formatTry(cart.subtotalKurus),
        shippingAddress: payload.address,
        storeId: payload.storeId,
        items: cart.items.map((item) => ({
          productId: item.productId,
          variantId: item.variantId,
          productName: item.name,
          color: item.color,
          size: item.size,
          unitPriceKurus: item.priceKurus,
          quantity: item.quantity,
        })),
        createdAt: new Date().toISOString(),
      }
      const { $firebaseEnabled, $firestore } = useNuxtApp()
      if ($firebaseEnabled && $firestore && auth.user) {
        await setDoc(doc($firestore, 'orders', orderNumber), order)
      } else {
        const db = readDemoDb()
        db.orders.push(order)
        writeDemoDb(db)
      }
      await cart.clear()
      return order
    },
    async fetchReviews(productSlug?: string) {
      const { $firebaseEnabled, $firestore } = useNuxtApp()
      if ($firebaseEnabled && $firestore) {
        const snap = await getDocs(collection($firestore, 'reviews'))
        const all = snap.docs.map((d) => d.data() as Review)
        this.reviews = productSlug ? all.filter((r) => r.productSlug === productSlug) : all
        return this.reviews
      }
      const all = readDemoDb().reviews
      this.reviews = productSlug ? all.filter((r) => r.productSlug === productSlug) : all
      return this.reviews
    },
    async addReview(input: Omit<Review, 'id' | 'createdAt' | 'userId' | 'author'>) {
      const auth = useAuthStore()
      if (!auth.user) throw new Error('Yorum için giriş yapın.')
      const review: Review = {
        ...input,
        id: `rev-${Date.now()}`,
        userId: auth.user.uid,
        author: `${auth.user.firstName} ${auth.user.lastName}`,
        createdAt: new Date().toISOString(),
      }
      const { $firebaseEnabled, $firestore } = useNuxtApp()
      if ($firebaseEnabled && $firestore) {
        await setDoc(doc($firestore, 'reviews', review.id), review)
      } else {
        const db = readDemoDb()
        db.reviews.push(review)
        writeDemoDb(db)
      }
      this.reviews = [review, ...this.reviews]
      return review
    },
  },
})
