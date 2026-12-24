export default defineNuxtRouteMiddleware(async () => {
  const auth = useAuthStore()
  if (!auth.loaded && import.meta.client) await auth.bootstrap()
  if (!auth.loaded) return
  if (auth.isAuthenticated) return navigateTo('/hesabim')
})
