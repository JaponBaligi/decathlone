<script setup lang="ts">
import type { CartItem } from '~/types'

defineProps<{ items: CartItem[]; subtotalLabel: string }>()
</script>

<template>
  <aside class="summary">
    <h2>Sipariş özeti</h2>
    <ul>
      <li v-for="item in items" :key="item.id">
        {{ item.name }} × {{ item.quantity }} — {{ item.priceLabel }}
      </li>
    </ul>
    <p><strong>Ara toplam: {{ subtotalLabel }}</strong></p>
  </aside>
</template>

<style scoped>
.summary {
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 16px;
}
.summary ul {
  padding-left: 18px;
}
</style>
