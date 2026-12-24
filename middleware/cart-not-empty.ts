export default defineNuxtRouteMiddleware(async () => {
  const cart = useCartStore()
  if (import.meta.client && !cart.items.length) await cart.fetchCart()
  if (!cart.items.length) return navigateTo('/sepet')
})
