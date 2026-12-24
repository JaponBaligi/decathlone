export default defineNuxtRouteMiddleware(async (to) => {
  const auth = useAuthStore()
  if (!auth.loaded && import.meta.client) await auth.bootstrap()
  if (!auth.loaded) return
  if (!auth.isAuthenticated) return navigateTo({ path: '/giris', query: { redirect: to.fullPath } })
})
