<script setup lang="ts">
import type { Store } from '~/types'

defineProps<{ store: Store }>()
</script>

<template>
  <NuxtLink :to="`/magaza/${store.slug}`" class="card">
    <h2>{{ store.name }}</h2>
    <p>{{ store.district }}, {{ store.city }}</p>
    <p>{{ store.hours }}</p>
  </NuxtLink>
</template>

<style scoped>
.card {
  display: block;
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 16px;
}
.card h2 {
  font-size: 1.1rem;
}
</style>
