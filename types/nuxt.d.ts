import type { Auth } from 'firebase/auth'
import type { Firestore } from 'firebase/firestore'

declare module '#app' {
  interface NuxtApp {
    $firebaseEnabled: boolean
    $firebaseAuth: Auth | null
    $firestore: Firestore | null
  }
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $firebaseEnabled: boolean
    $firebaseAuth: Auth | null
    $firestore: Firestore | null
  }
}

export {}
