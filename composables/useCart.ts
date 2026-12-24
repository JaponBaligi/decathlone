export function useCart() {
  const cart = useCartStore()
  return {
    items: computed(() => cart.items),
    itemCount: computed(() => cart.itemCount),
    subtotalLabel: computed(() => cart.subtotalLabel),
    fetchCart: cart.fetchCart,
    addProduct: cart.addProduct,
    updateQty: cart.updateQty,
    removeItem: cart.removeItem,
    clear: cart.clear,
  }
}
