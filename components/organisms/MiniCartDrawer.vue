<script setup lang="ts">
const ui = useUiStore()
const cart = useCartStore()
</script>

<template>
  <div v-if="ui.miniCartOpen" class="drawer" @click.self="ui.closeMiniCart()">
    <aside class="drawer__panel" role="dialog" aria-label="Mini sepet">
      <header>
        <h2>Sepetim</h2>
        <button type="button" @click="ui.closeMiniCart()">Kapat</button>
      </header>
      <p v-if="!cart.items.length">Sepetiniz boş.</p>
      <CartLineItem
        v-for="item in cart.items"
        :key="item.id"
        :item="item"
        @update-qty="cart.updateQty(item.id, $event)"
        @remove="cart.removeItem(item.id)"
      />
      <p v-if="cart.items.length"><strong>{{ cart.subtotalLabel }}</strong></p>
      <NuxtLink to="/sepet" @click="ui.closeMiniCart()"><BaseButton block>Sepete git</BaseButton></NuxtLink>
    </aside>
  </div>
</template>

<style scoped>
.drawer {
  position: fixed;
  inset: 0;
  background: rgba(16, 16, 16, 0.4);
  z-index: 1200;
  display: flex;
  justify-content: flex-end;
}
.drawer__panel {
  width: min(100%, 420px);
  background: #fff;
  padding: 20px;
  overflow: auto;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
