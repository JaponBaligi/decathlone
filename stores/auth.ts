import { defineStore } from 'pinia'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import type { LoginPayload, RegisterPayload, UserProfile } from '~/types'
import { readDemoDb, writeDemoDb } from '~/utils/demoDb'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as UserProfile | null,
    loaded: false,
  }),
  getters: {
    isAuthenticated: (s) => Boolean(s.user),
    displayName: (s) => (s.user ? `${s.user.firstName} ${s.user.lastName}` : ''),
  },
  actions: {
    async bootstrap() {
      if (!import.meta.client) {
        this.loaded = true
        return
      }
      const { $firebaseEnabled, $firebaseAuth, $firestore } = useNuxtApp()
      if ($firebaseEnabled && $firebaseAuth && $firestore) {
        await new Promise<void>((resolve) => {
          onAuthStateChanged($firebaseAuth, async (fbUser) => {
            try {
              if (!fbUser) {
                this.user = null
                return
              }
              let data: Partial<UserProfile> | undefined
              try {
                const snap = await getDoc(doc($firestore, 'users', fbUser.uid))
                data = snap.data() as Partial<UserProfile> | undefined
              } catch {
                data = undefined
              }
              this.user = {
                uid: fbUser.uid,
                email: fbUser.email || '',
                firstName: data?.firstName || '',
                lastName: data?.lastName || '',
                phone: data?.phone || '',
              }
            } finally {
              this.loaded = true
              resolve()
            }
          })
        })
        return
      }
      const db = readDemoDb()
      const found = db.users.find((u) => u.uid === db.sessionUid)
      this.user = found
        ? {
            uid: found.uid,
            email: found.email,
            firstName: found.firstName,
            lastName: found.lastName,
            phone: found.phone,
          }
        : null
      this.loaded = true
    },
    async login(payload: LoginPayload) {
      const { $firebaseEnabled, $firebaseAuth, $firestore } = useNuxtApp()
      if ($firebaseEnabled && $firebaseAuth && $firestore) {
        const cred = await signInWithEmailAndPassword($firebaseAuth, payload.email, payload.password)
        let data: Partial<UserProfile> | undefined
        try {
          const snap = await getDoc(doc($firestore, 'users', cred.user.uid))
          data = snap.data() as Partial<UserProfile> | undefined
          if (!snap.exists()) {
            const profile: UserProfile = {
              uid: cred.user.uid,
              email: cred.user.email || payload.email,
              firstName: '',
              lastName: '',
              phone: '',
            }
            await setDoc(doc($firestore, 'users', cred.user.uid), profile)
            data = profile
          }
        } catch {
          data = undefined
        }
        this.user = {
          uid: cred.user.uid,
          email: cred.user.email || payload.email,
          firstName: data?.firstName || '',
          lastName: data?.lastName || '',
          phone: data?.phone || '',
        }
        await useCartStore().adoptGuestCart()
        return this.user
      }
      const db = readDemoDb()
      const found = db.users.find(
        (u) => u.email.toLowerCase() === payload.email.toLowerCase() && u.password === payload.password,
      )
      if (!found) throw new Error('E-posta veya şifre hatalı.')
      db.sessionUid = found.uid
      writeDemoDb(db)
      this.user = {
        uid: found.uid,
        email: found.email,
        firstName: found.firstName,
        lastName: found.lastName,
        phone: found.phone,
      }
      await useCartStore().adoptGuestCart()
      return this.user
    },
    async register(payload: RegisterPayload) {
      const { $firebaseEnabled, $firebaseAuth, $firestore } = useNuxtApp()
      if ($firebaseEnabled && $firebaseAuth && $firestore) {
        const cred = await createUserWithEmailAndPassword($firebaseAuth, payload.email, payload.password)
        await updateProfile(cred.user, { displayName: `${payload.firstName} ${payload.lastName}` })
        const profile: UserProfile = {
          uid: cred.user.uid,
          email: payload.email,
          firstName: payload.firstName,
          lastName: payload.lastName,
          phone: payload.phone,
        }
        await setDoc(doc($firestore, 'users', cred.user.uid), profile)
        this.user = profile
        await useCartStore().adoptGuestCart()
        return profile
      }
      const db = readDemoDb()
      if (db.users.some((u) => u.email.toLowerCase() === payload.email.toLowerCase())) {
        throw new Error('Bu e-posta zaten kayıtlı.')
      }
      const profile = {
        uid: `user-${Date.now()}`,
        email: payload.email,
        password: payload.password,
        firstName: payload.firstName,
        lastName: payload.lastName,
        phone: payload.phone,
      }
      db.users.push(profile)
      db.sessionUid = profile.uid
      writeDemoDb(db)
      this.user = {
        uid: profile.uid,
        email: profile.email,
        firstName: profile.firstName,
        lastName: profile.lastName,
        phone: profile.phone,
      }
      await useCartStore().adoptGuestCart()
      return this.user
    },
    async logout() {
      const { $firebaseEnabled, $firebaseAuth } = useNuxtApp()
      if ($firebaseEnabled && $firebaseAuth) {
        await signOut($firebaseAuth)
      } else {
        const db = readDemoDb()
        db.sessionUid = null
        writeDemoDb(db)
      }
      this.user = null
    },
    async updateProfile(patch: Partial<UserProfile>) {
      if (!this.user) return
      const next = { ...this.user, ...patch }
      const { $firebaseEnabled, $firestore } = useNuxtApp()
      if ($firebaseEnabled && $firestore) {
        await setDoc(doc($firestore, 'users', next.uid), next, { merge: true })
      } else {
        const db = readDemoDb()
        db.users = db.users.map((u) => (u.uid === next.uid ? { ...u, ...next } : u))
        writeDemoDb(db)
      }
      this.user = next
    },
  },
})
