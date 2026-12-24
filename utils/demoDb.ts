import type { Address, CartItem, FavoriteItem, Order, Review, UserProfile } from '~/types'

const KEY = 'dct_demo_db'

interface DemoUser extends UserProfile {
  password: string
}

interface DemoDb {
  users: DemoUser[]
  sessionUid: string | null
  carts: Record<string, CartItem[]>
  favorites: Record<string, FavoriteItem[]>
  addresses: Record<string, Address[]>
  orders: Order[]
  reviews: Review[]
}

function emptyDb(): DemoDb {
  return {
    users: [
      {
        uid: 'demo-user',
        email: 'demo@decathlon.local',
        password: 'demo1234',
        firstName: 'Demo',
        lastName: 'Kullanıcı',
        phone: '05321234567',
      },
    ],
    sessionUid: null,
    carts: { guest: [] },
    favorites: {},
    addresses: {
      'demo-user': [
        {
          id: 'addr-demo',
          title: 'Ev',
          fullName: 'Demo Kullanıcı',
          phone: '05321234567',
          city: 'İstanbul',
          district: 'Kadıköy',
          line1: 'Caferağa Mah. Moda Cad. No:12',
          isDefault: true,
        },
      ],
    },
    orders: [],
    reviews: [],
  }
}

function canUseStorage() {
  return import.meta.client && typeof localStorage !== 'undefined'
}

export function readDemoDb(): DemoDb {
  if (!canUseStorage()) return emptyDb()
  const raw = localStorage.getItem(KEY)
  if (!raw) {
    const db = emptyDb()
    localStorage.setItem(KEY, JSON.stringify(db))
    return db
  }
  return JSON.parse(raw) as DemoDb
}

export function writeDemoDb(db: DemoDb) {
  if (!canUseStorage()) return
  localStorage.setItem(KEY, JSON.stringify(db))
}

export function guestCartKey(uid: string | null) {
  return uid || 'guest'
}
