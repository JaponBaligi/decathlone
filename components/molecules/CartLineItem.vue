<script setup lang="ts">
import type { CartItem } from '~/types'
import BaseButton from '~/components/atoms/BaseButton.vue'
import PriceTag from '~/components/atoms/PriceTag.vue'

defineProps<{ item: CartItem }>()
const emit = defineEmits<{
  'update-qty': [quantity: number]
  remove: []
}>()
</script>

<template>
  <article class="line">
    <img :src="item.imageUrl" :alt="item.name" width="96" height="96" />
    <div class="line__info">
      <h3>{{ item.name }}</h3>
      <p>{{ item.color }} / {{ item.size }}</p>
      <PriceTag :price-label="item.priceLabel" />
      <div class="line__actions">
        <label>
          Adet
          <select :value="item.quantity" @change="emit('update-qty', Number(($event.target as HTMLSelectElement).value))">
            <option v-for="n in Math.min(item.stock || 10, 10)" :key="n" :value="n">{{ n }}</option>
          </select>
        </label>
        <BaseButton variant="ghost" @click="emit('remove')">Kaldır</BaseButton>
      </div>
    </div>
  </article>
</template>

<style scoped>
.line {
  display: grid;
  grid-template-columns: 96px 1fr;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid var(--color-border);
}
.line img {
  width: 96px;
  height: 96px;
  object-fit: cover;
  background: #f5f4f5;
}
.line h3 {
  font-size: 16px;
  margin: 0 0 4px;
}
.line p {
  color: var(--color-muted);
  margin: 0 0 8px;
}
.line__actions {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-top: 8px;
}
</style>
