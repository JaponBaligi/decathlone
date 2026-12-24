export default defineNuxtPlugin(async () => {
  const auth = useAuthStore()
  const cart = useCartStore()
  const favorites = useFavoritesStore()
  await auth.bootstrap()
  try {
    if (auth.user) await cart.adoptGuestCart()
    else await cart.fetchCart()
    await favorites.fetchFavorites()
  } catch {
    cart.apply([])
    favorites.items = []
  }
})
