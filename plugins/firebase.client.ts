import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const enabled = Boolean(config.public.firebaseApiKey && config.public.firebaseProjectId)
  let app: FirebaseApp | null = null
  let auth: Auth | null = null
  let db: Firestore | null = null

  if (enabled) {
    app =
      getApps()[0] ||
      initializeApp({
        apiKey: String(config.public.firebaseApiKey),
        authDomain: String(config.public.firebaseAuthDomain),
        projectId: String(config.public.firebaseProjectId),
        storageBucket: String(config.public.firebaseStorageBucket),
        messagingSenderId: String(config.public.firebaseMessagingSenderId),
        appId: String(config.public.firebaseAppId),
      })
    auth = getAuth(app)
    db = getFirestore(app)
  }

  return {
    provide: {
      firebaseEnabled: enabled,
      firebaseAuth: auth,
      firestore: db,
    },
  }
})
